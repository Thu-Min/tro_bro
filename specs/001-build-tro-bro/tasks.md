# Tasks: Tro Bro BTC Chart Coaching

**Input**: Design documents from `/specs/001-build-tro-bro/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/analyze.openapi.yaml

## Format: `[ID] [P?] [Story] Description`

- `[P]` means task can run in parallel with other `[P]` tasks in the same phase.
- `[Story]` uses `Shared`, `US1`, `US2`, `US3`.

## Phase 1: Setup

**Purpose**: Create the base Next.js + TypeScript + Tailwind + test toolchain.

- [X] T001 [Shared] Initialize Next.js App Router project files in `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `tailwind.config.ts`.
- [X] T002 [P] [Shared] Create app shell files in `app/layout.tsx`, `app/page.tsx`, `app/globals.css`.
- [X] T003 [P] [Shared] Add environment template and loader in `.env.example` and `lib/config.ts` (Zod-validated `OLLAMA_URL`, `OLLAMA_MODEL`, `OLLAMA_FALLBACK_MODEL`, `DATABASE_URL`).
- [X] T004 [P] [Shared] Configure testing stack in `vitest.config.ts`, `playwright.config.ts`, `tests/setup.ts`, and `package.json` scripts.
- [X] T005 [Shared] Add base directory scaffolding for planned modules: `components/`, `lib/analysis/`, `lib/ollama/`, `lib/db/`, `lib/schemas/`, `lib/observability/`, `app/api/`.

---

## Phase 2: Foundational

**Purpose**: Build blocking infrastructure required by all user stories.

**CRITICAL**: Complete this phase before starting user-story implementation.

- [X] T006 [Shared] Implement domain types and enums in `lib/schemas/domain.ts` (`Bias`, timeframe, warning/error codes).
- [X] T007 [Shared] Implement request/response Zod schemas in `lib/schemas/api.ts` matching `contracts/analyze.openapi.yaml`.
- [X] T008 [P] [Shared] Implement SQLite connection and bootstrap in `lib/db/sqlite.ts`.
- [X] T009 [P] [Shared] Implement DB schema creation/migration helper in `lib/db/migrations.ts` for `analysis_requests`, `analysis_results`, `rule_traces`.
- [X] T010 [Shared] Implement history repository base methods in `lib/db/history-repo.ts` (insert analysis, list history, retention cleanup hook).
- [X] T011 [P] [Shared] Implement structured logging helpers in `lib/observability/logger.ts`.
- [X] T012 [Shared] Implement API error mapping utilities in `lib/api/errors.ts` for `INVALID_REQUEST`, `INVALID_IMAGE`, `MODEL_UNAVAILABLE`, `VALIDATION_FAILED`.
- [X] T013 [Shared] Wire app startup DB migration + retention cleanup in `lib/bootstrap.ts` and call from `app/layout.tsx` server-side path.

**Checkpoint**: Foundation is ready for story development.

---

## Phase 3: User Story 1 - Upload screenshot and get MA9/MA21 bias (Priority: P1) 🎯 MVP

**Goal**: User uploads a BTC chart and receives deterministic LONG/SHORT/NO_TRADE coaching output.

**Independent Test**: Upload valid BTC chart with visible MA9/MA21 and receive contract-compliant response with bias, confidence, ruleTriggers, setupSummary, riskNote, invalidation, warnings.

### Tests for User Story 1 (write first, must fail before implementation)

- [X] T014 [P] [US1] Add MA rule-engine unit fixtures in `tests/unit/fixtures/ma-rules/*.json` for bullish, bearish, crossover, and overlap cases.
- [X] T015 [US1] Implement unit tests for deterministic MA decisioning in `tests/unit/ma-rules.test.ts`.
- [X] T016 [P] [US1] Implement API contract test for `POST /api/analyze` response schema in `tests/integration/analyze-contract.test.ts`.
- [X] T017 [P] [US1] Implement integration test with Ollama stub for valid directional analysis in `tests/integration/analyze-route.test.ts`.
- [X] T018 [P] [US1] Implement UI test for upload -> result rendering in `tests/ui/upload-result.test.tsx`.

### Implementation for User Story 1

- [X] T019 [P] [US1] Implement screenshot upload and timeframe selector component in `components/upload-form.tsx`.
- [X] T020 [P] [US1] Implement result presentation component in `components/analysis-result-card.tsx`.
- [X] T021 [US1] Implement Ollama client wrapper in `lib/ollama/client.ts` for local model calls with configurable model fallback.
- [X] T022 [US1] Implement model prompt/template and response extraction in `lib/ollama/prompts.ts` and `lib/analysis/interpreter.ts`.
- [X] T023 [US1] Implement deterministic MA rule engine in `lib/analysis/ma-rules.ts` (authoritative bias logic).
- [X] T024 [US1] Implement analysis trace builder in `lib/analysis/trace.ts`.
- [X] T025 [US1] Implement orchestration pipeline in `lib/analysis/pipeline.ts` (interpreter -> rules -> response contract).
- [X] T026 [US1] Implement `POST /api/analyze` route with multipart parsing and Zod validation in `app/api/analyze/route.ts`.
- [X] T027 [US1] Connect page flow for submit and result rendering in `app/page.tsx` using `components/upload-form.tsx` and `components/analysis-result-card.tsx`.

**Checkpoint**: US1 is independently functional as MVP.

---

## Phase 4: User Story 2 - No Trade handling with clear explanation (Priority: P2)

**Goal**: Conservative behavior returns clear `NO_TRADE` outcomes for weak/invalid conditions with beginner-readable explanation.

**Independent Test**: For low confidence, missing MA overlays, unreadable chart, and model unavailable cases, system returns correct status/output and clear warning language.

### Tests for User Story 2 (write first, must fail before implementation)

- [ ] T028 [P] [US2] Add integration test for low-confidence -> `NO_TRADE` in `tests/integration/analyze-low-confidence.test.ts`.
- [ ] T029 [P] [US2] Add integration test for missing-MA/unreadable image -> `NO_TRADE` warnings in `tests/integration/analyze-unreadable.test.ts`.
- [ ] T030 [P] [US2] Add integration test for model unavailable -> `503 MODEL_UNAVAILABLE` in `tests/integration/analyze-model-unavailable.test.ts`.
- [ ] T031 [P] [US2] Add UI test for warning/risk copy visibility in `tests/ui/no-trade-messaging.test.tsx`.

### Implementation for User Story 2

- [X] T032 [US2] Enforce confidence gate (`<75 => NO_TRADE`) and sideways strictness in `lib/analysis/ma-rules.ts` and `lib/analysis/pipeline.ts`.
- [X] T033 [US2] Add unreadable/missing-MA handling with warning codes in `lib/analysis/interpreter.ts` and `lib/analysis/pipeline.ts`.
- [X] T034 [US2] Implement model-unavailable fallback handling and mapped API errors in `lib/ollama/client.ts` and `app/api/analyze/route.ts`.
- [X] T035 [US2] Add beginner-readable risk and educational warning copy in `components/analysis-result-card.tsx`.
- [X] T036 [US2] Implement accessibility improvements for upload + result views (keyboard flow, ARIA status, contrast-safe states) in `components/upload-form.tsx`, `components/analysis-result-card.tsx`, and `app/globals.css`.

**Checkpoint**: US2 produces conservative no-trade behavior with clear explanations and accessible UX.

---

## Phase 5: User Story 3 - Local history/review (Priority: P3)

**Goal**: Users can review recent local analyses for consistency and learning.

**Independent Test**: After multiple analyses, history endpoint and UI list display recent items with bias/confidence/summary and enforce 30-day retention.

### Tests for User Story 3 (write first, must fail before implementation)

- [ ] T037 [P] [US3] Add contract test for `GET /api/history` response shape in `tests/integration/history-contract.test.ts`.
- [ ] T038 [P] [US3] Add integration test for analysis persistence + history retrieval in `tests/integration/history-route.test.ts`.
- [ ] T039 [P] [US3] Add repository test for 30-day retention cleanup in `tests/unit/history-retention.test.ts`.
- [ ] T040 [P] [US3] Add UI test for history rendering in `tests/ui/history-list.test.tsx`.

### Implementation for User Story 3

- [X] T041 [US3] Persist analysis result and trace in `lib/db/history-repo.ts` from `lib/analysis/pipeline.ts`.
- [X] T042 [US3] Implement `GET /api/history` route in `app/api/history/route.ts`.
- [X] T043 [US3] Implement history list component in `components/history-list.tsx`.
- [X] T044 [US3] Integrate history panel into `app/page.tsx` with refresh after successful analysis.
- [X] T045 [US3] Implement rolling 30-day cleanup execution in `lib/db/history-repo.ts` and startup hook in `lib/bootstrap.ts`.

**Checkpoint**: US3 works independently with local review and retention policy.

---

## Phase 6: Polish

**Purpose**: Cross-cutting quality and readiness tasks.

- [ ] T046 [Shared] Add analysis timing and structured telemetry fields in `app/api/analyze/route.ts`, `lib/analysis/pipeline.ts`, and `lib/observability/logger.ts`.
- [ ] T047 [P] [Shared] Add validation-failure and model-error log assertions in `tests/integration/analyze-observability.test.ts`.
- [ ] T048 [Shared] Add critical Playwright flow for upload -> analyze -> view result -> view history in `tests/e2e/upload-analyze-history.spec.ts`.
- [ ] T049 [P] [Shared] Validate quickstart and update run instructions in `README.md` and `specs/001-build-tro-bro/quickstart.md`.
- [ ] T050 [Shared] Run full test suite and capture baseline p95 timing result in `specs/001-build-tro-bro/quickstart.md` notes.

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) has no dependencies.
- Foundational (Phase 2) depends on Setup and blocks all user stories.
- User Story phases (3-5) depend on Foundational completion.
- Polish (Phase 6) depends on completion of selected user stories.

### User Story Dependencies

- US1 (P1) starts immediately after Foundational completion.
- US2 (P2) depends on US1 pipeline/components existing but remains independently testable.
- US3 (P3) depends on Foundational DB/repository and can proceed after US1 route contracts exist.

### Within Story Rules

- Tests are created before implementation tasks.
- Deterministic MA rule tests (T014, T015) must fail before T023.
- Schema/contract validation must pass before UI integration is considered complete.

## Parallel Opportunities

- Phase 1: T002, T003, T004 can run in parallel after T001.
- Phase 2: T008, T009, T011 can run in parallel after T006/T007.
- US1 tests: T014, T016, T017, T018 can run in parallel; T015 follows fixture creation.
- US2 tests: T028-T031 can run in parallel.
- US3 tests: T037-T040 can run in parallel.
- Polish: T047 and T049 can run in parallel with T046/T048.

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2.
2. Complete US1 (Phase 3) and validate independently.
3. Demo MVP before expanding scope.

### Incremental Delivery

1. Add US2 conservative no-trade/error-handling behavior.
2. Add US3 local history and retention.
3. Execute polish tasks and final verification.
