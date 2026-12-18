# Rojo eval — declared before the first run (2026-12-18)

15 English and 2 Portuguese questions, each with the accepted pages, written **before** any run and not edited afterwards (`questions.json`). Run: `node sources/rojo/eval/run.cjs <test-project> <atena-add.cjs>` after installing the source into a test project and running `atena-add index --apply`.

Hypotheses (declared, not results):
- **H1** English questions: pass@3 ≥ 85% (15 questions). The source is only 11 pages, so ranking is less contested.
- **H2** Portuguese questions: no translation or glossary exists, so pass@3 ≤ 50% (2 questions); a limit to report, not a target.
- **H3** If H1 fails, the failing questions are listed with the top results and the cause is stated; no question is edited afterwards.

Results: see the section below, filled after the run.

## Result (run 2026-12-18, `atena-add index/search`, questions not edited)

| Language | n | pass@3 | pass@5 |
|---|---|---|---|
| English | 15 | 15 (100%) | 15 (100%) |
| Portuguese | 2 | 0 (0%) | 1 (50%) |

- **H1 met** (100% ≥ 85%). Caveat: the source has only 11 pages, so the result says little about retrieval quality on larger sources.
- **H2 met** (0% ≤ 50% at pass@3): Portuguese needs a glossary; P02 reached rank 4 by chance of shared words.
