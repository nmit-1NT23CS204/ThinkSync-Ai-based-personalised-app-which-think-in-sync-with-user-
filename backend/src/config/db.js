// Central database exports — consumers import pool (pg) and redis from here.
export { pool, query, getClient } from './postgress.js';
export { default as redis } from './redis.js';

// Legacy default export kept for server.js startup check
import pool from './postgress.js';
export default pool;
