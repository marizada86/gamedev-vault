---
title: "Bone2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_bone2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_bone2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_bone2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 880acba27ec2f6c691c95f2590e2ed7a2a28c11d5d92e3b0629b3f6666473703
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Bone2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A joint used with [Skeleton2D](class_skeleton2d.md) to control and animate other nodes.

## Description

A hierarchy of **Bone2D**s can be bound to a [Skeleton2D](class_skeleton2d.md) to control and animate other [Node2D](class_node2d.md) nodes.

You can use **Bone2D** and [Skeleton2D](class_skeleton2d.md) nodes to animate 2D meshes created with the [Polygon2D](class_polygon2d.md) UV editor.

Each bone has a [rest](class_bone2d.md) transform that you can reset to with [apply_rest()](class_bone2d.md). These rest poses are relative to the bone's parent.

If in the editor, you can set the rest pose of an entire skeleton using a menu option, from the code, you need to iterate over the bones to set their individual rest poses.

## Properties

| [Transform2D](class_transform2d.md) | [rest](class_bone2d.md) | `Transform2D(0, 0, 0, 0, 0, 0)` |
| --- | --- | --- |

## Methods

| \|void\| | [apply_rest](class_bone2d.md)() |
| --- | --- |
| [bool](class_bool.md) | [get_autocalculate_length_and_angle](class_bone2d.md)() \|const\| |
| [float](class_float.md) | [get_bone_angle](class_bone2d.md)() \|const\| |
| [int](class_int.md) | [get_index_in_skeleton](class_bone2d.md)() \|const\| |
| [float](class_float.md) | [get_length](class_bone2d.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_skeleton_rest](class_bone2d.md)() \|const\| |
| \|void\| | [set_autocalculate_length_and_angle](class_bone2d.md)(auto_calculate\: [bool](class_bool.md)) |
| \|void\| | [set_bone_angle](class_bone2d.md)(angle\: [float](class_float.md)) |
| \|void\| | [set_length](class_bone2d.md)(length\: [float](class_float.md)) |

----

## Property Descriptions

[Transform2D](class_transform2d.md) **rest** = `Transform2D(0, 0, 0, 0, 0, 0)` [🔗](class_bone2d.md)

- |void| **set_rest**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_rest**()

Rest transform of the bone. You can reset the node's transforms to this value using [apply_rest()](class_bone2d.md).

----

## Method Descriptions

|void| **apply_rest**() [🔗](class_bone2d.md)

Resets the bone to the rest pose. This is equivalent to setting [Node2D.transform](class_node2d.md) to [rest](class_bone2d.md).

----

[bool](class_bool.md) **get_autocalculate_length_and_angle**() |const| [🔗](class_bone2d.md)

Returns whether this **Bone2D** is going to autocalculate its length and bone angle using its first **Bone2D** child node, if one exists. If there are no **Bone2D** children, then it cannot autocalculate these values and will print a warning.

----

[float](class_float.md) **get_bone_angle**() |const| [🔗](class_bone2d.md)

Returns the angle of the bone in the **Bone2D**.

**Note:** This is different from the **Bone2D**'s rotation. The bone's angle is the rotation of the bone shown by the gizmo, which is unaffected by the **Bone2D**'s [Node2D.transform](class_node2d.md).

----

[int](class_int.md) **get_index_in_skeleton**() |const| [🔗](class_bone2d.md)

Returns the node's index as part of the entire skeleton. See [Skeleton2D](class_skeleton2d.md).

----

[float](class_float.md) **get_length**() |const| [🔗](class_bone2d.md)

Returns the length of the bone in the **Bone2D** node.

----

[Transform2D](class_transform2d.md) **get_skeleton_rest**() |const| [🔗](class_bone2d.md)

Returns the node's [rest](class_bone2d.md) [Transform2D](class_transform2d.md) if it doesn't have a parent, or its rest pose relative to its parent.

----

|void| **set_autocalculate_length_and_angle**(auto_calculate\: [bool](class_bool.md)) [🔗](class_bone2d.md)

When set to `true`, the **Bone2D** node will attempt to automatically calculate the bone angle and length using the first child **Bone2D** node, if one exists. If none exist, the **Bone2D** cannot automatically calculate these values and will print a warning.

----

|void| **set_bone_angle**(angle\: [float](class_float.md)) [🔗](class_bone2d.md)

Sets the bone angle for the **Bone2D**. This is typically set to the rotation from the **Bone2D** to a child **Bone2D** node.

**Note:** This is different from the **Bone2D**'s rotation. The bone's angle is the rotation of the bone shown by the gizmo, which is unaffected by the **Bone2D**'s [Node2D.transform](class_node2d.md).

----

|void| **set_length**(length\: [float](class_float.md)) [🔗](class_bone2d.md)

Sets the length of the bone in the **Bone2D**.
