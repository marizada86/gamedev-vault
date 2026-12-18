---
title: "TestFailure"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TestFailure.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TestFailure.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TestFailure
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70f5638d30783d1b0c90ffc86c41dffd8693038183336f923f7aea7c9c1e9d7e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TestFailure

Details of one failed check in a test.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `TestFailure` describes one [`Class.TestCase:Check()`](TestCase.md) or
[`Class.TestCase:Require()`](TestCase.md) call that failed: its message, the expected and
actual values, and where in your code it was called. Get them from
[`Class.TestResult:GetFailures()`](TestResult.md).

A `TestFailure` isn't an [`Class.Instance`](Instance.md) and can't be parented.

```lua
for _, test in result:GetTests() do
	for _, failure in test:GetFailures() do
		local source = failure:GetSource()
		local location = if source then `{source:GetFullName()}:{failure.Line}` else "unknown"
		warn(`{test.TestId} at {location}: {failure.Message}`)
		warn(`  expected {failure:GetExpected()}, got {failure:GetActual()}`)
	end
end
```

## Properties

### TestFailure.Line

The line the failed check was called on.

The line number, in the script returned by
[`GetSource()`](TestFailure.md), of the failed
[`Class.TestCase:Check()`](TestCase.md) or [`Class.TestCase:Require()`](TestCase.md) call. If you call
[`Class.TestCase:Check()`](TestCase.md) from a helper function, this is the line inside
the helper.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestFailure.Matcher

The kind of comparison that failed.

The kind of comparison that failed. For [`Class.TestCase:Check()`](TestCase.md) and
[`Class.TestCase:Require()`](TestCase.md), it's `"equal"`.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestFailure.Message

The message describing the failed check.

The `message` passed to the failed [`Class.TestCase:Check()`](TestCase.md) or
[`Class.TestCase:Require()`](TestCase.md) call, or `Values are not equal` if it was
called without one.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

### TestFailure.StackTrace

Reserved for future use; currently always empty.

Reserved for future use. It's currently always empty for failures from
[`Class.TestCase:Check()`](TestCase.md) and [`Class.TestCase:Require()`](TestCase.md), so use
[`GetSource()`](TestFailure.md) and
[`Line`](TestFailure.md) to find where the check was called.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`

## Methods

### TestFailure:GetActual

Returns the value the check received.

Returns the `actualValue` passed to the failed [`Class.TestCase:Check()`](TestCase.md) or
[`Class.TestCase:Require()`](TestCase.md) call, converted for display. Use it to show
what your code produced, not to compare against. Tables come back as new
tables that can differ from the original: a table that has an array part
loses its other keys, and in any other table every key becomes a string.
Instances come back as the same object, and threads as `nil`. A table that
can't be converted, such as one that contains itself, comes back as a
string naming its type, like `"<table>"`.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Variant` — The `actualValue` passed to the failed check.

### TestFailure:GetExpected

Returns the value the check expected.

Returns the `expectedValue` passed to the failed [`Class.TestCase:Check()`](TestCase.md)
or [`Class.TestCase:Require()`](TestCase.md) call, converted for display the same way as
[`GetActual()`](TestFailure.md).

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Variant` — The `expectedValue` passed to the failed check.

### TestFailure:GetSource

Returns the script the failed check was called from.

Returns the script that called the failed [`Class.TestCase:Check()`](TestCase.md) or
[`Class.TestCase:Require()`](TestCase.md). Returns `nil` if the script isn't known or no
longer exists. [`Line`](TestFailure.md) is still set in that case.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Instance` — The script, or `nil` if it isn't known or no longer exists.
