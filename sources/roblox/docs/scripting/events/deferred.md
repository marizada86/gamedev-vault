---
title: Deferred engine events
description: Deferred engine events defer event handlers until certain resumption points.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/scripting/events/deferred.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/scripting/events/deferred.md
vault_page_url: https://create.roblox.com/docs/en-us/scripting/events/deferred
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a60d885f1715d191e5de972fa61aed86d145cde9e2d2a8e95b3f1ee382bb3415
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Deferred engine events

The [`Class.Workspace.SignalBehavior`](../../reference/engine/classes/Workspace.md) property controls whether event handlers are fired immediately or deferred. The [`Enum.SignalBehavior.Deferred`](../../reference/engine/enums/SignalBehavior.md) option is recommended which helps improve the performance and correctness of the engine. The event handlers for **deferred events** are resumed at the next [resumption point](#resumption-points), along with any newly triggered event handlers.

<Alert severity="info">
The [`Enum.SignalBehavior.Default`](../../reference/engine/enums/SignalBehavior.md) value of [`Class.Workspace.SignalBehavior`](../../reference/engine/classes/Workspace.md) is currently equivalent to [`Enum.SignalBehavior.Immediate`](../../reference/engine/enums/SignalBehavior.md), but will eventually switch to being equivalent to [`Enum.SignalBehavior.Deferred`](../../reference/engine/enums/SignalBehavior.md). Template places are directly set to [`Enum.SignalBehavior.Deferred`](../../reference/engine/enums/SignalBehavior.md) by default.
</Alert>

The following diagram compares the [`Immediate`](../../reference/engine/enums/SignalBehavior.md) event behavior and the [`Deferred`](../../reference/engine/enums/SignalBehavior.md) event behavior.

- With the `Immediate` behavior, if an event triggers another event, the second event handler fires immediately.
- With the `Deferred` behavior, the second event is added to the back of a queue and run later.

The total time taken does not change, but the ordering is different.

*[image not included: A comparison of three event handlers firing with Immediate and Deferred behavior]*

"Re-entrancy" prevents events from continuously firing one another when they reach a certain depth. The current limit for this is 10.

## Deferred event benefits

The `Immediate` behavior has some disadvantages. For every instance added to your game, property that changes, or some other trigger that is invoked, the engine needs to run Luau code before anything else happens.

- To change 1,000 properties, 1,000 snippets of code potentially need to run after each change.
- Strange, hard-to-diagnose bugs can occur, such as a removing event firing before something was even added.
- Performance-critical systems can fire events requiring them to yield back and forth to Luau.
- Event handlers can make changes to the place or trigger other events any time an event is fired.
- An event can fire multiple times despite being redundant, such as a property changing twice.

By having specific portions of the engine life cycle in which Luau can run, the engine can gain improved performance by using a number of assumptions:

- Performance-critical systems don't need to yield to Luau, which leads to performance gains.
- Unless the engine itself changes it, the place never changes outside of a resumption point.

## Resumption points

After being deferred, an event handler is resumed at the next resumption point. Currently, the set of resumption points includes:

- Input processing (resumes once per input to be processed, see [`Class.UserInputService`](../../reference/engine/classes/UserInputService.md))
- [`Class.RunService.PreRender`](../../reference/engine/classes/RunService.md)
- Legacy waiting script resumption such as `wait()`, `spawn()`, and `delay()`
- [`Class.RunService.PreAnimation`](../../reference/engine/classes/RunService.md)
- [`Class.RunService.PreSimulation`](../../reference/engine/classes/RunService.md)
- [`Class.RunService.PostSimulation`](../../reference/engine/classes/RunService.md)
- Waiting script resumption such as [`Library.task.wait()`](../../reference/engine/libraries/task.md), [`Library.task.spawn()`](../../reference/engine/libraries/task.md), and [`Library.task.delay()`](../../reference/engine/libraries/task.md)
- [`Class.RunService.Heartbeat`](../../reference/engine/classes/RunService.md)
- [`Class.DataModel.BindToClose`](../../reference/engine/classes/DataModel.md)

## Common affected code patterns

With remote events, the following examples either stop working correctly or have subtly different behavior; they rely on events being resumed immediately.

### Trigger and catch events mid-execution

In this example, `false` is always returned when deferred events are enabled because the callback has not run. To work correctly, the thread must yield until at least when the event should have fired.

```lua
local success = false
event:Connect(function ()
   success = true
end)
doSomethingToTriggerEvent() -- Causes `event` to fire
return success
```

### Listen for the first occurrence of an event

```lua
connection = event:Connect(function ()
   connection:Disconnect()
   -- do something
end)
```

With deferred events enabled, multiple event handler invocations can be queued before you disconnect from the event. Calling [`Disconnect()`](../../reference/engine/classes/Instance.md) drops all pending event handler invocations—the same behavior that exists for immediate events.

<Alert severity="warning">
Any other method of disconnection besides [`Disconnect()`](../../reference/engine/classes/Instance.md), such as calling [`Destroy()`](../../reference/engine/classes/Instance.md) on the [`Class.Instance`](../../reference/engine/classes/Instance.md), disconnects the signal immediately, but runs the associated event handler for any events that are still pending.
</Alert>

Alternatively, use [`Once()`](../../reference/engine/datatypes/RBXScriptSignal.md) as a more convenient method for connecting to an event that you only need the first invocation of.

### Events that change ancestry or properties

Deferred events cause events that handle a change in ancestry or a property to fire after the ancestry or property is changed:

```lua
local part = Instance.new("Part", workspace)

local function onPartDestroying()
	print("In signal:", part:GetFullName(), #part:GetChildren())
end

part.Destroying:Connect(onPartDestroying)
part:Destroy()
```

Because [`Destroy()`](../../reference/engine/classes/Instance.md) works immediately after the script that called it yields, the instance has already been destroyed by the time `onPartDestroying()` is called. For more examples, see [`Class.Instance.Destroying`](../../reference/engine/classes/Instance.md).
