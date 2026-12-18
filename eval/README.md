# Retrieval evaluation (pilot) — hypotheses declared BEFORE running

Corpus: pilot scope (112 files, commit e41b664). Engine: `atena-add search` lexical BM25 (RETRIEVAL.md, level 1).
Metric: PASS@3 = at least one expected file among the top 3 results; PASS@5 likewise. Expected files were chosen
before searching, from the file list only (not from search output).

Hypotheses (written before the first run):
- H1: English queries with exact API terms reach PASS@3 >= 85%.
- H2: Portuguese queries, with no English API term, reach PASS@3 < 50% (lexical search does not translate).
- H3: Queries naming a concept that is split between a guide and an API page succeed if either is accepted.
Honest limit: 26 questions written by the maintainer's assistant; not independent, not a user study.
