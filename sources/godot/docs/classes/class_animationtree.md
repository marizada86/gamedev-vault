---
title: "AnimationTree"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationtree.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationtree.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationtree.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f6be69360dd06657305cb1497b2e742d5ed58ee0972d3b3b81d9590afb1c5423
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationTree

**Inherits:** [AnimationMixer](class_animationmixer.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node used for advanced animation transitions in an [AnimationPlayer](class_animationplayer.md).

## Description

A node used for advanced animation transitions in an [AnimationPlayer](class_animationplayer.md).

**Note:** When linked with an [AnimationPlayer](class_animationplayer.md), several properties and methods of the corresponding [AnimationPlayer](class_animationplayer.md) will not function as expected. Playback and transitions should be handled using only the **AnimationTree** and its constituent [AnimationNode](class_animationnode.md)(s). The [AnimationPlayer](class_animationplayer.md) node should be used solely for adding, deleting, and editing animations.

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [NodePath](class_nodepath.md) | [advance_expression_base_node](class_animationtree.md) | `NodePath(".")` |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [anim_player](class_animationtree.md) | `NodePath("")` |
| [AnimationCallbackModeDiscrete](class_animationmixer.md) | callback_mode_discrete | `2` (overrides [AnimationMixer](class_animationmixer.md)) |
| [bool](class_bool.md) | deterministic | `true` (overrides [AnimationMixer](class_animationmixer.md)) |
| [AnimationRootNode](class_animationrootnode.md) | [tree_root](class_animationtree.md) |  |

## Methods

| [AnimationProcessCallback](class_animationtree.md) | [get_process_callback](class_animationtree.md)() \|const\| |
| --- | --- |
| \|void\| | [set_process_callback](class_animationtree.md)(mode\: [AnimationProcessCallback](class_animationtree.md)) |

----

## Signals

**animation_player_changed**() [🔗](class_animationtree.md)

Emitted when the [anim_player](class_animationtree.md) is changed.

----

## Enumerations

enum **AnimationProcessCallback**: [🔗](class_animationtree.md)

[AnimationProcessCallback](class_animationtree.md) **ANIMATION_PROCESS_PHYSICS** = `0`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS](class_animationmixer.md).

[AnimationProcessCallback](class_animationtree.md) **ANIMATION_PROCESS_IDLE** = `1`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_IDLE](class_animationmixer.md).

[AnimationProcessCallback](class_animationtree.md) **ANIMATION_PROCESS_MANUAL** = `2`

**Deprecated:** See [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_MANUAL](class_animationmixer.md).

----

## Property Descriptions

[NodePath](class_nodepath.md) **advance_expression_base_node** = `NodePath(".")` [🔗](class_animationtree.md)

- |void| **set_advance_expression_base_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_advance_expression_base_node**()

The path to the [Node](class_node.md) used to evaluate the [AnimationNode](class_animationnode.md) [Expression](class_expression.md) if one is not explicitly specified internally.

----

[NodePath](class_nodepath.md) **anim_player** = `NodePath("")` [🔗](class_animationtree.md)

- |void| **set_animation_player**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_animation_player**()

The path to the [AnimationPlayer](class_animationplayer.md) used for animating.

----

[AnimationRootNode](class_animationrootnode.md) **tree_root** [🔗](class_animationtree.md)

- |void| **set_tree_root**(value\: [AnimationRootNode](class_animationrootnode.md))
- [AnimationRootNode](class_animationrootnode.md) **get_tree_root**()

The root animation node of this **AnimationTree**. See [AnimationRootNode](class_animationrootnode.md).

----

## Method Descriptions

[AnimationProcessCallback](class_animationtree.md) **get_process_callback**() |const| [🔗](class_animationtree.md)

**Deprecated:** Use [AnimationMixer.callback_mode_process](class_animationmixer.md) instead.

Returns the process notification in which to update animations.

----

|void| **set_process_callback**(mode\: [AnimationProcessCallback](class_animationtree.md)) [🔗](class_animationtree.md)

**Deprecated:** Use [AnimationMixer.callback_mode_process](class_animationmixer.md) instead.

Sets the process notification in which to update animations.
