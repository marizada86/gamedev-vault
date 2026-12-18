---
title: "TestResult"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 29ee1b09f8fe384fae806502645b5f16600df7f1ffa5b97e0bea9df2455aae9f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestResult

The outcome of one test in a test run.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `TestResult` is the outcome of one test in a run started by
[`Class.TestService:RunTestsAsync()`](TestService.md). Get them from
[`Class.TestRunResult:GetTests()`](TestRunResult.md).

[`Status`](TestResult.md) says how the test ended. For a test that
didn't pass, [`GetFailures()`](TestResult.md) lists the checks
that failed, [`UncaughtError`](TestResult.md) holds any error
the test threw, and [`SkipReason`](TestResult.md) says why a
skipped test was skipped.

A `TestResult` isn't an [`Class.Instance`](Instance.md) and can't be parented.

```lua
local TestService = game:GetService("TestService")

local result = TestService:RunTestsAsync()
for _, test in result:GetTests() do
	if test.Status == Enum.TestCaseStatus.Skipped then
		print(`{test.TestId} skipped: {test.SkipReason}`)
	elseif test.Status == Enum.TestCaseStatus.TimedOut then
		warn(`{test.TestId} timed out after {test.Duration}s`)
	elseif test.UncaughtError ~= "" then
		warn(`{test.TestId} threw: {test.UncaughtError}`)
	elseif test.FailedChecks > 0 then
		warn(`{test.TestId}: {test.FailedChecks} of {test.PassedChecks + test.FailedChecks} checks failed`)
	end
end
```

## Properties

### TestResult.Duration

How long the test ran, in seconds.

How long the test ran, in seconds, including any time it spent yielding.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.FailedChecks

The number of [`Class.TestCase:Check()`](TestCase.md) and [`Class.TestCase:Require()`](TestCase.md)
calls that failed.

The number of [`Class.TestCase:Check()`](TestCase.md) and [`Class.TestCase:Require()`](TestCase.md)
calls in the test that failed.
[`GetFailures()`](TestResult.md) returns the details of each
one, up to the first 1000. Past that,
[`FailedChecks`](TestResult.md) keeps counting but no more
details are kept.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.PassedChecks

The number of [`Class.TestCase:Check()`](TestCase.md) and [`Class.TestCase:Require()`](TestCase.md)
calls that passed.

The number of [`Class.TestCase:Check()`](TestCase.md) and [`Class.TestCase:Require()`](TestCase.md)
calls in the test that passed.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.SkipReason

Why the test was skipped.

Why the test was skipped: the reason passed to
[`Class.TestExecutionContext:Skip()`](TestExecutionContext.md), or a message from the engine when it
skipped the test itself, for example because the script that registered
the test's callback no longer exists. It's empty if
[`Status`](TestResult.md) isn't [`Enum.TestCaseStatus.Skipped`](../enums/TestCaseStatus.md), or
if the test called [`Class.TestExecutionContext:Skip()`](TestExecutionContext.md) without a reason.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.Status

How the test ended.

How the test ended: [`Enum.TestCaseStatus.Pass`](../enums/TestCaseStatus.md),
[`Enum.TestCaseStatus.Fail`](../enums/TestCaseStatus.md), [`Enum.TestCaseStatus.TimedOut`](../enums/TestCaseStatus.md), or
[`Enum.TestCaseStatus.Skipped`](../enums/TestCaseStatus.md). More statuses may be added later, so treat
a status you don't recognize as "didn't pass."

- **Type:** `TestCaseStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.SuiteName

The name of the suite the test belongs to.

The [`Class.TestCase.SuiteName`](TestCase.md) of the test this result is for.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.TestId

The ID of the test this result is for.

The [`Class.TestCase.TestId`](TestCase.md) of the test this result is for. Pass it as the
`TestId` filter of [`Class.TestService:RunTestsAsync()`](TestService.md) to run the test
again on its own.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.TestName

The name of the test this result is for.

The [`Class.TestCase.TestName`](TestCase.md) of the test this result is for.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestResult.UncaughtError

The error the test threw, if any.

The message of an error that ended the test's callback and that no check
accounts for, such as indexing `nil`. If the callback threw something
other than a string or number, such as a table, an Instance, or `nil`, or
threw an empty string, this is a general message from the engine. For a
test the place's script timeout stopped, [`Status`](TestResult.md)
is [`Enum.TestCaseStatus.TimedOut`](../enums/TestCaseStatus.md) and this holds the timeout error.

It's empty when the test didn't throw, and also when it stopped because of
a failed [`Class.TestCase:Require()`](TestCase.md) or
[`Class.TestExecutionContext:Skip()`](TestExecutionContext.md). Those are reported through
[`GetFailures()`](TestResult.md) and
[`SkipReason`](TestResult.md) instead.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### TestResult:GetFailures

Returns the checks that failed in the test.

Returns a [`Class.TestFailure`](TestFailure.md) for each [`Class.TestCase:Check()`](TestCase.md) and
[`Class.TestCase:Require()`](TestCase.md) call that failed in the test, in the order they
failed, up to the first 1000. The array is empty if no check failed, even
when the test failed by throwing an error; see
[`UncaughtError`](TestResult.md) for that.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of [`Class.TestFailure`](TestFailure.md) objects, in the order the checks failed.

### TestResult:GetTestTags

Returns the tags of the test this result is for.

Returns the tags of the test this result is for, the same as
[`Class.TestCase:GetTestTags()`](TestCase.md).

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of strings.
