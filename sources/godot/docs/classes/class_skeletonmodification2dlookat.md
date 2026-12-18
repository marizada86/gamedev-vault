---
title: "SkeletonModification2DLookAt"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2dlookat.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2dlookat.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2dlookat.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d508d44c275ca35fd1744c4ce553683b2a8d150a1f55e44964d9383e607e749
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DLookAt

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that rotates a [Bone2D](class_bone2d.md) node to look at a target.

## Description

This [SkeletonModification2D](class_skeletonmodification2d.md) rotates a bone to look a target. This is extremely helpful for moving character's head to look at the player, rotating a turret to look at a target, or any other case where you want to make a bone rotate towards something quickly and easily.

## Properties

| [NodePath](class_nodepath.md) | [bone2d_node](class_skeletonmodification2dlookat.md) | `NodePath("")` |
| --- | --- | --- |
| [int](class_int.md) | [bone_index](class_skeletonmodification2dlookat.md) | `-1` |
| [NodePath](class_nodepath.md) | [target_nodepath](class_skeletonmodification2dlookat.md) | `NodePath("")` |

## Methods

| [float](class_float.md) | [get_additional_rotation](class_skeletonmodification2dlookat.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [get_constraint_angle_invert](class_skeletonmodification2dlookat.md)() \|const\| |
| [float](class_float.md) | [get_constraint_angle_max](class_skeletonmodification2dlookat.md)() \|const\| |
| [float](class_float.md) | [get_constraint_angle_min](class_skeletonmodification2dlookat.md)() \|const\| |
| [bool](class_bool.md) | [get_enable_constraint](class_skeletonmodification2dlookat.md)() \|const\| |
| \|void\| | [set_additional_rotation](class_skeletonmodification2dlookat.md)(rotation\: [float](class_float.md)) |
| \|void\| | [set_constraint_angle_invert](class_skeletonmodification2dlookat.md)(invert\: [bool](class_bool.md)) |
| \|void\| | [set_constraint_angle_max](class_skeletonmodification2dlookat.md)(angle_max\: [float](class_float.md)) |
| \|void\| | [set_constraint_angle_min](class_skeletonmodification2dlookat.md)(angle_min\: [float](class_float.md)) |
| \|void\| | [set_enable_constraint](class_skeletonmodification2dlookat.md)(enable_constraint\: [bool](class_bool.md)) |

----

## Property Descriptions

[NodePath](class_nodepath.md) **bone2d_node** = `NodePath("")` [🔗](class_skeletonmodification2dlookat.md)

- |void| **set_bone2d_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_bone2d_node**()

The [Bone2D](class_bone2d.md) node that the modification will operate on.

----

[int](class_int.md) **bone_index** = `-1` [🔗](class_skeletonmodification2dlookat.md)

- |void| **set_bone_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone_index**()

The index of the [Bone2D](class_bone2d.md) node that the modification will operate on.

----

[NodePath](class_nodepath.md) **target_nodepath** = `NodePath("")` [🔗](class_skeletonmodification2dlookat.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

The NodePath to the node that is the target for the LookAt modification. This node is what the modification will rotate the [Bone2D](class_bone2d.md) to.

----

## Method Descriptions

[float](class_float.md) **get_additional_rotation**() |const| [🔗](class_skeletonmodification2dlookat.md)

Returns the amount of additional rotation that is applied after the LookAt modification executes.

----

[bool](class_bool.md) **get_constraint_angle_invert**() |const| [🔗](class_skeletonmodification2dlookat.md)

Returns whether the constraints to this modification are inverted or not.

----

[float](class_float.md) **get_constraint_angle_max**() |const| [🔗](class_skeletonmodification2dlookat.md)

Returns the constraint's maximum allowed angle.

----

[float](class_float.md) **get_constraint_angle_min**() |const| [🔗](class_skeletonmodification2dlookat.md)

Returns the constraint's minimum allowed angle.

----

[bool](class_bool.md) **get_enable_constraint**() |const| [🔗](class_skeletonmodification2dlookat.md)

Returns `true` if the LookAt modification is using constraints.

----

|void| **set_additional_rotation**(rotation\: [float](class_float.md)) [🔗](class_skeletonmodification2dlookat.md)

Sets the amount of additional rotation that is to be applied after executing the modification. This allows for offsetting the results by the inputted rotation amount.

----

|void| **set_constraint_angle_invert**(invert\: [bool](class_bool.md)) [🔗](class_skeletonmodification2dlookat.md)

When `true`, the modification will use an inverted joint constraint.

An inverted joint constraint only constraints the [Bone2D](class_bone2d.md) to the angles *outside of* the inputted minimum and maximum angles. For this reason, it is referred to as an inverted joint constraint, as it constraints the joint to the outside of the inputted values.

----

|void| **set_constraint_angle_max**(angle_max\: [float](class_float.md)) [🔗](class_skeletonmodification2dlookat.md)

Sets the constraint's maximum allowed angle.

----

|void| **set_constraint_angle_min**(angle_min\: [float](class_float.md)) [🔗](class_skeletonmodification2dlookat.md)

Sets the constraint's minimum allowed angle.

----

|void| **set_enable_constraint**(enable_constraint\: [bool](class_bool.md)) [🔗](class_skeletonmodification2dlookat.md)

Sets whether this modification will use constraints or not. When `true`, constraints will be applied when solving the LookAt modification.
