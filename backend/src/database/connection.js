// Re-export the pg pool for backward compatibility
export { pool, query, getClient } from '../config/postgress.js';
export { pool as sequelize } from '../config/postgress.js'; // alias for legacy references
import pool from '../config/postgress.js';
export default pool;
