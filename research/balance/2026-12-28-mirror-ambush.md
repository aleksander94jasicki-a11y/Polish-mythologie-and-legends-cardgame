# Podania mirror ambush pilot

## Question and design

Does a single response from hand add a worthwhile choice when it costs the next real regular action? The long-format candidate used the existing Zwierciadło against a visible, committed targeted Basilisk gaze. The defender could decline or spend the Mirror currently in hand and reserve the next regular slot in that same round. The Mirror reflected the gaze in place. The attack resolved once either way. The public declaration was identical regardless of the hidden hand. A defender with no remaining slot was ineligible.

The three arms were v63 standard, the separate Piwnica escape prototype, and the Mirror response. All used rule version 4, 30 unique cards, four starting cards, two base draws, three actions and at most two direct figures per seat per round, two seats and ten rounds. The sites were fixed across arms as Piwnica Bazyliszka, Grota Łokietka and Karczma Rzym. Both optional scoring and Dragon Lair were off. The two pairings were Warszawa against Kraków and Störung against Schutz. The ordinary Normal and Tactical fair policies used the same starting conditions within each paired block and neither policy planned ahead for the added response. A short public-vote heuristic selected the Mirror when available and when its own target counted more than zero and its site's side trailed by at most one. These choices do not establish human preferences.

The independent seed blocks were eight per pairing, first both ways and two same-policy matchups per seed. The seed source started at `0x65ac138b` and stepped by multiplying by `1664525` and adding `1013904223` modulo 2^32. The first eight outputs went to the first pairing. The arms shared 64 paired match settings, for 192 distinct games across arms. The predeclared thresholds for further human testing were at least eight opportunities with a Mirror, four actually paid responses and two observations with a practically useful difference from playing that same Mirror in place on the immediate regular turn.

## Results

| Measure | Normal | Tactical | Total |
| --- | ---: | ---: | ---: |
| Games per arm | 32 | 32 | 64 |
| Public reaction offers | 11 | 10 | 21 |
| Mirror held | 3 | 5 | 8 |
| Accepted, reflected and paid | 3 | 5 | 8 |
| Declined | 8 | 5 | 13 |
| Opposing action before the reserved slot | 0 | 0 | 0 |
| Protected figure still audible at the original site at scoring | 2 | 4 | 6 |
| Same board vote totals and next regular turn as immediate in-place Mirror | 3 | 5 | 8 |
| Piwnica legal escapes selected and completed | 3 | 2 | 5 |

The regular rules resolved 27 targeted Basilisk plays and ten ordinary Mirror recoveries. The response arm logged 27 targeted plays, 19 gaze silences, eight reflections and six ordinary Mirror recoveries. The escape arm scored the cellar differently from its matched baseline in 20 round results. The response arm did so twice. Those broader trajectory differences can include later bot decisions. Neither arm changed a final match outcome among the 64 matched settings. Each arm had 30 wins by the first-listed deck, four draws and 30 wins by the second-listed deck. The initial starter won 28 of 60 decided games. Five of 59 sides behind after round eight won. Both alternatives can produce different trajectories without changing the final winner on this sample.

The full pilot took approximately 18.7 seconds elapsed and 22.4 CPU seconds. A repeat of the same 64 Mirror trajectories solely to correct the in-place comparison evaluator took 6.9 seconds elapsed and 8.2 CPU seconds. This repeat adds zero independent observations. The off-switch engine and available moves matched the original standard engine on 4,489 committed decisions and round confirmations.

## Reachable checks and scope

- Ordinary order allows the immediate in-place Mirror to produce the same near-term scoring state with the same remaining slots. Escape restores voice at another legal site, keeps the existing Mirror in hand and leaves the Basilisk audible.
- In the actual ten-round finale sequence A B A B B A, a gaze at B's first consecutive slot can be reflected while B still gets its second action. A's final slot is then spent. A gaze after the defender's last regular slot produces no offer. No debt carries between rounds.
- The fixtures exercised accept, decline, invalid/stale choice, publicly equal offers with different hidden hands, existing ward and Mirror, hidden target, effect suppression, blocked exits and pending save/replay with matching RNG. The latter uses an isolated save slot.
- Desktop lab browser played Sawa, faced the bot's actual gaze, saved, reloaded and accepted. At a 390 CSS-pixel browser frame the reaction rendered in German, English, Polish and Persian RTL without horizontal overflow. A mobile-width hotseat run exercised target cancellation, covered handover and payment. The legal finale branch was checked in the engine, physical devices and human play were outside this pilot.

The observed timing benefit missed the predeclared threshold. Keep the candidate local. The Piwnica escape delivered a distinct positional choice in the limited comparison. Prior results and the current published rules remain separate from this experiment.
