# Feature Specification: Tro Bro BTC Chart Coaching

**Feature Branch**: `001-build-tro-bro`  
**Created**: 2026-02-24  
**Status**: Draft (Clarified)  
**Input**: User description: "Build a web application called Tro Bro for beginner crypto traders. User uploads a BTC chart screenshot, system analyzes with local Ollama vision model, applies MA9/MA21 strategy, and returns structured coaching."

## Clarifications (2026-02-24)

- **CL-001 Timeframes in v1**: Only `1m`, `5m`, and `15m` BTC chart timeframes are supported.
- **CL-002 MA visibility requirement**: MA9 and MA21 lines must be visibly present in the screenshot; the system must not estimate MA lines from price context alone.
- **CL-003 Confidence thresholds**: `Long` or `Short` is allowed only when confidence is `>= 75` on a `0..100` scale; confidence below `75` must return `No Trade`.
- **CL-004 Sideways strictness**: If MA9 and MA21 are overlapping/flat or structure is sideways/choppy, classification must default to `No Trade / Wait`.
- **CL-005 Local history retention**: Session history is local-only and retained for 30 days on a rolling basis.
- **CL-006 Beginner UX baseline**: Output language must be plain-English and include explicit warning language that this is educational coaching, not financial advice.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Get Clear MA-Based Bias (Priority: P1)

A beginner trader uploads a BTC chart screenshot and receives a clear Long, Short, or No Trade coaching result based on MA9/MA21 rules.

**Why this priority**: This is the core value proposition and must work before any secondary UX features matter.

**Independent Test**: Upload a valid BTC chart screenshot with visible MA overlays and verify the output includes one bias decision and rule-based explanation.

**Acceptance Scenarios**:

1. **Given** a readable BTC chart screenshot where MA9 is above MA21 and continuation structure is present, **When** the user submits analysis, **Then** the system returns `Long` bias with triggered-rule explanation.
2. **Given** a readable BTC chart screenshot where MA9 is below MA21 and continuation structure is present, **When** the user submits analysis, **Then** the system returns `Short` bias with triggered-rule explanation.
3. **Given** a readable chart where MA9 and MA21 are flat, overlapping, or visually choppy, **When** the user submits analysis, **Then** the system returns `No Trade / Wait` and does not force Long or Short.
4. **Given** a chart with confidence below `75`, **When** analysis completes, **Then** the system returns `No Trade` instead of `Long` or `Short`.

---

### User Story 2 - Learn Why No Trade Is Safer (Priority: P2)

A learning trader understands why the system rejects low-quality setups so they can avoid overtrading.

**Why this priority**: Avoiding bad entries is a primary educational outcome for beginner scalpers and directly reduces harmful behavior.

**Independent Test**: Submit a low-confidence or unclear chart and verify the response explains why no setup is valid and includes risk language.

**Acceptance Scenarios**:

1. **Given** a chart with conflicting or unclear MA relationship, **When** the user submits analysis, **Then** the system returns `No Trade / Need Clear Chart` with explicit reason(s) and confidence.
2. **Given** any coaching response, **When** the result is shown, **Then** it includes a risk note and explicit wording that user decides execution.
3. **Given** a screenshot where MA9/MA21 overlays are not visible, **When** the user submits analysis, **Then** the system returns `No Trade / Need Clear Chart` and explains that visible MA overlays are required.

---

### User Story 3 - Review Recent Analyses (Priority: P3)

A practicing trader reviews recent local analysis sessions to compare consistency and reinforce pattern recognition.

**Why this priority**: History improves learning and self-review, but it is secondary to first-pass analysis quality.

**Independent Test**: Complete multiple analyses, reload the app, and verify recent records are available with core result fields.

**Acceptance Scenarios**:

1. **Given** at least three completed analyses, **When** the user opens session history, **Then** recent analyses are listed with timestamp, bias, confidence, and high-level rationale.
2. **Given** history data is shown, **When** the user reviews an item, **Then** they can see the prior coaching output details without rerunning inference.

## Edge Cases

- Uploaded screenshot is blurred, cropped, or otherwise unreadable.
- MA overlays are missing or not visible enough to infer MA9/MA21 relationship.
- Screenshot contains non-BTC symbols or multiple charts in one image.
- Screenshot timeframe is not one of `1m`, `5m`, or `15m`.
- MA signals conflict or are visually ambiguous.
- Local Ollama service or model is unavailable at request time.
- Confidence falls below the threshold required for directional bias.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow a user to upload and preview a chart screenshot before analysis.
- **FR-002**: System MUST run chart-image analysis using a local Ollama vision-capable model by default, with no required cloud dependency for images.
- **FR-003**: System MUST apply MA9/MA21 deterministic rules as the primary decision engine for bias classification.
- **FR-004**: System MUST classify outcomes as `Long`, `Short`, or `No Trade / Wait`.
- **FR-005**: System MUST identify MA crossover events as possible trend-transition signals in the explanation output.
- **FR-006**: System MUST return `No Trade / Need Clear Chart` when chart clarity is insufficient, including when MA9/MA21 overlays are not visible.
- **FR-007**: System MUST produce explainable coaching output containing bias, triggered rules, suggested entry-zone idea, invalidation idea, risk note, and confidence score.
- **FR-008**: System MUST include explicit educational framing that output is coaching and user decides execution.
- **FR-009**: System MUST NOT provide auto-trading, broker integration, or automatic order placement.
- **FR-010**: System MUST store recent analysis sessions locally for user review.
- **FR-011**: System MUST store only minimal metadata needed for session-history recall and keep session history for a rolling 30-day window.
- **FR-012**: System MUST provide keyboard-friendly upload interaction and clear visual contrast for core analysis views.
- **FR-013**: System MUST scope v1 analysis to BTC chart screenshots only on `1m`, `5m`, and `15m` timeframes.
- **FR-014**: System MUST expose a structured analysis trace suitable for debugging/review, including which MA rules were triggered.
- **FR-015**: System MUST output `Long` or `Short` only when confidence is `>= 75` on a `0..100` scale; otherwise it MUST output `No Trade`.
- **FR-016**: System MUST treat sideways/overlap MA structure conservatively and default to `No Trade / Wait`.
- **FR-017**: System MUST present beginner-readable language, avoid unexplained jargon, and include an explicit warning that content is educational coaching and not financial advice.

### Key Entities *(include if feature involves data)*

- **Analysis Request**: User-submitted chart analysis input containing screenshot reference, submission timestamp, chart timeframe (`1m`/`5m`/`15m`), and inferred chart validity.
- **Analysis Result**: Deterministic coaching outcome containing bias, setup type, triggered-rule list, numeric confidence, entry-zone idea, invalidation idea, and risk language.
- **Session History Item**: Locally persisted summary of a prior analysis result, keyed by timestamp/ID and linked to its structured trace metadata, with 30-day rolling retention.
- **Rule Trace**: Structured JSON record of inference and rule evaluation outcomes used for auditability and reproducibility.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 90% of maintained test fixtures are classified to the expected MA9/MA21 bias outcome.
- **SC-002**: Median user time from upload submission to displayed coaching result is 15 seconds or less.
- **SC-003**: p95 analysis response time is under 4 seconds on a typical local development machine with Ollama running.
- **SC-004**: In usability checks, at least 80% of target users can correctly explain why a `No Trade` result was returned.
- **SC-005**: The system returns `No Trade` (not forced Long/Short) for all analyses below the confidence threshold.
- **SC-006**: 100% of analyses with confidence `< 75` return `No Trade`.
- **SC-007**: 100% of analyses with missing MA overlays return `No Trade / Need Clear Chart`.

## Out of Scope

- Auto-trading or execution through broker/exchange APIs.
- Portfolio management features.
- Non-BTC asset signal generation in v1.
