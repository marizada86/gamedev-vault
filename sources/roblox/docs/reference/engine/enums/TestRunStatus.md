---
title: "TestRunStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TestRunStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TestRunStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TestRunStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3878a17b883e9e8481d157f85c532a4824b16db7389f7fd3ea0639c9e1ff10d7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestRunStatus

The outcome of a run started by [`Class.TestService:RunTestsAsync()`](../classes/TestService.md).

- **Kind:** enum

## Description

The outcome of a whole test run, as reported by [`Class.TestRunResult.Status`](../classes/TestRunResult.md).
To decide whether a run passed, compare against [`Enum.TestRunStatus.Pass`](TestRunStatus.md).
More items may be added later.

## Items

- **Pass** (value 0) — At least one test passed, and no test failed or timed out.
- **Fail** (value 1) — At least one test failed or timed out.
- **NoTests** (value 2) — No registered test matched the run's filter, so nothing ran.
- **Skipped** (value 3) — Tests were selected, but every one was skipped.
