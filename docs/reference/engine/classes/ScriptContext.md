---
title: "ScriptContext"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScriptContext.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScriptContext.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScriptContext
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 782d4dfaaf89b7ae2eba67e4d020456fe0f26a96701ae6edb8c8614ad6ecb9a9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScriptContext

A service that manages the execution of all [`Class.BaseScript`](BaseScript.md) objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

This service controls all [`Class.BaseScript`](BaseScript.md) objects. Most of the properties
and methods of this service are locked for internal use.

## Methods

### ScriptContext:EnableCoverage

Marks an instance and its descendant scripts for code-coverage tracking.
Requires `PluginOrOpenCloud` security.

Requires `PluginOrOpenCloud` security; not callable from game scripts.
Registers `instance` as a coverage root so the engine records per-line and
per-function execution coverage for `instance` and every script descended
from it. Retrieve the recorded data with
[`Class.ScriptContext:GetCoverageStats()`](ScriptContext.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PluginOrOpenCloud

**Parameters**

- `instance` (`Instance`) — The instance to track; coverage is recorded for this instance and every script descended from it.

**Returns**

- `()`

### ScriptContext:GetCoverageStats

Returns code-coverage statistics for scripts marked by
[`EnableCoverage()`](ScriptContext.md). Requires
`PluginOrOpenCloud` security.

Requires `PluginOrOpenCloud` security; not callable from experience
scripts. Returns an array of coverage results, one entry per tracked
script. Each entry is a table with a `Script` field (the script
[`Class.Instance`](Instance.md)) and a `GetHits()` function. Calling `GetHits()` returns
two arrays: per-line hit counts, where `-1` marks a line that was never
executed or was excluded, and per-function records containing each
function's `Name`, `Line`, and `Hits`.

Like [`Class.ScriptContext:EnableCoverage()`](ScriptContext.md), this method raises an error
if coverage collection is not enabled.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PluginOrOpenCloud

**Returns**

- `Array` — An array of per-script coverage tables, each with a `Script` field and a `GetHits` function for retrieving line and function hit counts.

### ScriptContext:SetTimeout

Limits how long a script is allowed to run without yielding.

Sets the watchdog time limit that the engine applies to running scripts.
The value becomes the per-resumption execution budget: if a thread runs
for longer than `seconds` since it was last resumed without yielding, the
watchdog aborts it with the runtime error
`Script timeout: exhausted allowed execution time`.

The timeout defaults to `0`, which disables the watchdog so that scripts
may run without any time limit. Call this method with a positive value to
enable enforcement, or pass `0` to turn it back off.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `seconds` (`double`) — The maximum time, in seconds, that a script may run between yields before the watchdog interrupts it. A value of `0` disables the timeout.

**Returns**

- `()`

## Events

### ScriptContext.Error

Fired when an error occurs.

Fires when an unhandled error occurs while running a script, reporting the
error to any listening code. The engine raises this event from its
error-reporting path when a thread terminates with an error, passing the
error `message`, a formatted `stackTrace` string, and the `script` that
was running.

This event does not fire for errors raised by the watchdog when a script
exceeds its execution-time limit (see [`Class.ScriptContext:SetTimeout()`](ScriptContext.md)).

- **Code samples:** ScriptContext-Error1
- **security:** None
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The error message describing what went wrong.
- `stackTrace` (`string`) — The call stack at the point the error occurred, formatted as a string.
- `script` (`Instance`) — The script in which the error occurred.
