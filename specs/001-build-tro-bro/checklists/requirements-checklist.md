# Requirements Quality Checklist: Tro Bro BTC Chart Coaching

**Purpose**: Release-gate checklist for PR reviewers to verify requirement completeness and quality before merge.  
**Created**: 2026-02-24  
**Feature**: `/specs/001-build-tro-bro/spec.md`

## Review Instructions

- Mark each item `[x]` only when objective evidence is present in code/tests/docs.
- Do not merge if any blocking item remains unchecked.
- Capture evidence inline (test names, file paths, screenshots, logs) next to each checked item.

## A. Trading Safety Language and Non-Advisory Boundaries

- [ ] CHK001 Blocking: UI and API outputs include explicit educational disclaimer and "user decides execution" language (FR-008, FR-017).
- [ ] CHK002 Blocking: No auto-trading or broker execution code paths/endpoints are present (FR-009).
- [ ] CHK003 Blocking: `riskNote` is always returned in analysis response payload (FR-007, contract schema).
- [ ] CHK004 Blocking: No copy implies guaranteed outcomes or direct financial advice (UI/result text reviewed).
- [ ] CHK005 Required: Warning language is present for `NO_TRADE` cases and directionally uncertain setups (US2 acceptance criteria).

## B. MA9/MA21 Rule Clarity and Measurability

- [ ] CHK006 Blocking: Deterministic MA rule engine is implemented as authoritative decision layer separate from model interpretation (FR-003; architecture in plan.md).
- [ ] CHK007 Blocking: Directional output is hard-gated by confidence `>= 75` (`0.75`) and enforced in logic/tests (CL-003, FR-015, SC-006).
- [ ] CHK008 Blocking: Sideways/overlap MA behavior defaults to `NO_TRADE` and is tested (CL-004, FR-016).
- [ ] CHK009 Required: Supported timeframe scope (`1m`, `5m`, `15m`) is validated and enforced (CL-001, FR-013).
- [ ] CHK010 Required: Rule trigger reporting (`ruleTriggers`) is populated and traceable to MA rule decisions (FR-014, contract schema).
- [ ] CHK011 Required: Crossover handling is explicitly defined and covered by fixtures/tests (FR-005, SC-001).

## C. No Trade Completeness

- [ ] CHK012 Blocking: Missing/hidden MA overlays produce `NO_TRADE / Need Clear Chart` with clear reason (CL-002, FR-006, SC-007).
- [ ] CHK013 Blocking: Unreadable/low-quality screenshots produce conservative `NO_TRADE` behavior with warning details (Edge Cases, FR-006).
- [ ] CHK014 Blocking: Low-confidence analyses (`<75`) never return `LONG`/`SHORT` (FR-015, SC-005, SC-006).
- [ ] CHK015 Required: Conflicting/ambiguous MA relationship path is explicitly mapped to `NO_TRADE` (US2 acceptance criteria).
- [ ] CHK016 Required: `NO_TRADE` responses still provide actionable explanation fields (`setupSummary`, `riskNote`, `invalidation`, `warnings`) for learning value (FR-007).

## D. Error and Failure Coverage (Model + Image Processing)

- [ ] CHK017 Blocking: Model-unavailable path returns defined error contract (`503 MODEL_UNAVAILABLE`) and is integration tested (plan contract + tasks).
- [ ] CHK018 Blocking: Invalid/non-image upload returns validation/image error (`400/422`) with structured error payload (contract + Zod validation).
- [ ] CHK019 Required: Request/response schema validation failures are handled and logged without server crash (FR-007/observability requirements).
- [ ] CHK020 Required: Ollama fallback model behavior is deterministic and documented (plan technical context).
- [ ] CHK021 Required: Error messages are beginner-readable and avoid opaque/internal stack traces in UI.

## E. Beginner UX Clarity and Accessibility

- [ ] CHK022 Blocking: Upload flow is fully operable by keyboard (focus order, submit, retry) (FR-012).
- [ ] CHK023 Blocking: Result and warning content is announced/readable via semantic structure and ARIA/live-region strategy where needed (FR-012).
- [ ] CHK024 Blocking: Visual contrast for primary states (default, warning, error, success) meets clear readability baseline (FR-012).
- [ ] CHK025 Required: Domain terms are plain-English or accompanied by concise explanation (CL-006, FR-017).
- [ ] CHK026 Required: `NO_TRADE` rationale is understandable by beginners in usability review artifacts (SC-004).

## F. Data Retention and Local Privacy Constraints

- [ ] CHK027 Blocking: Chart-image analysis is local-only by default via Ollama localhost endpoint; no cloud image calls are introduced (constitution + FR-002).
- [ ] CHK028 Blocking: Session history persistence is local SQLite only and stores minimal metadata (FR-010, FR-011).
- [ ] CHK029 Blocking: Rolling 30-day retention cleanup is implemented and tested (CL-005, FR-011).
- [ ] CHK030 Required: Structured trace JSON is retained for auditability without storing raw screenshot binaries (FR-014, data-model.md).
- [ ] CHK031 Required: History endpoint exposes only intended summary fields by default (privacy-by-minimization).

## G. Release Gate Summary

- [ ] CHK032 Blocking: All blocking checklist items (CHK001, CHK002, CHK003, CHK006, CHK007, CHK008, CHK012, CHK013, CHK014, CHK017, CHK018, CHK022, CHK023, CHK024, CHK027, CHK028, CHK029) are complete.
- [ ] CHK033 Blocking: Required tests for rule engine, integration error paths, and history retention are present and passing in CI/local run.
- [ ] CHK034 Required: Reviewer confirms implementation aligns with `spec.md`, `plan.md`, and `tasks.md` with no unresolved requirement drift.
