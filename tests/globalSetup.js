const { GenericContainer, Wait } = require("testcontainers");

module.exports = async () => {
  console.log("Starting Postgres container for tests...");

  const container = await new GenericContainer("postgres:16")
    .withEnvironment({
      POSTGRES_USER: "test",
      POSTGRES_PASSWORD: "test",
      POSTGRES_DB: "testdb",
    })
    .withExposedPorts(5432)
    .withHealthCheck({
      test: ["CMD-SHELL", "pg_isready -U test"],
      interval: 1000,
      timeout: 1000,
      retries: 10,
      startPeriod: 0,
    })
    .start();

  const host = container.getHost();
  const port = container.getMappedPort(5432);
  const connectionString = `postgres://test:test@${host}:${port}/testdb`;

  // Save info to global so tests can access it
  global.__POSTGRES_CONTAINER__ = container;
  global.__DB_CONNECTION_STRING__ = connectionString;

  console.log("Postgres container is ready at:", connectionString);
};
