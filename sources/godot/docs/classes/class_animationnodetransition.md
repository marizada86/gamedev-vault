---
title: "AnimationNodeTransition"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodetransition.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodetransition.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodetransition.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a031b83eabbbb4ec242a0478b9a8e13a4a40ddf320e3e8df238134dc6f474c40
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeTransition

**Inherits:** [AnimationNodeSync](class_animationnodesync.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A transition within an [AnimationTree](class_animationtree.md) connecting two [AnimationNode](class_animationnode.md)s.

## Description

Simple state machine for cases which don't require a more advanced [AnimationNodeStateMachine](class_animationnodestatemachine.md). Animations can be connected to the inputs and transition times can be specified.

After setting the request and changing the animation playback, the transition node automatically clears the request on the next process frame by setting its `transition_request` value to empty.

**Note:** When using a cross-fade, `current_state` and `current_index` change to the next state immediately after the cross-fade begins.

```gdscript
# Play child animation connected to "state_2" port.
animation_tree.set("parameters/Transition/transition_request", "state_2")
# Alternative syntax (same result as above).
animation_tree["parameters/Transition/transition_request"] = "state_2"

# Get current state name (read-only).
animation_tree.get("parameters/Transition/current_state")
# Alternative syntax (same result as above).
animation_tree["parameters/Transition/current_state"]

# Get current state index (read-only).
animation_tree.get("parameters/Transition/current_index")
# Alternative syntax (same result as above).
animation_tree["parameters/Transition/current_index"]
```

```csharp
// Play child animation connected to "state_2" port.
animationTree.Set("parameters/Transition/transition_request", "state_2");

// Get current state name (read-only).
animationTree.Get("parameters/Transition/current_state");

// Get current state index (read-only).
animationTree.Get("parameters/Transition/current_index");
```

Optionally, signals can be used by setting an [AnimationNodeObserverTransition](class_animationnodeobservertransition.md) through [AnimationTree](class_animationtree.md).

```gdscript
var observer = animation_tree.get("parameters/Transition/observer")
observer.state_started.connect(on_state_started)
```

```csharp
var observer = animationTree.Get("parameters/Transition/observer").As<AnimationNodeObserverTransition>();
observer.StateStarted += OnStateStarted;
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [bool](class_bool.md) | [allow_transition_to_self](class_animationnodetransition.md) | `false` |
| --- | --- | --- |
| [int](class_int.md) | [input_count](class_animationnodetransition.md) | `0` |
| [Curve](class_curve.md) | [xfade_curve](class_animationnodetransition.md) |  |
| [float](class_float.md) | [xfade_time](class_animationnodetransition.md) | `0.0` |

## Methods

| [bool](class_bool.md) | [is_input_loop_broken_at_end](class_animationnodetransition.md)(input\: [int](class_int.md)) \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_input_reset](class_animationnodetransition.md)(input\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_input_set_as_auto_advance](class_animationnodetransition.md)(input\: [int](class_int.md)) \|const\| |
| \|void\| | [set_input_as_auto_advance](class_animationnodetransition.md)(input\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_input_break_loop_at_end](class_animationnodetransition.md)(input\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_input_reset](class_animationnodetransition.md)(input\: [int](class_int.md), enable\: [bool](class_bool.md)) |

----

## Property Descriptions

[bool](class_bool.md) **allow_transition_to_self** = `false` [🔗](class_animationnodetransition.md)

- |void| **set_allow_transition_to_self**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_transition_to_self**()

If `true`, allows transition to the self state. When the reset option is enabled in input, the animation is restarted. If `false`, nothing happens on the transition to the self state.

----

[int](class_int.md) **input_count** = `0` [🔗](class_animationnodetransition.md)

- |void| **set_input_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_input_count**()

The number of enabled input ports for this animation node.

----

[Curve](class_curve.md) **xfade_curve** [🔗](class_animationnodetransition.md)

- |void| **set_xfade_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_xfade_curve**()

Determines how cross-fading between animations is eased. If empty, the transition will be linear. Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **xfade_time** = `0.0` [🔗](class_animationnodetransition.md)

- |void| **set_xfade_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_xfade_time**()

Cross-fading time (in seconds) between each animation connected to the inputs.

**Note:** **AnimationNodeTransition** transitions the current state immediately after the start of the fading. The precise remaining time can only be inferred from the main animation. When [AnimationNodeOutput](class_animationnodeoutput.md) is considered as the most upstream, so the [xfade_time](class_animationnodetransition.md) is not scaled depending on the downstream delta. See also [AnimationNodeOneShot.fadeout_time](class_animationnodeoneshot.md).

----

## Method Descriptions

[bool](class_bool.md) **is_input_loop_broken_at_end**(input\: [int](class_int.md)) |const| [🔗](class_animationnodetransition.md)

Returns whether the animation breaks the loop at the end of the loop cycle for transition.

----

[bool](class_bool.md) **is_input_reset**(input\: [int](class_int.md)) |const| [🔗](class_animationnodetransition.md)

Returns whether the animation restarts when the animation transitions from the other animation.

----

[bool](class_bool.md) **is_input_set_as_auto_advance**(input\: [int](class_int.md)) |const| [🔗](class_animationnodetransition.md)

Returns `true` if auto-advance is enabled for the given `input` index.

----

|void| **set_input_as_auto_advance**(input\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_animationnodetransition.md)

Enables or disables auto-advance for the given `input` index. If enabled, state changes to the next input after playing the animation once. If enabled for the last input state, it loops to the first.

----

|void| **set_input_break_loop_at_end**(input\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_animationnodetransition.md)

If `true`, breaks the loop at the end of the loop cycle for transition, even if the animation is looping.

----

|void| **set_input_reset**(input\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_animationnodetransition.md)

If `true`, the destination animation is restarted when the animation transitions.
