# Todo API with Integration Tests

A simple Todo REST API built with Node.js and PostgreSQL, with fully automated integration tests using **Testcontainers** and **Jest**.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Running the App](#running-the-app)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Workflow](#workflow)
- [Notes](#notes)
- [License](#license)

---

## Features

- CRUD operations for todos
- Mark todos as done
- Integration tests against a real PostgreSQL instance via Testcontainers
- Automatic database setup and teardown for tests

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- `pg` (node-postgres)
- Jest for testing
- Supertest for HTTP integration tests
- Testcontainers for isolated database testing

---

## Environment Variables

For **local development**, create a `.env` file in the root of your project:

```env
DATABASE_URL=postgres://user:password@localhost:5432/todos
PORT=3000
```

## Environment Variables

- **DATABASE_URL**: Connection string for PostgreSQL (used by the app and migrations)
- **PORT**: Port on which the Express server will listen

> For tests, Testcontainers automatically spins up a PostgreSQL container, so you do not need to set `DATABASE_URL`.

## Getting Started

### Prerequisites

- Node.js >= 20
- npm
- Docker (required for running tests with Testcontainers)

### Installation

```bash
git clone <repository-url>
cd <project-folder>
npm install
```

## Running the App

```bash
npm start
```

The server will start on the port defined in `.env` (default 3000).

### API Endpoints

| Method | Endpoint        | Description       |
| ------ | --------------- | ----------------- |
| POST   | /todos          | Create a new todo |
| GET    | /todos          | List all todos    |
| PATCH  | /todos/:id/done | Mark todo as done |

## Running Tests

The project uses Jest with Testcontainers for integration tests.

```bash
npm test
```

### How It Works

- `globalSetup.js` starts a PostgreSQL container once before all tests.
- `setupTestDb.js` creates a pool and migrates the database before tests run.
- Each test truncates the `todos` table to start with a clean state.
- `globalTeardown.js` stops the PostgreSQL container after all tests.

**Note:** Docker must be running before executing tests. The tests do not affect your local database.

## Project Structure

```

├── src
│   ├── app.js           # Express app
│   ├── db.js            # Database pool & migrations
│   └── server.js
├── tests
│   ├── globalSetup.js    # Starts Postgres container once
│   ├── globalTeardown.js # Stops Postgres container
│   ├── setupTestDb.js    # Creates pool & migrates DB before tests
│   └── todos.int.test.js # Integration tests
├── .env                 # Local environment variables
├── .gitignore
├── package.json
├── jest.config.js
└── README.md
```

## Workflow

```
┌───────────────────────────────┐
│ Jest starts test run           │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ globalSetup.js                │
│ - Starts Postgres container   │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ setupTestDb.js                 │
│ - Creates DB pool              │
│ - Runs migrations              │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ Integration tests run          │
│ - Truncate table before each   │
│ - Use pool & app for requests  │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│ globalTeardown.js             │
│ - Stops Postgres container    │
└───────────────────────────────┘

```

## Notes

- Docker is required for running integration tests with Testcontainers.
- The Postgres container is started once for all tests, improving performance.
- Integration tests are fully isolated and do not touch your local database.
- Ensure your Docker daemon is running before running tests.
- The database is automatically truncated between tests to ensure a clean state.

## License

This project is licensed under the MIT License.
