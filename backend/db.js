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
  maxIdle: 10,
  idleTimeout: 60000,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// Helper for queries
async function query(sql, params = []) {
  const safeParams = params.map(p => (p === undefined ? null : p));
  const [results] = await pool.execute(sql, safeParams);
  return results;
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
