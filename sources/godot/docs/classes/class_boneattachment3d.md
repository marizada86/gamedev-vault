---
title: "BoneAttachment3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_boneattachment3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_boneattachment3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_boneattachment3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7d6ac888e5db9944cfce79edd66f37a9e4655a06e4be9abec5bae0ce2a3b511c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoneAttachment3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

А node that dynamically copies or overrides the 3D transform of a bone in its parent [Skeleton3D](class_skeleton3d.md).

## Description

This node selects a bone in a [Skeleton3D](class_skeleton3d.md) and attaches to it. This means that the **BoneAttachment3D** node will either dynamically copy or override the 3D transform of the selected bone.

## Properties

| [int](class_int.md) | [bone_idx](class_boneattachment3d.md) | `-1` |
| --- | --- | --- |
| [String](class_string.md) | [bone_name](class_boneattachment3d.md) | `""` |
| [NodePath](class_nodepath.md) | [external_skeleton](class_boneattachment3d.md) |  |
| [bool](class_bool.md) | [override_pose](class_boneattachment3d.md) | `false` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| [bool](class_bool.md) | [use_external_skeleton](class_boneattachment3d.md) | `false` |

## Methods

| [Skeleton3D](class_skeleton3d.md) | [get_skeleton](class_boneattachment3d.md)() |
| --- | --- |
| \|void\| | [on_skeleton_update](class_boneattachment3d.md)() |

----

## Property Descriptions

[int](class_int.md) **bone_idx** = `-1` [🔗](class_boneattachment3d.md)

- |void| **set_bone_idx**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone_idx**()

The index of the attached bone.

----

[String](class_string.md) **bone_name** = `""` [🔗](class_boneattachment3d.md)

- |void| **set_bone_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_bone_name**()

The name of the attached bone.

----

[NodePath](class_nodepath.md) **external_skeleton** [🔗](class_boneattachment3d.md)

- |void| **set_external_skeleton**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_external_skeleton**()

The [NodePath](class_nodepath.md) to the external [Skeleton3D](class_skeleton3d.md) node.

----

[bool](class_bool.md) **override_pose** = `false` [🔗](class_boneattachment3d.md)

- |void| **set_override_pose**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_override_pose**()

Whether the **BoneAttachment3D** node will override the bone pose of the bone it is attached to. When set to `true`, the **BoneAttachment3D** node can change the pose of the bone. When set to `false`, the **BoneAttachment3D** will always be set to the bone's transform.

**Note:** This override performs interruptively in the skeleton update process using signals due to the old design. It may cause unintended behavior when used at the same time with [SkeletonModifier3D](class_skeletonmodifier3d.md).

----

[bool](class_bool.md) **use_external_skeleton** = `false` [🔗](class_boneattachment3d.md)

- |void| **set_use_external_skeleton**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_external_skeleton**()

Whether the **BoneAttachment3D** node will use an external [Skeleton3D](class_skeleton3d.md) node rather than attempting to use its parent node as the [Skeleton3D](class_skeleton3d.md). When set to `true`, the **BoneAttachment3D** node will use the external [Skeleton3D](class_skeleton3d.md) node set in [external_skeleton](class_boneattachment3d.md).

----

## Method Descriptions

[Skeleton3D](class_skeleton3d.md) **get_skeleton**() [🔗](class_boneattachment3d.md)

Returns the parent or external [Skeleton3D](class_skeleton3d.md) node if it exists, otherwise returns `null`.

----

|void| **on_skeleton_update**() [🔗](class_boneattachment3d.md)

A function that is called automatically when the [Skeleton3D](class_skeleton3d.md) is updated. This function is where the **BoneAttachment3D** node updates its position so it is correctly bound when it is *not* set to override the bone pose.
