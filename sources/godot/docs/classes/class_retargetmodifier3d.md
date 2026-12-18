---
title: "RetargetModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_retargetmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_retargetmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_retargetmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 638a2594d76b00381caeac2de28881688667cff846941f48031b96a87aa4fba4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RetargetModifier3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A modifier to transfer parent skeleton poses (or global poses) to child skeletons in model space with different rests.

## Description

Retrieves the pose (or global pose) relative to the parent Skeleton's rest in model space and transfers it to the child Skeleton.

This modifier rewrites the pose of the child skeleton directly in the parent skeleton's update process. This means that it overwrites the mapped bone pose set in the normal process on the target skeleton. If you want to set the target skeleton bone pose after retargeting, you will need to add a [SkeletonModifier3D](class_skeletonmodifier3d.md) child to the target skeleton and thereby modify the pose.

**Note:** When the [use_global_pose](class_retargetmodifier3d.md) is enabled, even if it is an unmapped bone, it can cause visual problems because the global pose is applied ignoring the parent bone's pose **if it has mapped bone children**. See also [use_global_pose](class_retargetmodifier3d.md).

## Properties

| [bool](class_bool.md) | [copy_bone_skin_scale](class_retargetmodifier3d.md) | `true` |
| --- | --- | --- |
| \|bitfield\|\[[TransformFlag](class_retargetmodifier3d.md)\] | [enable](class_retargetmodifier3d.md) | `7` |
| [SkeletonProfile](class_skeletonprofile.md) | [profile](class_retargetmodifier3d.md) |  |
| [bool](class_bool.md) | [use_global_pose](class_retargetmodifier3d.md) | `false` |

## Methods

| [bool](class_bool.md) | [is_position_enabled](class_retargetmodifier3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_rotation_enabled](class_retargetmodifier3d.md)() \|const\| |
| [bool](class_bool.md) | [is_scale_enabled](class_retargetmodifier3d.md)() \|const\| |
| \|void\| | [set_position_enabled](class_retargetmodifier3d.md)(enabled\: [bool](class_bool.md)) |
| \|void\| | [set_rotation_enabled](class_retargetmodifier3d.md)(enabled\: [bool](class_bool.md)) |
| \|void\| | [set_scale_enabled](class_retargetmodifier3d.md)(enabled\: [bool](class_bool.md)) |

----

## Enumerations

flags **TransformFlag**: [🔗](class_retargetmodifier3d.md)

[TransformFlag](class_retargetmodifier3d.md) **TRANSFORM_FLAG_POSITION** = `1`

If set, allows to retarget the position.

[TransformFlag](class_retargetmodifier3d.md) **TRANSFORM_FLAG_ROTATION** = `2`

If set, allows to retarget the rotation.

[TransformFlag](class_retargetmodifier3d.md) **TRANSFORM_FLAG_SCALE** = `4`

If set, allows to retarget the scale.

[TransformFlag](class_retargetmodifier3d.md) **TRANSFORM_FLAG_ALL** = `7`

If set, allows to retarget the position/rotation/scale.

----

## Property Descriptions

[bool](class_bool.md) **copy_bone_skin_scale** = `true` [🔗](class_retargetmodifier3d.md)

- |void| **set_copy_bone_skin_scale**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_copying_bone_skin_scale**()

If `true`, copies [Skeleton3D.get_bone_skin_scale()](class_skeleton3d.md) of the source skeleton's bones to the child skeletons' mapped bones.

If `false`, the skin scale of the child skeletons' mapped bones are reset to `Vector3(1, 1, 1)` once and will not be overwritten after that.

**Note:** If you want to use [Skeleton3D.set_bone_skin_scale()](class_skeleton3d.md) on a child skeleton's mapped bone, set this to `false`. Even if you are not using [Skeleton3D.set_bone_skin_scale()](class_skeleton3d.md) with parent skeleton, `Vector3(1, 1, 1)` will always be set for the child skeletons' mapped bones.

----

|bitfield|\[[TransformFlag](class_retargetmodifier3d.md)\] **enable** = `7` [🔗](class_retargetmodifier3d.md)

- |void| **set_enable_flags**(value\: |bitfield|\[[TransformFlag](class_retargetmodifier3d.md)\])
- |bitfield|\[[TransformFlag](class_retargetmodifier3d.md)\] **get_enable_flags**()

Flags to control the process of the transform elements individually when [use_global_pose](class_retargetmodifier3d.md) is disabled.

----

[SkeletonProfile](class_skeletonprofile.md) **profile** [🔗](class_retargetmodifier3d.md)

- |void| **set_profile**(value\: [SkeletonProfile](class_skeletonprofile.md))
- [SkeletonProfile](class_skeletonprofile.md) **get_profile**()

[SkeletonProfile](class_skeletonprofile.md) for retargeting bones with names matching the bone list.

----

[bool](class_bool.md) **use_global_pose** = `false` [🔗](class_retargetmodifier3d.md)

- |void| **set_use_global_pose**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_global_pose**()

If `false`, in case the target skeleton has fewer bones than the source skeleton, the source bone parent's transform will be ignored.

Instead, it is possible to retarget between models with different body shapes, and position, rotation, and scale can be retargeted separately.

If `true`, retargeting is performed taking into account global pose.

In case the target skeleton has fewer bones than the source skeleton, the source bone parent's transform is taken into account. However, bone length between skeletons must match exactly, if not, the bones will be forced to expand or shrink.

This is useful for using dummy bone with length `0` to match postures when retargeting between models with different number of bones.

----

## Method Descriptions

[bool](class_bool.md) **is_position_enabled**() |const| [🔗](class_retargetmodifier3d.md)

Returns `true` if [enable](class_retargetmodifier3d.md) has [TRANSFORM_FLAG_POSITION](class_retargetmodifier3d.md).

----

[bool](class_bool.md) **is_rotation_enabled**() |const| [🔗](class_retargetmodifier3d.md)

Returns `true` if [enable](class_retargetmodifier3d.md) has [TRANSFORM_FLAG_ROTATION](class_retargetmodifier3d.md).

----

[bool](class_bool.md) **is_scale_enabled**() |const| [🔗](class_retargetmodifier3d.md)

Returns `true` if [enable](class_retargetmodifier3d.md) has [TRANSFORM_FLAG_SCALE](class_retargetmodifier3d.md).

----

|void| **set_position_enabled**(enabled\: [bool](class_bool.md)) [🔗](class_retargetmodifier3d.md)

Sets [TRANSFORM_FLAG_POSITION](class_retargetmodifier3d.md) into [enable](class_retargetmodifier3d.md).

----

|void| **set_rotation_enabled**(enabled\: [bool](class_bool.md)) [🔗](class_retargetmodifier3d.md)

Sets [TRANSFORM_FLAG_ROTATION](class_retargetmodifier3d.md) into [enable](class_retargetmodifier3d.md).

----

|void| **set_scale_enabled**(enabled\: [bool](class_bool.md)) [🔗](class_retargetmodifier3d.md)

Sets [TRANSFORM_FLAG_SCALE](class_retargetmodifier3d.md) into [enable](class_retargetmodifier3d.md).
