---
title: "CopyTransformModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_copytransformmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_copytransformmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_copytransformmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ddff4fcc3837e965d77947832a892f613423643a5369db760317d1ff0287497
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CopyTransformModifier3D

**Inherits:** [BoneConstraint3D](class_boneconstraint3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A [SkeletonModifier3D](class_skeletonmodifier3d.md) that apply transform to the bone which copied from reference.

## Description

Apply the copied transform of the bone set by [BoneConstraint3D.set_reference_bone()](class_boneconstraint3d.md) to the bone set by [BoneConstraint3D.set_apply_bone()](class_boneconstraint3d.md) with processing it with some masks and options.

There are 4 ways to apply the transform, depending on the combination of [set_relative()](class_copytransformmodifier3d.md) and [set_additive()](class_copytransformmodifier3d.md).

**Relative + Additive:**

- Extract reference pose relative to the rest and add it to the apply bone's pose.

**Relative + Not Additive:**

- Extract reference pose relative to the rest and add it to the apply bone's rest.

**Not Relative + Additive:**

- Extract reference pose absolutely and add it to the apply bone's pose.

**Not Relative + Not Additive:**

- Extract reference pose absolutely and the apply bone's pose is replaced with it.

**Note:** The relative and global options are only available when [BoneConstraint3D.get_reference_type()](class_boneconstraint3d.md) is [BoneConstraint3D.REFERENCE_TYPE_BONE](class_boneconstraint3d.md). See also [ReferenceType](class_boneconstraint3d.md).

## Properties

| [int](class_int.md) | [setting_count](class_copytransformmodifier3d.md) | `0` |
| --- | --- | --- |

## Methods

| \|bitfield\|\[[AxisFlag](class_copytransformmodifier3d.md)\] | [get_axis_flags](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|bitfield\|\[[TransformFlag](class_copytransformmodifier3d.md)\] | [get_copy_flags](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| \|bitfield\|\[[AxisFlag](class_copytransformmodifier3d.md)\] | [get_invert_flags](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_additive](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_axis_x_enabled](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_axis_x_inverted](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_axis_y_enabled](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_axis_y_inverted](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_axis_z_enabled](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_axis_z_inverted](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_global](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_position_copying](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_relative](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_rotation_copying](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_scale_copying](class_copytransformmodifier3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_additive](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_axis_flags](class_copytransformmodifier3d.md)(index\: [int](class_int.md), axis_flags\: \|bitfield\|\[[AxisFlag](class_copytransformmodifier3d.md)\]) |
| \|void\| | [set_axis_x_enabled](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_axis_x_inverted](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_axis_y_enabled](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_axis_y_inverted](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_axis_z_enabled](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_axis_z_inverted](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_copy_flags](class_copytransformmodifier3d.md)(index\: [int](class_int.md), copy_flags\: \|bitfield\|\[[TransformFlag](class_copytransformmodifier3d.md)\]) |
| \|void\| | [set_copy_position](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_copy_rotation](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_copy_scale](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_global](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_invert_flags](class_copytransformmodifier3d.md)(index\: [int](class_int.md), axis_flags\: \|bitfield\|\[[AxisFlag](class_copytransformmodifier3d.md)\]) |
| \|void\| | [set_relative](class_copytransformmodifier3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |

----

## Enumerations

flags **TransformFlag**: [🔗](class_copytransformmodifier3d.md)

[TransformFlag](class_copytransformmodifier3d.md) **TRANSFORM_FLAG_POSITION** = `1`

If set, allows to copy the position.

[TransformFlag](class_copytransformmodifier3d.md) **TRANSFORM_FLAG_ROTATION** = `2`

If set, allows to copy the rotation.

[TransformFlag](class_copytransformmodifier3d.md) **TRANSFORM_FLAG_SCALE** = `4`

If set, allows to copy the scale.

[TransformFlag](class_copytransformmodifier3d.md) **TRANSFORM_FLAG_ALL** = `7`

If set, allows to copy the position/rotation/scale.

----

flags **AxisFlag**: [🔗](class_copytransformmodifier3d.md)

[AxisFlag](class_copytransformmodifier3d.md) **AXIS_FLAG_X** = `1`

If set, allows to process the X-axis.

[AxisFlag](class_copytransformmodifier3d.md) **AXIS_FLAG_Y** = `2`

If set, allows to process the Y-axis.

[AxisFlag](class_copytransformmodifier3d.md) **AXIS_FLAG_Z** = `4`

If set, allows to process the Z-axis.

[AxisFlag](class_copytransformmodifier3d.md) **AXIS_FLAG_ALL** = `7`

If set, allows to process the all axes.

----

## Property Descriptions

[int](class_int.md) **setting_count** = `0` [🔗](class_copytransformmodifier3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings in the modifier.

----

## Method Descriptions

|bitfield|\[[AxisFlag](class_copytransformmodifier3d.md)\] **get_axis_flags**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns the axis flags of the setting at `index`.

----

|bitfield|\[[TransformFlag](class_copytransformmodifier3d.md)\] **get_copy_flags**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns the copy flags of the setting at `index`.

----

|bitfield|\[[AxisFlag](class_copytransformmodifier3d.md)\] **get_invert_flags**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns the invert flags of the setting at `index`.

----

[bool](class_bool.md) **is_additive**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the additive option is enabled in the setting at `index`.

----

[bool](class_bool.md) **is_axis_x_enabled**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the enable flags has the flag for the X-axis in the setting at `index`. See also [set_axis_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_axis_x_inverted**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the invert flags has the flag for the X-axis in the setting at `index`. See also [set_invert_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_axis_y_enabled**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the enable flags has the flag for the Y-axis in the setting at `index`. See also [set_axis_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_axis_y_inverted**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the invert flags has the flag for the Y-axis in the setting at `index`. See also [set_invert_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_axis_z_enabled**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the enable flags has the flag for the Z-axis in the setting at `index`. See also [set_axis_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_axis_z_inverted**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the invert flags has the flag for the Z-axis in the setting at `index`. See also [set_invert_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_global**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the global option is enabled in the setting at `index`.

----

[bool](class_bool.md) **is_position_copying**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the copy flags has the flag for the position in the setting at `index`. See also [set_copy_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_relative**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the relative option is enabled in the setting at `index`.

----

[bool](class_bool.md) **is_rotation_copying**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the copy flags has the flag for the rotation in the setting at `index`. See also [set_copy_flags()](class_copytransformmodifier3d.md).

----

[bool](class_bool.md) **is_scale_copying**(index\: [int](class_int.md)) |const| [🔗](class_copytransformmodifier3d.md)

Returns `true` if the copy flags has the flag for the scale in the setting at `index`. See also [set_copy_flags()](class_copytransformmodifier3d.md).

----

|void| **set_additive**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

Sets additive option in the setting at `index` to `enabled`. This mainly affects the process of applying transform to the [BoneConstraint3D.set_apply_bone()](class_boneconstraint3d.md).

If `enabled` is `true`, the processed transform is added to the pose of the current apply bone.

If `enabled` is `false`, the pose of the current apply bone is replaced with the processed transform. However, if set [set_relative()](class_copytransformmodifier3d.md) to `true`, the transform is relative to rest.

----

|void| **set_axis_flags**(index\: [int](class_int.md), axis_flags\: |bitfield|\[[AxisFlag](class_copytransformmodifier3d.md)\]) [🔗](class_copytransformmodifier3d.md)

Sets the flags to copy axes. If the flag is valid, the axis is copied.

----

|void| **set_axis_x_enabled**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the X-axis will be copied.

----

|void| **set_axis_x_inverted**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the X-axis will be inverted.

----

|void| **set_axis_y_enabled**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the Y-axis will be copied.

----

|void| **set_axis_y_inverted**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the Y-axis will be inverted.

----

|void| **set_axis_z_enabled**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the Z-axis will be copied.

----

|void| **set_axis_z_inverted**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the Z-axis will be inverted.

----

|void| **set_copy_flags**(index\: [int](class_int.md), copy_flags\: |bitfield|\[[TransformFlag](class_copytransformmodifier3d.md)\]) [🔗](class_copytransformmodifier3d.md)

Sets the flags to process the transform operations. If the flag is valid, the transform operation is processed.

**Note:** If the rotation is valid for only one axis, it respects the roll of the valid axis. If the rotation is valid for two axes, it discards the roll of the invalid axis.

----

|void| **set_copy_position**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the position will be copied.

----

|void| **set_copy_rotation**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the rotation will be copied.

----

|void| **set_copy_scale**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

If `enabled` is `true`, the scale will be copied.

----

|void| **set_global**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

Sets the global option in the setting at `index` to `enabled`.

If `enabled` is `true`, the global pose of the reference bone is extracted and applied so that the global pose of the apply bone coincides with it.

If `enabled` is `false`, the local pose of the reference bone is extracted and applied to the local pose of the apply bone.

**Note:** If the parent of the reference bone has a non-uniform scale, the reference bone is sheared as seen from global space. Since the local pose cannot bring in the shear, the scale may not be applied as intended.

----

|void| **set_invert_flags**(index\: [int](class_int.md), axis_flags\: |bitfield|\[[AxisFlag](class_copytransformmodifier3d.md)\]) [🔗](class_copytransformmodifier3d.md)

Sets the flags to inverte axes. If the flag is valid, the axis is copied.

**Note:** An inverted scale means an inverse number, not a negative scale. For example, inverting `2.0` means `0.5`.

**Note:** An inverted rotation flips the elements of the quaternion. For example, a two-axis inversion will flip the roll of each axis, and a three-axis inversion will flip the final orientation. However, be aware that flipping only one axis may cause unintended rotation by the unflipped axes, due to the characteristics of the quaternion.

----

|void| **set_relative**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_copytransformmodifier3d.md)

Sets relative option in the setting at `index` to `enabled`.

If `enabled` is `true`, the extracted and applying transform is relative to the rest.

If `enabled` is `false`, the extracted transform is absolute.
