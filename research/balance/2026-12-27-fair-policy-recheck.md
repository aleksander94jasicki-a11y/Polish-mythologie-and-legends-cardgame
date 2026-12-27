# Fair-policy recheck — Podania v55

This fixed recheck revisits high-priority edges from the earlier archive. It pairs the same reserved seeds, seat assignments, and mirrored starts across revisions. Both players use the same policy family and revision in each game. Point rate counts a draw as half a win. The design selected eight historical confirmation blocks for the two control matchups, six holdout blocks for trade and mobility, and four disjoint mirror blocks for initiative. The revision check reuses older seeds by design.

| Matchup | Old wins/draws/losses | Corrected wins/draws/losses | Old → corrected points |
| --- | ---: | ---: | ---: |
| Deckung und Ausweg vs Kontrolle Test 5 | 10/11/11 | 13/6/13 | 48% → 50% |
| Versteck und Schutz vs Kontrolle Test 5 | 4/11/17 | 6/6/20 | 30% → 28% |
| Bewegliche Front vs Handel und Spuk | 12/10/2 | 11/9/4 | 71% → 65% |

The counter's lead over the original protection recipe persisted under both corrected agents, about **22 percentage points** overall. The descriptive paired seed-block band is about **+5 to +38 points**. Control took six targets with Opętany from the counter and nine from the reference. Those counts are consistent with the board mechanism. They do not isolate a specific swap. The mobility edge against Handel und Spuk persisted, although its point estimate fell about 6 points. The descriptive shift band spans approximately −15 to +4 points. Opętany took seven targets from mobility in each revision.

## How the counter works

In a fixed final-round position, Sawa had one personal vote as the sole guest at the awakened tavern. The location bonus made her side's displayed total two, while the figure remained eligible for Opętany. Nurt Wisły moved her and raised her personal votes to two, closing that target. Wiosło flisaka provided an exit but still allowed an Opętany play at the new location. Hiding Sawa with Pajęczyna or suppressing effects first with Hejnalista prevented the takeover. Stopka's gaze protection allowed it. The current engine confirmed each outcome, including a legal close and scoring after a takeover. In a full corrected game, Handel und Spuk took Pan Twardowski and turned a 2–0 location total into 0–2.

## Initiative sandbox

The standard mirror closed with the original starter in all 16 games per revision. The sandbox draws final-round initiative from a separate seed-derived value and alternates the final six turns strictly. It split the closer 8–8. Under corrected agents, the original starter won 5 of 12 decisive baseline games and 4 of 11 decisive sandbox games. A comparison with a hypothetical score immediately before the last action changed the winner or draw classification in 5/16 and 6/16 games. Nine games per corrected variant had a trailing side after round two, and none of those trailing sides ultimately won. This four-block mirror does not settle general initiative or comeback effects. It combines two changes, so the result cannot isolate random initiative.

## Cache and archive disposition

The 240 comparison results required 120 new games and 120 compatible historical cache reads. Four additional deterministic reconstructions matched cached round scores, including identical action sequences in two cases for which the archive stored them. The measured cold test section used 5.18 CPU seconds and 3.56 seconds wall time. A warm rerun returned the same summaries from 240 cache hits and simulated zero games. Engine, variant, ordered decks, policy revisions, seed, seat and initiative distinguish the records.

The response graph records the revised edges separately from the old policies. The MAP-Elites archive retains its existing cells and finalists. Its control and mobility findings gain this narrow qualifier, and no candidate was removed or promoted based on the initiative probe. The remaining historical edges retain their previous information-advantage warning. This is a research checkpoint with no game release.

[Matchup edges by policy and revision](2026-12-27-fair-policy-recheck.csv) · [Initiative aggregates](2026-12-27-fair-policy-recheck-initiative.csv)
