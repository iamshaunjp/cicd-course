# Quotes API

A small Express and TypeScript API for the beginner CI/CD course on netninja.dev. 

## Getting started

Use Node.js 24 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:4000/api/quotes in a browser.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Welcome message |
| GET | `/api/quotes` | All quotes |
| GET | `/api/quotes?category=coding` | Filter by category |
| GET | `/api/quotes/1` | Single quote by ID (404 if absent) |

The data lives in memory in `src/quotes.ts`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run TypeScript with auto-reload |
| `npm run lint` | Check code with ESLint |
| `npm run typecheck` | Check source and test types without emitting files |
| `npm test` | Run unit and API integration tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run build` | Compile application source into `dist/` |
| `npm start` | Run compiled JavaScript (build first) |

Run all checks locally:

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Stop the dev server before running `npm start` on the same port.

`src/app.ts` exports the Express app without listening on a port, so Supertest can test it directly. `src/server.ts` starts the server. Local imports use `.js` extensions so that compiled ESM works directly in Node. The typecheck includes tests; the build compiles only application source and also checks its types.

The server reads `PORT` if provided by the host, defaulting to 4000 locally. Other configuration, secrets, health checks, GitHub workflows and Docker files are intentionally left for later lessons.

## Starter package note

The dependency registry was unavailable when this starter was assembled, so the lockfile is not included and the npm scripts have not been executed. Generate the lockfile and verify the scripts locally before publishing the starter repository.
