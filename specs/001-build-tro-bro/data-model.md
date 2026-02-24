# Phase 1 Data Model: Tro Bro BTC Chart Coaching

## Entities

## AnalysisRequest

- id: string (ULID/UUID)
- createdAt: datetime (UTC)
- timeframe: enum (`1m`, `5m`, `15m`)
- symbol: string (must be `BTC` in v1)
- imageDigest: string (sha256 of uploaded bytes)
- imageMimeType: string (`image/png`, `image/jpeg`, `image/webp`)
- chartReadable: boolean
- maVisible: boolean

Validation rules:
- Reject unsupported timeframe.
- Reject non-image mime types.
- If `maVisible=false` or `chartReadable=false`, final bias must be `NO_TRADE`.

## AnalysisResult

- id: string
- requestId: string (FK -> AnalysisRequest.id)
- bias: enum (`LONG`, `SHORT`, `NO_TRADE`)
- confidence: integer (0..100)
- ruleTriggers: string[]
- setupSummary: string
- riskNote: string
- invalidation: string
- warnings: string[]
- durationMs: integer
- modelName: string
- createdAt: datetime (UTC)

Validation rules:
- `confidence < 75` forces `bias=NO_TRADE`.
- `LONG/SHORT` allowed only if deterministic rule engine confirms trend conditions.
- `warnings` must include a code/message for low-confidence, unreadable image, or missing MA overlays when applicable.

## RuleTrace

- id: string
- analysisResultId: string (FK -> AnalysisResult.id)
- maRelation: enum (`MA9_ABOVE_MA21`, `MA9_BELOW_MA21`, `OVERLAP_OR_FLAT`, `UNKNOWN`)
- structureSignal: enum (`CONTINUATION`, `CHOPPY`, `REVERSAL_CANDIDATE`, `UNKNOWN`)
- crossoverDetected: boolean
- confidenceSource: object (modelScore, ruleAdjustments, finalScore)
- ruleSteps: array of objects `{ ruleId, passed, reason }`
- rawModelObservations: JSON object (sanitized, no full screenshot payload)

Validation rules:
- Must store triggered and failed rule steps for auditability.
- Must not contain raw image binary.

## SessionHistoryItem (View Model)

- id: string (AnalysisResult.id)
- createdAt: datetime
- bias: enum (`LONG`, `SHORT`, `NO_TRADE`)
- confidence: integer (0..100)
- setupSummary: string
- warnings: string[]

Retention:
- Keep only last 30 days of records (rolling cleanup job on write/startup).

## Persistence Tables (SQLite)

## `analysis_requests`
- `id` TEXT PRIMARY KEY
- `created_at` TEXT NOT NULL
- `timeframe` TEXT NOT NULL
- `symbol` TEXT NOT NULL
- `image_digest` TEXT NOT NULL
- `image_mime_type` TEXT NOT NULL
- `chart_readable` INTEGER NOT NULL
- `ma_visible` INTEGER NOT NULL

## `analysis_results`
- `id` TEXT PRIMARY KEY
- `request_id` TEXT NOT NULL REFERENCES `analysis_requests`(`id`) ON DELETE CASCADE
- `bias` TEXT NOT NULL
- `confidence` INTEGER NOT NULL
- `rule_triggers` TEXT NOT NULL
- `setup_summary` TEXT NOT NULL
- `risk_note` TEXT NOT NULL
- `invalidation` TEXT NOT NULL
- `warnings` TEXT NOT NULL
- `duration_ms` INTEGER NOT NULL
- `model_name` TEXT NOT NULL
- `created_at` TEXT NOT NULL

## `rule_traces`
- `id` TEXT PRIMARY KEY
- `analysis_result_id` TEXT NOT NULL REFERENCES `analysis_results`(`id`) ON DELETE CASCADE
- `trace_json` TEXT NOT NULL
- `created_at` TEXT NOT NULL

## Derived Constraints

- The API response shape must conform to `contracts/analyze.openapi.yaml`.
- History endpoint returns only `SessionHistoryItem` fields by default (trace is detail-level only).
