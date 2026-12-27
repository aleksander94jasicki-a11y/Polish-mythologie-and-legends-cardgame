# Podania: Balance research checkpoints

This research branch stores aggregate experiment findings and reusable test plans; it does not deploy game changes. The private development build and the public game are separate. Bot results are neither human playtesting nor proof of fun. Do not mix results from differing engine versions, opponent pools, or seed blocks.

## Checkpoint 2026-12-26 — development baseline v53

| Experiment | Matched bot games | Finding | Decision |
|---|---:|---|---|
| v49 broad audit | 23,040 | 44 decks; Opętany removal reduced its deck's direct comparison point rate from about 75% to 50%. Piotrowin triggered zero times in ordinary play. | Targeted variants rather than blanket buffs. |
| v50 Opętany | 6,144 | Holdout Handel und Spuk point rate 71.09% → 63.95% (normal), 72.54% → 65.29% (tactical). | Restrict takeover to visible enemy at same site with at most one current voice before site rule. |
| v51 Piotrowin/Skałka | 15,456 | Krone und vier Adler point rate 14.41% → 28.82% and 13.54% → 26.74% on first holdout; second holdout confirmed improvement, but still weak. | Lajkonik replaces Pierścień Kingi in example deck; Piotrowin variants did not meet criteria. |
| v52 narrow abilities | 13,056 | Ludzie played in 28/224 and 25/226 matches with card drawn; 53/53 restored voice. Rozejm alternate lost 4.34 pp in second normal-bot test. Kliny alternate chosen twice out of 505 legal tactical windows. | Ludzie restored an own silenced figure without hidden ally; other cards unchanged. |
| v53 1670 | 18,240 | Opaska plays 9→26 and 4→25 in final recheck. Al-Inkluziw activated 92/208 and 93/208 vs zero. Handel und Spuk point rate 56.94→57.29%, 50.69→50.87%. Kebab alternate did not reliably restore voices. | Opaska and Al-Inkluziw variants accepted; Kebab unchanged. |
| v53 initiative sandbox | 11,264 | Original starter won 56.8%/55.6% of decisive games; strict final alternation 34.7%/38.9%; independent final initiative 48.8%/50.5%. Comebacks remained rare. | Independent final initiative is a proposal only, not a released change. |

Normal/tactical figures are model-specific. Sample sizes are counts of completed bot games across each experiment, not independent human observations; do not aggregate or infer confidence intervals without underlying seed-level data.

## Next design: smaller, cumulative experiments

- Start from the last tested engine and use previous results to rank factors, not to retest the full space. Keep a versioned register of experiment IDs, parent checkpoint, hypothesis, candidate, controls, deck IDs, seed blocks, engine version, policies, game counts, outcomes, runtime, uncertainty, limitations, and decision.
- For rare combos and legal targeting use deterministic state fixtures and analytical draw probabilities. Regression-test previously accepted mechanics.
- Screen a few influential deck/card features with a fractional factorial or other targeted design; block on matched seed and initiative. Use separate RNG streams where possible. Keep minimum practical effect and stage sizes fixed in advance; do not repeatedly test significance with unadjusted intervals.
- Search deck combinations through constrained mutation and successive halving, respecting 15 unique cards plus 3 locations. Track multiple objectives: opponent-adjusted performance, risk/dispersion, dead draws, reachable combos, counterplay and reliability. Avoid optimizing only a single bot.
- Preserve candidates, results and negative findings in dated checkpoints and machine-readable data (CSV/JSON); cache by complete engine/deck/policy/seed key. Resume from checkpoints after interruption. Run independent holdouts only for promising candidates and disclose remaining uncertainty. No game release from a research checkpoint by itself.
- Prioritize a small set of plausible risk/pact, movement/combo, consistent positioning, control and hybrid decks. Find credible counters without imposing an artificial cycle.

Method references: [NIST sequential DOE](https://www.itl.nist.gov/div898/handbook/pri/section2/pri223.htm), [Glasserman & Yao on common random numbers](https://business.columbia.edu/sites/default/files-efs/pubfiles/4261/glasserman_yao_guidelines.pdf).

## Checkpoint 2026-12-27 — sequential search pilot

The fixed-budget comparison needed 604 fresh games for 1,040 requests, and a cached restart needed zero. It found no advantage for the archive over random search on the small holdout. The new control recipe remains a stress test, and the risk recipe needs human playtesting. The game version was not changed. See the [pilot and limits](2026-12-27-sequential-search.md) and [aggregate holdout results](2026-12-27-sequential-search.csv).

## Checkpoint 2026-12-27 — control counter follow-up

Two targeted deck factors went through screening, refinement, and a fresh holdout. The combined counter scored 64.1% against the control challenge, versus 43.8% for the existing protection reference. The paired lower bound missed the release threshold. The 252 planned outcome requests required 248 new games. A repeated run required zero. See the [control counter checkpoint](2026-12-27-control-counter.md) and [aggregate results](2026-12-27-control-counter.csv).

## Checkpoint 2026-12-27 — independent counter confirmation

The selected optional counter scored 50.0% versus 29.2% for its reference against the control challenge on twelve fresh mirrored seed blocks with two policies. Its paired gain was +20.8 points. Two bounded side checks found a stronger result against a trade hybrid and a roughly even mobility matchup. The pilot required 192 new games and four earlier-cache checks. See the [confirmation](2026-12-27-counter-confirmation.md) and [aggregate results](2026-12-27-counter-confirmation.csv).

## Checkpoint 2026-12-27 — agent-information pilot

A fixed 160-game probe and 16 exact historical reconstructions separate policy behavior from card behavior. Controlled hidden-information swaps affected the old evaluators. The single public-information comparator passed the targeted invariance tests and chose the pact wager 14/101 times compared with 10/96 under the old agents. It did not improve that deck's pooled point rate. See the [agent-information pilot](2026-12-27-agent-information-pilot.md) and [aggregate results](2026-12-27-agent-information-pilot.csv).

## Checkpoint 2026-12-27 — bot information correction

Targeted tests reproduced draw-order and opposing-hand advantages in the old agents. Seven hidden-state substitutions preserved both corrected choices. The fixed 144-game comparison found unchanged normal point rate and a 1.39-point tactical decrease, with broad uncertainty. Earlier bot balance findings may reflect the old evaluators' access to hidden information. See the [correction checkpoint](2026-12-27-bot-fairness.md) and [aggregate outcomes](2026-12-27-bot-fairness.csv).

## Checkpoint 2026-12-27 — targeted fair-policy recheck

The corrected agents preserved the relative lead of Deckung und Ausweg over the old protection recipe against the control challenge, and of mobility against Handel und Spuk. A small mirrored initiative probe remains inconclusive. The experiment reused 120 historical games and simulated 120 new comparison games. See the [paired report](2026-12-27-fair-policy-recheck.md), [response graph edges](2026-12-27-fair-policy-recheck.csv), and [initiative aggregates](2026-12-27-fair-policy-recheck-initiative.csv).

## Checkpoint 2026-12-27 — geprüfte Combo-Landkarte

Sechs Zugketten aus Reise, Wiederherstellung, Risiko, Schutz, 1670-Mix und Ortsaktivierung sind mit legalen Zugfolgen, Kontern und Ziehchancen dokumentiert. 26 Brettfälle und 123 Zugübergänge liefen ohne neue Simulationspartien. Das Spiel bleibt auf v55. Siehe [Combo-Landkarte](2026-12-27-combo-map.md), [Effektgraph](2026-12-27-combo-map.json) und [Ziehchancen](2026-12-27-combo-draw.csv).

## Checkpoint 2026-12-27 — drei Deckrezepte aus der Combo-Landkarte

Drei sparsame Mutationen wurden mit fairen Bots gegen Kontrolle, Schutz und Bewegung geprüft. Keine erfüllte die vorab festgelegte Aufnahmehürde. Das Screening nutzte 144 neue Partien und der Wiederanlauf 144 Cachetreffer. Verfügbar sind der [Vergleich](2026-12-27-combo-decks.md), [Mutationen und Ziehchancen](2026-12-27-combo-decks.json) sowie die [Matchup-Tabelle](2026-12-27-combo-decks.csv). Das Spiel bleibt auf v55.

## Checkpoint 2026-12-27 — Kliny und Rozejm unter fairen Bots

Vier isolierte Effekte wurden in 22 Brettprüfungen und einem begrenzten Screening mit 96 Partien geprüft. Zusätzliche Ziele führten zu keinem Ausspiel. Die stärkste erzwungene Kombination war Rozejms Rückzug mit persönlicher Wiederherstellung auf der Skałka. Keine Variante bestand die vorher gesetzte Hürde. Siehe [Brettfälle und Vergleich](2026-12-27-two-skills.md), [Matchup-Tabelle](2026-12-27-two-skills.csv) und [Variantenübersicht](2026-12-27-two-skills.json). Das Spiel bleibt auf v55.
