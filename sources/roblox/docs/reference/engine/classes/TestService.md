---
title: "TestService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 746362995686ec11442cb86c2226dfc7f7bc29f55d7f2626ceeee128d4b35d02
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestService

Registers and runs automated tests written in Luau while playtesting your
experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Service

## Description

`TestService` lets you write automated tests for your experience in Luau and
run them inside a live playtest, against the same scripts, physics, and
replication your players get. Register each test with a callback, run them
with [`RunTestsAsync()`](TestService.md), and read the
returned [`Class.TestRunResult`](TestRunResult.md) to see what passed and what failed.

###### Where tests can run

The test APIs only work while `TestService.Enabled` is `true`. That's the case
while playtesting in Studio (**Play**, **Play Here**, or **Run**) and on a
Team Test server. [`Enabled`](TestService.md) is `false` in Edit mode
(including the command bar while you're editing) and in live servers, and
there every method below throws an error. Tests can't run in a published
experience.

###### Writing a test

A test is a callback registered with
[`RegisterTest()`](TestService.md). The callback receives the
test's [`Class.TestCase`](TestCase.md) and a [`Class.TestExecutionContext`](TestExecutionContext.md). Inside the
callback:

- [`Class.TestCase:Check()`](TestCase.md) compares a value to the one you expect. A mismatch
  is recorded as a failure, and the test keeps running.
- [`Class.TestCase:Require()`](TestCase.md) does the same comparison, but a mismatch also
  stops the test right away. Use it when the rest of the test can't continue,
  such as when a part it needs doesn't exist.
- [`Class.TestExecutionContext:Skip()`](TestExecutionContext.md) stops the test and records it as
  skipped, for example when it doesn't apply on the current device. If a check
  fails in the test, or the callback catches the skip and then throws a
  different error, the test fails instead.

A test passes if its callback returns with no failed checks. It fails if any
check failed or if the callback throws an error. A test can yield (for
example, with `task.wait()` or by waiting on an event), and it times out if it
runs longer than its [`Class.TestCase.TimeoutSec`](TestCase.md).

Group related tests with [`RegisterSuite()`](TestService.md).
Tests in a suite inherit the suite's tags and timeout.

```lua
-- Script in ServerScriptService
local TestService = game:GetService("TestService")
local Workspace = game:GetService("Workspace")

if not TestService.Enabled then
	return -- Not playtesting
end

local doorSuite = TestService:RegisterSuite("Door", { Tags = { "gameplay" } })

doorSuite:RegisterTest("starts closed", function(test)
	local door = Workspace:FindFirstChild("Door")
	test:Require(door ~= nil, true, "Workspace.Door should exist")
	test:Check(door:GetAttribute("Open"), false)
end)

doorSuite:RegisterTest("opens when triggered", function(test)
	local door = Workspace.Door
	door:SetAttribute("Open", true)
	task.wait(0.5) -- Let the door animate
	test:Check(door.CanCollide, false, "an open door shouldn't block players")
end, { TimeoutSec = 5 })

local result = TestService:RunTestsAsync()
print(result.Summary) -- 2 passed, 0 failed, 0 skipped (2 total) in 512ms
```

###### Reading results

[`RunTestsAsync()`](TestService.md) yields until every test it
selects has finished and returns a [`Class.TestRunResult`](TestRunResult.md). Check its
[`Class.TestRunResult.Status`](TestRunResult.md) against [`Enum.TestRunStatus.Pass`](../enums/TestRunStatus.md) to decide if
the run passed, and call [`Class.TestRunResult:GetTests()`](TestRunResult.md) for a
[`Class.TestResult`](TestResult.md) per test. Each failed check is a [`Class.TestFailure`](TestFailure.md) with
the expected and actual values and the line it came from.

```lua
local result = TestService:RunTestsAsync({ Suite = "Door" })
if result.Status ~= Enum.TestRunStatus.Pass then
	for _, test in result:GetTests() do
		if test.Status == Enum.TestCaseStatus.Fail or test.Status == Enum.TestCaseStatus.TimedOut then
			warn(test.TestId, test.UncaughtError)
			for _, failure in test:GetFailures() do
				warn(`  line {failure.Line}: {failure.Message}`)
			end
		end
	end
end
```

[`RunTestsAsync()`](TestService.md) also prints a summary of
the run to the **Output** window, followed by the [`Class.TestResult.TestId`](TestResult.md) of
each test that failed or timed out and why: its timeout, its uncaught error,
or its first failed check.

###### Test IDs

Each test has a [`Class.TestCase.TestId`](TestCase.md) that identifies it in results and
filters. It's built from the suite and test names, but treat it as an opaque
string: read it from [`Class.TestCase.TestId`](TestCase.md) or [`Class.TestResult.TestId`](TestResult.md)
rather than building it yourself.

## Properties

### TestService.Enabled

Whether tests can be registered and run in the current session.

Whether tests can be registered and run in the current session. This is
`true` while playtesting in Studio and on a Team Test server. It's `false`
in Edit mode (including the command bar while you're editing) and in live
servers.

While [`Enabled`](TestService.md) is `false`,
[`RegisterTest()`](TestService.md),
[`RegisterSuite()`](TestService.md),
[`RunTestsAsync()`](TestService.md),
[`ListTests()`](TestService.md), and
[`ResetTestRegistry()`](TestService.md) throw an
error, so check it before registering tests from a script that also runs
in live servers.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### TestService:ListTests

Returns every registered test.

Returns every registered test as a [`Class.TestCase`](TestCase.md), in the order the
tests were registered, including tests registered with
[`Class.TestSuite:RegisterTest()`](TestSuite.md). Use it to see what
[`RunTestsAsync()`](TestService.md) can run, or to build a
test picker.

Throws an error if [`Enabled`](TestService.md) is `false`.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of [`Class.TestCase`](TestCase.md) objects in the order they were registered.

### TestService:RegisterSuite

Creates a named group of tests that share tags and a timeout.

Creates a suite: a named group of tests. Register tests in it with
[`Class.TestSuite:RegisterTest()`](TestSuite.md). Every test in the suite gets the suite's
tags and timeout, and you can select the whole suite with the `Suite`
filter of [`RunTestsAsync()`](TestService.md).

The `options` table accepts:

- `Tags`: an array of strings. Tests in the suite get these tags in
  addition to their own.
- `TimeoutSec`: the default timeout for tests in the suite, from `0` to
  `86400` seconds. Defaults to `30`. A test can override it with its own
  `TimeoutSec`.

Calling [`RegisterSuite()`](TestService.md) again with the
same name and no `options` (or an empty table) returns the existing suite,
so several scripts can add tests to one suite. If the second call passes
`options`, they must match the original (tags in any order), with any
field you leave out counting as its default, or the call throws an error.

Throws an error if [`Enabled`](TestService.md) is `false`, if
`suiteName` is empty, if `Tags` isn't an array of strings, or if
`TimeoutSec` isn't a number from `0` to `86400`.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `suiteName` (`string`) — The name of the suite. Must not be empty.
- `options` (`Dictionary`, default `nil`) — Optional settings for the suite: `Tags` (an array of strings) and `TimeoutSec` (a number of seconds).

**Returns**

- `TestSuite` — The [`Class.TestSuite`](TestSuite.md), which you use to register tests in it.

### TestService:RegisterTest

Registers a test so [`RunTestsAsync()`](TestService.md)
can run it.

Registers a test. The test doesn't run until you call
[`RunTestsAsync()`](TestService.md). Tests registered with
this method belong to the `Default` suite; to put a test in your own
suite, use [`Class.TestSuite:RegisterTest()`](TestSuite.md).

When the test runs, `callback` is called with two arguments: the test's
[`Class.TestCase`](TestCase.md), which you use to check values, and a
[`Class.TestExecutionContext`](TestExecutionContext.md), which you use to skip the test. The callback
can yield.

The `options` table accepts:

- `Tags`: an array of strings that you can select tests by with the
  `IncludeTags` filter of
  [`RunTestsAsync()`](TestService.md).
- `TimeoutSec`: how long the test can run, from `0` to `86400` seconds.
  Defaults to `30`. A test that runs longer is reported as
  [`Enum.TestCaseStatus.TimedOut`](../enums/TestCaseStatus.md). If the test is yielding when its time
  runs out, it's stopped there, though threads it spawned keep running. If
  it's running without yielding, it's reported as timed out when it
  finishes. Set `TimeoutSec` to `0` for no per-test timeout. Either way,
  the place's script timeout still stops a test that runs too long without
  yielding, and that test is reported as timed out too.

Each test in a suite must have a unique name. Throws an error if
[`Enabled`](TestService.md) is `false`, if `testName` is empty or
is already registered in the suite, if `Tags` isn't an array of strings,
or if `TimeoutSec` isn't a number from `0` to `86400`.

```lua
local TestService = game:GetService("TestService")

TestService:RegisterTest("spawn location exists", function(test)
	local spawnLocation = workspace:FindFirstChildWhichIsA("SpawnLocation")
	test:Check(spawnLocation ~= nil, true, "the place needs a SpawnLocation")
end, { Tags = { "smoke" } })
```

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `testName` (`string`) — The name of the test. Must not be empty.
- `callback` (`Function`) — The function that runs the test. It receives the test's [`Class.TestCase`](TestCase.md) and a [`Class.TestExecutionContext`](TestExecutionContext.md).
- `options` (`Dictionary`, default `nil`) — Optional settings for the test: `Tags` (an array of strings) and `TimeoutSec` (a number of seconds).

**Returns**

- `TestCase` — The `TestCase` for the registered test.

### TestService:ResetTestRegistry

Removes every registered test and suite.

Removes every registered test and suite, so you can register a fresh set.
[`Class.TestCase`](TestCase.md) objects you already hold stay readable but no longer run.
A [`Class.TestSuite`](TestSuite.md) from before the reset still registers tests with its
old settings, but it's no longer the registered suite of that name. Call
[`RegisterSuite()`](TestService.md) again to get the
current one.

Throws an error if [`Enabled`](TestService.md) is `false` or if a
test run is in progress.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### TestService:RunTestsAsync

Runs the registered tests one at a time and yields until they finish.

Runs the registered tests one at a time, in the order they were
registered, and yields until the last one finishes. It returns a
[`Class.TestRunResult`](TestRunResult.md) and prints a summary of the run to the **Output**
window.

The optional `filter` table selects which tests run. A test runs only if
it matches every field you set:

- `TestId`: a string. Matches the test with exactly this
  [`Class.TestCase.TestId`](TestCase.md).
- `Suite`: a string. Matches tests in the suite with this name.
- `NamePattern`: a string. Matches tests whose name contains this text.
  The match is case-sensitive and is plain text, not a string pattern.
- `IncludeTags`: an array of strings. Matches tests that have at least one
  of these tags.

```lua
-- Run the "gameplay" tests in the Door suite
local result = TestService:RunTestsAsync({ Suite = "Door", IncludeTags = { "gameplay" } })
```

The run uses the tests that were registered when it started; tests
registered during the run wait for the next one. Only one run can be in
progress at a time.

Throws an error if [`Enabled`](TestService.md) is `false`, if
another run is in progress, if `filter` has a field not listed above, if a
field has the wrong type, or if `TestId`, `Suite`, or `IncludeTags` is
empty.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `filter` (`Dictionary`, default `nil`) — Optional fields that select which tests run: `TestId`, `Suite`, `NamePattern`, and `IncludeTags`. Omit it to run every registered test.

**Returns**

- `TestRunResult` — A [`Class.TestRunResult`](TestRunResult.md) with the outcome of the run and of each test.

## Events

### TestService.TestRegistryChanged

Fires after tests or suites are registered or the registry is reset.

Fires after tests or suites are registered or after
[`ResetTestRegistry()`](TestService.md) is called. It
fires at most once per [`Class.RunService.Heartbeat`](RunService.md), so a script that
registers many tests at once doesn't flood listeners. Call
[`ListTests()`](TestService.md) to see the current tests.

```lua
local TestService = game:GetService("TestService")

TestService.TestRegistryChanged:Connect(function()
	for _, test in TestService:ListTests() do
		print(test.TestId, table.concat(test:GetTestTags(), ", "))
	end
end)
```

- **security:** None
