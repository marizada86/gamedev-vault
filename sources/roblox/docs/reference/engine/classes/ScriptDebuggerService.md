---
title: "ScriptDebuggerService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScriptDebuggerService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScriptDebuggerService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScriptDebuggerService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9e34172a49a6e1525c30c6b7b663a195960ca1c0ecfb8b970f3d6cd4f45023bb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScriptDebuggerService

Provides programmatic breakpoint management, execution control, and runtime
inspection of Luau scripts during a playtest.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`ScriptDebuggerService` exposes the Roblox Studio Luau debugger for
programmatic use. It provides functionality for breakpoint management,
execution control, and runtime state inspection.

**APIs in this class are currently in beta and are subject to breaking
changes.**

###### Breakpoint Propagation

Breakpoints set in the **edit** [`Class.DataModel`](DataModel.md) are set on the specific
script instance and do not propagate to clones, but they propagate to
corresponding scripts in play data models at the start of a playtest.
Breakpoints set in a **play** [`Class.DataModel`](DataModel.md) propagate to script clones in
the same data model and to corresponding scripts in other data models.

###### Parallel Threads

The behavior of this API with parallel Luau is undefined.

## Methods

### ScriptDebuggerService:AddBreakpoint

Adds a breakpoint to a script. If a breakpoint already exists on the same
script and line, its data is replaced.

Adds a breakpoint to the specified script. If a breakpoint already exists
on the same script and line, its data is replaced with the new
configuration.

Errors if the script instance or breakpoint argument is invalid.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `scriptInstance` (`LuaSourceContainer`) — The [`Class.LuaSourceContainer`](LuaSourceContainer.md) to place the breakpoint on.
- `breakpoint` (`ScriptBreakpoint`) — Dictionary describing the breakpoint configuration through the following key-value pairs: - `Line` — Required 1-based line number. - `Enabled` — Optional boolean whether the breakpoint is active.   Default is `true`. - `Condition` — Optional string indicating the Luau expression which   must be truthy to pause, for example `"health < 10"`. - `LogMessage` — Optional string message logged when the breakpoint is   hit. This string is parsed as a comma-separated list of Luau   expressions, evaluated in the breakpoint's scope, and concatenated   [`Global.LuaGlobals.print()`](../globals/LuaGlobals.md)‑style with spaces between segments.   String literals are quoted; bare identifiers reference live values.   For example, `"'count is', count"` produces output like   `count is 7`. - `ContinueExecution` — If `true`, the [`Class.DataModel`](DataModel.md) does not   pause when the breakpoint is hit. Default is `false`.

**Returns**

- `ScriptBreakpointResult` — Dictionary indicating whether the breakpoint was placed successfully and on which line. Includes the following key-value pairs: - `Verified` — Boolean value indicating whether the breakpoint was   placed successfully. - `Line` — The line number the breakpoint was placed on. - `Message` — Optional explanation if `Verified` is `false`.

### ScriptDebuggerService:ClearBreakpoints

Removes all breakpoints across all scripts.

Removes all breakpoints across all scripts.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### ScriptDebuggerService:Evaluate

Evaluates a Luau expression in a stack frame's context.

Evaluates a Luau expression in the context of the specified stack frame,
or globally if no `frameId` is provided.

Errors if the expression has a syntax error or `frameId` is invalid.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `expression` (`string`) — The Luau expression to evaluate.
- `frameId` (`int?`, default `nil`) — Optional frame identifier. If omitted, evaluates globally.

**Returns**

- `ScriptEvaluateResult` — Dictionary with the following key-value pairs: - `Result` — String representation of the evaluated result. - `Type` — String indicating the Luau type of the result (`"number"`,   `"string"`, `"table"`, `"Instance"`, etc.). - `VariablesReference` — If greater than `0`, drill into with   [`GetVariables()`](ScriptDebuggerService.md).

### ScriptDebuggerService:GetRootVariables

Returns the root variables (locals, upvalues, globals) for a stack frame.

Returns the root variables (locals, upvalues, globals) for the specified
stack frame. Each variable includes a `VariablesReference` field; if
greater than `0`, pass it to
[`GetVariables()`](ScriptDebuggerService.md) to drill into
children.

Errors if `frameId` is invalid. Returns empty if the [`Class.DataModel`](DataModel.md) is
not stopped at a breakpoint or exception, or when stopped via
[`Pause()`](ScriptDebuggerService.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `frameId` (`int`) — The frame identifier from a debug stack frame `Id` field (see [`GetStackTrace()`](ScriptDebuggerService.md)).

**Returns**

- `List<ScriptVariable>` — An array of script variable dictionaries, each containing the following key-value pairs: - `Name` — String value indicating the variable name or table key. - `Value` — String representation of the value. - `Type` — String indicating the Luau type (`"number"`, `"string"`,   `"table"`, `"Instance"`, etc.). - `Scope` — [`Enum.ScriptVariableScope`](../enums/ScriptVariableScope.md) value (children inherit   parent's scope). - `VariablesReference` — If greater than `0`, call   [`GetVariables()`](ScriptDebuggerService.md) with   this to get children.

### ScriptDebuggerService:GetStackTrace

Returns the call stack for a paused thread.

Returns the call stack for a paused thread, ordered innermost (current
execution point) to outermost. Use `startFrame` (1‑based) for paginated
retrieval of large stacks.

Errors if `threadId` or `startFrame` is invalid.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `threadId` (`int`) — The thread identifier from a script debug thread `Id` field (see [`GetThreads()`](ScriptDebuggerService.md)).
- `startFrame` (`int?`, default `nil`) — Optional 1-based frame index for paginated retrieval.

**Returns**

- `DebugStackTraceResult` — Dictionary containing the frames ordered innermost (current) to outermost. Contains the following key-value pairs: - `Frames` — Array of debug stack frame dictionaries. Each dictionary   item contains the following key-value pairs:   - `Id` — Numerical frame identifier; use with     [`GetRootVariables()`](ScriptDebuggerService.md)     and [`Evaluate()`](ScriptDebuggerService.md).   - `Name` — Human-readable name of the function at this frame.   - `ScriptPath` — Full instance path of the script, for example     `"ServerScriptService.MainScript"`.   - `Line` — 1-based line number where execution is paused at this     frame. - `TotalFrames` — Total frame count, provided when paginating.

### ScriptDebuggerService:GetThreads

Returns all paused Luau threads.

Returns all paused Luau threads. Should be called when the
[`Class.DataModel`](DataModel.md) is stopped (typically inside
[`OnStopped`](ScriptDebuggerService.md)). Returns empty results
when the [`Class.DataModel`](DataModel.md) is not stopped at a breakpoint or exception, or
when stopped via [`Pause()`](ScriptDebuggerService.md).

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `List<ScriptDebugThread>` — An array of script debug thread dictionaries, each containing the following key-value pairs: - `Id` — Numerical thread identifier; use with   [`GetStackTrace()`](ScriptDebuggerService.md) and   stepping. - `Name` — Human-readable name of the script.

### ScriptDebuggerService:GetVariables

Drills into structured variables (tables, [`Instances`](Instance.md)).

Drills into structured variables such as tables and
[`Instances`](Instance.md). Pass a `VariablesReference` obtained from a
script variable returned by
[`GetRootVariables()`](ScriptDebuggerService.md) or a
previous call to this method.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `variablesReference` (`int`) — A reference from a previous script variable's `VariablesReference` field (see [`GetRootVariables()`](ScriptDebuggerService.md)).

**Returns**

- `List<ScriptVariable>` — An array of script variable dictionaries representing the children in the same format as variable dictionaries from [`GetRootVariables()`](ScriptDebuggerService.md). Returns empty if the [`Class.DataModel`](DataModel.md) is not stopped at a breakpoint or exception, or when stopped via [`Pause()`](ScriptDebuggerService.md).

### ScriptDebuggerService:Pause

Requests the debugger to pause at the next safe point.

Requests the debugger to pause at the next safe point. This method is
asynchronous and returns immediately. When the thread pauses,
[`OnStopped`](ScriptDebuggerService.md) fires with reason
[`Enum.ScriptStoppedReason.Pause`](../enums/ScriptStoppedReason.md). Has no effect if already stopped.

Only meaningful when the [`Class.DataModel`](DataModel.md) is running during a playtest.
Calling `Pause()` while already stopped at a breakpoint has no effect.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### ScriptDebuggerService:RemoveBreakpoint

Removes the breakpoint on the given script and line.

Removes the breakpoint at the specified line in the given script. Returns
`false` if no breakpoint exists on the line (no-op). Errors if the script
instance or line number is invalid.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `scriptInstance` (`LuaSourceContainer`) — The [`Class.LuaSourceContainer`](LuaSourceContainer.md) containing the breakpoint.
- `line` (`int`) — The 1-based line number of the breakpoint to remove.

**Returns**

- `boolean` — `true` if a breakpoint was removed, `false` if no breakpoint existed on the line.

### ScriptDebuggerService:SetExceptionBreakMode

Controls when the debugger pauses on exceptions.

Sets the exception break mode on **all** [`DataModels`](DataModel.md). Use
[`Enum.DebugBreakModeType`](../enums/DebugBreakModeType.md) to specify when the debugger should pause on
exceptions.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `breakMode` (`DebugBreakModeType`) — The [`Enum.DebugBreakModeType`](../enums/DebugBreakModeType.md) to set.

**Returns**

- `()`

## Events

### ScriptDebuggerService.Resumed

Fires when a previously paused thread resumes execution.

Fires when a previously paused thread resumes. After this event, all
`frameId` values, `VariablesReference` values, and script variable objects
from that thread are invalidated. Re-fetch them the next time the
[`Class.DataModel`](DataModel.md) stops if needed.

Avoid modifying the [`Class.DataModel`](DataModel.md), throwing unhandled errors, or
calling async yielding functions inside this event handler.

- **security:** PluginSecurity

**Parameters**

- `threadIds` (`Array`) — An array of thread identifiers that resumed.

## Callbacks

### ScriptDebuggerService.OnStopped

The primary callback for reacting to debugger pauses. Returns a resume
action.

The primary mechanism for reacting to debugger pauses. Set this to a
function that receives a `stopped` payload and returns a script resume
action dictionary indicating how execution should continue.

Only one `OnStopped` per [`Class.DataModel`](DataModel.md) is allowed; it is not inherited
from the edit [`Class.DataModel`](DataModel.md).

If the callback returns nothing or throws,
[`Enum.DebuggerResumeType.Resume`](../enums/DebuggerResumeType.md) is assumed. Avoid modifying the
[`Class.DataModel`](DataModel.md), throwing unhandled errors, or calling async yielding
functions inside this callback.

###### Late-Set Behavior

If `OnStopped` is set while the [`Class.DataModel`](DataModel.md) is already stopped at a
breakpoint and the previous value was `nil`, the callback runs
immediately.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `stopped` (`ScriptDebugStopped`) — Dictionary describing why the debugger paused. The following key-value pairs are valid: - `Reason` — [`Enum.ScriptStoppedReason`](../enums/ScriptStoppedReason.md) why the debugger paused. - `ThreadIds` — Array of thread identifiers that stopped. - `ExceptionText` — Error message present when `Reason` is   [`Enum.ScriptStoppedReason.Exception`](../enums/ScriptStoppedReason.md).

**Returns**

- `ScriptResumeAction` — Dictionary specifying how to resume execution. Contains the following key-value pairs: - `steppedType` — [`Enum.DebuggerResumeType`](../enums/DebuggerResumeType.md) describing how to resume. - `threadId` — Number indicating which thread to step. Required for   step actions.
