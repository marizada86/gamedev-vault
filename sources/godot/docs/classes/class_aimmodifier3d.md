---
title: "AimModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_aimmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_aimmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_aimmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d7bc3672cbdd9243dd42747a1877da384be134e91ba878a0c0214877d8706ddd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AimModifier3D

**Inherits:** [BoneConstraint3D](class_boneconstraint3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

The **AimModifier3D** rotates a bone to look at a reference bone.

## Description

This is a simple version of [LookAtModifier3D](class_lookatmodifier3d.md) that only allows bone to the reference without advanced options such as angle limitation or time-based interpolation.

The feature is simplified, but instead it is implemented with smooth tracking without euler, see [set_use_euler()](class_aimmodifier3d.md).

## Properties

| [int](class_int.md) | [setting_count](class_aimmodifier3d.md) | `0` |
| --- | --- | --- |

## Methods

| [BoneAxis](class_skeletonmodifier3d.md) | [get_forward_axis](class_aimmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [Axis](class_vector3.md) | [get_primary_rotation_axis](class_aimmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_relative](class_aimmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_using_euler](class_aimmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_using_secondary_rotation](class_aimmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_forward_axis](class_aimmodifier3d.md)(index\: [int](class_int.md), axis\: [BoneAxis](class_skeletonmodifier3d.md)) |
| \|void\| | [set_primary_rotation_axis](class_aimmodifier3d.md)(index\: [int](class_int.md), axis\: [Axis](class_vector3.md)) |
| \|void\| | [set_relative](class_aimmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_use_euler](class_aimmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_use_secondary_rotation](class_aimmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **setting_count** = `0` [🔗](class_aimmodifier3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings in the modifier.

----

## Method Descriptions

[BoneAxis](class_skeletonmodifier3d.md) **get_forward_axis**(index\: [int](class_int.md)) |const| [🔗](class_aimmodifier3d.md)

Returns the forward axis of the bone.

----

[Axis](class_vector3.md) **get_primary_rotation_axis**(index\: [int](class_int.md)) |const| [🔗](class_aimmodifier3d.md)

Returns the axis of the first rotation. It is enabled only if [is_using_euler()](class_aimmodifier3d.md) is `true`.

----

[bool](class_bool.md) **is_relative**(index\: [int](class_int.md)) |const| [🔗](class_aimmodifier3d.md)

Returns `true` if the relative option is enabled in the setting at `index`.

----

[bool](class_bool.md) **is_using_euler**(index\: [int](class_int.md)) |const| [🔗](class_aimmodifier3d.md)

Returns `true` if it provides rotation with using euler.

----

[bool](class_bool.md) **is_using_secondary_rotation**(index\: [int](class_int.md)) |const| [🔗](class_aimmodifier3d.md)

Returns `true` if it provides rotation by two axes. It is enabled only if [is_using_euler()](class_aimmodifier3d.md) is `true`.

----

|void| **set_forward_axis**(index\: [int](class_int.md), axis\: [BoneAxis](class_skeletonmodifier3d.md)) [🔗](class_aimmodifier3d.md)

Sets the forward axis of the bone.

----

|void| **set_primary_rotation_axis**(index\: [int](class_int.md), axis\: [Axis](class_vector3.md)) [🔗](class_aimmodifier3d.md)

Sets the axis of the first rotation. It is enabled only if [is_using_euler()](class_aimmodifier3d.md) is `true`.

----

|void| **set_relative**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_aimmodifier3d.md)

Sets relative option in the setting at `index` to `enabled`.

If sets `enabled` to `true`, the rotation is applied relative to the pose.

If sets `enabled` to `false`, the rotation is applied relative to the rest. It means to replace the current pose with the **AimModifier3D**'s result.

----

|void| **set_use_euler**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_aimmodifier3d.md)

If sets `enabled` to `true`, it provides rotation with using euler.

If sets `enabled` to `false`, it provides rotation with using rotation by arc generated from the forward axis vector and the vector toward the reference.

----

|void| **set_use_secondary_rotation**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_aimmodifier3d.md)

If sets `enabled` to `true`, it provides rotation by two axes. It is enabled only if [is_using_euler()](class_aimmodifier3d.md) is `true`.
