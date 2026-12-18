# Luau eval — declared before the first run (2026-12-18)

20 English and 3 Portuguese questions, each with the accepted pages, written **before** any run and not edited afterwards (`questions.json`). Run: `node sources/luau/eval/run.cjs <test-project> <atena-add.cjs>` after installing the source into a test project and running `atena-add index --apply`.

Hypotheses (declared, not results):
- **H1** English questions: pass@3 ≥ 85% (20 questions).
- **H2** Portuguese questions: no translation or glossary exists, so pass@3 ≤ 50% (3 questions); a limit to report, not a target.
- **H3** If H1 fails, the failing questions are listed with the top results and the cause is stated; no question is edited afterwards.

Results: see the section below, filled after the run.

## Result (run 2026-12-18, `atena-add index/search`, questions not edited)

| Language | n | pass@3 | pass@5 |
|---|---|---|---|
| English | 20 | 15 (75%) | 16 (80%) |
| Portuguese | 3 | 0 (0%) | 0 (0%) |

- **H1 not met** (75% < 85%). Misses at rank > 3: E01 (generics), E02 (refinements), E06 (table library), E10 (performance), E20 (why Luau). Top results were `reference/types-library.md` (E01, E06), `types/basic-types.md` (E02), `types/tables.md` (E10) and `reference/api.md` (E20). Likely cause (not tested): long reference pages repeat the query terms and outrank the short guide pages.
- **H2 met** (0% ≤ 50%): Portuguese cannot match English text without a glossary; this is a limit.
- Possible improvements, not applied: a curated topic map, or a PT→EN glossary. Any new run would be a post-hoc r2.
