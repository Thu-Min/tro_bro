Create the technical plan for this stack:

- Frontend: Next.js (App Router) + TypeScript + Tailwind CSS.
- Backend/API: Next.js route handlers (same repo) for v1.
- Model runtime: local Ollama HTTP API at http://127.0.0.1:11434.
- Default model: DeepSeek-R1 (fallback configurable qwen2.5vl:7b).
- Storage: local SQLite for lightweight analysis history.
- Validation: Zod for request/response schema validation.
- Testing: Vitest + React Testing Library + Playwright (critical flow only).

Plan requirements:

- Keep architecture simple and local-first.
- Separate deterministic MA9/MA21 rule engine from model interpretation layer.
- Define contract for analysis response JSON:
  - bias: LONG | SHORT | NO_TRADE
  - confidence: 0-100
  - ruleTriggers: string[]
  - setupSummary: string
  - riskNote: string
  - invalidation: string
  - warnings: string[]
- Include explicit failure handling for:
  - model unavailable
  - unreadable screenshot
  - low-confidence analysis
- Include observability basics (timing, model errors, validation failures).
- Keep project deployable locally without cloud services.
