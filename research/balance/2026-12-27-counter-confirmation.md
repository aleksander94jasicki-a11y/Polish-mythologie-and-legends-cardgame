# Independent counter confirmation — 2026-12-27

This is a fixed follow-up to the [targeted control-counter experiment](2026-12-27-control-counter.md). It compares the selected combined counter to the original protection reference. No additional candidate search or rule changes are part of the confirmation.

## Test design

The frozen recipe was tested on twelve new paired seed blocks against the control challenge, and six against each of two other archetypes, trade/hybrid and mobility. Both original bot policies played both starting orders in every seed block. There were 192 fresh simulated games and four compatible-cache identity checks against the preceding experiment. A warm restart reproduced all summaries without simulating a new game. The initial confirmation used 5.22 CPU seconds and 3.60 seconds of wall time.

Before play, the recipe was required to reach at least 50% point rate under each policy in the primary matchup, have a gain of at least five percentage points with a positive lower descriptive interval on the primary comparison, and pass downside and dominance guardrails against the other opponents. The fixed horizon makes small side matchups directional checks. The interval resamples paired seed blocks and does not establish performance against human opponents.

## Results

| Opponent | Candidate normal W–D–L | Candidate tactical W–D–L | Reference normal / tactical W–D–L | Candidate / reference points |
|---|---:|---:|---:|---:|
| Control challenge | 9–6–9 | 8–8–8 | 4–6–14 / 3–8–13 | 50.0% / 29.2% |
| Trade hybrid | 5–4–3 | 8–2–2 | 3–1–8 / 3–6–3 | 66.7% / 39.6% |
| Mobility | 4–3–5 | 5–3–4 | 5–1–6 / 4–3–5 | 50.0% / 45.8% |

Point rates count a draw as half. The primary paired gain is **+20.8 percentage points** with a descriptive seed band of **+8.3 to +32.3**. The secondary gains have wider bands: trade/hybrid **+27.1 pp** with **0.0 to +54.2**, and mobility **+4.2 pp** with **−8.3 to +14.6**. The mobility opponent is a credible check on this counter, particularly under the normal policy. Stronger results against the trade/hybrid opponent under the tactical bot remain an uncertainty.

The control challenge recorded 9 targeted takeovers and 57 targeted silences against the candidate, versus 19 and 53 against the reference. That is consistent with fewer eligible low-strength targets, alongside continuing vulnerability to silence. State fixtures confirmed the solo-value threshold, the narrower protection against gaze, and legal retreat with limited destinations. The confirmation does not isolate the contribution of one card.

Decision: the optional example passed the predeclared numerical gate. Continue to treat it as a test recipe. The earlier pact candidate is reserved for human playtests. [Non-sensitive aggregate table](2026-12-27-counter-confirmation.csv).
