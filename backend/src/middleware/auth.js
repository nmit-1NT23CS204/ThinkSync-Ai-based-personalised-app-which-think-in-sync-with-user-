import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import config from '../config/env.js';
import redis from '../config/redis.js';
import { User, Profile } from '../database/models.js';

const ANON_SESSION_TTL = 60 * 60 * 24; // 24 hours

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    let userId = null;
    let isAnonymous = true;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      try {
        const decoded = jwt.verify(token, config.jwtSecret);
        userId = decoded.userId;
        isAnonymous = false;
      } catch (err) {
        return res.status(401).json({ error: 'Invalid or expired authentication token' });
      }
    }

    // Handle guest / anonymous session tracing
    if (isAnonymous) {
      let sessionId = req.headers['x-session-id'];

      if (!sessionId) {
        sessionId = uuidv4();
        res.setHeader('x-session-id', sessionId);
      }

      // Check Redis for anonymous session → userId mapping
      const anonKey = `anon_session:${sessionId}`;
      let cachedUserId = await redis.get(anonKey);

      if (!cachedUserId) {
        // Check DB for this anon user
        let anonUser = await User.findOne({ where: { username: `anon_${sessionId}` } });

        if (!anonUser) {
          // Create anonymous user + profile
          anonUser = await User.create({
            username: `anon_${sessionId}`,
            isAnonymous: true
          });

          await Profile.create({
            userId: anonUser.id,
            ageGroup: '26-35',
            location: req.headers['x-user-location'] || 'Bengaluru, India',
            timezone: req.headers['x-user-timezone'] || 'Asia/Kolkata',
            interests: { entertainment: [], learning: [], shopping: [] },
            privacyLevel: 'medium',
            dataSharing: { crossDomain: true, analytics: true, thirdParty: false }
          });
        }

        // Cache session → userId mapping in Redis
        await redis.set(anonKey, anonUser.id, 'EX', ANON_SESSION_TTL);
        cachedUserId = anonUser.id;
      } else {
        // Refresh TTL on active sessions
        await redis.expire(anonKey, ANON_SESSION_TTL);
      }

      userId = cachedUserId;
      req.sessionId = sessionId;
    }

    // Fetch full user + profile for subsequent route handlers
    const user = await User.findByPk(userId, { include: [Profile] });
    if (!user) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    req.user = user;
    req.userId = user.id;
    req.isAnonymous = user.isAnonymous;

    next();
  } catch (error) {
    next(error);
  }
};
