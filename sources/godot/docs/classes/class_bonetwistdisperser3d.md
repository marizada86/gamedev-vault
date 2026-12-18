---
title: "BoneTwistDisperser3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_bonetwistdisperser3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_bonetwistdisperser3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_bonetwistdisperser3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4d88a71abf2edd54800f6707c4210487835e60e606fb9d25dfdc91824aaece52
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoneTwistDisperser3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that propagates and disperses the child bone's twist to the parent bones.

## Description

This **BoneTwistDisperser3D** allows for smooth twist interpolation between multiple bones by dispersing the end bone's twist to the parents. This only changes the twist without changing the global position of each joint.

This is useful for smoothly twisting bones in combination with [CopyTransformModifier3D](class_copytransformmodifier3d.md) and IK.

**Note:** If an extracted twist is greater than 180 degrees, flipping occurs. This is similar to [ConvertTransformModifier3D](class_converttransformmodifier3d.md).

**Note:** Most methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/root_bone_name`).

## Properties

| [bool](class_bool.md) | [mutable_bone_axes](class_bonetwistdisperser3d.md) | `true` |
| --- | --- | --- |
| [int](class_int.md) | [setting_count](class_bonetwistdisperser3d.md) | `0` |

## Methods

| \|void\| | [clear_settings](class_bonetwistdisperser3d.md)() |
| --- | --- |
| [Curve](class_curve.md) | [get_damping_curve](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [DisperseMode](class_bonetwistdisperser3d.md) | [get_disperse_mode](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_end_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [BoneDirection](class_skeletonmodifier3d.md) | [get_end_bone_direction](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_end_bone_name](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_joint_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_joint_bone_name](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_joint_count](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joint_twist_amount](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_reference_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_reference_bone_name](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_root_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_root_bone_name](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [get_twist_from](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_weight_position](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_end_bone_extended](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_twist_from_rest](class_bonetwistdisperser3d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_damping_curve](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) |
| \|void\| | [set_disperse_mode](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), disperse_mode\: [DisperseMode](class_bonetwistdisperser3d.md)) |
| \|void\| | [set_end_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_end_bone_direction](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) |
| \|void\| | [set_end_bone_name](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_extend_end_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_joint_twist_amount](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), twist_amount\: [float](class_float.md)) |
| \|void\| | [set_root_bone](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_root_bone_name](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), bone_name\: [String](class_string.md)) |
| \|void\| | [set_twist_from](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), from\: [Quaternion](class_quaternion.md)) |
| \|void\| | [set_twist_from_rest](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_weight_position](class_bonetwistdisperser3d.md)(index\: [int](class_int.md), weight_position\: [float](class_float.md)) |

----

## Enumerations

enum **DisperseMode**: [🔗](class_bonetwistdisperser3d.md)

[DisperseMode](class_bonetwistdisperser3d.md) **DISPERSE_MODE_EVEN** = `0`

Assign amounts so that they monotonically increase from `0.0` to `1.0`, ensuring all weights are equal. For example, with five joints, the amounts would be `0.2`, `0.4`, `0.6`, `0.8`, and `1.0` starting from the root bone.

[DisperseMode](class_bonetwistdisperser3d.md) **DISPERSE_MODE_WEIGHTED** = `1`

Assign amounts so that they monotonically increase from `0.0` to `1.0`, based on the length of the bones between joint segments. See also [set_weight_position()](class_bonetwistdisperser3d.md).

[DisperseMode](class_bonetwistdisperser3d.md) **DISPERSE_MODE_CUSTOM** = `2`

You can assign arbitrary amounts to the joint list. See also [set_joint_twist_amount()](class_bonetwistdisperser3d.md).

When [is_end_bone_extended()](class_bonetwistdisperser3d.md) is `false`, a child of the reference bone exists solely to determine the twist axis, so its custom amount has absolutely no effect at all.

----

## Property Descriptions

[bool](class_bool.md) **mutable_bone_axes** = `true` [🔗](class_bonetwistdisperser3d.md)

- |void| **set_mutable_bone_axes**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_bone_axes_mutable**()

If `true`, the solver retrieves the bone axis from the bone pose every frame.

If `false`, the solver retrieves the bone axis from the bone rest and caches it.

----

[int](class_int.md) **setting_count** = `0` [🔗](class_bonetwistdisperser3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings.

----

## Method Descriptions

|void| **clear_settings**() [🔗](class_bonetwistdisperser3d.md)

Clears all settings.

----

[Curve](class_curve.md) **get_damping_curve**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the damping curve when [get_disperse_mode()](class_bonetwistdisperser3d.md) is [DISPERSE_MODE_CUSTOM](class_bonetwistdisperser3d.md).

----

[DisperseMode](class_bonetwistdisperser3d.md) **get_disperse_mode**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns whether to use automatic amount assignment or to allow manual assignment.

----

[int](class_int.md) **get_end_bone**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the end bone index of the bone chain.

----

[BoneDirection](class_skeletonmodifier3d.md) **get_end_bone_direction**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the tail direction of the end bone of the bone chain when [is_end_bone_extended()](class_bonetwistdisperser3d.md) is `true`.

----

[String](class_string.md) **get_end_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the end bone name of the bone chain.

----

[int](class_int.md) **get_joint_bone**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the bone index at `joint` in the bone chain's joint list.

----

[String](class_string.md) **get_joint_bone_name**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the bone name at `joint` in the bone chain's joint list.

----

[int](class_int.md) **get_joint_count**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the joint count of the bone chain's joint list.

----

[float](class_float.md) **get_joint_twist_amount**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the twist amount at `joint` in the bone chain's joint list when [get_disperse_mode()](class_bonetwistdisperser3d.md) is [DISPERSE_MODE_CUSTOM](class_bonetwistdisperser3d.md).

----

[int](class_int.md) **get_reference_bone**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the reference bone to extract twist of the setting at `index`.

This bone is either the end of the chain or its parent, depending on [is_end_bone_extended()](class_bonetwistdisperser3d.md).

----

[String](class_string.md) **get_reference_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the reference bone name to extract twist of the setting at `index`.

This bone is either the end of the chain or its parent, depending on [is_end_bone_extended()](class_bonetwistdisperser3d.md).

----

[int](class_int.md) **get_root_bone**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the root bone index of the bone chain.

----

[String](class_string.md) **get_root_bone_name**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the root bone name of the bone chain.

----

[Quaternion](class_quaternion.md) **get_twist_from**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the rotation to an arbitrary state before twisting for the current bone pose to extract the twist when [is_twist_from_rest()](class_bonetwistdisperser3d.md) is `false`.

----

[float](class_float.md) **get_weight_position**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns the position at which to divide the segment between joints for weight assignment when [get_disperse_mode()](class_bonetwistdisperser3d.md) is [DISPERSE_MODE_WEIGHTED](class_bonetwistdisperser3d.md).

----

[bool](class_bool.md) **is_end_bone_extended**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns `true` if the end bone is extended to have a tail.

----

[bool](class_bool.md) **is_twist_from_rest**(index\: [int](class_int.md)) |const| [🔗](class_bonetwistdisperser3d.md)

Returns `true` if extracting the twist amount from the difference between the bone rest and the current bone pose.

----

|void| **set_damping_curve**(index\: [int](class_int.md), curve\: [Curve](class_curve.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the damping curve when [get_disperse_mode()](class_bonetwistdisperser3d.md) is [DISPERSE_MODE_CUSTOM](class_bonetwistdisperser3d.md).

----

|void| **set_disperse_mode**(index\: [int](class_int.md), disperse_mode\: [DisperseMode](class_bonetwistdisperser3d.md)) [🔗](class_bonetwistdisperser3d.md)

Sets whether to use automatic amount assignment or to allow manual assignment.

----

|void| **set_end_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the end bone index of the bone chain.

----

|void| **set_end_bone_direction**(index\: [int](class_int.md), bone_direction\: [BoneDirection](class_skeletonmodifier3d.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the end bone tail direction of the bone chain when [is_end_bone_extended()](class_bonetwistdisperser3d.md) is `true`.

----

|void| **set_end_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the end bone name of the bone chain.

**Note:** The end bone must be a child of the root bone.

----

|void| **set_extend_end_bone**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_bonetwistdisperser3d.md)

If `enabled` is `true`, the end bone is extended to have a tail.

If `enabled` is `false`, [get_reference_bone()](class_bonetwistdisperser3d.md) becomes a parent of the end bone and it uses the vector to the end bone as a twist axis.

----

|void| **set_joint_twist_amount**(index\: [int](class_int.md), joint\: [int](class_int.md), twist_amount\: [float](class_float.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the twist amount at `joint` in the bone chain's joint list when [get_disperse_mode()](class_bonetwistdisperser3d.md) is [DISPERSE_MODE_CUSTOM](class_bonetwistdisperser3d.md).

----

|void| **set_root_bone**(index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the root bone index of the bone chain.

----

|void| **set_root_bone_name**(index\: [int](class_int.md), bone_name\: [String](class_string.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the root bone name of the bone chain.

----

|void| **set_twist_from**(index\: [int](class_int.md), from\: [Quaternion](class_quaternion.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the rotation to an arbitrary state before twisting for the current bone pose to extract the twist when [is_twist_from_rest()](class_bonetwistdisperser3d.md) is `false`.

In other words, by calling [set_twist_from()](class_bonetwistdisperser3d.md) by [SkeletonModifier3D.modification_processed](class_skeletonmodifier3d.md) of a specific [SkeletonModifier3D](class_skeletonmodifier3d.md), you can extract only the twists generated by modifiers processed after that but before this **BoneTwistDisperser3D**.

----

|void| **set_twist_from_rest**(index\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_bonetwistdisperser3d.md)

If `enabled` is `true`, it extracts the twist amount from the difference between the bone rest and the current bone pose.

If `enabled` is `false`, it extracts the twist amount from the difference between [get_twist_from()](class_bonetwistdisperser3d.md) and the current bone pose. See also [set_twist_from()](class_bonetwistdisperser3d.md).

----

|void| **set_weight_position**(index\: [int](class_int.md), weight_position\: [float](class_float.md)) [🔗](class_bonetwistdisperser3d.md)

Sets the position at which to divide the segment between joints for weight assignment when [get_disperse_mode()](class_bonetwistdisperser3d.md) is [DISPERSE_MODE_WEIGHTED](class_bonetwistdisperser3d.md).

For example, when `weight_position` is `0.5`, if two bone segments with a length of `1.0` exist between three joints, weights are assigned to each joint from root to end at ratios of `0.5`, `1.0`, and `0.5`. Then amounts become `0.25`, `0.75`, and `1.0` respectively.
