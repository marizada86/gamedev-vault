---
title: "SceneTreeTimer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scenetreetimer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scenetreetimer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scenetreetimer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 80af30e0bbac386cdb4c175b9a859f5b8264a97d98d88cb589669c0ab1ae774c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SceneTreeTimer

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

One-shot timer.

## Description

A one-shot timer managed by the scene tree, which emits [timeout](class_scenetreetimer.md) on completion. See also [SceneTree.create_timer()](class_scenetree.md).

As opposed to [Timer](class_timer.md), it does not require the instantiation of a node. Commonly used to create a one-shot delay timer as in the following example:

```gdscript
func some_function():
    print("Timer started.")
    await get_tree().create_timer(1.0).timeout
    print("Timer ended.")
```

```csharp
public async Task SomeFunction()
{
    GD.Print("Timer started.");
    await ToSignal(GetTree().CreateTimer(1.0f), SceneTreeTimer.SignalName.Timeout);
    GD.Print("Timer ended.");
}
```

The timer will be dereferenced after its time elapses. To preserve the timer, you can keep a reference to it. See [RefCounted](class_refcounted.md).

**Note:** The timer is processed after all of the nodes in the current frame, i.e. node's [Node._process()](class_node.md) method would be called before the timer (or [Node._physics_process()](class_node.md) if `process_in_physics` in [SceneTree.create_timer()](class_scenetree.md) has been set to `true`).

## Properties

| [float](class_float.md) | [time_left](class_scenetreetimer.md) |
| --- | --- |

----

## Signals

**timeout**() [🔗](class_scenetreetimer.md)

Emitted when the timer reaches 0.

----

## Property Descriptions

[float](class_float.md) **time_left** [🔗](class_scenetreetimer.md)

- |void| **set_time_left**(value\: [float](class_float.md))
- [float](class_float.md) **get_time_left**()

The time remaining (in seconds).
