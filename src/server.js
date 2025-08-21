const { createPool, migrate } = require("./db");
const { createApp } = require("./app");

(async () => {
  const {
    DATABASE_URL = "postgres://test:test@localhost:5432/testdb",
    PORT = 3000,
  } = process.env;
  const pool = createPool(DATABASE_URL);
  await migrate(pool);
  const app = createApp(pool);
  app.listen(PORT, () => console.log(`listening on http://localhost:${PORT}`));
})();
