---
title: "BoneSpaceAdjuster3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_bonespaceadjuster3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_bonespaceadjuster3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_bonespaceadjuster3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 77a46370c2229132cd7de3b9d67f498257ad2fc18c388cbc71cb9eac90b01eee
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoneSpaceAdjuster3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Inputs a scale and converts it to the position of a child bone.

## Description

Inputs a scale and converts it to the position of a child bone. Intended for use in combination with [Skeleton3D.set_bone_skin_scale()](class_skeleton3d.md).

This modifier repositions child bones to follow the skin transformation by [Skeleton3D.set_bone_skin_scale()](class_skeleton3d.md) in cases when you want to adjust bone length using [Skeleton3D.set_bone_skin_scale()](class_skeleton3d.md) or when the bone has multiple child bones.

## Properties

| [int](class_int.md) | [setting_size](class_bonespaceadjuster3d.md) |  |
| --- | --- | --- |
| [bool](class_bool.md) | [use_bone_skin_scale_for_all_bones](class_bonespaceadjuster3d.md) | `true` |

## Methods

| \|void\| | [clear_setting](class_bonespaceadjuster3d.md)() |
| --- | --- |
| [int](class_int.md) | [get_bone](class_bonespaceadjuster3d.md)(index\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_bone_name](class_bonespaceadjuster3d.md)(index\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_bone_scale](class_bonespaceadjuster3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_using_bone_skin_scale](class_bonespaceadjuster3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_bone](class_bonespaceadjuster3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_bone_name](class_bonespaceadjuster3d.md)(index\: [int](class_int.md), bone_name\: [StringName](class_stringname.md)) |
| \|void\| | [set_bone_scale](class_bonespaceadjuster3d.md)(index\: [int](class_int.md), scale\: [Vector3](class_vector3.md)) |
| \|void\| | [set_use_bone_skin_scale](class_bonespaceadjuster3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **setting_size** [🔗](class_bonespaceadjuster3d.md)

- |void| **set_setting_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_size**()

The number of settings in the modifier.

----

[bool](class_bool.md) **use_bone_skin_scale_for_all_bones** = `true` [🔗](class_bonespaceadjuster3d.md)

- |void| **set_use_bone_skin_scale_for_all_bones**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_all_bones_using_bone_skin_scale**()

If `true`, this modifier processes all bones for which [Skeleton3D.get_bone_skin_scale()](class_skeleton3d.md) is not `Vector3(1, 1, 1)`.

If `false`, this modifier allows you to configure whether to process bone skin scaling individually in the settings.

----

## Method Descriptions

|void| **clear_setting**() [🔗](class_bonespaceadjuster3d.md)

Clears all settings.

----

[int](class_int.md) **get_bone**(index\: [int](class_int.md)) |const| [🔗](class_bonespaceadjuster3d.md)

Returns the scaled bone of the setting at `index`.

----

[StringName](class_stringname.md) **get_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_bonespaceadjuster3d.md)

Returns the scaled bone name of the setting at `index`.

----

[Vector3](class_vector3.md) **get_bone_scale**(index\: [int](class_int.md)) |const| [🔗](class_bonespaceadjuster3d.md)

Returns the scale of the setting at `index`.

----

[bool](class_bool.md) **is_using_bone_skin_scale**(index\: [int](class_int.md)) |const| [🔗](class_bonespaceadjuster3d.md)

Returns whether to use the `skin_scale` property of a [Skeleton3D](class_skeleton3d.md)'s bone of the setting at `index`.

----

|void| **set_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_bonespaceadjuster3d.md)

Sets the scaled bone of the setting at `index`.

----

|void| **set_bone_name**(index\: [int](class_int.md), bone_name\: [StringName](class_stringname.md)) [🔗](class_bonespaceadjuster3d.md)

Sets the scaled bone name of the setting at `index`.

----

|void| **set_bone_scale**(index\: [int](class_int.md), scale\: [Vector3](class_vector3.md)) [🔗](class_bonespaceadjuster3d.md)

When [is_using_bone_skin_scale()](class_bonespaceadjuster3d.md) returns `false`, sets the scale of the setting at `index`.

**Note:** The `scale` value is recommended to be non-zero.

----

|void| **set_use_bone_skin_scale**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_bonespaceadjuster3d.md)

Sets whether to use the `skin_scale` property of a [Skeleton3D](class_skeleton3d.md)'s bone of the setting at `index`.
