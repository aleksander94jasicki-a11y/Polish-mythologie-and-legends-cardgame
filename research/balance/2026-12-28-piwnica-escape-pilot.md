# Piwnica Bazyliszka — paid escape pilot

28 December 2026. Sandbox based on the v61 rules and catalogue. The measurement uses the ten-round duel with 30 singleton cards, three location nominations, opening hand four, two base draws, three regular actions and two direct figure plays per round. Standard initiative and fame scoring. Capped tie-breaker and the optional dragon rule were off for the match sample.

## Rule tested

Once per round at the cellar, an attack that newly silences a visible, audible opposing figure opens a public response if that figure's side actually has the following regular action. This works with other existing silence effects besides Bazyliszek. A normal, legal retreat by the marked figure on that next action restores its voice after movement resolves. The player spends the usual action and gives up the cellar position. Locks, closed or dangerous destinations, cover, wards and effect suppression still matter. Reflection or other existing recovery can still help. A missed response leaves the normal silence in place. Existing everyday and legend awakening, effects, artwork and previous fame stay separate from this local stage.

## Design and independent blocks

A separate natural-draw screening used seeds 5101–5108, mirrored seats and the fair normal policy in three pairs. Of 48 starts, 18 included the cellar. There were seven newly silenced visible opponents in 1,080 regular actions at matches with the cellar, five by Basilisk. All seven had an immediate regular reply and a nominal reposition option. The defender had the Mirror in hand in one of those seven situations. The positional choice was selected for the holdout because it can exist independent of the exact card.

The holdout compared the prototype and original site in 288 paired comparisons, or 576 complete ten-round games. Each pairing used 24 independent seed blocks. For each seed, each side started once and the same-policy comparisons used fair normal and fair tactical bots separately. Within every comparison both variants used the same decks and site draw, matched draw seeds and independent per-seat bot random streams initialized identically. Decision paths and later random consumption can diverge after a changed choice. Blocks were selected solely on whether the unchanged location draw contained Piwnica. The predeclared 32-bit LCG uses recurrence `state = (1664525 × state + 1013904223) mod 2^32`, starting at `0x664f3a29`, and processes the rows in table order. The first and last accepted values are listed to support reproduction. Compute time was 50.7 s elapsed, 55.5 CPU s for the holdout including summaries. The screening is separate and is not pooled.

| Pair | Accepted / excluded seeds | First / last accepted | Original W/D/L | Pilot W/D/L | Escapes / legal windows |
|---|---:|---:|---:|---:|---:|
| Warsaw–Kraków | 24 / 34 | 2913090932 / 1977440123 | 5/9/82 | 5/9/82 | 8/24 |
| Control–Protection | 24 / 10 | 4102710942 / 2928739461 | 63/12/21 | 64/11/21 | 22/62 |
| Travel–Pact | 24 / 7 | 1385573408 / 594734558 | 59/12/25 | 59/14/23 | 10/23 |

W/D/L is for the first named deck and includes both starts. Each row contains 96 games per variant. The practical screen predeclared at least 12 completed paid retreats and use in at least 20% of legal retreat windows, with movements in draw rate or all-game starter score above five percentage points flagged for caution.

## Outcomes

- There were **109** public response windows with a legal escape. Both policies completed **20** paid retreats, **40/109** overall. In **36** replies a regular recovery restored the voice, including **one** through Mirror. **30** windows ended in petrification and **three** were interrupted. By phase (rounds 1–3 / 4–7 / 8–10), there were **55 / 25 / 29** offers and **22 / 11 / 7** completed retreats.
- All 40 completed retreats changed the *immediate* lead classification at the destination compared with the same completed move with the traveller's voice still muted. This includes empty-to-led and tied-to-led changes. Along full paired trajectories, the cellar result at scoring changed in **134 of 2,880** round comparisons, other location results in **278 of 5,760**, and the final result in **12 of 288** games. Those full-trajectory counts include different decisions and are not attributed solely to the extra destination vote.
- Draws were **33/288 → 34/288**. Normal policy **16/144 → 15/144**, tactical **17/144 → 19/144**. The paired block-bootstrap draw difference was **+0.35 percentage points**, descriptive 95% interval **[−2.08, +2.78]**.
- The opener won **115/255 → 115/254** decided games. Counting a draw as half a point, opener points were **131.5/288 → 132/288**. Difference **+0.17 percentage points**, descriptive 95% interval **[−1.22, +1.91]**. The intervals use 4,000 paired block resamples stratified by deck pair.
- The side trailing after round 8 won **18/239 → 19/238**, and drew **22/239 → 23/238**. Its opponent kept the win in **199/239 → 196/238** cases. These are outcomes conditional on each variant's own round-eight state, so a changed deficit can also change who enters the denominator.

## Validation and decision

Twelve deterministic checks covered an ordinary non-Basilisk attack, the existing Mirror and ward, cover and information-set invariance, suppression, locks and hazards, the last and double turn, missed replies, and the next round. Four ordinary-mode reference matches matched v61 move for move. The local browser preview used a legal Kinga placement, a bot gaze, the original art change and a paid retreat at 390 px. It restored the open response and the optional own-play report after reload without an extra recorded action, then recorded the next action once. German, English, Polish and Persian RTL were exercised. This was a simulated viewport and synthetic play, with no physical handset or human playtest.

The prototype passed the usage screen. It creates a voluntary choice that visibly changes local control while leaving the measured overall outcomes close in these matchups. The high take rate is conditional on a rare threat, the cellar being drawn and the tested bot policies. The Control–Protection matchup produced 62 of the 109 offers, and Warsaw still lost most games against Kraków. Keep the local pilot for a human test of retreat timing and board readability. No version or rules were deployed.
