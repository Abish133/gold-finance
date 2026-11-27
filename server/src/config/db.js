import { AsyncLocalStorage } from 'node:async_hooks';
import mysql from 'mysql2/promise';
import { env } from './env.js';

/**
 * Rehearsal ("dry run"): every query of one request runs on ONE connection inside one transaction
 * that is always rolled back - used to check an entry fully before it goes for manager approval
 * (see middleware/approval.js). withTransaction() becomes a savepoint inside it; anything written
 * after the rollback (fire-and-forget audit / SMS queue) is skipped.
 */
const dry = new AsyncLocalStorage();
export const inDryRun = () => !!dry.getStore();
export const dryRun = async (fn) => {
  const conn = await pool.getConnection();
  const store = { conn, done: false, sp: 0 };
  try {
    await conn.beginTransaction();
    return await dry.run(store, fn);
  } finally {
    store.done = true;
    try { await conn.rollback(); } finally { conn.release(); }
  }
};

export const pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  connectionLimit: env.db.poolSize,
  waitForConnections: true,
  namedPlaceholders: true,
  decimalNumbers: true,
  dateStrings: true,
  timezone: 'local',
  charset: 'utf8mb4',
  enableKeepAlive: true,
});

/** Run a query; returns rows. */
export const query = async (sql, params = {}) => {
  const d = dry.getStore();
  if (d) {
    if (d.done) return [];   // rehearsal over: late writes are dropped
    const [rows] = await d.conn.query(sql, params);
    return rows;
  }
  const [rows] = await pool.query(sql, params);
  return rows;
};

/** Returns first row or null. */
export const queryOne = async (sql, params = {}) => (await query(sql, params))[0] ?? null;

/**
 * Run work inside a transaction. `fn` receives a connection-like object with
 * `query` / `queryOne` helpers bound to the same connection.
 */
export const withTransaction = async (fn) => {
  const d = dry.getStore();
  if (d) {
    // rehearsal: a savepoint on the rehearsal's connection - nothing is ever committed
    const conn = d.conn;
    const sp = `sp_${(d.sp += 1)}`;
    const tx = {
      conn,
      query: async (sql, params = {}) => (await conn.query(sql, params))[0],
      queryOne: async (sql, params = {}) => (await conn.query(sql, params))[0][0] ?? null,
    };
    await conn.query(`SAVEPOINT ${sp}`);
    try {
      const result = await fn(tx);
      await conn.query(`RELEASE SAVEPOINT ${sp}`);
      return result;
    } catch (err) {
      await conn.query(`ROLLBACK TO SAVEPOINT ${sp}`).catch(() => {});
      throw err;
    }
  }
  const conn = await pool.getConnection();
  const tx = {
    conn,
    query: async (sql, params = {}) => (await conn.query(sql, params))[0],
    queryOne: async (sql, params = {}) => (await conn.query(sql, params))[0][0] ?? null,
  };
  try {
    await conn.beginTransaction();
    const result = await fn(tx);
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};

/** Default executor (pool) with the same shape as a transaction object. */
export const db = { query, queryOne };
