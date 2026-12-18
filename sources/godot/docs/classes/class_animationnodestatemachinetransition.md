---
title: "AnimationNodeStateMachineTransition"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodestatemachinetransition.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodestatemachinetransition.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodestatemachinetransition.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d69e97298b3f606b911e55999b7e1f5859cb60b81512526014c659bc06974ccb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeStateMachineTransition

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A transition within an [AnimationNodeStateMachine](class_animationnodestatemachine.md) connecting two [AnimationRootNode](class_animationrootnode.md)s.

## Description

The path generated when using [AnimationNodeStateMachinePlayback.travel()](class_animationnodestatemachineplayback.md) is limited to the nodes connected by **AnimationNodeStateMachineTransition**.

You can set the timing and conditions of the transition in detail.

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [StringName](class_stringname.md) | [advance_condition](class_animationnodestatemachinetransition.md) | `&""` |
| --- | --- | --- |
| [String](class_string.md) | [advance_expression](class_animationnodestatemachinetransition.md) | `""` |
| [AdvanceMode](class_animationnodestatemachinetransition.md) | [advance_mode](class_animationnodestatemachinetransition.md) | `1` |
| [bool](class_bool.md) | [break_loop_at_end](class_animationnodestatemachinetransition.md) | `false` |
| [int](class_int.md) | [priority](class_animationnodestatemachinetransition.md) | `1` |
| [bool](class_bool.md) | [reset](class_animationnodestatemachinetransition.md) | `true` |
| [SwitchMode](class_animationnodestatemachinetransition.md) | [switch_mode](class_animationnodestatemachinetransition.md) | `0` |
| [Curve](class_curve.md) | [xfade_curve](class_animationnodestatemachinetransition.md) |  |
| [float](class_float.md) | [xfade_time](class_animationnodestatemachinetransition.md) | `0.0` |

----

## Signals

**advance_condition_changed**() [🔗](class_animationnodestatemachinetransition.md)

Emitted when [advance_condition](class_animationnodestatemachinetransition.md) is changed.

----

## Enumerations

enum **SwitchMode**: [🔗](class_animationnodestatemachinetransition.md)

[SwitchMode](class_animationnodestatemachinetransition.md) **SWITCH_MODE_IMMEDIATE** = `0`

Switch to the next state immediately. The current state will end and blend into the beginning of the new one.

[SwitchMode](class_animationnodestatemachinetransition.md) **SWITCH_MODE_SYNC** = `1`

Switch to the next state immediately, but will seek the new state to the playback position of the old state.

[SwitchMode](class_animationnodestatemachinetransition.md) **SWITCH_MODE_AT_END** = `2`

Wait for the current state playback to end, then switch to the beginning of the next state animation.

----

enum **AdvanceMode**: [🔗](class_animationnodestatemachinetransition.md)

[AdvanceMode](class_animationnodestatemachinetransition.md) **ADVANCE_MODE_DISABLED** = `0`

Don't use this transition.

[AdvanceMode](class_animationnodestatemachinetransition.md) **ADVANCE_MODE_ENABLED** = `1`

Only use this transition during [AnimationNodeStateMachinePlayback.travel()](class_animationnodestatemachineplayback.md).

[AdvanceMode](class_animationnodestatemachinetransition.md) **ADVANCE_MODE_AUTO** = `2`

Automatically use this transition if the [advance_condition](class_animationnodestatemachinetransition.md) and [advance_expression](class_animationnodestatemachinetransition.md) checks are `true` (if assigned).

----

## Property Descriptions

[StringName](class_stringname.md) **advance_condition** = `&""` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_advance_condition**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_advance_condition**()

Turn on auto advance when this condition is set. The provided name will become a boolean parameter on the [AnimationTree](class_animationtree.md) that can be controlled from code (see [Using AnimationTree](../tutorials/animation/animation_tree.html#controlling-from-code)). For example, if [AnimationTree.tree_root](class_animationtree.md) is an [AnimationNodeStateMachine](class_animationnodestatemachine.md) and [advance_condition](class_animationnodestatemachinetransition.md) is set to `"idle"`:

```gdscript
$animation_tree.set("parameters/conditions/idle", is_on_floor and (linear_velocity.x == 0))
```

```csharp
GetNode<AnimationTree>("animation_tree").Set("parameters/conditions/idle", IsOnFloor && (LinearVelocity.X == 0));
```

----

[String](class_string.md) **advance_expression** = `""` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_advance_expression**(value\: [String](class_string.md))
- [String](class_string.md) **get_advance_expression**()

Use an expression as a condition for state machine transitions. It is possible to create complex animation advance conditions for switching between states and gives much greater flexibility for creating complex state machines by directly interfacing with the script code.

----

[AdvanceMode](class_animationnodestatemachinetransition.md) **advance_mode** = `1` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_advance_mode**(value\: [AdvanceMode](class_animationnodestatemachinetransition.md))
- [AdvanceMode](class_animationnodestatemachinetransition.md) **get_advance_mode**()

Determines whether the transition should be disabled, enabled when using [AnimationNodeStateMachinePlayback.travel()](class_animationnodestatemachineplayback.md), or traversed automatically if the [advance_condition](class_animationnodestatemachinetransition.md) and [advance_expression](class_animationnodestatemachinetransition.md) checks are `true` (if assigned).

----

[bool](class_bool.md) **break_loop_at_end** = `false` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_break_loop_at_end**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_loop_broken_at_end**()

If `true`, breaks the loop at the end of the loop cycle for transition, even if the animation is looping.

----

[int](class_int.md) **priority** = `1` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_priority**()

Lower priority transitions are preferred when travelling through the tree via [AnimationNodeStateMachinePlayback.travel()](class_animationnodestatemachineplayback.md) or [advance_mode](class_animationnodestatemachinetransition.md) is set to [ADVANCE_MODE_AUTO](class_animationnodestatemachinetransition.md).

----

[bool](class_bool.md) **reset** = `true` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_reset**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_reset**()

If `true`, the destination animation is played back from the beginning when switched.

----

[SwitchMode](class_animationnodestatemachinetransition.md) **switch_mode** = `0` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_switch_mode**(value\: [SwitchMode](class_animationnodestatemachinetransition.md))
- [SwitchMode](class_animationnodestatemachinetransition.md) **get_switch_mode**()

The transition type.

----

[Curve](class_curve.md) **xfade_curve** [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_xfade_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_xfade_curve**()

Ease curve for better control over cross-fade between this state and the next. Should be a unit [Curve](class_curve.md).

----

[float](class_float.md) **xfade_time** = `0.0` [🔗](class_animationnodestatemachinetransition.md)

- |void| **set_xfade_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_xfade_time**()

The time to cross-fade between this state and the next.

**Note:** [AnimationNodeStateMachine](class_animationnodestatemachine.md) transitions the current state immediately after the start of the fading. The precise remaining time can only be inferred from the main animation. When [AnimationNodeOutput](class_animationnodeoutput.md) is considered as the most upstream, so the [xfade_time](class_animationnodestatemachinetransition.md) is not scaled depending on the downstream delta. See also [AnimationNodeOneShot.fadeout_time](class_animationnodeoneshot.md).
