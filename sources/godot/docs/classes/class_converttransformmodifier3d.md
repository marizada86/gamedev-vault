---
title: "ConvertTransformModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_converttransformmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_converttransformmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_converttransformmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8731abf825457bc97e9021337c8b6f4098670a273d4d01f7bbeb0330af0f2904
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConvertTransformModifier3D

**Inherits:** [BoneConstraint3D](class_boneconstraint3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A [SkeletonModifier3D](class_skeletonmodifier3d.md) that apply transform to the bone which converted from reference.

## Description

Apply the copied transform of the bone set by [BoneConstraint3D.set_reference_bone()](class_boneconstraint3d.md) to the bone set by [BoneConstraint3D.set_apply_bone()](class_boneconstraint3d.md) about the specific axis with remapping it with some options.

There are 4 ways to apply the transform, depending on the combination of [set_relative()](class_converttransformmodifier3d.md) and [set_additive()](class_converttransformmodifier3d.md).

**Relative + Additive:**

- Extract reference pose relative to the rest and add it to the apply bone's pose.

**Relative + Not Additive:**

- Extract reference pose relative to the rest and add it to the apply bone's rest.

**Not Relative + Additive:**

- Extract reference pose absolutely and add it to the apply bone's pose.

**Not Relative + Not Additive:**

- Extract reference pose absolutely and the apply bone's pose is replaced with it.

**Note:** The relative and global options are only available when [BoneConstraint3D.get_reference_type()](class_boneconstraint3d.md) is [BoneConstraint3D.REFERENCE_TYPE_BONE](class_boneconstraint3d.md). See also [ReferenceType](class_boneconstraint3d.md).

**Note:** If there is a rotation greater than `180` degrees with constrained axes, flipping may occur.

## Properties

| [int](class_int.md) | [setting_count](class_converttransformmodifier3d.md) | `0` |
| --- | --- | --- |

## Methods

| [Axis](class_vector3.md) | [get_apply_axis](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [get_apply_range_max](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_apply_range_min](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [TransformMode](class_converttransformmodifier3d.md) | [get_apply_transform_mode](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [Axis](class_vector3.md) | [get_reference_axis](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_reference_range_max](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_reference_range_min](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [TransformMode](class_converttransformmodifier3d.md) | [get_reference_transform_mode](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_additive](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_global](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_relative](class_converttransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_additive](class_converttransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_apply_axis](class_converttransformmodifier3d.md)(index\: [int](class_int.md), axis\: [Axis](class_vector3.md)) |
| \|void\| | [set_apply_range_max](class_converttransformmodifier3d.md)(index\: [int](class_int.md), range_max\: [float](class_float.md)) |
| \|void\| | [set_apply_range_min](class_converttransformmodifier3d.md)(index\: [int](class_int.md), range_min\: [float](class_float.md)) |
| \|void\| | [set_apply_transform_mode](class_converttransformmodifier3d.md)(index\: [int](class_int.md), transform_mode\: [TransformMode](class_converttransformmodifier3d.md)) |
| \|void\| | [set_global](class_converttransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_reference_axis](class_converttransformmodifier3d.md)(index\: [int](class_int.md), axis\: [Axis](class_vector3.md)) |
| \|void\| | [set_reference_range_max](class_converttransformmodifier3d.md)(index\: [int](class_int.md), range_max\: [float](class_float.md)) |
| \|void\| | [set_reference_range_min](class_converttransformmodifier3d.md)(index\: [int](class_int.md), range_min\: [float](class_float.md)) |
| \|void\| | [set_reference_transform_mode](class_converttransformmodifier3d.md)(index\: [int](class_int.md), transform_mode\: [TransformMode](class_converttransformmodifier3d.md)) |
| \|void\| | [set_relative](class_converttransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |

----

## Enumerations

enum **TransformMode**: [🔗](class_converttransformmodifier3d.md)

[TransformMode](class_converttransformmodifier3d.md) **TRANSFORM_MODE_POSITION** = `0`

Convert with position. Transfer the difference.

[TransformMode](class_converttransformmodifier3d.md) **TRANSFORM_MODE_ROTATION** = `1`

Convert with rotation. The angle is the roll for the specified axis.

[TransformMode](class_converttransformmodifier3d.md) **TRANSFORM_MODE_SCALE** = `2`

Convert with scale. Transfers the ratio, not the difference.

----

## Property Descriptions

[int](class_int.md) **setting_count** = `0` [🔗](class_converttransformmodifier3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings in the modifier.

----

## Method Descriptions

[Axis](class_vector3.md) **get_apply_axis**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the axis of the remapping destination transform.

----

[float](class_float.md) **get_apply_range_max**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the maximum value of the remapping destination range.

----

[float](class_float.md) **get_apply_range_min**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the minimum value of the remapping destination range.

----

[TransformMode](class_converttransformmodifier3d.md) **get_apply_transform_mode**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the operation of the remapping destination transform.

----

[Axis](class_vector3.md) **get_reference_axis**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the axis of the remapping source transform.

----

[float](class_float.md) **get_reference_range_max**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the maximum value of the remapping source range.

----

[float](class_float.md) **get_reference_range_min**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the minimum value of the remapping source range.

----

[TransformMode](class_converttransformmodifier3d.md) **get_reference_transform_mode**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns the operation of the remapping source transform.

----

[bool](class_bool.md) **is_additive**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns `true` if the additive option is enabled in the setting at `index`.

----

[bool](class_bool.md) **is_global**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns `true` if the global option is enabled in the setting at `index`.

----

[bool](class_bool.md) **is_relative**(index\: [int](class_int.md)) |const| [🔗](class_converttransformmodifier3d.md)

Returns `true` if the relative option is enabled in the setting at `index`.

----

|void| **set_additive**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_converttransformmodifier3d.md)

Sets additive option in the setting at `index` to `enabled`. This mainly affects the process of applying transform to the [BoneConstraint3D.set_apply_bone()](class_boneconstraint3d.md).

If `enabled` is `true`, the processed transform is added to the pose of the current apply bone.

If `enabled` is `false`, the pose of the current apply bone is replaced with the processed transform. However, if set [set_relative()](class_converttransformmodifier3d.md) to `true`, the transform is relative to rest.

----

|void| **set_apply_axis**(index\: [int](class_int.md), axis\: [Axis](class_vector3.md)) [🔗](class_converttransformmodifier3d.md)

Sets the axis of the remapping destination transform.

----

|void| **set_apply_range_max**(index\: [int](class_int.md), range_max\: [float](class_float.md)) [🔗](class_converttransformmodifier3d.md)

Sets the maximum value of the remapping destination range.

----

|void| **set_apply_range_min**(index\: [int](class_int.md), range_min\: [float](class_float.md)) [🔗](class_converttransformmodifier3d.md)

Sets the minimum value of the remapping destination range.

----

|void| **set_apply_transform_mode**(index\: [int](class_int.md), transform_mode\: [TransformMode](class_converttransformmodifier3d.md)) [🔗](class_converttransformmodifier3d.md)

Sets the operation of the remapping destination transform.

----

|void| **set_global**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_converttransformmodifier3d.md)

Sets the global option in the setting at `index` to `enabled`.

If `enabled` is `true`, the global pose of the reference bone is used as the remapping source.

If `enabled` is `false`, the local pose of the reference bone is used as the remapping source.

**Note:** If the parent of the reference bone has a non-uniform scale, the reference bone is sheared as seen from global space. Since the local pose cannot bring in the shear, the scale may not be applied as intended.

----

|void| **set_reference_axis**(index\: [int](class_int.md), axis\: [Axis](class_vector3.md)) [🔗](class_converttransformmodifier3d.md)

Sets the axis of the remapping source transform.

----

|void| **set_reference_range_max**(index\: [int](class_int.md), range_max\: [float](class_float.md)) [🔗](class_converttransformmodifier3d.md)

Sets the maximum value of the remapping source range.

----

|void| **set_reference_range_min**(index\: [int](class_int.md), range_min\: [float](class_float.md)) [🔗](class_converttransformmodifier3d.md)

Sets the minimum value of the remapping source range.

----

|void| **set_reference_transform_mode**(index\: [int](class_int.md), transform_mode\: [TransformMode](class_converttransformmodifier3d.md)) [🔗](class_converttransformmodifier3d.md)

Sets the operation of the remapping source transform.

----

|void| **set_relative**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_converttransformmodifier3d.md)

Sets relative option in the setting at `index` to `enabled`.

If `enabled` is `true`, the extracted and applying transform is relative to the rest.

If `enabled` is `false`, the extracted transform is absolute.
