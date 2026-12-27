# Control counter follow-up — 2026-12-27

This experiment follows the [sequential deck-search pilot](2026-12-27-sequential-search.md) on the v53 development baseline. Decision: keep the combined counter available for optional playtesting. Evidence falls short of the predeclared release gate. No game release.

## Design and effort

The pilot cache and its deck definitions were reused. Thirty-two earlier games were replayed for move-level diagnosis, and all reconstructed final margins matched their existing entries. The follow-up used a small two-factor design. One factor improves position and narrow protection, and the other improves relocation. The experiment screened the four combinations and a reference mobility deck. Two candidates went into refinement, then one went into a fresh holdout with both reference decks. There were two independent agent policies, mirrored initiative within each seed, and eight fresh primary holdout seed blocks. The sentinel matchups used distinct seeds.

Of 252 planned outcome requests, 248 were newly simulated and four read from the earlier pilot cache. Warm restart returned identical outcomes with zero new simulations. The first follow-up cost about six CPU seconds, including cache writes and statistics, and roughly 4.5 seconds wall time. The 32 trajectory reconstructions are separate diagnostic work. Targeted rule fixtures checked solo strength and its loss when grouped, protection scope, and which destinations remain legal when leaving an obstacle.

## Primary holdout

| List vs control challenge | Normal W–D–L | Tactical W–D–L | Point rate |
|---|---:|---:|---:|
| Combined counter | 8–3–5 | 8–6–2 | 64.1% |
| Protection reference | 4–6–6 | 4–6–6 | 43.8% |
| Mobility reference | 3–6–7 | 3–5–8 | 35.9% |

Draws count half. The combined counter improved by 20.3 percentage points over the protection reference. Its paired descriptive seed interval was −1.6 to +42.2 points, which misses the predeclared positive lower bound. Against the mobility reference the difference was +28.1 points, interval +6.3 to +51.6. Control made seven successful targeted takeovers against the combined counter, 14 against the protection reference and 21 against the mobility reference. The corresponding targeted silence counts were 26, 22 and 30. Those results fit a specific counter mechanism rather than immunity to disruption. The combined list scored 3–4–5 against a trade hybrid and 6–4–2 against a pact list, 12 games each. The screen and refinement selected combinations of swaps; the held comparison cannot isolate individual cards.

**Pact diagnosis.** Across eight reconstructed pilot games per policy, the risk option was legal in 15 normal-bot decisions and 17 tactical-bot decisions. It was selected once by the normal bot and never by the tactical bot. The safe mode of the same card was played repeatedly. A deterministic position confirmed a hit can take a contested location and a miss can lose it. The current data support a real tactical choice with sparse uptake, rather than a frequent volatility mechanism. Human decisions remain to be observed.

[Holdout and sentinel aggregates](2026-12-27-control-counter.csv). No human balance tests. The private experimental data, deck definitions and game files are kept outside this branch.
