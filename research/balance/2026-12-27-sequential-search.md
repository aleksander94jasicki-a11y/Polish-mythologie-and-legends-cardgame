# Sequential deck-search pilot — 2026-12-27

Parent checkpoint: [method selection](METHODS.md). Development baseline: v53 standard rules. Status: experiment completed. The findings are exploratory, so no candidate advances to a game release.

## Fixed test plan

- Five niches: pact/risk, positioning, travel/combo, control and hybrid. Each started with an existing legal reference and three curated binary changes, two card slots and one location slot. Mutations preserved fifteen unique cards and three unique locations. All candidates passed the deck validator.
- The archive arm screened the reference and a four-run half-fraction of the three binary factors (including the reference). It retained two candidates while preserving distinct behavior where possible and introduced one legal neighbor of an elite from a sparsely represented bin. The control arm sampled mutations at random, ranked them within each niche and introduced a new random mutation. The nominal budget was 520 game requests per arm.
- Screening used two seed/opponent blocks. Refinement added two blocks. An independently fixed holdout used four fresh seed/opponent blocks and two separate agent policies. Every block included both starting sides, giving 16 held games per finalist and its paired reference. The first four blocks are for selection only. A site swap can change the location pool, and changes to the available actions can cause bot random streams to diverge despite using the same seed.
- The behavioral archive used coarse bins of observed movement and disruption choices. Point rate, with draws counting half, was the selection outcome. An exploratory survival threshold was a gain of at least five percentage points under each policy and a positive lower bound on the exploratory paired seed bootstrap. The sample remains too small for a release finding. With four seed blocks, the intervals describe these games and should not be interpreted as calibrated generalization intervals.
- Deterministic state checks exercised random upside and failure, positional protection, travel into a site and its interruption, target eligibility and recovery of legal counterplay. Analytical opening-hand odds were evaluated separately. Neither rules changes nor model-predicted games entered the pilot.

## Results

| Measurement | Result |
|---|---:|
| Nominal game requests | 1,040 total |
| Fresh completed games | 604 |
| Hits from earlier compatible logs | 96 |
| Repeated requests served from the same run | 340 |
| Simulation and analysis with an initialized engine | 12.30 CPU s, 10.06 s wall time |
| Verified restart from the saved cache | 0 new games, identical results |
| Niche × behavior cells during search | archive 11, random 10 |
| Distinct behavior cells on holdout | 3 for each arm |
| Archive vs random, holdout point-rate difference | −2.5 pp, descriptive paired interval −5.0 to +0.6 pp |

The risk candidate from random search gained 15.6 points over its reference on the holdout, but the optional risk choice was used just once. That makes it a human-playtest candidate rather than evidence of a reliable risk deck. The travel mutation moved in opposite directions under the two policies. The two hybrid finalists produced identical holdout scores to their reference in this sample. The new control candidate went 7–1–0 under each policy. A reliable counter to that candidate is still missing, so its result is a stress-test finding.

Earlier compatible v53 logs give one useful directed edge to keep: an established travel deck scored 61.9% and 63.8% against an established trade/control hybrid in 80 games per bot (normal 32–35–13, tactical 34–34–12). The same travel deck scored 64.4% and 58.1% against an established disruption deck (normal 40–23–17, tactical 31–31–18). These are separate historical tests. They do not establish an edge against the new control candidate. Preferred next test is a bounded response check against the new candidate with the travel deck and a targeted protection list, alongside a human comparison for the risk deck. The goal is viable responses, with no target of equal point rates or a prescribed cycle.

[Aggregate holdout table](2026-12-27-sequential-search.csv) · [NIST on sequential design](https://www.itl.nist.gov/div898/handbook/pri/section2/pri223.htm) · [Fontaine et al. on deck search](https://arxiv.org/abs/1904.10656) · [Glasserman and Yao on common random numbers](https://business.columbia.edu/sites/default/files-efs/pubfiles/4261/glasserman_yao_guidelines.pdf) · [Hernandez et al. on metagame response graphs](https://arxiv.org/abs/2006.04419).
