---
title: "TestExecutionContext"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestExecutionContext.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestExecutionContext.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestExecutionContext
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 438d74149cf9f3c52419420482a5506c61d6425b37c3e4b8833dd85faf693ec6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestExecutionContext

Passed to a running test's callback to control how the test runs.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `TestExecutionContext` is the second argument passed to a test's callback
when [`Class.TestService:RunTestsAsync()`](TestService.md) runs it. Use it to skip the test with
[`Skip()`](TestExecutionContext.md).

A `TestExecutionContext` isn't an [`Class.Instance`](Instance.md) and can't be parented.

## Methods

### TestExecutionContext:Skip

Stops the running test and records it as skipped.

Stops the test's callback and records the test as
[`Enum.TestCaseStatus.Skipped`](../enums/TestCaseStatus.md), with `reason` as its
[`Class.TestResult.SkipReason`](TestResult.md). A skipped test isn't a failure. Use it when
a test doesn't apply in the current session, such as a touch-input test on
a device without a touch screen.

The test is reported as failed rather than skipped if a
[`Class.TestCase:Check()`](TestCase.md) or [`Class.TestCase:Require()`](TestCase.md) failed in it, or if
the callback catches the skip with [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) and then
throws a different error.

```lua
local TestService = game:GetService("TestService")
local UserInputService = game:GetService("UserInputService")

TestService:RegisterTest("tap opens the menu", function(test, context)
	if not UserInputService.TouchEnabled then
		context:Skip("needs a touch screen")
	end
	-- Touch-only checks go here
end)
```

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `reason` (`string`) — Optional text explaining why the test was skipped.

**Returns**

- `()`
