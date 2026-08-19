import { WebSocketServer } from 'ws';
import jwt from 'jsonwebtoken';
import config from '../config/env.js';

class SocketServer {
  init(server) {
    this.wss = new WebSocketServer({ noServer: true });
    
    // Store connections mapped by userId: userId -> Set of ws sockets
    this.clients = new Map();

    this.wss.on('connection', (ws, req, userId) => {
      console.log(`[WebSocket] User ${userId} connected successfully.`);
      
      if (!this.clients.has(userId)) {
        this.clients.set(userId, new Set());
      }
      this.clients.get(userId).add(ws);

      ws.on('message', (message) => {
        try {
          const payload = JSON.parse(message);
          console.log(`[WebSocket] Message from User ${userId}:`, payload.type);

          // Handle real-time sync requests
          if (payload.type === 'PLAYBACK_SYNC' || payload.type === 'CART_SYNC' || payload.type === 'PREFERENCE_SYNC') {
            this.broadcastToUser(userId, ws, payload);
          }
        } catch (err) {
          console.error('[WebSocket] Message parsing error:', err.message);
        }
      });

      ws.on('close', () => {
        console.log(`[WebSocket] User ${userId} disconnected.`);
        const userSockets = this.clients.get(userId);
        if (userSockets) {
          userSockets.delete(ws);
          if (userSockets.size === 0) {
            this.clients.delete(userId);
          }
        }
      });
    });

    // Handle WebSocket upgrade manually to perform JWT auth
    server.on('upgrade', (request, socket, head) => {
      const url = new URL(request.url, `http://${request.headers.host}`);
      const token = url.searchParams.get('token');
      
      let userId = null;
      if (token) {
        try {
          const decoded = jwt.verify(token, config.jwtSecret);
          userId = decoded.userId;
        } catch (err) {
          console.log('[WebSocket Upgrade] Unauthorized token. Rejecting socket.');
          socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
          socket.destroy();
          return;
        }
      } else {
        // Allow anonymous sockets with a temp session id
        userId = url.searchParams.get('sessionId') || 'anonymous_guest';
      }

      this.wss.handleUpgrade(request, socket, head, (ws) => {
        this.wss.emit('connection', ws, request, userId);
      });
    });
  }

  broadcastToUser(userId, senderWs, payload) {
    const userSockets = this.clients.get(userId);
    if (!userSockets) return;

    for (const ws of userSockets) {
      // Send to all client sessions except the sender itself
      if (ws !== senderWs && ws.readyState === ws.OPEN) {
        ws.send(JSON.stringify(payload));
      }
    }
  }
}

export default new SocketServer();
