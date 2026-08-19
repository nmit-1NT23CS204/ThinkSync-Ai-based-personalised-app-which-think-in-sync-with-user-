import http from 'http';
import app from './app.js';
import config from './config/env.js';
import pool from './config/postgress.js';
import redis from './config/redis.js';
import socketServer from './sockets/websocket.js';
import jobScheduler from './jobs/scheduler.js';

const PORT = config.port;

const server = http.createServer(app);

async function startServer() {
  try {
    // Verify PostgreSQL connectivity
    console.log('Verifying PostgreSQL connectivity...');
    await pool.query('SELECT 1');
    console.log('[PostgreSQL] Connected successfully.');

    // Verify Redis connectivity
    console.log('Verifying Redis connectivity...');
    await redis.ping();
    console.log('[Redis] Connected successfully.');

    // Initialize WebSockets
    socketServer.init(server);
    console.log('WebSocket server attached.');

    // Initialize background jobs
    jobScheduler.init();

    server.listen(PORT, () => {
      console.log(`=================================================`);
      console.log(`  PersonalizeHub API Server running on port ${PORT}`);
      console.log(`  Environment: ${config.nodeEnv}`);
      console.log(`  API URL: http://localhost:${PORT}/api`);
      console.log(`=================================================`);
    });
  } catch (error) {
    console.error('Fatal: Server startup failed:', error.message);
    process.exit(1);
  }
}

// Graceful shutdown
async function shutdown() {
  console.log('Shutting down gracefully...');
  server.close(async () => {
    await pool.end();
    await redis.quit();
    console.log('Server terminated.');
    process.exit(0);
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

startServer();
