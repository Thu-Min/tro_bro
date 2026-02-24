# Quickstart: Tro Bro (Local Development)

## Prerequisites

- Node.js 20+
- npm 10+
- Ollama running locally at `http://127.0.0.1:11434`
- Models available locally:
- Primary: `deepseek-r1`
- Fallback: `qwen2.5vl:7b`

## Setup

```bash
npm install
```

Create `.env.local`:

```bash
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=deepseek-r1
OLLAMA_FALLBACK_MODEL=qwen2.5vl:7b
DATABASE_URL=./data/trobro.db
```

## Run App

```bash
npm run dev
```

Open `http://localhost:3000`.

## Run Tests

```bash
npm run test
npm run test:integration
npm run test:e2e
```

## Critical Manual Check

1. Upload BTC screenshot with visible MA9/MA21 on `1m`, `5m`, or `15m`.
2. Submit analysis.
3. Verify result includes `bias`, `confidence`, `ruleTriggers`, `setupSummary`, `riskNote`, `invalidation`, `warnings`.
4. Upload unreadable image and confirm conservative `NO_TRADE` behavior.
5. Stop Ollama and confirm model-unavailable error handling is explicit.

## Notes

- v1 is educational coaching only; no trade execution.
- History is local SQLite with rolling 30-day retention.
