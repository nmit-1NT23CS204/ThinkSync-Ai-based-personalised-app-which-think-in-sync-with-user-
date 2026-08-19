import pkg from 'pg';
import config from './env.js';
import winston from 'winston';

const { Pool } = pkg;

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
});

const pool = new Pool({
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  max: config.db.max,
  idleTimeoutMillis: config.db.idleTimeoutMillis,
  connectionTimeoutMillis: config.db.connectionTimeoutMillis
});

pool.on('connect', () => {
  logger.info('[PostgreSQL] New client connected to pool.');
});

pool.on('error', (err) => {
  logger.error('[PostgreSQL] Unexpected error on idle client:', err);
});

/**
 * Execute a parameterized query.
 * @param {string} text - SQL query string
 * @param {Array}  params - Query parameters
 */
export async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  logger.debug(`[PostgreSQL] query "${text.slice(0, 60)}..." took ${duration}ms`);
  return res;
}

/**
 * Get a dedicated client from the pool (for transactions).
 */
export async function getClient() {
  const client = await pool.connect();
  const release = client.release.bind(client);

  // Monkey-patch release to detect long-held clients
  let timeout = setTimeout(() => {
    logger.warn('[PostgreSQL] Client has been checked out for more than 5 seconds!');
  }, 5000);

  client.release = () => {
    clearTimeout(timeout);
    release();
  };

  return client;
}

export { pool };
export default pool;