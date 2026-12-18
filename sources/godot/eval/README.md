# Retrieval evaluation — Godot source

Questions in `questions.json` were fixed **before** running any search; expected pages were chosen from the Godot manual structure and checked only for existence, not for rank. Run: `node eval/run.cjs <test-project> <atena-add.cjs>` (the runner prints pass@3 and pass@5 per language).

Hypotheses declared before the first run (same method as the Roblox source):

- **H1** English questions: pass@3 ≥ 85% (22 questions).
- **H2** Portuguese questions: no translation exists and the Godot source has no glossary, so pass@3 ≤ 50% (4 questions); this is a limit to report, not a target.
- **H3** If H1 fails, the failing questions are listed with the top results and the cause is stated; no question is edited afterwards to make the result pass.

Results are appended below after the run, with limits.

## Result r1 (2026-12-18; commit a272665d44; 1,639 indexed files; ADD retrieval level 1, `--role` not used)

| Language | n | pass@3 | pass@5 |
|---|---|---|---|
| English | 22 | 14 (64%) | 17 (77%) |
| Portuguese | 4 | 0 | 0 |

- **H1 not met** (64% < 85%). Misses at rank > 3: E04 (autoload: Script* editor classes outrank the manual), E05 (@export), E08 (multiplayer RPC), E11 (Area2D signal), E14 (AnimationPlayer), E16 (audio buses), E17 (collision layers), E21 (Android export). Likely cause (not tested): 1,113 generated class pages with large member tables dominate lexical scores; short manual pages lose. Questions were not edited after the run.
- **H2 met** (0% ≤ 50%): Portuguese cannot match English text without a glossary; this is a limit.
- Not measured: whether reading the located page changes the agent's answers (needs use).
- Possible improvements, not applied: a curated topic map and PT→EN glossary for Godot (as in the Roblox source), or excluding `classes/` from a first install. Any new run would be a post-hoc r2.
