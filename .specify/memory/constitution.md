# Tro Bro Constitution

## Core Principles

### I. Safety-First Education
- The product provides educational coaching, not financial advice or trade automation.
- Every analysis must include explicit risk language and clear "user decides execution" wording.
- Direct broker integrations and auto-order placement are prohibited.

### II. Rule-Based Core Before AI Narrative
- MA9/MA21 logic is the primary decision engine.
- Model output may explain outcomes but cannot override deterministic MA rules.
- If visual confidence is low, the system must output "No Trade / Need Clear Chart" instead of forcing a setup.

### III. Local-Only Privacy
- Screenshot analysis must run only through local Ollama models.
- No cloud model calls are allowed for chart images by default.
- Persist only the minimum metadata required for user history.

### IV. Explainability and Auditability
- Each recommendation must include trend bias, setup type, invalidation idea, and confidence.
- Output must identify which MA rules were triggered.
- A structured JSON trace must be retained for each analysis to support review and debugging.

### V. Testability and Reproducibility
- The MA rule engine must have unit tests with deterministic expected outputs.
- Vision-plus-rule integration must use fixture-based tests with sample screenshots.
- Prompt templates must be versioned, and template changes require regression checks.

## Product Constraints
- Target users are new BTC scalpers.
- Target platform is a responsive web app optimized for desktop usage.
- p95 analysis response time must be under 4 seconds on a typical local development machine with Ollama running.
- Accessibility baseline includes a keyboard-friendly upload flow and clear visual contrast.

## Workflow and Quality Gates
- No implementation work may begin without spec, plan, and tasks artifacts.
- Pull requests must include tests for any changed trading logic.
- Any MA rule changes must update both documentation and fixtures.

## Governance
- Constitution changes must follow semantic versioning.
- Any principle amendment requires explicit rationale in amendment notes.
- This constitution is authoritative for product and engineering decisions in this repository.

**Version**: 1.0.0 | **Ratified**: 2026-02-24 | **Last Amended**: 2026-02-24
