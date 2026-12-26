# Chirpy

Chirpy is a small social app backend for creating and reading short posts (“chirps”). It includes user accounts, token-based authentication, and PostgreSQL storage.

It’s a straightforward starting point for learning how a TypeScript API handles users, posts, authentication, and database migrations.

## Run locally

You’ll need Node.js and a PostgreSQL database.

```sh
npm install
```

Create a `.env` file in the project root:

```env
PORT=8080
PLATFORM=dev
DB_URL=postgres://USER:PASSWORD@localhost:5432/chirpy
SECRET=replace-with-a-secret
POLKA_KEY=replace-with-a-webhook-key
```

Set `DB_URL` to your PostgreSQL connection string, then start the server:

```sh
npm run dev
```

The API runs at `http://localhost:8080`. Database migrations run automatically at startup.
