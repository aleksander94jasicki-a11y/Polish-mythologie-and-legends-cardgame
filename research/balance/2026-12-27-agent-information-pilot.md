# Agent-information pilot — 2026-12-27

Parent: [counter confirmation](2026-12-27-counter-confirmation.md). This is a comparison on the v54 development baseline with standard rules and unchanged decks. The public-information policy is an experimental comparator. No policy was released.

## Controlled information tests

- A hidden-hand swap changed the established tactical agent's decision with identical public state, own hand and presented legal actions. Its reply evaluator can select a reply from the actual opposing hand.
- The normal agent's expected-value calculation for the optional wager does not depend on the real top card. A separate, non-wager card whose effect depends on the next draw changed its single-move evaluation from 0.32 to 3.65 when two unrevealed cards were exchanged. The normal agent's immediate simulator uses real draw order in that case.
- The research comparator used the public board and listed actions, own hand and unordered own remaining mix, resolving the wager's exact type probabilities. It looked at a short list and at most one opposing reply from three fixed synthetic profiles. It made the same decisions in targeted input swaps of opposing concealed cards and identities, and of actual draw order. These are targeted invariance checks, not a formal information-flow guarantee.
- In one terminal fixture, the safe move tied the match. Making the wager could turn the same position into a win or loss. With two successes among three cards the comparator chose it. In a second fixture the safe line secured the match and the same odds did not justify taking the risk. A recovery action and a legal retreat from a locked exit also passed deterministic checks.

## Fixed fresh probe

Four matchup groups, five new mirrored seed pairs per group, and two opponent policies. Each comparison holds the opponent policy fixed and measures the matching historical policy versus the public-information variant on the left deck. Each table cell contains ten full games. W–D–L means wins, draws and losses.

| Left deck vs opponent | Old normal | Public vs normal | Old tactical | Public vs tactical |
|---|---:|---:|---:|---:|
| Pact vs control | 4–2–4 | 3–2–5 | 1–4–5 | 2–2–6 |
| Pact vs trade hybrid | 2–1–7 | 2–2–6 | 3–3–4 | 0–5–5 |
| Pact vs protection/mobility | 4–5–1 | 4–3–3 | 2–6–2 | 4–4–2 |
| Protection/mobility vs control | 4–0–6 | 5–2–3 | 3–2–5 | 3–3–4 |

Pact wager use was **10/96 legal decisions** for the old agents and **14/101** for the new comparator. Successful reveals were 5/10 and 3/14, respectively. Pact point rates were 44.2% and 40.0%, counting draws as half. Within five paired seed blocks against the tactical trade hybrid the difference was −20 points, a descriptive block interval of −35 to −5. The new comparator used more movement actions (45 vs 33) on protection/mobility. Its point rate there was 52.5% vs 40.0% across twenty games per arm. Results vary by deck and opponent. They neither establish a stronger agent nor justify changing the wager or a rarely used card.

The first run completed 160 new games plus 16 exact historical trajectory reconstructions, using 8.25 CPU seconds and 6.44 seconds wall time. The sixteen earlier scores and action sequences matched their saved compatible observations. A warm restart served 160 outcomes and 16 reconstructed trajectories from cache, with zero additional games. The local functional preview exercised a mobile-width action and a completed desktop duel. No human balance data. Later reports should distinguish the historical full-state evaluator from the public-information probe. The limited reply profiles can underrepresent unusual decks or longer combinations.

[Aggregate counts](2026-12-27-agent-information-pilot.csv). Private scripts, states, deck lists and cached entries are kept outside this branch.
