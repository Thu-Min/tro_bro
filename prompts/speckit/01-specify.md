Build a web application called "Tro Bro" for beginner crypto traders.

Core feature:

- User uploads a screenshot of a BTC trading chart.
- System analyzes the screenshot using a local Ollama vision-capable model.
- System applies a simple MA9/MA21 strategy and returns a structured coaching response.

Problem this solves:

- New scalpers struggle to read chart structure and overtrade.
- They need a simple, repeatable framework with clear "when not to trade" guidance.

In scope:

- Screenshot upload and preview.
- Local model inference (no cloud dependency by default).
- Strategy interpretation using MA9/MA21 relationship:
  - Bullish bias when MA9 is above MA21 and structure supports continuation.
  - Bearish bias when MA9 is below MA21 and structure supports continuation.
  - Crossover events are highlighted as possible trend transition signals.
  - Flat/choppy overlap should result in "No Trade / Wait".
- Explainable coaching output with:
  - Bias (Long/Short/No Trade)
  - Why (rule triggers)
  - Suggested entry zone idea
  - Invalidation idea (risk boundary)
  - Risk note and confidence score
- Session history (recent analyses) stored locally for review.

Out of scope:

- Auto-trading or broker/exchange execution.
- Portfolio management.
- Signals for assets other than BTC in v1.

Target users:

- Beginner to intermediate traders practicing discretionary scalping.

Primary user stories:

- P1: As a new trader, I upload a chart and receive a clear MA9/MA21-based bias with explanation.
- P2: As a learner, I see why the system says "No Trade" so I can avoid low-quality setups.
- P3: As a practicing trader, I can review recent analyses to compare consistency over time.

Key edge cases:

- Screenshot quality too low (blurred, cropped, unreadable values).
- Chart missing visible MA overlays.
- Non-BTC or multi-chart screenshots.
- Conflicting signals where MA relationship is unclear.
- Ollama/model unavailable.

Success criteria:

- At least 90% of test fixtures produce the expected MA9/MA21 bias classification.
- User can complete upload-to-analysis flow within 15 seconds median.
- In usability checks, at least 80% of users can correctly explain why a "No Trade" result was returned.
- App never returns a forced Long/Short when confidence is below threshold.
