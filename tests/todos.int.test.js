const request = require("supertest");
const { createApp } = require("../src/app");

let pool;
let app;

beforeAll(() => {
  pool = global.__DB_POOL__;
  if (!pool) throw new Error("Database pool not initialized");

  app = createApp(pool);
});

beforeEach(async () => {
  await pool.query("TRUNCATE TABLE todos RESTART IDENTITY");
});

test("creates and lists todos", async () => {
  const create1 = await request(app)
    .post("/todos")
    .send({ task: "learn testcontainers" });
  expect(create1.status).toBe(201);

  const create2 = await request(app)
    .post("/todos")
    .send({ task: "write integration tests" });
  expect(create2.status).toBe(201);

  const list = await request(app).get("/todos");
  expect(list.status).toBe(200);
  expect(list.body).toHaveLength(2);
  expect(list.body.map((t) => t.task)).toEqual([
    "learn testcontainers",
    "write integration tests",
  ]);
});

test("marks a todo as done", async () => {
  const { body: created } = await request(app)
    .post("/todos")
    .send({ task: "flip the switch" });

  const done = await request(app).patch(`/todos/${created.id}/done`);
  expect(done.status).toBe(200);
  expect(done.body.done).toBe(true);
});
