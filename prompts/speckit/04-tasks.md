Generate tasks with strict user-story grouping and dependency order.

Task generation constraints:
- Include explicit test tasks for trading rule engine before implementation.
- Prioritize MVP delivery: upload + analysis + explainable output first.
- Keep tasks small and executable by an LLM with clear file paths.
- Mark parallelizable tasks with [P] only when truly independent.

Required phases:
1. Setup
2. Foundational
3. User Story 1 (P1): Upload screenshot and get MA9/MA21-based bias
4. User Story 2 (P2): No Trade handling with clear explanation
5. User Story 3 (P3): Local history/review
6. Polish

For each user story include:
- Independent test criteria
- Contract/integration tests where relevant
- Implementation tasks from model input parsing through UI rendering

Also ensure tasks include:
- Error states (model offline, invalid image, low confidence)
- Accessibility tasks for upload + result views
- Basic telemetry/logging tasks
