# Consistency Analysis: spec.md vs plan.md vs tasks.md

Date: 2026-02-24
Feature: `001-build-tro-bro`

## Scope

Focused on:
- MA9/MA21 logic consistency
- Deterministic rule-engine task coverage
- NO_TRADE and low-confidence coverage
- Strategy/contract test coverage
- Safety-principle contradictions in tasks

## Findings (ordered by severity)

## 1) CRITICAL: Default model in plan/quickstart likely conflicts with image-analysis requirement

- Evidence:
- `spec.md` requires a local **vision-capable** model for chart screenshots (`FR-002`) at `specs/001-build-tro-bro/spec.md:80`.
- `plan.md` sets default model to `deepseek-r1` with fallback `qwen2.5vl:7b` at `specs/001-build-tro-bro/plan.md:98`.
- `quickstart.md` and env example also use `deepseek-r1` as primary (`specs/001-build-tro-bro/quickstart.md:9`, `specs/001-build-tro-bro/quickstart.md:22`).
- Impact:
- If default model is not vision-capable, upload analysis will fail or produce undefined behavior.
- Top fix:
- Set a confirmed vision-capable model as primary default in plan/quickstart/env docs and keep non-vision models out of the image pipeline.

## 2) HIGH: Confidence threshold unit mismatch (`0.75` vs `75`)

- Evidence:
- Spec clarifications and requirements use decimal threshold `0.75` (`spec.md:12`, `spec.md:93`, `spec.md:113`).
- Contract/data model/tasks use integer confidence `0..100` and threshold `>=75` (`contracts/analyze.openapi.yaml:95-99`, `data-model.md:26`, `data-model.md:37`, `tasks.md:87`).
- Impact:
- Creates implementation ambiguity and potential bugs (e.g., comparing integer scores to float threshold).
- Top fix:
- Canonicalize confidence scale in `spec.md` to `0..100` and rewrite thresholds as `>=75` / `<75`.

## 3) MEDIUM: Non-BTC and multi-chart edge case lacks explicit behavior and dedicated tasks

- Evidence:
- Edge case listed in spec (`spec.md:69`), and scope says BTC-only (`spec.md:91`).
- No explicit requirement says whether non-BTC/multi-chart returns `NO_TRADE`, hard validation error, or soft warning.
- No dedicated test or implementation task for this branch in `tasks.md`.
- Impact:
- Behavior may be inconsistent across UI/API and hard to test deterministically.
- Top fix:
- Add explicit requirement and acceptance scenario for non-BTC/multi-chart handling and add corresponding integration tests/tasks.

## 4) LOW: Plan source tree and tasks list disagree on one foundational module path

- Evidence:
- Tasks include `lib/api/errors.ts` (`tasks.md:35`) but `plan.md` source tree does not include `lib/api/` (`plan.md:64-80`).
- Impact:
- Minor structure drift; low risk but creates review friction.
- Top fix:
- Add `lib/api/` to the planned source tree or move error mapping task path to an existing planned module.

## Focus-Area Verdict

- MA9/MA21 logic consistency: **Mostly pass**, with threshold-unit mismatch needing correction.
- Deterministic rule-engine tasks for rule requirements: **Pass** (fixtures/tests before engine implementation are present).
- NO_TRADE and low-confidence coverage: **Pass with gap** (non-BTC/multi-chart behavior not fully specified/tasked).
- Test coverage for strategy logic and response contracts: **Pass** (unit + integration + contract tasks present).
- Safety principle contradictions in tasks: **No direct contradiction found** (no broker/auto-trade tasks; educational warning tasks exist).

## Priority Fix Order

1. Resolve model default to a confirmed vision-capable primary model.
2. Normalize confidence units across all artifacts to integer `0..100` with `>=75` directional gate.
3. Define and task explicit non-BTC/multi-chart behavior.
4. Align plan structure tree with foundational task module paths.
