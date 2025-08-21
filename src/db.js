const { Pool } = require("pg");

function createPool(connectionString) {
  return new Pool({ connectionString });
}

async function migrate(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos(
      id SERIAL PRIMARY KEY,
      task TEXT NOT NULL,
      done BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

module.exports = { createPool, migrate };
