const { createPool, migrate } = require("../src/db");

let pool;

beforeAll(async () => {
  const connectionString = global.__DB_CONNECTION_STRING__;
  if (!connectionString) {
    throw new Error(
      "Global connection string not found. Did you run globalSetup?"
    );
  }

  pool = createPool(connectionString);
  await migrate(pool);

  global.__DB_POOL__ = pool; // make pool available to tests
});

afterAll(async () => {
  if (pool) {
    await pool.end();
  }
});
