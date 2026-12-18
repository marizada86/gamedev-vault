---
title: "ModifierBoneTarget3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_modifierbonetarget3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_modifierbonetarget3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_modifierbonetarget3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 797a5e7bcb138eaa74033c6aba0a1bbb5893051764ff6fe74b62c4cff765fb0a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ModifierBoneTarget3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

А node that dynamically copies the 3D transform of a bone in its parent [Skeleton3D](class_skeleton3d.md).

## Description

This node selects a bone in a [Skeleton3D](class_skeleton3d.md) and attaches to it. This means that the **ModifierBoneTarget3D** node will dynamically copy the 3D transform of the selected bone.

The functionality is similar to [BoneAttachment3D](class_boneattachment3d.md), but this node adopts the [SkeletonModifier3D](class_skeletonmodifier3d.md) cycle and is intended to be used as another [SkeletonModifier3D](class_skeletonmodifier3d.md)'s target.

## Properties

| [int](class_int.md) | [bone](class_modifierbonetarget3d.md) | `-1` |
| --- | --- | --- |
| [String](class_string.md) | [bone_name](class_modifierbonetarget3d.md) | `""` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |

----

## Property Descriptions

[int](class_int.md) **bone** = `-1` [🔗](class_modifierbonetarget3d.md)

- |void| **set_bone**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone**()

The index of the attached bone.

----

[String](class_string.md) **bone_name** = `""` [🔗](class_modifierbonetarget3d.md)

- |void| **set_bone_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_bone_name**()

The name of the attached bone.
