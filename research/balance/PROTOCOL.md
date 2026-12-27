# Podania research protocol — adopted 2026-12-27

Read and reuse README.md, METHODS.md and dated checkpoints before proposing experiments. This is the default procedure for future balance work; not an engine rule change.

1. State the problem, hypothesis, competing explanations and practical decision threshold. A rare card play is not automatically a weak card. Inspect saved traces and use analytic draw odds.
2. Check legal state/interaction fixtures and the existing combo graph (including opponents' effective counters); reject broken or impossible candidates without running games.
3. For effects, use sequential DOE to isolate controllable factors and salient interactions. For combinatorial deck selection, use a small MAP-Elites-style quality-diversity archive with legal targeted mutations and optional successive halving within niches. Preserve strategic diversity rather than maximizing one global win rate.
4. Predeclare matched seed/initiative blocks and a simulation budget, then screen and eliminate only clearly inferior/invalid candidates. Paired common random numbers when synchronized; independent holdouts, report uncertainty, avoid repeated unadjusted significance tests.
5. Update the directed response graph and evaluate multiple criteria (counterplay, reliability/variance, reachability, minimum disruption). Do not demand identical win rates. Keep bot information boundaries; selective bounded information-set search for difficult decisions, not default expensive play.
6. Only consider a surrogate model after enough compatible training examples and out-of-family validation. Compare it to simple random/heuristic search at the same simulator budget. Predicted evaluations are not games.
7. Save every new result, including negative findings and candidate IDs with complete engine/variant/deck/opponent/seed/policy/initiative key. Use versioned cache and verified state fixtures in authorized private work storage. Record aggregate experiment findings and method updates here only; no private source, assets, credentials, personal information or private site links in this public branch. No merge to main or public deployment.
8. Test the chosen change through the real preview entry point and preserve existing game behavior. Human playtesting is necessary to validate fun, not just bot balance. Report actual new/reused games, CPU time, uncertainty, archive coverage, novel chains and decision; no arbitrary volume targets.

## Evidence supporting the choice

- [Hearthstone evolutionary deckbuilding](https://iris.polito.it/bitstream/11583/2706329/1/2018-kbsys.pdf)
- [Hearthstone MAP-Elites with Sliding Boundaries](https://arxiv.org/pdf/1904.10656)
- [Surrogate-assisted MAP-Elites](https://arxiv.org/pdf/2112.03534): archive coverage 31.86% versus 14.36% standard MAP-Elites in authors' Hearthstone setup (Table 1); not a Podania benchmark.
- [Sequential DOE](https://www.itl.nist.gov/div898/handbook/pri/section2/pri223.htm), [common random numbers](https://business.columbia.edu/sites/default/files-efs/pubfiles/4261/glasserman_yao_guidelines.pdf), [Successive Halving](https://proceedings.mlr.press/v51/jamieson16.pdf).
- [Multiobjective Hearthstone balance](https://arxiv.org/pdf/1907.01623) and [target response-graph balancing](https://arxiv.org/pdf/2006.04419).
- [Coevolution of Hearthstone agents](https://arxiv.org/pdf/2410.19681) and [Information Set MCTS](https://eprints.whiterose.ac.uk/id/eprint/75048/1/CowlingPowleyWhitehouse2012.pdf).
- [Human-centered numerical balancing for CCGs](https://faculty.washington.edu/weicaics/paper/papers/TairanZGZC2025.pdf).

Current Podania pilot shows cache reuse and targeted state checks are useful. MAP-Elites has not yet been shown superior to random search on fresh seeds in our own pilot. Retain the baseline and continue measuring sample efficiency rather than assuming success.
