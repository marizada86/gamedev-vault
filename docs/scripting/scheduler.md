---
title: Schedule code
description: Explains how to schedule code so it executes after a specific action or cycle has completed.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/scripting/scheduler.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/scripting/scheduler.md
vault_page_url: https://create.roblox.com/docs/en-us/scripting/scheduler
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f62f56b718d0a6bb035e077da8133603eae31c17879af6be2f19cc4f35bb5097
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Schedule code

Scheduling code is useful in many situations, such as ensuring code executes after a specific action or cycle has completed, or delaying code for a specific duration of time. You can use the [`Library.task`](../reference/engine/libraries/task.md) library to optimize Roblox's [task scheduler](../performance-optimization/microprofiler/task-scheduler.md) to manage and schedule code. You can also use a similar library called [`Library.coroutine`](../reference/engine/libraries/coroutine.md) to schedule code which has some additional functionality.

### Common methods

The following are the most common [`Library.task`](../reference/engine/libraries/task.md) methods used to schedule code. You should use the task methods over legacy scheduling methods, such as [`Global.RobloxGlobals.wait()`](../reference/engine/globals/RobloxGlobals.md), to ensure that your code runs optimally.

<Alert severity="warning">
Certain legacy global methods, such as ([`Global.RobloxGlobals.spawn()`](../reference/engine/globals/RobloxGlobals.md), [`Global.RobloxGlobals.delay()`](../reference/engine/globals/RobloxGlobals.md), and [`Global.RobloxGlobals.wait()`](../reference/engine/globals/RobloxGlobals.md)) can provide similar code scheduling results but are less optimized and configurable as their [`Library.task`](../reference/engine/libraries/task.md) alternatives. If your game uses these legacy methods, you should use [`Library.task`](../reference/engine/libraries/task.md) instead to ensure your game's code remains efficient and up-to-date.
</Alert>

The following table lists the relevant legacy global methods and their preferred, more optimized counterparts:

| Legacy global methods                   | Task methods                                       | Additional alternatives                            |
| :-------------------------------------- | :------------------------------------------------- | :------------------------------------------------- |
| `wait()`                                | [`Library.task.wait()`](../reference/engine/libraries/task.md)                              | [`Class.RunService.Heartbeat`](../reference/engine/classes/RunService.md)                       |
| `wait(n)`                               | `Library.task.wait()\|task.wait(n)`                |                                                    |
| `spawn(f)`                              | `Library.task.defer()\|task.defer(f)`              | `Library.task.delay()\|task.delay(0, f)`           |
| `delay(n, f)`                           | `Library.task.delay()\|task.delay(n, f)`           |                                                    |
| `spawn(function() f(uv1, ...) end)`    | `Library.task.defer()\|task.defer(f, uv1, ...)`    | `Library.task.delay()\|task.delay(0, f, uv1, ...)` |
| `delay(n, function() f(uv1, ...) end)` | `Library.task.delay()\|task.delay(n, f, uv1, ...)` |                                                    |

#### task.spawn()

[`Library.task.spawn()`](../reference/engine/libraries/task.md) takes a thread or function and resumes it **immediately** through the engine's scheduler. Additional arguments are passed to the thread or function being resumed.

The following code sample is an example of how you can use [`Library.task.spawn()`](../reference/engine/libraries/task.md) when calling a function that may yield while iterating over a set of objects:

```lua
local function playerAdded(player)
	print(player)
end

for _, player in Players:GetPlayers() do
	task.spawn(playerAdded, player)
end
```

#### task.defer()

[`Library.task.defer()`](../reference/engine/libraries/task.md) takes a thread or function and defers it until the end of the current resume point within the current frame. Additional arguments are passed to the thread or function resuming.

You should typically use this when you want similar behavior to [`Library.task.spawn()`](../reference/engine/libraries/task.md) but don't care about the thread running immediately. The following code sample illustrates how the [`Global.RobloxGlobals.print()`](../reference/engine/globals/RobloxGlobals.md) statement for `"A"` will defer until after the [`Global.RobloxGlobals.print()`](../reference/engine/globals/RobloxGlobals.md) statement for `"B"` executes:

```lua
task.defer(print, "A")
print("B")
--> B
--> A
```

<Alert severity="info">
[`Library.task.defer()`](../reference/engine/libraries/task.md) is an optimized version of [`Global.RobloxGlobals.spawn()`](../reference/engine/globals/RobloxGlobals.md) that schedules a thread to resume as soon as possible (but not immediately) without any throttling.
</Alert>

#### task.delay()

[`Library.task.delay()`](../reference/engine/libraries/task.md) takes a thread or function and schedules it for resumption after the given amount of time elapses on the next [`Heartbeat`](../reference/engine/classes/RunService.md) step. The thread resumes with built-in error handling and support for other engine features. Any additional arguments are passed to the thread or function resuming.

Since the actual delay time may vary, the following code sample illustrates how you can calculate it by passing the current time as an argument:

```lua
task.delay(2, function(scheduledTime)
	print(os.clock() - scheduledTime) --> 2.038702
end, os.clock())
```

A duration of zero will result in the thread or function resuming on the next step.

<Alert severity="info">
[`Library.task.delay()`](../reference/engine/libraries/task.md) is an optimized version of [`Global.RobloxGlobals.delay()`](../reference/engine/globals/RobloxGlobals.md) that schedules a thread to resume after some time elapses without throttling.
</Alert>

#### task.wait()

[`Library.task.wait()`](../reference/engine/libraries/task.md) yields the current thread until the given duration (in seconds) elapses and then resumes the thread on the next [`Heartbeat`](../reference/engine/classes/RunService.md) step.

The actual yield time may vary. The following code sample illustrates how this method returns it for convenience:

Since the actual delay time may vary, the following code sample illustrates how you can get the actual time by storing the method's return value:

```lua
local elapsedTime = task.wait(2) -- Wait for 2 seconds
print(elapsedTime) --> 2.0792941
```

If no duration is given the duration will default to zero meaning the thread will automatically resume on the next step. This means [`Library.task.wait()`](../reference/engine/libraries/task.md) is equivalent in behavior to [`Class.RunService.Heartbeat`](../reference/engine/classes/RunService.md).

<Alert severity="info">
[`Library.task.wait()`](../reference/engine/libraries/task.md) is an optimized version of [`Global.RobloxGlobals.wait()`](../reference/engine/globals/RobloxGlobals.md) that schedules the current thread to resume after some time elapses without throttling.
</Alert>
