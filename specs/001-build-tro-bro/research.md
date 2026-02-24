# Phase 0 Research: Tro Bro BTC Chart Coaching

## Decision Log

## D-001: Local-first inference runtime

- Decision: Use Ollama HTTP API at `http://127.0.0.1:11434` for all chart-image inference.
- Rationale: Satisfies constitution privacy requirement and keeps project cloud-independent.
- Alternatives considered:
- Cloud vision API: rejected due to privacy/default-local requirement.
- Embedded model runtime in app process: rejected for setup complexity in v1.

## D-002: Two-layer analysis architecture

- Decision: Split analysis into:
- Interpretation layer (model extracts structured chart observations).
- Deterministic rule engine (MA9/MA21 rules decide final bias).
- Rationale: Enforces "rule engine before AI narrative" and improves reproducibility.
- Alternatives considered:
- Pure model output decisioning: rejected because it can override deterministic rules.

## D-003: Confidence representation

- Decision: API returns `confidence` as integer `0-100`; directional output allowed only at `>= 75`.
- Rationale: Matches requested response contract and preserves clarified conservative threshold (`0.75` equivalent).
- Alternatives considered:
- Float `0-1`: rejected because contract in plan prompt explicitly requires `0-100`.

## D-004: Failure handling policy

- Decision:
- Model unavailable -> return `503` with actionable message and warning code.
- Unreadable screenshot or missing MA overlays -> return successful analysis with `bias=NO_TRADE` plus warnings.
- Low confidence (`< 75`) -> return successful analysis with `bias=NO_TRADE`.
- Rationale: Keeps UX stable while staying conservative and explicit.

## D-005: Local persistence scope

- Decision: Store minimal analysis metadata and trace in local SQLite with 30-day rolling retention.
- Rationale: Meets auditability while minimizing data retention risk.

## D-006: Testing strategy

- Decision:
- Unit tests for MA rule engine (deterministic fixtures first).
- Integration tests for analyze route with model stubs and screenshot fixtures.
- Playwright for one critical end-to-end flow (upload -> analyze -> result).
- Rationale: Aligns with constitution and keeps v1 test suite lightweight.

## D-007: Observability baseline

- Decision: Log per-analysis timing, model request errors, and schema-validation failures using structured logs.
- Rationale: Needed for debugging and performance checks without cloud dependencies.

## Open Questions

- None blocking for planning. Any model prompt refinements should preserve deterministic rule precedence and response contract stability.
