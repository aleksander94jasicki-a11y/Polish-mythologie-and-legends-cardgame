# Basilisk Cellar: paid escape pilot

Sandbox research checkpoint, 28 December 2026. Rules tested: workshop v61 long solo play, 30 unique cards, 4 starting cards, 2 base draws, 3 actions and at most 2 directly played figures per round. Usual initiative and renown; capped tiebreak and optional Dragon’s Lair off in the simulation. Player-facing sandbox subsequently checked against the v62 layout. No rules release.

## Rule and counterplay

Once per round, an opposing effect silencing a previously audible, visible figure at Piwnica Bazyliszka can open a response on its owner’s immediate regular action before scoring. A legal ordinary journey by that figure to a safe other site restores its voice on arrival. The player spends that action and gives up their position at the cellar. The regular mirror may instead restore voice and reflect a gaze; other existing recovery works normally. With no rescue, the silence stands. Protection, concealment, movement locks, the dragon, active river silence and suppression still apply. The ordinary awakening and location scoring rules are preserved. The branch supplies no extra action or renown.

## Fixed holdout

72 independent accepted seed blocks, 24 per pairing. Both starting players and fair normal and tactical policies per block. Same seed, decks and location draw per arm, conditioned only on the cellar being drawn using the regular location pool. 288 paired comparisons, 576 complete ten-round games. The screening range 5101–5108 was separate. The holdout 32-bit seed stream started at `0x664f3a29`. Practical screening thresholds were at least 12 completed escapes, at least 20% take-up among legal escape windows, and caution if draw rate or opener points shifted by more than 5 percentage points.

| Measure | Baseline | Pilot |
| --- | ---: | ---: |
| Matches | 288 | 288 |
| Draws | 33 | 34 |
| Opener match points, draw counted as half | 131.5 | 132 |
| Wins by a side trailing after round 8 | 18 / 239 | 19 / 238 |
| Ties reached by a side trailing after round 8 | 22 / 239 | 23 / 238 |
| Wins by a side leading after round 8 | 199 / 239 | 196 / 238 |

| Pairing, from first listed deck | Baseline W–D–L | Pilot W–D–L | Legal windows | Escapes |
| --- | ---: | ---: | ---: | ---: |
| Warsaw vs Kraków | 5–9–82 | 5–9–82 | 24 | 8 |
| Control vs Protection | 63–12–21 | 64–11–21 | 62 | 22 |
| Travel vs Pact | 59–12–25 | 59–14–23 | 23 | 10 |

All 109 offers provided a response and a legal escape in this sample. 40 escapes were chosen and completed (36.7%, 20/57 normal and 20/52 tactical). Each consumed one regular action and changed the destination’s immediate lead category when compared with the same resolved state without voice restoration. 36 chose another move that restored voice, including one regular mirror recovery, 30 left the figure silenced and 3 were interrupted. Opportunities/completions by phase were 55/22 in rounds 1–3, 25/11 in rounds 4–7, and 29/7 in rounds 8–10.

Across paired trajectories, the final outcome differed in 12/288 comparisons. The cellar winner differed in 134/2,880 round comparisons. These incorporate downstream decisions and do not count direct effects of the escape. The draw-rate change was +0.35 percentage points (descriptive paired-block 95% interval −2.08 to +2.78). The opener match-point change was +0.17 percentage points (−1.22 to +1.91). Intervals resample accepted seed blocks within deck families. Recovered compute cost: 50.7 seconds elapsed, 55.5 CPU seconds. No new holdout runs used for the v62 layout.

## Validation and interpretation

Twelve deterministic checks covered statutory timing and scoring, actual paid travel, standard mirror reflection, concealment, wards, veto/suppression, locked and unsafe routes, once-per-round behavior, and bot invariance to unavailable state. In the browser a regular placement provoked the gaze, the paid escape restored voice at the destination, passing produced the reign branch, and a separate legal mirror response restored the victim’s voice and reflected the gaze. Checked all four locales at 390 CSS pixels including Persian RTL. Saving the open response in its isolated slot and reloading reconstructed the same visible state and legal options. With the sandbox off, two whole matches matched v62 standard for all 140 decisions, states and subsequent bot RNG.

The screening thresholds were met for the generic travel answer. The mirror’s observed count is low; its availability rate was not measured in this holdout. Conditioning on the cellar excludes games where it is absent. This supports a bounded human playtest in the sandbox, not a claim that the pilot improves match balance, late comebacks or enjoyment. No new cards or artwork.
