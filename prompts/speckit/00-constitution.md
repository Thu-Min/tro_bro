Project name: Tro Bro

Create/update the constitution for a SPEC-driven project with these non-negotiable principles:

1. Safety-First Education

- The product is educational coaching, not financial advice or trade automation.
- Every analysis must include risk language and "user decides execution" wording.
- No direct broker integration, no auto-order placement.

2. Rule-Based Core Before AI Narrative

- MA9/MA21 logic is the primary decision engine.
- Model output can explain, but cannot override deterministic MA rules.
- If visual confidence is low, output "No Trade / Need Clear Chart" instead of forcing a setup.

3. Local-Only Privacy

- Screenshot analysis runs only through local Ollama models.
- No cloud model calls for chart images by default.
- Store only minimal metadata required for user history.

4. Explainability and Auditability

- Each recommendation must include: trend bias, setup type, invalidation idea, and confidence.
- Output must cite which MA rules were triggered.
- Keep a structured JSON trace for each analysis to support review/debugging.

5. Testability and Reproducibility

- MA rule engine has unit tests with deterministic expected outputs.
- Vision + rule integration has fixture-based tests (sample screenshots).
- Prompt templates are versioned and changes require regression checks.

Additional constraints:

- Target users: new BTC scalpers.
- Target platform: responsive web app (desktop).
- p95 analysis response target: under 4 seconds on a typical local dev machine with Ollama running.
- Accessibility baseline: keyboard-friendly upload flow and clear visual contrast.

Workflow and quality gates:

- No implementation work starts without spec + plan + tasks artifacts.
- Pull requests must include tests for changed trading logic.
- Any change to MA rules must update documentation and fixtures.

Governance:

- Use semver for constitution updates.
- Changes to principles require explicit rationale in amendment notes.
