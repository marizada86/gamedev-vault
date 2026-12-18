---
title: "TestRunResult"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestRunResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestRunResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestRunResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f973917e98d936138c0666bf244005fc8624485681f7a097286b3c245d6e02aa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestRunResult

The outcome of a test run started by [`Class.TestService:RunTestsAsync()`](TestService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `TestRunResult` is returned by [`Class.TestService:RunTestsAsync()`](TestService.md) when a
run finishes. [`Status`](TestRunResult.md) is the outcome of the whole
run, the counts say how many tests ended each way, and
[`GetTests()`](TestRunResult.md) returns a [`Class.TestResult`](TestResult.md) for
each test.

A `TestRunResult` isn't an [`Class.Instance`](Instance.md) and can't be parented.

```lua
local TestService = game:GetService("TestService")

local result = TestService:RunTestsAsync()
print(result.Summary)
if result.Status ~= Enum.TestRunStatus.Pass then
	for _, test in result:GetTests() do
		if test.Status ~= Enum.TestCaseStatus.Pass and test.Status ~= Enum.TestCaseStatus.Skipped then
			warn(`{test.TestId}: {test.Status.Name}`)
		end
	end
end
```

## Properties

### TestRunResult.Duration

How long the run took, in seconds.

How long the whole run took, in seconds, from when
[`Class.TestService:RunTestsAsync()`](TestService.md) started it until its last test
finished.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestRunResult.Failed

The number of tests that failed or timed out.

The number of tests whose status is [`Enum.TestCaseStatus.Fail`](../enums/TestCaseStatus.md) or
[`Enum.TestCaseStatus.TimedOut`](../enums/TestCaseStatus.md).

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestRunResult.Passed

The number of tests that passed.

The number of tests whose status is [`Enum.TestCaseStatus.Pass`](../enums/TestCaseStatus.md).

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestRunResult.Skipped

The number of tests that were skipped.

The number of tests whose status is [`Enum.TestCaseStatus.Skipped`](../enums/TestCaseStatus.md).

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestRunResult.Status

The outcome of the whole run.

The outcome of the whole run:

- [`Enum.TestRunStatus.Pass`](../enums/TestRunStatus.md) if at least one test passed and none failed or
  timed out.
- [`Enum.TestRunStatus.Fail`](../enums/TestRunStatus.md) if any test failed or timed out.
- [`Enum.TestRunStatus.Skipped`](../enums/TestRunStatus.md) if tests matched the filter but every one
  was skipped.
- [`Enum.TestRunStatus.NoTests`](../enums/TestRunStatus.md) if no test was registered or matched the
  filter.

To decide whether a run passed, compare
[`Status`](TestRunResult.md) with [`Enum.TestRunStatus.Pass`](../enums/TestRunStatus.md).
Statuses may be added later, so don't treat everything other than
[`Enum.TestRunStatus.Fail`](../enums/TestRunStatus.md) as a pass.

- **Type:** `TestRunStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestRunResult.Summary

A one-line description of the run's results.

A one-line description of the run for people to read, such as
`3 passed, 1 failed, 0 skipped (4 total) in 812ms`. It's also printed to
the **Output** window when the run ends. Its wording may change, so read
the counts from [`Passed`](TestRunResult.md),
[`Failed`](TestRunResult.md),
[`Skipped`](TestRunResult.md), and
[`Total`](TestRunResult.md) rather than parsing it.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestRunResult.Total

The number of tests the run included.

The number of tests the run included: every test that was registered when
[`Class.TestService:RunTestsAsync()`](TestService.md) was called and matched its filter.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### TestRunResult:GetTests

Returns the result of each test in the run.

Returns a [`Class.TestResult`](TestResult.md) for each test in the run, in the order the
tests ran.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of [`Class.TestResult`](TestResult.md) objects, in the order the tests ran.
