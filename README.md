# Tro Bro

Tro Bro is a local-first Next.js app that analyzes BTC chart screenshots (MA9/MA21 focus) and returns coaching-oriented trade bias signals (`LONG`, `SHORT`, `NO_TRADE`).

## What this project is built with

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS for styling
- Local SQLite storage via `better-sqlite3`
- Zod for request/response and env validation
- Ollama for local vision/model inference
- Vitest + Testing Library (unit/integration/UI tests)
- Playwright (end-to-end test harness)

## How it is structured

- `app/page.tsx`: main UI (upload form, result card, history panel)
- `app/api/analyze/route.ts`: accepts image + timeframe, runs analysis pipeline
- `app/api/history/route.ts`: returns recent analysis history
- `lib/analysis/*`: interpretation + MA rule engine + trace generation
- `lib/ollama/*`: Ollama API client + prompt builders
- `lib/db/*`: SQLite connection, schema migration, history persistence
- `lib/bootstrap.ts`: runs migrations and 30-day history cleanup on app startup

## Prerequisites

- Node.js 20+
- npm 10+
- Ollama running locally (`http://127.0.0.1:11434`)
- At least one local model available in Ollama

Suggested setup:

```bash
ollama serve
ollama pull deepseek-r1
ollama pull qwen2.5vl:7b
```

## Environment setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Current defaults:

```env
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=deepseek-r1
OLLAMA_FALLBACK_MODEL=qwen2.5vl:7b
DATABASE_URL=./data/trobro.db
```

## Install dependencies

```bash
npm install
```

## Run locally (development)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On boot, the app:

- creates DB tables if missing
- removes analysis results older than 30 days

## Build and run production locally

```bash
npm run build
npm run start
```

## Run tests

Unit + integration + UI tests (Vitest):

```bash
npm run test
```

Target only integration tests:

```bash
npm run test:integration
```

E2E tests (Playwright):

```bash
npx playwright install
npm run test:e2e
```

## API overview

- `POST /api/analyze`
  - form-data: `timeframe` (`1m` | `5m` | `15m`), `screenshot` (image file)
  - returns: `bias`, `confidence`, `ruleTriggers`, `setupSummary`, `riskNote`, `invalidation`, `warnings`
- `GET /api/history?limit=20`
  - returns recent analysis items (default 20, max 100)

## Notes

- This project is for educational coaching only, not financial advice.
- Data is stored locally in `./data/trobro.db`.
