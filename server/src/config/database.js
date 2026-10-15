const { Pool, types } = require('pg');
require('dotenv').config();

// Parse PostgreSQL NUMERIC/DECIMAL (OID 1700) as float instead of string
types.setTypeParser(1700, (val) => (val === null ? null : parseFloat(val)));

// Parse PostgreSQL BIGINT (OID 20) as integer
types.setTypeParser(20, (val) => (val === null ? null : parseInt(val, 10)));

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'itshop',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client pool', err);
});

/**
 * Execute a query with parameters using the pool
 * @param {string} text - SQL query text
 * @param {Array} params - Query parameters for parameterized execution
 * @returns {Promise<import('pg').QueryResult>}
 */
const query = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  if (process.env.NODE_ENV === 'development') {
    // Debug log in development if needed
  }
  return res;
};

/**
 * Acquire a client from pool for transactions
 * @returns {Promise<import('pg').PoolClient>}
 */
const getClient = async () => {
  return await pool.connect();
};

/**
 * Run operations within a database transaction
 * @param {Function} callback - Function receiving (client) to execute within transaction
 * @returns {Promise<any>}
 */
const transaction = async (callback) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

module.exports = {
  pool,
  query,
  getClient,
  transaction,
};
