Execute implementation from tasks.md with this priority:

1) Complete MVP first:
- Upload screenshot
- Run local Ollama analysis
- Apply MA9/MA21 rule engine
- Render structured coaching output

2) Enforce deterministic trading logic:
- MA rule engine decides bias class.
- LLM explanation must align with rule engine output.
- If confidence is low or chart unreadable, return NO_TRADE with clear warning.

3) Quality and safety requirements:
- Add/maintain tests for MA rule behavior and core API contract.
- Include explicit risk disclaimer in UI output.
- Never implement automated trade execution.

4) UX requirements for beginners:
- Plain-language explanation.
- Distinct visual tags for LONG, SHORT, NO_TRADE.
- Highlight why a trade is invalid when rejected.

5) Delivery checkpoints:
- After each phase, run tests and report pass/fail.
- Mark completed tasks as [X] in tasks.md.
