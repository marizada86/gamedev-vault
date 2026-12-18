---
title: "TestSuite"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestSuite.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestSuite.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestSuite
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0133473da98d55eab18730edb3c1082601a4d6b2c31c954ec6d28587ce9de2b6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestSuite

A named group of tests that share tags and a timeout.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `TestSuite` groups related tests. Create one with
[`Class.TestService:RegisterSuite()`](TestService.md) and add tests to it with
[`RegisterTest()`](TestSuite.md). Every test in the suite gets
the suite's tags and timeout, and the `Suite` filter of
[`Class.TestService:RunTestsAsync()`](TestService.md) runs the whole suite.

A `TestSuite` isn't an [`Class.Instance`](Instance.md) and can't be parented.

```lua
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TestService = game:GetService("TestService")

local Inventory = require(ReplicatedStorage.Inventory)

local inventory = TestService:RegisterSuite("Inventory", { Tags = { "data" }, TimeoutSec = 10 })

inventory:RegisterTest("starts empty", function(test)
	test:Check(#Inventory.new():GetItems(), 0)
end)

-- Overrides the suite's timeout and adds a tag
inventory:RegisterTest("loads saved items", function(test)
	local items = Inventory.load(123):GetItems()
	test:Check(#items, 3)
end, { Tags = { "slow" }, TimeoutSec = 30 })

TestService:RunTestsAsync({ Suite = "Inventory" })
```

## Properties

### TestSuite.SuiteName

The name the suite was registered with.

The name passed to [`Class.TestService:RegisterSuite()`](TestService.md). Each test in the
suite reports it as its [`Class.TestCase.SuiteName`](TestCase.md).

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestSuite.TimeoutSec

The default timeout, in seconds, of tests in the suite.

The timeout, in seconds, that tests registered in this suite get unless
they set their own `TimeoutSec`. It comes from the `TimeoutSec` option of
[`Class.TestService:RegisterSuite()`](TestService.md) and defaults to `30`.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### TestSuite:GetTestTags

Returns the suite's tags.

Returns the `Tags` the suite was registered with. Every test in the suite
has these tags in addition to its own.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of strings.

### TestSuite:RegisterTest

Registers a test in this suite.

Registers a test in this suite. It works like
[`Class.TestService:RegisterTest()`](TestService.md), except that the test belongs to this
suite instead of the `Default` suite and starts with the suite's settings:

- The test's tags are its own `Tags` plus the suite's tags.
- The test uses the suite's [`TimeoutSec`](TestSuite.md) unless
  it sets its own.

Throws an error if [`Class.TestService.Enabled`](TestService.md) is `false`, if `testName`
is empty or is already registered in this suite, if `Tags` isn't an array
of strings, or if `TimeoutSec` isn't a number from `0` to `86400`.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `testName` (`string`) — The name of the test. Must not be empty or already used in this suite.
- `callback` (`Function`) — The function that runs the test. It receives the test's [`Class.TestCase`](TestCase.md) and a [`Class.TestExecutionContext`](TestExecutionContext.md).
- `options` (`Dictionary`, default `nil`) — Optional settings for the test: `Tags` (an array of strings) and `TimeoutSec` (a number of seconds).

**Returns**

- `TestCase` — The `TestCase` for the registered test.
