const express = require("express");

// dependency-inject the db pool so tests can supply their own
function createApp(pool) {
  const app = express();
  app.use(express.json());

  app.post("/todos", async (req, res, next) => {
    try {
      const { task } = req.body;
      if (!task) return res.status(400).json({ error: "task is required" });
      const { rows } = await pool.query(
        "INSERT INTO todos (task) VALUES ($1) RETURNING *",
        [task]
      );
      res.status(201).json(rows[0]);
    } catch (e) {
      next(e);
    }
  });

  app.get("/todos", async (_req, res, next) => {
    try {
      const { rows } = await pool.query("SELECT * FROM todos ORDER BY id ASC");
      res.json(rows);
    } catch (e) {
      next(e);
    }
  });

  app.patch("/todos/:id/done", async (req, res, next) => {
    try {
      const { id } = req.params;
      const { rows } = await pool.query(
        "UPDATE todos SET done = TRUE WHERE id = $1 RETURNING *",
        [id]
      );
      if (!rows[0]) return res.sendStatus(404);
      res.json(rows[0]);
    } catch (e) {
      next(e);
    }
  });

  // minimal error handler so failed queries show up clearly
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: "internal server error" });
  });

  return app;
}

module.exports = { createApp };
