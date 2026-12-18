---
title: "TestCase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestCase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestCase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestCase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0c48cbfbefd21696c8890f560bafc4657d1d96778fee24b0cce0bb61f880b283
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestCase

A registered test, used inside its callback to check values.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `TestCase` is a test registered with [`Class.TestService:RegisterTest()`](TestService.md) or
[`Class.TestSuite:RegisterTest()`](TestSuite.md). It's passed as the first argument to the
test's callback, where you call [`Check()`](TestCase.md) and
[`Require()`](TestCase.md) to compare the values your code produces
with the values you expect.

[`Class.TestService:ListTests()`](TestService.md) also returns `TestCase` objects, which you can
use to see each test's name, ID, tags, and timeout. A `TestCase` isn't an
[`Class.Instance`](Instance.md) and can't be parented.

```lua
local TestService = game:GetService("TestService")

TestService:RegisterTest("health starts full", function(test)
	local humanoid = Instance.new("Humanoid")
	test:Check(humanoid.Health, humanoid.MaxHealth)
	test:Check({ humanoid.Health, humanoid.MaxHealth }, { 100, 100 }, "default health")
end)
```

## Properties

### TestCase.SuiteName

The name of the suite the test belongs to.

The name of the [`Class.TestSuite`](TestSuite.md) the test belongs to. Tests registered
with [`Class.TestService:RegisterTest()`](TestService.md) belong to the `Default` suite.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestCase.TestId

A string that uniquely identifies the test.

A string that uniquely identifies the test among all registered tests.
Pass it as the `TestId` filter of [`Class.TestService:RunTestsAsync()`](TestService.md) to
run just this test, and use it to match the test with its
[`Class.TestResult`](TestResult.md).

The ID is built from the suite and test names, but its format isn't
guaranteed, so read it from this property rather than building it
yourself.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestCase.TestName

The name the test was registered with.

The name passed to [`Class.TestService:RegisterTest()`](TestService.md) or
[`Class.TestSuite:RegisterTest()`](TestSuite.md) when the test was registered.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestCase.TimeoutSec

How many seconds the test can run before it times out.

How many seconds the test can run before it's reported as
[`Enum.TestCaseStatus.TimedOut`](../enums/TestCaseStatus.md). It comes from the test's `TimeoutSec`
option, or from its suite's when the test doesn't set one, and defaults to
`30`. A value of `0` means the test has no per-test timeout.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### TestCase:Check

Records a failure if a value isn't equal to the expected value, and lets
the test continue.

Compares `actualValue` with `expectedValue`. If they aren't equal, the
check records a [`Class.TestFailure`](TestFailure.md) and the test will fail, but the
callback keeps running, so one run can report several failed checks. To
stop the test at the first mismatch instead, use
[`Require()`](TestCase.md).

Values are compared as follows:

- Values of different types are never equal, so `1` and `"1"` don't match.
- Numbers, strings, booleans, and [`Datatype.Vector3`](../datatypes/Vector3.md) values are compared
  by value. `NaN` is never equal to itself.
- Tables are compared by their contents: both tables must have the same
  keys, with values that are equal by these same rules. A table with an
  `__eq` metamethod is compared with `==` instead.
- [`Instances`](Instance.md), functions, and threads are equal only if
  they're the same object.
- Other Roblox data types are compared with `==`.

`message` must be a string, a number, or `nil`. Checks only count while
the test is running. Checks made outside a run, such as from a thread the
test spawned that keeps going after the test finished, are ignored.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `actualValue` (`Variant`) — The value your code produced.
- `expectedValue` (`Variant`) — The value you expect.
- `message` (`string`) — Optional text that describes the check, shown when it fails.

**Returns**

- `()`

### TestCase:GetTestTags

Returns the test's tags.

Returns the test's tags: the `Tags` it was registered with, plus the tags
of its [`Class.TestSuite`](TestSuite.md). The `IncludeTags` filter of
[`Class.TestService:RunTestsAsync()`](TestService.md) selects tests by these tags.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of strings.

### TestCase:Require

Records a failure and stops the test if a value isn't equal to the
expected value.

Compares `actualValue` with `expectedValue` using the same rules as
[`Check()`](TestCase.md). If they aren't equal, it records a
[`Class.TestFailure`](TestFailure.md) and then throws an error that stops the test's
callback, so the rest of the test doesn't run. Use it for conditions the
rest of the test depends on, such as an object existing before you read
its properties.

The test is reported as failed with the recorded failure, and
[`Class.TestResult.UncaughtError`](TestResult.md) stays empty, since the error only stops
the test. Calling [`Require()`](TestCase.md) inside
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) catches the error, but the failure is still
recorded.

```lua
local TestService = game:GetService("TestService")

TestService:RegisterTest("shop has items", function(test)
	local shop = workspace:FindFirstChild("Shop")
	test:Require(shop ~= nil, true, "Workspace.Shop should exist")
	-- Only runs if the shop exists
	test:Check(#shop:GetChildren() > 0, true, "the shop should have items")
end)
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `actualValue` (`Variant`) — The value your code produced.
- `expectedValue` (`Variant`) — The value you expect.
- `message` (`string`) — Optional text that describes the check, shown when it fails.

**Returns**

- `()`
