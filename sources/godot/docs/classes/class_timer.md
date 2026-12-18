---
title: "Timer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_timer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_timer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_timer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b358f1b3b2a6a609797d991bcaace325c4c8935d16fdc65f893d09c44a13d0be
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Timer

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A countdown timer.

## Description

The **Timer** node is a countdown timer and is the simplest way to handle time-based logic in the engine. When a timer reaches the end of its [wait_time](class_timer.md), it will emit the [timeout](class_timer.md) signal.

After a timer enters the scene tree, it can be manually started with [start()](class_timer.md). A timer node is also started automatically if [autostart](class_timer.md) is `true`.

Without requiring much code, a timer node can be added and configured in the editor. The [timeout](class_timer.md) signal it emits can also be connected through the Signals dock in the editor:

```
func _on_timer_timeout():
    print("Time to attack!")
```

**Note:** To create a one-shot timer without instantiating a node, use [SceneTree.create_timer()](class_scenetree.md).

**Note:** Timers are affected by [Engine.time_scale](class_engine.md) unless [ignore_time_scale](class_timer.md) is `true`. The higher the time scale, the sooner timers will end. How often a timer processes may depend on the framerate or [Engine.physics_ticks_per_second](class_engine.md).

## Tutorials

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [bool](class_bool.md) | [autostart](class_timer.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [ignore_time_scale](class_timer.md) | `false` |
| [bool](class_bool.md) | [one_shot](class_timer.md) | `false` |
| [bool](class_bool.md) | [paused](class_timer.md) |  |
| [TimerProcessCallback](class_timer.md) | [process_callback](class_timer.md) | `1` |
| [float](class_float.md) | [time_left](class_timer.md) |  |
| [float](class_float.md) | [wait_time](class_timer.md) | `1.0` |

## Methods

| [bool](class_bool.md) | [is_stopped](class_timer.md)() \|const\| |
| --- | --- |
| \|void\| | [start](class_timer.md)(time_sec\: [float](class_float.md) = -1) |
| \|void\| | [stop](class_timer.md)() |

----

## Signals

**timeout**() [🔗](class_timer.md)

Emitted when the timer reaches the end.

----

## Enumerations

enum **TimerProcessCallback**: [🔗](class_timer.md)

[TimerProcessCallback](class_timer.md) **TIMER_PROCESS_PHYSICS** = `0`

Update the timer every physics process frame (see [Node.NOTIFICATION_INTERNAL_PHYSICS_PROCESS](class_node.md)).

[TimerProcessCallback](class_timer.md) **TIMER_PROCESS_IDLE** = `1`

Update the timer every process (rendered) frame (see [Node.NOTIFICATION_INTERNAL_PROCESS](class_node.md)).

----

## Property Descriptions

[bool](class_bool.md) **autostart** = `false` [🔗](class_timer.md)

- |void| **set_autostart**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_autostart**()

If `true`, the timer will start immediately when it enters the scene tree.

**Note:** After the timer enters the tree, this property is automatically set to `false`.

**Note:** This property does nothing when the timer is running in the editor.

----

[bool](class_bool.md) **ignore_time_scale** = `false` [🔗](class_timer.md)

- |void| **set_ignore_time_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ignoring_time_scale**()

If `true`, the timer will ignore [Engine.time_scale](class_engine.md) and update with the real, elapsed time.

----

[bool](class_bool.md) **one_shot** = `false` [🔗](class_timer.md)

- |void| **set_one_shot**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_one_shot**()

If `true`, the timer will stop after reaching the end. Otherwise, as by default, the timer will automatically restart.

----

[bool](class_bool.md) **paused** [🔗](class_timer.md)

- |void| **set_paused**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_paused**()

If `true`, the timer is paused. A paused timer does not process until this property is set back to `false`, even when [start()](class_timer.md) is called. See also [stop()](class_timer.md).

----

[TimerProcessCallback](class_timer.md) **process_callback** = `1` [🔗](class_timer.md)

- |void| **set_timer_process_callback**(value\: [TimerProcessCallback](class_timer.md))
- [TimerProcessCallback](class_timer.md) **get_timer_process_callback**()

Specifies when the timer is updated during the main loop.

----

[float](class_float.md) **time_left** [🔗](class_timer.md)

- [float](class_float.md) **get_time_left**()

The timer's remaining time in seconds. This is always `0` if the timer is stopped.

**Note:** This property is read-only and cannot be modified. It is based on [wait_time](class_timer.md).

----

[float](class_float.md) **wait_time** = `1.0` [🔗](class_timer.md)

- |void| **set_wait_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_wait_time**()

The time required for the timer to end, in seconds. This property can also be set every time [start()](class_timer.md) is called.

**Note:** Timers can only process once per physics or process frame (depending on the [process_callback](class_timer.md)). An unstable framerate may cause the timer to end inconsistently, which is especially noticeable if the wait time is lower than roughly `0.05` seconds. For very short timers, it is recommended to write your own code instead of using a **Timer** node. Timers are also affected by [Engine.time_scale](class_engine.md).

----

## Method Descriptions

[bool](class_bool.md) **is_stopped**() |const| [🔗](class_timer.md)

Returns `true` if the timer is stopped or has not started.

----

|void| **start**(time_sec\: [float](class_float.md) = -1) [🔗](class_timer.md)

Starts the timer, or resets the timer if it was started already. Fails if the timer is not inside the scene tree. If `time_sec` is greater than `0`, this value is used for the [wait_time](class_timer.md).

**Note:** This method does not resume a paused timer. See [paused](class_timer.md).

----

|void| **stop**() [🔗](class_timer.md)

Stops the timer. See also [paused](class_timer.md). Unlike [start()](class_timer.md), this can safely be called if the timer is not inside the scene tree.

**Note:** Calling [stop()](class_timer.md) does not emit the [timeout](class_timer.md) signal, as the timer is not considered to have timed out. If this is desired, use `$Timer.timeout.emit()` after calling [stop()](class_timer.md) to manually emit the signal.
