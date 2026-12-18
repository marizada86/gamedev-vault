---
title: "AnimationNodeBlendTree"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeblendtree.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeblendtree.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeblendtree.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22798663777ac8bf3f2927cb8b9d9211dcc11d95694e92d1df1a94fdc0504363
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeBlendTree

**Inherits:** [AnimationRootNode](class_animationrootnode.md) **<** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A sub-tree of many type [AnimationNode](class_animationnode.md)s used for complex animations. Used by [AnimationTree](class_animationtree.md).

## Description

This animation node may contain a sub-tree of any other type animation nodes, such as [AnimationNodeTransition](class_animationnodetransition.md), [AnimationNodeBlend2](class_animationnodeblend2.md), [AnimationNodeBlend3](class_animationnodeblend3.md), [AnimationNodeOneShot](class_animationnodeoneshot.md), etc. This is one of the most commonly used animation node roots.

An [AnimationNodeOutput](class_animationnodeoutput.md) node named `output` is created by default.

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [Vector2](class_vector2.md) | [graph_offset](class_animationnodeblendtree.md) | `Vector2(0, 0)` |
| --- | --- | --- |

## Methods

| \|void\| | [add_node](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| --- | --- |
| \|void\| | [connect_node](class_animationnodeblendtree.md)(input_node\: [StringName](class_stringname.md), input_index\: [int](class_int.md), output_node\: [StringName](class_stringname.md)) |
| \|void\| | [disconnect_node](class_animationnodeblendtree.md)(input_node\: [StringName](class_stringname.md), input_index\: [int](class_int.md)) |
| [AnimationNode](class_animationnode.md) | [get_node](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_node_list](class_animationnodeblendtree.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_node_position](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_node](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_node](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [rename_node](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) |
| \|void\| | [set_node_position](class_animationnodeblendtree.md)(name\: [StringName](class_stringname.md), position\: [Vector2](class_vector2.md)) |

----

## Signals

**node_changed**(node_name\: [StringName](class_stringname.md)) [🔗](class_animationnodeblendtree.md)

Emitted when the input port information is changed.

----

## Constants

**CONNECTION_OK** = `0` [🔗](class_animationnodeblendtree.md)

The connection was successful.

**CONNECTION_ERROR_NO_INPUT** = `1` [🔗](class_animationnodeblendtree.md)

The input node is `null`.

**CONNECTION_ERROR_NO_INPUT_INDEX** = `2` [🔗](class_animationnodeblendtree.md)

The specified input port is out of range.

**CONNECTION_ERROR_NO_OUTPUT** = `3` [🔗](class_animationnodeblendtree.md)

The output node is `null`.

**CONNECTION_ERROR_SAME_NODE** = `4` [🔗](class_animationnodeblendtree.md)

Input and output nodes are the same.

**CONNECTION_ERROR_CONNECTION_EXISTS** = `5` [🔗](class_animationnodeblendtree.md)

The specified connection already exists.

----

## Property Descriptions

[Vector2](class_vector2.md) **graph_offset** = `Vector2(0, 0)` [🔗](class_animationnodeblendtree.md)

- |void| **set_graph_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_graph_offset**()

The global offset of all sub animation nodes.

----

## Method Descriptions

|void| **add_node**(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md), position\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_animationnodeblendtree.md)

Adds an [AnimationNode](class_animationnode.md) at the given `position`. The `name` is used to identify the created sub animation node later.

----

|void| **connect_node**(input_node\: [StringName](class_stringname.md), input_index\: [int](class_int.md), output_node\: [StringName](class_stringname.md)) [🔗](class_animationnodeblendtree.md)

Connects the output of an [AnimationNode](class_animationnode.md) as input for another [AnimationNode](class_animationnode.md), at the input port specified by `input_index`.

----

|void| **disconnect_node**(input_node\: [StringName](class_stringname.md), input_index\: [int](class_int.md)) [🔗](class_animationnodeblendtree.md)

Disconnects the animation node connected to the specified input.

----

[AnimationNode](class_animationnode.md) **get_node**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodeblendtree.md)

Returns the sub animation node with the specified `name`.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_node_list**() |const| [🔗](class_animationnodeblendtree.md)

Returns a list containing the names of all sub animation nodes in this blend tree.

----

[Vector2](class_vector2.md) **get_node_position**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodeblendtree.md)

Returns the position of the sub animation node with the specified `name`.

----

[bool](class_bool.md) **has_node**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnodeblendtree.md)

Returns `true` if a sub animation node with specified `name` exists.

----

|void| **remove_node**(name\: [StringName](class_stringname.md)) [🔗](class_animationnodeblendtree.md)

Removes a sub animation node.

----

|void| **rename_node**(name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) [🔗](class_animationnodeblendtree.md)

Changes the name of a sub animation node.

----

|void| **set_node_position**(name\: [StringName](class_stringname.md), position\: [Vector2](class_vector2.md)) [🔗](class_animationnodeblendtree.md)

Modifies the position of a sub animation node.
