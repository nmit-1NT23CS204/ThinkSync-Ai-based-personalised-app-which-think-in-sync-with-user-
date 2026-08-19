/**
 * models.js — Raw PostgreSQL query helpers (replaces Sequelize ORM)
 *
 * Each "model" exposes: findOne, findAll, findByPk, create, update, destroy,
 * count, findOrCreate — matching the original Sequelize API surface so that
 * route modules need minimal changes.
 *
 * JSON columns in PostgreSQL are stored as JSONB and returned as JS objects
 * automatically by the pg driver.
 *
 * camelCase ↔ snake_case mapping is handled in each helper.
 */

import { query } from '../config/postgress.js';
import { v4 as uuidv4 } from 'uuid';

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

/** Map snake_case db row to camelCase JS object */
function toCamel(row) {
  if (!row) return null;
  const result = {};
  for (const key of Object.keys(row)) {
    const camel = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
    result[camel] = row[key];
  }
  return result;
}

/** Convert camelCase key to snake_case */
function toSnake(str) {
  return str.replace(/([A-Z])/g, '_$1').toLowerCase();
}

/** Build a SET clause for UPDATE: { field: value, ... } → "field = $1, ..." */
function buildSetClause(data, startIndex = 1) {
  const keys = Object.keys(data);
  const clause = keys.map((k, i) => `${toSnake(k)} = $${i + startIndex}`).join(', ');
  const values = keys.map(k => data[k]);
  return { clause, values };
}

// ─────────────────────────────────────────────────────────────
// USER MODEL
// ─────────────────────────────────────────────────────────────
export const User = {
  /** findOne({ where: { email }, include: [Profile] }) */
  async findOne({ where = {}, include = [] } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return null;

    const whereStr = conditions.map(([k, v], i) => `u.${toSnake(k)} = $${i + 1}`).join(' AND ');
    const values = conditions.map(([, v]) => v);

    const { rows } = await query(
      `SELECT u.* FROM users u WHERE ${whereStr} LIMIT 1`,
      values
    );
    if (!rows[0]) return null;

    const user = toCamel(rows[0]);

    // Eager-load Profile if requested
    if (include.some(m => m === Profile || (m && m.name === 'Profile'))) {
      const prof = await Profile.findOne({ where: { userId: user.id } });
      user.Profile = prof;
    }

    user.save = () => User._save(user);
    return user;
  },

  async findByPk(id, { include = [] } = {}) {
    if (!id) return null;
    const { rows } = await query(`SELECT * FROM users WHERE id = $1 LIMIT 1`, [id]);
    if (!rows[0]) return null;

    const user = toCamel(rows[0]);

    if (include.some(m => m === Profile || (m && m.name === 'Profile'))) {
      const prof = await Profile.findOne({ where: { userId: user.id } });
      user.Profile = prof;
    }

    user.save = () => User._save(user);
    return user;
  },

  async create(data) {
    const id = data.id || uuidv4();
    const { rows } = await query(
      `INSERT INTO users (id, username, email, password, is_anonymous)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [id, data.username || null, data.email || null, data.password || null, data.isAnonymous ?? false]
    );
    const user = toCamel(rows[0]);
    user.save = () => User._save(user);
    return user;
  },

  async _save(user) {
    const { rows } = await query(
      `UPDATE users SET username=$1, email=$2, password=$3, is_anonymous=$4
       WHERE id=$5 RETURNING *`,
      [user.username, user.email, user.password, user.isAnonymous, user.id]
    );
    return toCamel(rows[0]);
  }
};

// ─────────────────────────────────────────────────────────────
// PROFILE MODEL
// ─────────────────────────────────────────────────────────────
export const Profile = {
  async findOne({ where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return null;
    const whereStr = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`).join(' AND ');
    const values = conditions.map(([, v]) => v);
    const { rows } = await query(`SELECT * FROM profiles WHERE ${whereStr} LIMIT 1`, values);
    if (!rows[0]) return null;
    const profile = toCamel(rows[0]);
    profile.save = () => Profile._save(profile);
    return profile;
  },

  async create(data) {
    const id = uuidv4();
    const { rows } = await query(
      `INSERT INTO profiles
         (id, user_id, age_group, location, language, timezone,
          time_preferences, device_preferences, interaction_style,
          interests, engagement_level, privacy_level, data_sharing)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
       RETURNING *`,
      [
        id,
        data.userId,
        data.ageGroup || '26-35',
        data.location || 'Bengaluru, India',
        data.language || 'en-US',
        data.timezone || 'Asia/Kolkata',
        JSON.stringify(data.timePreferences || { mostActive: ['evening'] }),
        JSON.stringify(data.devicePreferences || { primary: 'mobile' }),
        JSON.stringify(data.interactionStyle || { pace: 'moderate', explorationLevel: 0.5, feedbackFrequency: 'medium' }),
        JSON.stringify(data.interests || { entertainment: [], education: [], shopping: [] }),
        JSON.stringify(data.engagementLevel || { overall: 0.5, byDomain: { entertainment: 0.5, education: 0.5, ecommerce: 0.5 } }),
        data.privacyLevel || 'medium',
        JSON.stringify(data.dataSharing || { crossDomain: true, analytics: true, thirdParty: false })
      ]
    );
    const profile = toCamel(rows[0]);
    profile.save = () => Profile._save(profile);
    return profile;
  },

  async _save(profile) {
    const { rows } = await query(
      `UPDATE profiles SET
         age_group=$1, location=$2, language=$3, timezone=$4,
         time_preferences=$5, device_preferences=$6, interaction_style=$7,
         interests=$8, engagement_level=$9, privacy_level=$10, data_sharing=$11
       WHERE id=$12 RETURNING *`,
      [
        profile.ageGroup,
        profile.location,
        profile.language,
        profile.timezone,
        JSON.stringify(profile.timePreferences),
        JSON.stringify(profile.devicePreferences),
        JSON.stringify(profile.interactionStyle),
        JSON.stringify(profile.interests),
        JSON.stringify(profile.engagementLevel),
        profile.privacyLevel,
        JSON.stringify(profile.dataSharing),
        profile.id
      ]
    );
    return toCamel(rows[0]);
  }
};

// ─────────────────────────────────────────────────────────────
// ITEM MODEL
// ─────────────────────────────────────────────────────────────
export const Item = {
  async findAll({ where = {}, limit } = {}) {
    const conditions = Object.entries(where);
    let sql = `SELECT * FROM items`;
    const values = [];

    if (conditions.length) {
      // Support arrays for IN queries (e.g. category: ['A', 'B'])
      const parts = [];
      let idx = 1;
      for (const [k, v] of conditions) {
        if (Array.isArray(v)) {
          const placeholders = v.map(() => `$${idx++}`).join(', ');
          parts.push(`${toSnake(k)} IN (${placeholders})`);
          values.push(...v);
        } else {
          parts.push(`${toSnake(k)} = $${idx++}`);
          values.push(v);
        }
      }
      sql += ` WHERE ${parts.join(' AND ')}`;
    }

    sql += ` ORDER BY created_at ASC`;
    if (limit) sql += ` LIMIT ${parseInt(limit)}`;

    const { rows } = await query(sql, values);
    return rows.map(r => ({ ...toCamel(r), toJSON() { return { ...this }; } }));
  },

  async findOne({ where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return null;
    const parts = [];
    let idx = 1;
    const values = [];
    for (const [k, v] of conditions) {
      parts.push(`${toSnake(k)} = $${idx++}`);
      values.push(v);
    }
    const { rows } = await query(
      `SELECT * FROM items WHERE ${parts.join(' AND ')} LIMIT 1`,
      values
    );
    if (!rows[0]) return null;
    return { ...toCamel(rows[0]), toJSON() { return { ...this }; } };
  },

  async findByPk(id) {
    if (!id) return null;
    const { rows } = await query(`SELECT * FROM items WHERE id = $1 LIMIT 1`, [id]);
    if (!rows[0]) return null;
    return { ...toCamel(rows[0]), toJSON() { return { ...this }; } };
  },

  async create(data) {
    const { rows } = await query(
      `INSERT INTO items (id, title, type, category, genres, description, image_url, price, metadata)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [
        data.id,
        data.title,
        data.type,
        data.category,
        JSON.stringify(data.genres || []),
        data.description || '',
        data.imageUrl || '',
        data.price ?? null,
        JSON.stringify(data.metadata || {})
      ]
    );
    return { ...toCamel(rows[0]), toJSON() { return { ...this }; } };
  }
};

// ─────────────────────────────────────────────────────────────
// INTERACTION MODEL
// ─────────────────────────────────────────────────────────────
export const Interaction = {
  async findAll({ where = {}, limit, order } = {}) {
    const conditions = Object.entries(where);
    let sql = `SELECT * FROM interactions`;
    const values = [];

    if (conditions.length) {
      const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
      values.push(...conditions.map(([, v]) => v));
      sql += ` WHERE ${parts.join(' AND ')}`;
    }

    // Default order: newest first
    sql += ` ORDER BY created_at DESC`;
    if (limit) sql += ` LIMIT ${parseInt(limit)}`;

    const { rows } = await query(sql, values);
    return rows.map(toCamel);
  },

  async create(data) {
    const id = uuidv4();
    const { rows } = await query(
      `INSERT INTO interactions (id, user_id, item_id, domain, type, value, context)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [
        id,
        data.userId,
        data.itemId || null,
        data.domain,
        data.type,
        data.value ? JSON.stringify(data.value) : null,
        JSON.stringify(data.context || {})
      ]
    );
    return toCamel(rows[0]);
  },

  async destroy({ where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return 0;
    const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
    const values = conditions.map(([, v]) => v);
    const { rowCount } = await query(
      `DELETE FROM interactions WHERE ${parts.join(' AND ')}`,
      values
    );
    return rowCount;
  },

  async count({ where = {} } = {}) {
    const conditions = Object.entries(where);
    let sql = `SELECT COUNT(*) FROM interactions`;
    const values = [];
    if (conditions.length) {
      const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
      values.push(...conditions.map(([, v]) => v));
      sql += ` WHERE ${parts.join(' AND ')}`;
    }
    const { rows } = await query(sql, values);
    return parseInt(rows[0].count, 10);
  }
};

// ─────────────────────────────────────────────────────────────
// ENROLLMENT MODEL
// ─────────────────────────────────────────────────────────────
export const Enrollment = {
  async findOne({ where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return null;
    const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
    const values = conditions.map(([, v]) => v);
    const { rows } = await query(
      `SELECT * FROM enrollments WHERE ${parts.join(' AND ')} LIMIT 1`,
      values
    );
    if (!rows[0]) return null;
    const e = toCamel(rows[0]);
    e.save = () => Enrollment._save(e);
    return e;
  },

  async findAll({ where = {} } = {}) {
    const conditions = Object.entries(where);
    let sql = `SELECT * FROM enrollments`;
    const values = [];
    if (conditions.length) {
      const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
      values.push(...conditions.map(([, v]) => v));
      sql += ` WHERE ${parts.join(' AND ')}`;
    }
    const { rows } = await query(sql, values);
    return rows.map(r => {
      const e = toCamel(r);
      e.save = () => Enrollment._save(e);
      return e;
    });
  },

  async create(data) {
    const id = uuidv4();
    const { rows } = await query(
      `INSERT INTO enrollments (id, user_id, course_id, progress, current_lesson, streak, last_active)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [id, data.userId, data.courseId, data.progress ?? 0, data.currentLesson || '', data.streak ?? 0, data.lastActive || new Date()]
    );
    const e = toCamel(rows[0]);
    e.save = () => Enrollment._save(e);
    return e;
  },

  async update(data, { where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return [0];
    const { clause, values: setVals } = buildSetClause(data);
    const whereVals = conditions.map(([, v]) => v);
    const whereStr = conditions.map(([k, v], i) => `${toSnake(k)} = $${setVals.length + i + 1}`).join(' AND ');
    const { rowCount } = await query(
      `UPDATE enrollments SET ${clause} WHERE ${whereStr}`,
      [...setVals, ...whereVals]
    );
    return [rowCount];
  },

  async _save(enrollment) {
    const { rows } = await query(
      `UPDATE enrollments SET progress=$1, current_lesson=$2, streak=$3, last_active=$4
       WHERE id=$5 RETURNING *`,
      [enrollment.progress, enrollment.currentLesson, enrollment.streak, enrollment.lastActive, enrollment.id]
    );
    return toCamel(rows[0]);
  }
};

// ─────────────────────────────────────────────────────────────
// CART MODEL
// ─────────────────────────────────────────────────────────────
export const Cart = {
  async findOrCreate({ where = {}, defaults = {} } = {}) {
    const conditions = Object.entries(where);
    const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
    const values = conditions.map(([, v]) => v);

    const { rows } = await query(
      `SELECT * FROM carts WHERE ${parts.join(' AND ')} LIMIT 1`,
      values
    );

    if (rows[0]) {
      const cart = toCamel(rows[0]);
      cart.save = () => Cart._save(cart);
      return [cart, false];
    }

    const id = uuidv4();
    const userId = where.userId;
    const { rows: newRows } = await query(
      `INSERT INTO carts (id, user_id, items) VALUES ($1,$2,$3) RETURNING *`,
      [id, userId, JSON.stringify(defaults.items || [])]
    );
    const cart = toCamel(newRows[0]);
    cart.save = () => Cart._save(cart);
    return [cart, true];
  },

  async findOne({ where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return null;
    const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
    const values = conditions.map(([, v]) => v);
    const { rows } = await query(
      `SELECT * FROM carts WHERE ${parts.join(' AND ')} LIMIT 1`,
      values
    );
    if (!rows[0]) return null;
    const cart = toCamel(rows[0]);
    cart.save = () => Cart._save(cart);
    return cart;
  },

  async _save(cart) {
    const { rows } = await query(
      `UPDATE carts SET items=$1 WHERE id=$2 RETURNING *`,
      [JSON.stringify(cart.items || []), cart.id]
    );
    return toCamel(rows[0]);
  }
};

// ─────────────────────────────────────────────────────────────
// PURCHASE MODEL
// ─────────────────────────────────────────────────────────────
export const Purchase = {
  async create(data) {
    const id = uuidv4();
    const { rows } = await query(
      `INSERT INTO purchases (id, user_id, items, total, payment_method)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [id, data.userId, JSON.stringify(data.items || []), data.total, data.paymentMethod || 'credit_card']
    );
    return toCamel(rows[0]);
  },

  async findAll({ where = {}, order } = {}) {
    const conditions = Object.entries(where);
    let sql = `SELECT * FROM purchases`;
    const values = [];
    if (conditions.length) {
      const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
      values.push(...conditions.map(([, v]) => v));
      sql += ` WHERE ${parts.join(' AND ')}`;
    }
    sql += ` ORDER BY created_at DESC`;
    const { rows } = await query(sql, values);
    return rows.map(toCamel);
  }
};

// ─────────────────────────────────────────────────────────────
// NOTIFICATION MODEL
// ─────────────────────────────────────────────────────────────
export const Notification = {
  async findAll({ where = {}, order } = {}) {
    const conditions = Object.entries(where);
    let sql = `SELECT * FROM notifications`;
    const values = [];
    if (conditions.length) {
      const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
      values.push(...conditions.map(([, v]) => v));
      sql += ` WHERE ${parts.join(' AND ')}`;
    }
    sql += ` ORDER BY created_at DESC`;
    const { rows } = await query(sql, values);
    return rows.map(r => {
      const n = toCamel(r);
      n.save = () => Notification._save(n);
      return n;
    });
  },

  async findOne({ where = {} } = {}) {
    const conditions = Object.entries(where);
    if (!conditions.length) return null;
    const parts = conditions.map(([k, v], i) => `${toSnake(k)} = $${i + 1}`);
    const values = conditions.map(([, v]) => v);
    const { rows } = await query(
      `SELECT * FROM notifications WHERE ${parts.join(' AND ')} LIMIT 1`,
      values
    );
    if (!rows[0]) return null;
    const n = toCamel(rows[0]);
    n.save = () => Notification._save(n);
    return n;
  },

  async create(data) {
    const id = uuidv4();
    const { rows } = await query(
      `INSERT INTO notifications (id, user_id, title, message, type, is_read)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [id, data.userId, data.title, data.message, data.type, data.isRead ?? false]
    );
    const n = toCamel(rows[0]);
    n.save = () => Notification._save(n);
    return n;
  },

  async _save(notification) {
    const { rows } = await query(
      `UPDATE notifications SET is_read=$1 WHERE id=$2 RETURNING *`,
      [notification.isRead, notification.id]
    );
    return toCamel(rows[0]);
  }
};

// ─────────────────────────────────────────────────────────────
// AB TEST ASSIGNMENT (stored in Redis — see analytics module)
// PRIVACY BUDGET    (stored in Redis — see privacy middleware)
// These are not SQL models; their Redis logic lives in the
// relevant modules/middleware directly.
// ─────────────────────────────────────────────────────────────

export default {
  User,
  Profile,
  Item,
  Interaction,
  Enrollment,
  Cart,
  Purchase,
  Notification
};
