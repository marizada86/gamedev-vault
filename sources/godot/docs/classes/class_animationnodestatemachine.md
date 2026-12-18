---
title: "AnimationNodeStateMachine"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodestatemachine.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodestatemachine.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodestatemachine.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1818c9205a97a10356d87a47ea2d057317de22d145977f2d3481354853846063
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeStateMachine

**Inherits:** [AnimationRootNode](class_animationrootnode.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A state machine with multiple [AnimationRootNode](class_animationrootnode.md)s, used by [AnimationTree](class_animationtree.md).

## Description

Contains multiple [AnimationRootNode](class_animationrootnode.md)s representing animation states, connected in a graph. State transitions can be configured to happen automatically or via code, using a shortest-path algorithm. Retrieve the [AnimationNodeStateMachinePlayback](class_animationnodestatemachineplayback.md) object from the [AnimationTree](class_animationtree.md) node to control it programmatically.

```gdscript
var state_machine = $AnimationTree.get("parameters/playback")
state_machine.travel("some_state")
```

```csharp
var stateMachine = GetNode<AnimationTree>("AnimationTree").Get("parameters/playback") as AnimationNodeStateMachinePlayback;
stateMachine.Travel("some_state");
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [bool](class_bool.md) | [allow_transition_to_self](class_animationnodestatemachine.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [reset_ends](class_animationnodestatemachine.md) | `false` |
| [StateMachineType](class_animationnodestatemachine.md) | [state_machine_type](class_animationnodestatemachine.md) | `0` |

## Methods

| \|void\| | [add_node](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| --- | --- |
| \|void\| | [add_transition](class_animationnodestatemachine.md)(from\: [StringName](class_stringname.md), to\: [StringName](class_stringname.md), transition\: [AnimationNodeStateMachineTransition](class_animationnodestatemachinetransition.md)) |
| [Vector2](class_vector2.md) | [get_graph_offset](class_animationnodestatemachine.md)() \|const\| |
| [AnimationNode](class_animationnode.md) | [get_node](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_node_list](class_animationnodestatemachine.md)() \|const\| |
| [StringName](class_stringname.md) | [get_node_name](class_animationnodestatemachine.md)(node\: [AnimationNode](class_animationnode.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_node_position](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [AnimationNodeStateMachineTransition](class_animationnodestatemachinetransition.md) | [get_transition](class_animationnodestatemachine.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_transition_count](class_animationnodestatemachine.md)() \|const\| |
| [StringName](class_stringname.md) | [get_transition_from](class_animationnodestatemachine.md)(idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_transition_to](class_animationnodestatemachine.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_node](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_transition](class_animationnodestatemachine.md)(from\: [StringName](class_stringname.md), to\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_node](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_transition](class_animationnodestatemachine.md)(from\: [StringName](class_stringname.md), to\: [StringName](class_stringname.md)) |
| \|void\| | [remove_transition_by_index](class_animationnodestatemachine.md)(idx\: [int](class_int.md)) |
| \|void\| | [rename_node](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) |
| \|void\| | [replace_node](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md)) |
| \|void\| | [set_graph_offset](class_animationnodestatemachine.md)(offset\: [Vector2](class_vector2.md)) |
| \|void\| | [set_node_position](class_animationnodestatemachine.md)(name\: [StringName](class_stringname.md), position\: [Vector2](class_vector2.md)) |

----

## Enumerations

enum **StateMachineType**: [🔗](class_animationnodestatemachine.md)

[StateMachineType](class_animationnodestatemachine.md) **STATE_MACHINE_TYPE_ROOT** = `0`

Seeking to the beginning is treated as playing from the start state. Transition to the end state is treated as exiting the state machine.

[StateMachineType](class_animationnodestatemachine.md) **STATE_MACHINE_TYPE_NESTED** = `1`

Seeking to the beginning is treated as seeking to the beginning of the animation in the current state. Transition to the end state, or the absence of transitions in each state, is treated as exiting the state machine.

[StateMachineType](class_animationnodestatemachine.md) **STATE_MACHINE_TYPE_GROUPED** = `2`

This is a grouped state machine that can be controlled from a parent state machine. It does not work independently. There must be a state machine with [state_machine_type](class_animationnodestatemachine.md) of [STATE_MACHINE_TYPE_ROOT](class_animationnodestatemachine.md) or [STATE_MACHINE_TYPE_NESTED](class_animationnodestatemachine.md) in the parent or ancestor.

----

## Property Descriptions

[bool](class_bool.md) **allow_transition_to_self** = `false` [🔗](class_animationnodestatemachine.md)

- |void| **set_allow_transition_to_self**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_transition_to_self**()

If `true`, allows teleport to the self state with [AnimationNodeStateMachinePlayback.travel()](class_animationnodestatemachineplayback.md). When the reset option is enabled in [AnimationNodeStateMachinePlayback.travel()](class_animationnodestatemachineplayback.md), the animation is restarted. If `false`, nothing happens on the teleportation to the self state.

----

[bool](class_bool.md) **reset_ends** = `false` [🔗](class_animationnodestatemachine.md)

- |void| **set_reset_ends**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_ends_reset**()

If `true`, treat the cross-fade to the start and end nodes as a blend with the RESET animation.

In most cases, when additional cross-fades are performed in the parent [AnimationNode](class_animationnode.md) of the state machine, setting this property to `false` and matching the cross-fade time of the parent [AnimationNode](class_animationnode.md) and the state machine's start node and end node gives good results.

----

[StateMachineType](class_animationnodestatemachine.md) **state_machine_type** = `0` [🔗](class_animationnodestatemachine.md)

- |void| **set_state_machine_type**(value\: [StateMachineType](class_animationnodestatemachine.md))
- [StateMachineType](class_animationnodestatemachine.md) **get_state_machine_type**()

This property can define the process of transitions for different use cases. See also [StateMachineType](class_animationnodestatemachine.md).

----

## Method Descriptions

|void| **add_node**(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_animationnodestatemachine.md)

Adds a new animation node to the graph. The `position` is used for display in the editor.

----

|void| **add_transition**(from\: [StringName](class_stringname.md), to\: [StringName](class_stringname.md), transition\: [AnimationNodeStateMachineTransition](class_animationnodestatemachinetransition.md)) [🔗](class_animationnodestatemachine.md)

Adds a transition between the given animation nodes.

----

[Vector2](class_vector2.md) **get_graph_offset**() |const| [🔗](class_animationnodestatemachine.md)

Returns the draw offset of the graph. Used for display in the editor.

----

[AnimationNode](class_animationnode.md) **get_node**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns the animation node with the given name.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_node_list**() |const| [🔗](class_animationnodestatemachine.md)

Returns a list containing the names of all animation nodes in this state machine.

----

[StringName](class_stringname.md) **get_node_name**(node\: [AnimationNode](class_animationnode.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns the given animation node's name.

----

[Vector2](class_vector2.md) **get_node_position**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns the given animation node's coordinates. Used for display in the editor.

----

[AnimationNodeStateMachineTransition](class_animationnodestatemachinetransition.md) **get_transition**(idx\: [int](class_int.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns the given transition.

----

[int](class_int.md) **get_transition_count**() |const| [🔗](class_animationnodestatemachine.md)

Returns the number of connections in the graph.

----

[StringName](class_stringname.md) **get_transition_from**(idx\: [int](class_int.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns the given transition's start node.

----

[StringName](class_stringname.md) **get_transition_to**(idx\: [int](class_int.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns the given transition's end node.

----

[bool](class_bool.md) **has_node**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns `true` if the graph contains the given animation node.

----

[bool](class_bool.md) **has_transition**(from\: [StringName](class_stringname.md), to\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodestatemachine.md)

Returns `true` if there is a transition between the given animation nodes.

----

|void| **remove_node**(name\: [StringName](class_stringname.md)) [🔗](class_animationnodestatemachine.md)

Deletes the given animation node from the graph.

----

|void| **remove_transition**(from\: [StringName](class_stringname.md), to\: [StringName](class_stringname.md)) [🔗](class_animationnodestatemachine.md)

Deletes the transition between the two specified animation nodes.

----

|void| **remove_transition_by_index**(idx\: [int](class_int.md)) [🔗](class_animationnodestatemachine.md)

Deletes the given transition by index.

----

|void| **rename_node**(name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) [🔗](class_animationnodestatemachine.md)

Renames the given animation node.

----

|void| **replace_node**(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md)) [🔗](class_animationnodestatemachine.md)

Replaces the given animation node with a new animation node.

----

|void| **set_graph_offset**(offset\: [Vector2](class_vector2.md)) [🔗](class_animationnodestatemachine.md)

Sets the draw offset of the graph. Used for display in the editor.

----

|void| **set_node_position**(name\: [StringName](class_stringname.md), position\: [Vector2](class_vector2.md)) [🔗](class_animationnodestatemachine.md)

Sets the animation node's coordinates. Used for display in the editor.
