---
title: "AnimationNodeStateMachinePlayback"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodestatemachineplayback.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodestatemachineplayback.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodestatemachineplayback.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: faf7f0c40c241b8ae156b5d69abe7e9711bdca357bbbce95eba56cd9a8705924
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeStateMachinePlayback

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides playback control for an [AnimationNodeStateMachine](class_animationnodestatemachine.md).

## Description

Allows control of [AnimationTree](class_animationtree.md) state machines created with [AnimationNodeStateMachine](class_animationnodestatemachine.md). Retrieve with `$AnimationTree.get("parameters/playback")`.

```gdscript
var state_machine = $AnimationTree.get("parameters/playback")
state_machine.travel("some_state")
```

```csharp
var stateMachine = GetNode<AnimationTree>("AnimationTree").Get("parameters/playback").As<AnimationNodeStateMachinePlayback>();
stateMachine.Travel("some_state");
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `true` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |

## Methods

| [float](class_float.md) | [get_current_length](class_animationnodestatemachineplayback.md)() \|const\| |
| --- | --- |
| [StringName](class_stringname.md) | [get_current_node](class_animationnodestatemachineplayback.md)() \|const\| |
| [float](class_float.md) | [get_current_play_position](class_animationnodestatemachineplayback.md)() \|const\| |
| [float](class_float.md) | [get_fading_from_length](class_animationnodestatemachineplayback.md)() \|const\| |
| [StringName](class_stringname.md) | [get_fading_from_node](class_animationnodestatemachineplayback.md)() \|const\| |
| [float](class_float.md) | [get_fading_from_play_position](class_animationnodestatemachineplayback.md)() \|const\| |
| [float](class_float.md) | [get_fading_length](class_animationnodestatemachineplayback.md)() \|const\| |
| [float](class_float.md) | [get_fading_position](class_animationnodestatemachineplayback.md)() \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_travel_path](class_animationnodestatemachineplayback.md)() \|const\| |
| [bool](class_bool.md) | [is_playing](class_animationnodestatemachineplayback.md)() \|const\| |
| \|void\| | [next](class_animationnodestatemachineplayback.md)() |
| \|void\| | [start](class_animationnodestatemachineplayback.md)(node\: [StringName](class_stringname.md), reset\: [bool](class_bool.md) = true) |
| \|void\| | [stop](class_animationnodestatemachineplayback.md)() |
| \|void\| | [travel](class_animationnodestatemachineplayback.md)(to_node\: [StringName](class_stringname.md), reset_on_teleport\: [bool](class_bool.md) = true) |

----

## Signals

**state_finished**(state\: [StringName](class_stringname.md)) [🔗](class_animationnodestatemachineplayback.md)

Emitted when the `state` finishes playback. If `state` is a state machine set to grouped mode, its signals are passed through with its name prefixed.

If there is a crossfade, this will be fired when the influence of the [get_fading_from_node()](class_animationnodestatemachineplayback.md) animation is no longer present.

----

**state_started**(state\: [StringName](class_stringname.md)) [🔗](class_animationnodestatemachineplayback.md)

Emitted when the `state` starts playback. If `state` is a state machine set to grouped mode, its signals are passed through with its name prefixed.

----

## Method Descriptions

[float](class_float.md) **get_current_length**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the current state length.

**Note:** It is possible that any [AnimationRootNode](class_animationrootnode.md) can be nodes as well as animations. This means that there can be multiple animations within a single state. Which animation length has priority depends on the nodes connected inside it. Also, if a transition does not reset, the remaining length at that point will be returned.

----

[StringName](class_stringname.md) **get_current_node**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the currently playing animation state.

**Note:** When using a cross-fade, the current state changes to the next state immediately after the cross-fade begins.

----

[float](class_float.md) **get_current_play_position**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the playback position within the current animation state.

----

[float](class_float.md) **get_fading_from_length**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the playback state length of the node from [get_fading_from_node()](class_animationnodestatemachineplayback.md). Returns `0` if no animation fade is occurring.

----

[StringName](class_stringname.md) **get_fading_from_node**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the starting state of currently fading animation.

----

[float](class_float.md) **get_fading_from_play_position**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the playback position of the node from [get_fading_from_node()](class_animationnodestatemachineplayback.md). Returns `0` if no animation fade is occurring.

----

[float](class_float.md) **get_fading_length**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the length of the current fade animation. Returns `0` if no animation fade is occurring.

----

[float](class_float.md) **get_fading_position**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the playback position of the current fade animation. Returns `0` if no animation fade is occurring.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_travel_path**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns the current travel path as computed internally by the A* algorithm.

----

[bool](class_bool.md) **is_playing**() |const| [🔗](class_animationnodestatemachineplayback.md)

Returns `true` if an animation is playing.

----

|void| **next**() [🔗](class_animationnodestatemachineplayback.md)

If there is a next path by travel or auto advance, immediately transitions from the current state to the next state.

----

|void| **start**(node\: [StringName](class_stringname.md), reset\: [bool](class_bool.md) = true) [🔗](class_animationnodestatemachineplayback.md)

Starts playing the given animation.

If `reset` is `true`, the animation is played from the beginning.

----

|void| **stop**() [🔗](class_animationnodestatemachineplayback.md)

Stops the currently playing animation.

----

|void| **travel**(to_node\: [StringName](class_stringname.md), reset_on_teleport\: [bool](class_bool.md) = true) [🔗](class_animationnodestatemachineplayback.md)

Transitions from the current state to another one, following the shortest path.

If the path does not connect from the current state, the animation will play after the state teleports.

If `reset_on_teleport` is `true`, the animation is played from the beginning when the travel cause a teleportation.
