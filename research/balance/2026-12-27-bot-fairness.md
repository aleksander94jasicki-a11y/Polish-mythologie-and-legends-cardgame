# Podania bot information correction

This checkpoint records a bounded correction to two evaluators. The normal evaluator keeps its move ranking and noise policy. The tactical evaluator keeps its one-reply evaluation and remains a research agent. Each forecasts from its own hand and publicly observable state, using independent modeled unknowns. Exact choices already exposed by an effect remain eligible.

## Reproduced cases

- Swapping the unknown top draw changed a normal Świętowit move's old evaluation from 0.32 to 3.65.
- The old tactical evaluator chose Sawa when the unknown opposing hand had a Basilisk and Lajkonik when it held a pact instead.
- With the same policy seed, seven independent substitutions left both corrected decisions unchanged: opposing hand; opposing draw order and contents; actual opposing draw-pile size; unknown own draw order; face-down opposing identity; hidden marks and history; and the game engine's internal seed. Targeted cases also checked revealed options, recovery, blocked travel, legality, and lack of mutation of the live state.

## Fixed holdout

144 complete games over 18 paired seed blocks across three matchups, with mirrored starts. In each pair, only the selected evaluator revision changed. The fixed opponents used the old reference policy, so absolute scores do not describe human balance or a field of two corrected bots. Point rate counts a draw as half a win.

| Policy | Old W/D/L | Corrected W/D/L | Old → corrected points | Paired change interval |
| --- | ---: | ---: | ---: | ---: |
| Normal | 13/13/10 | 14/11/11 | 54.17% → 54.17% | −8.33 to +8.33 pp |
| Tactical | 13/11/12 | 13/10/13 | 51.39% → 50.00% | −12.50 to +8.33 pp |

The tactical support-vs-control matchup dropped 12.50 points and mobility-vs-hybrid gained 8.33. Both passed the predeclared regression screen of at most a 12.5-point pooled or 35-point single-matchup drop. The descriptive paired intervals remain wide.

Cold execution took 4.46 CPU seconds and 3.16 wall seconds. Mean full simulated game time, including the fixed opponent, was 9.83 → 9.06 ms for normal and 27.73 → 39.86 ms for tactical. All 144 requests were cache hits on restart, with zero new games. Cache keys distinguish engine and policy revisions, both agents, decks, seed and initiative. Raw fixtures, source, and cache data are kept privately.

The normal bot completed a full desktop match through the regular preview entry. The 390 CSS pixel preview passed German, English, Polish, and Persian RTL checks and a mobile move with bot reply. The targeted tests do not establish invariance for every possible state or equivalent play strength. Earlier results are evidence for the prior evaluator revisions and may be biased by access to hidden information. Keep them with that qualification and avoid pooling them with the corrected runs.

[Aggregate CSV](2026-12-27-bot-fairness.csv)
