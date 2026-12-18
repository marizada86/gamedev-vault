---
title: "TestCaseStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TestCaseStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TestCaseStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TestCaseStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 747420db6e586d4efa74d169a96bf1e38d3a0d97120be6b8a1eeca69c57ef946
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestCaseStatus

How a test ended in a run started by [`Class.TestService:RunTestsAsync()`](../classes/TestService.md).

- **Kind:** enum

## Description

How a test ended, as reported by [`Class.TestResult.Status`](../classes/TestResult.md). More items may be
added later, so treat an item you don't recognize as "didn't pass".

## Items

- **Pass** (value 0) — The test's callback returned and none of its checks failed.
- **Fail** (value 1) — A check in the test failed, or the test's callback threw an error.
- **TimedOut** (value 2) — The test ran past its [`Class.TestCase.TimeoutSec`](../classes/TestCase.md), or the place's script timeout stopped it. Counts as a failure.
- **Skipped** (value 3) — The test didn't produce a result, for example because it called [`Class.TestExecutionContext:Skip()`](../classes/TestExecutionContext.md). Doesn't count as a failure.
- **Cancelled** (value 4) — The run was cancelled before the test finished. Doesn't count as a failure.
- **Unsupported** (value 5) — The test needs something the current environment can't provide, so it didn't run. Doesn't count as a failure.
