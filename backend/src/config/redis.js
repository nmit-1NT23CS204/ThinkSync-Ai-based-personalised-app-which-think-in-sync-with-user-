import Redis from 'ioredis';
import config from './env.js';

const redis = new Redis(config.redis.url, {
  retryStrategy(times) {
    const delay = Math.min(times * 100, 3000);
    return delay;
  },
  maxRetriesPerRequest: 3,
  lazyConnect: false
});

redis.on('connect', () => {
  console.log('[Redis] Connected successfully.');
});

redis.on('ready', () => {
  console.log('[Redis] Client is ready to receive commands.');
});

redis.on('error', (err) => {
  console.error('[Redis] Connection error:', err.message);
});

redis.on('reconnecting', () => {
  console.warn('[Redis] Reconnecting...');
});

export default redis;
