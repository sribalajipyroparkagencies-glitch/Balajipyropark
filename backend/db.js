const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'srv1401.hstgr.io',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER || 'u431919620_balajiagencies',
  password: process.env.DB_PASSWORD || 'Balajiagencies@10',
  database: process.env.DB_NAME || 'u431919620_balajiagencies',
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 5,
  idleTimeout: 30000,
  queueLimit: 0,
  connectTimeout: 20000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// Helper for queries with transient connection retry
async function query(sql, params = [], retries = 1) {
  const safeParams = params.map(p => (p === undefined ? null : p));
  try {
    const [results] = await pool.execute(sql, safeParams);
    return results;
  } catch (err) {
    const transientCodes = ['ETIMEDOUT', 'ECONNRESET', 'PROTOCOL_CONNECTION_LOST', 'ECONNREFUSED'];
    if (retries > 0 && transientCodes.includes(err.code)) {
      console.warn(`[MySQL] Transient error (${err.code}), retrying query...`);
      return query(sql, safeParams, retries - 1);
    }
    throw err;
  }
}

// Test connection on startup
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('[MySQL] Connected to Hostinger database successfully!');
    conn.release();
  } catch (err) {
    console.error('[MySQL] Database connection error:', err.message);
  }
})();

module.exports = {
  pool,
  query
};
