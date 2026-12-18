---
title: "Skeleton3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeleton3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeleton3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeleton3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0a727b785cfc4735f4918d820d7272521cffda8f337431054e6ead499baed412
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Skeleton3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node containing a bone hierarchy, used to create a 3D skeletal animation.

## Description

**Skeleton3D** provides an interface for managing a hierarchy of bones, including pose, rest and animation (see [Animation](class_animation.md)). It can also use ragdoll physics.

The overall transform of a bone with respect to the skeleton is determined by bone pose. Bone rest defines the initial transform of the bone pose.

Note that "global pose" below refers to the overall transform of the bone with respect to skeleton, so it is not the actual global/world transform of the bone.

## Tutorials

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [bool](class_bool.md) | [animate_physical_bones](class_skeleton3d.md) | `true` |
| --- | --- | --- |
| [ModifierCallbackModeProcess](class_skeleton3d.md) | [modifier_callback_mode_process](class_skeleton3d.md) | `1` |
| [float](class_float.md) | [motion_scale](class_skeleton3d.md) | `1.0` |
| [bool](class_bool.md) | [show_rest_only](class_skeleton3d.md) | `false` |

## Methods

| [int](class_int.md) | [add_bone](class_skeleton3d.md)(name\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [advance](class_skeleton3d.md)(delta\: [float](class_float.md)) |
| \|void\| | [clear_bones](class_skeleton3d.md)() |
| \|void\| | [clear_bones_global_pose_override](class_skeleton3d.md)() |
| [Skin](class_skin.md) | [create_skin_from_rest_transforms](class_skeleton3d.md)() |
| [int](class_int.md) | [find_bone](class_skeleton3d.md)(name\: [String](class_string.md)) \|const\| |
| \|void\| | [force_update_all_bone_transforms](class_skeleton3d.md)() |
| \|void\| | [force_update_bone_child_transform](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) |
| [PackedInt32Array](class_packedint32array.md) | [get_bone_children](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_bone_count](class_skeleton3d.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [get_bone_global_pose](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_bone_global_pose_no_override](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_bone_global_pose_override](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_bone_global_rest](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_bone_meta](class_skeleton3d.md)(bone_idx\: [int](class_int.md), key\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_bone_meta_list](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_bone_name](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_bone_parent](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_bone_pose](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_bone_pose_position](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [get_bone_pose_rotation](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_bone_pose_scale](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_bone_rest](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_bone_skin_scale](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| [StringName](class_stringname.md) | [get_concatenated_bone_names](class_skeleton3d.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_parentless_bones](class_skeleton3d.md)() \|const\| |
| [int](class_int.md) | [get_version](class_skeleton3d.md)() \|const\| |
| [bool](class_bool.md) | [has_bone_meta](class_skeleton3d.md)(bone_idx\: [int](class_int.md), key\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_bone_enabled](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [localize_rests](class_skeleton3d.md)() |
| \|void\| | [physical_bones_add_collision_exception](class_skeleton3d.md)(exception\: [RID](class_rid.md)) |
| \|void\| | [physical_bones_remove_collision_exception](class_skeleton3d.md)(exception\: [RID](class_rid.md)) |
| \|void\| | [physical_bones_start_simulation](class_skeleton3d.md)(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) |
| \|void\| | [physical_bones_stop_simulation](class_skeleton3d.md)() |
| [SkinReference](class_skinreference.md) | [register_skin](class_skeleton3d.md)(skin\: [Skin](class_skin.md)) |
| \|void\| | [reset_bone_pose](class_skeleton3d.md)(bone_idx\: [int](class_int.md), reset_bone_skin_scale\: [bool](class_bool.md) = false) |
| \|void\| | [reset_bone_poses](class_skeleton3d.md)(reset_bone_skin_scale\: [bool](class_bool.md) = false) |
| \|void\| | [set_bone_enabled](class_skeleton3d.md)(bone_idx\: [int](class_int.md), enabled\: [bool](class_bool.md) = true) |
| \|void\| | [set_bone_global_pose](class_skeleton3d.md)(bone_idx\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_bone_global_pose_override](class_skeleton3d.md)(bone_idx\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md), amount\: [float](class_float.md), persistent\: [bool](class_bool.md) = false) |
| \|void\| | [set_bone_meta](class_skeleton3d.md)(bone_idx\: [int](class_int.md), key\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_bone_name](class_skeleton3d.md)(bone_idx\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_bone_parent](class_skeleton3d.md)(bone_idx\: [int](class_int.md), parent_idx\: [int](class_int.md)) |
| \|void\| | [set_bone_pose](class_skeleton3d.md)(bone_idx\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_bone_pose_position](class_skeleton3d.md)(bone_idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [set_bone_pose_rotation](class_skeleton3d.md)(bone_idx\: [int](class_int.md), rotation\: [Quaternion](class_quaternion.md)) |
| \|void\| | [set_bone_pose_scale](class_skeleton3d.md)(bone_idx\: [int](class_int.md), scale\: [Vector3](class_vector3.md)) |
| \|void\| | [set_bone_rest](class_skeleton3d.md)(bone_idx\: [int](class_int.md), rest\: [Transform3D](class_transform3d.md)) |
| \|void\| | [set_bone_skin_scale](class_skeleton3d.md)(bone_idx\: [int](class_int.md), skin_scale\: [Vector3](class_vector3.md)) |
| \|void\| | [unparent_bone_and_rest](class_skeleton3d.md)(bone_idx\: [int](class_int.md)) |

----

## Signals

**bone_enabled_changed**(bone_idx\: [int](class_int.md)) [🔗](class_skeleton3d.md)

Emitted when the bone at `bone_idx` is toggled with [set_bone_enabled()](class_skeleton3d.md). Use [is_bone_enabled()](class_skeleton3d.md) to check the new value.

----

**bone_list_changed**() [🔗](class_skeleton3d.md)

Emitted when the list of bones changes, such as when calling [add_bone()](class_skeleton3d.md), [set_bone_parent()](class_skeleton3d.md), [unparent_bone_and_rest()](class_skeleton3d.md), or [clear_bones()](class_skeleton3d.md).

----

**pose_updated**() [🔗](class_skeleton3d.md)

Emitted when the pose is updated.

**Note:** During the update process, this signal is not fired, so modification by [SkeletonModifier3D](class_skeletonmodifier3d.md) is not detected.

----

**rest_updated**() [🔗](class_skeleton3d.md)

Emitted when the rest is updated.

----

**show_rest_only_changed**() [🔗](class_skeleton3d.md)

Emitted when the value of [show_rest_only](class_skeleton3d.md) changes.

----

**skeleton_updated**() [🔗](class_skeleton3d.md)

Emitted when the final pose has been calculated will be applied to the skin in the update process.

This means that all [SkeletonModifier3D](class_skeletonmodifier3d.md) processing is complete. In order to detect the completion of the processing of each [SkeletonModifier3D](class_skeletonmodifier3d.md), use [SkeletonModifier3D.modification_processed](class_skeletonmodifier3d.md).

----

## Enumerations

enum **ModifierCallbackModeProcess**: [🔗](class_skeleton3d.md)

[ModifierCallbackModeProcess](class_skeleton3d.md) **MODIFIER_CALLBACK_MODE_PROCESS_PHYSICS** = `0`

Set a flag to process modification during physics frames (see [Node.NOTIFICATION_INTERNAL_PHYSICS_PROCESS](class_node.md)).

[ModifierCallbackModeProcess](class_skeleton3d.md) **MODIFIER_CALLBACK_MODE_PROCESS_IDLE** = `1`

Set a flag to process modification during process frames (see [Node.NOTIFICATION_INTERNAL_PROCESS](class_node.md)).

[ModifierCallbackModeProcess](class_skeleton3d.md) **MODIFIER_CALLBACK_MODE_PROCESS_MANUAL** = `2`

Do not process modification. Use [advance()](class_skeleton3d.md) to process the modification manually.

----

## Constants

**NOTIFICATION_UPDATE_SKELETON** = `50` [🔗](class_skeleton3d.md)

Notification received when this skeleton's pose needs to be updated. In that case, this is called only once per frame in a deferred process.

----

## Property Descriptions

[bool](class_bool.md) **animate_physical_bones** = `true` [🔗](class_skeleton3d.md)

- |void| **set_animate_physical_bones**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_animate_physical_bones**()

**Deprecated:** This property may be changed or removed in future versions.

If you follow the recommended workflow and explicitly have [PhysicalBoneSimulator3D](class_physicalbonesimulator3d.md) as a child of **Skeleton3D**, you can control whether it is affected by raycasting without running [physical_bones_start_simulation()](class_skeleton3d.md), by its [SkeletonModifier3D.active](class_skeletonmodifier3d.md).

However, for old (deprecated) configurations, **Skeleton3D** has an internal virtual [PhysicalBoneSimulator3D](class_physicalbonesimulator3d.md) for compatibility. This property controls the internal virtual [PhysicalBoneSimulator3D](class_physicalbonesimulator3d.md)'s [SkeletonModifier3D.active](class_skeletonmodifier3d.md).

----

[ModifierCallbackModeProcess](class_skeleton3d.md) **modifier_callback_mode_process** = `1` [🔗](class_skeleton3d.md)

- |void| **set_modifier_callback_mode_process**(value\: [ModifierCallbackModeProcess](class_skeleton3d.md))
- [ModifierCallbackModeProcess](class_skeleton3d.md) **get_modifier_callback_mode_process**()

Sets the processing timing for the Modifier.

----

[float](class_float.md) **motion_scale** = `1.0` [🔗](class_skeleton3d.md)

- |void| **set_motion_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_motion_scale**()

Multiplies the 3D position track animation.

**Note:** Unless this value is `1.0`, the key value in animation will not match the actual position value.

----

[bool](class_bool.md) **show_rest_only** = `false` [🔗](class_skeleton3d.md)

- |void| **set_show_rest_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_show_rest_only**()

If `true`, forces the bones in their default rest pose, regardless of their values. In the editor, this also prevents the bones from being edited.

----

## Method Descriptions

[int](class_int.md) **add_bone**(name\: [String](class_string.md)) [🔗](class_skeleton3d.md)

Adds a new bone with the given name. Returns the new bone's index, or `-1` if this method fails.

**Note:** Bone names should be unique, non empty, and cannot include the `:` and `/` characters.

----

|void| **advance**(delta\: [float](class_float.md)) [🔗](class_skeleton3d.md)

Manually advance the child [SkeletonModifier3D](class_skeletonmodifier3d.md)s by the specified time (in seconds).

**Note:** The `delta` is temporarily accumulated in the **Skeleton3D**, and the deferred process uses the accumulated value to process the modification.

----

|void| **clear_bones**() [🔗](class_skeleton3d.md)

Clear all the bones in this skeleton.

----

|void| **clear_bones_global_pose_override**() [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Removes the global pose override on all bones in the skeleton.

----

[Skin](class_skin.md) **create_skin_from_rest_transforms**() [🔗](class_skeleton3d.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **find_bone**(name\: [String](class_string.md)) |const| [🔗](class_skeleton3d.md)

Returns the bone index that matches `name` as its name. Returns `-1` if no bone with this name exists.

----

|void| **force_update_all_bone_transforms**() [🔗](class_skeleton3d.md)

**Deprecated:** This method should only be called internally.

Force updates the bone transforms/poses for all bones in the skeleton.

----

|void| **force_update_bone_child_transform**(bone_idx\: [int](class_int.md)) [🔗](class_skeleton3d.md)

Force updates the bone transform for the bone at `bone_idx` and all of its children.

----

[PackedInt32Array](class_packedint32array.md) **get_bone_children**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns an array containing the bone indexes of all the child node of the passed in bone, `bone_idx`.

----

[int](class_int.md) **get_bone_count**() |const| [🔗](class_skeleton3d.md)

Returns the number of bones in the skeleton.

----

[Transform3D](class_transform3d.md) **get_bone_global_pose**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the overall transform of the specified bone, with respect to the skeleton. Being relative to the skeleton frame, this is not the actual "global" transform of the bone.

**Note:** This is the global pose you set to the skeleton in the process, the final global pose can get overridden by modifiers in the deferred process, if you want to access the final global pose, use [SkeletonModifier3D.modification_processed](class_skeletonmodifier3d.md).

----

[Transform3D](class_transform3d.md) **get_bone_global_pose_no_override**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Returns the overall transform of the specified bone, with respect to the skeleton, but without any global pose overrides. Being relative to the skeleton frame, this is not the actual "global" transform of the bone.

----

[Transform3D](class_transform3d.md) **get_bone_global_pose_override**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Returns the global pose override transform for `bone_idx`.

----

[Transform3D](class_transform3d.md) **get_bone_global_rest**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the global rest transform for `bone_idx`.

----

[Variant](class_variant.md) **get_bone_meta**(bone_idx\: [int](class_int.md), key\: [StringName](class_stringname.md)) |const| [🔗](class_skeleton3d.md)

Returns the metadata with the given `key` for the bone at index `bone_idx`.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_bone_meta_list**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the list of all metadata keys for the bone at index `bone_idx`.

----

[String](class_string.md) **get_bone_name**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the name of the bone at index `bone_idx`.

----

[int](class_int.md) **get_bone_parent**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the bone index which is the parent of the bone at `bone_idx`. If -1, then bone has no parent.

**Note:** The parent bone returned will always be less than `bone_idx`.

----

[Transform3D](class_transform3d.md) **get_bone_pose**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the pose transform of the specified bone.

**Note:** This is the pose you set to the skeleton in the process, the final pose can get overridden by modifiers in the deferred process, if you want to access the final pose, use [SkeletonModifier3D.modification_processed](class_skeletonmodifier3d.md).

----

[Vector3](class_vector3.md) **get_bone_pose_position**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the pose position of the bone at `bone_idx`. The returned [Vector3](class_vector3.md) is in the local coordinate space of the bone's parent, or of the **Skeleton3D** node if the bone has no parent.

----

[Quaternion](class_quaternion.md) **get_bone_pose_rotation**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the pose rotation of the bone at `bone_idx`. The returned [Quaternion](class_quaternion.md) is local to the bone with respect to the rotation of any parent bones.

----

[Vector3](class_vector3.md) **get_bone_pose_scale**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the pose scale of the bone at `bone_idx`.

----

[Transform3D](class_transform3d.md) **get_bone_rest**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the rest transform for a bone `bone_idx`.

----

[Vector3](class_vector3.md) **get_bone_skin_scale**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns the skin scale of the bone at `bone_idx`.

----

[StringName](class_stringname.md) **get_concatenated_bone_names**() |const| [🔗](class_skeleton3d.md)

Returns all bone names concatenated with commas (`,`) as a single [StringName](class_stringname.md).

It is useful to set it as a hint for the enum property.

----

[PackedInt32Array](class_packedint32array.md) **get_parentless_bones**() |const| [🔗](class_skeleton3d.md)

Returns an array with all of the bones that are parentless. Another way to look at this is that it returns the indexes of all the bones that are not dependent or modified by other bones in the Skeleton.

----

[int](class_int.md) **get_version**() |const| [🔗](class_skeleton3d.md)

Returns the number of times the bone hierarchy has changed within this skeleton, including renames.

The Skeleton version is not serialized: only use within a single instance of Skeleton3D.

Use for invalidating caches in IK solvers and other nodes which process bones.

----

[bool](class_bool.md) **has_bone_meta**(bone_idx\: [int](class_int.md), key\: [StringName](class_stringname.md)) |const| [🔗](class_skeleton3d.md)

Returns `true` if the bone at index `bone_idx` has metadata with the given `key`.

----

[bool](class_bool.md) **is_bone_enabled**(bone_idx\: [int](class_int.md)) |const| [🔗](class_skeleton3d.md)

Returns whether the bone pose for the bone at `bone_idx` is enabled.

----

|void| **localize_rests**() [🔗](class_skeleton3d.md)

Returns all bones in the skeleton to their rest poses.

----

|void| **physical_bones_add_collision_exception**(exception\: [RID](class_rid.md)) [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Adds a collision exception to the physical bone.

Works just like the [RigidBody3D](class_rigidbody3d.md) node.

----

|void| **physical_bones_remove_collision_exception**(exception\: [RID](class_rid.md)) [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Removes a collision exception to the physical bone.

Works just like the [RigidBody3D](class_rigidbody3d.md) node.

----

|void| **physical_bones_start_simulation**(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Tells the [PhysicalBone3D](class_physicalbone3d.md) nodes in the Skeleton to start simulating and reacting to the physics world.

Optionally, a list of bone names can be passed-in, allowing only the passed-in bones to be simulated.

----

|void| **physical_bones_stop_simulation**() [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Tells the [PhysicalBone3D](class_physicalbone3d.md) nodes in the Skeleton to stop simulating.

----

[SkinReference](class_skinreference.md) **register_skin**(skin\: [Skin](class_skin.md)) [🔗](class_skeleton3d.md)

Binds the given Skin to the Skeleton.

----

|void| **reset_bone_pose**(bone_idx\: [int](class_int.md), reset_bone_skin_scale\: [bool](class_bool.md) = false) [🔗](class_skeleton3d.md)

Sets the bone pose to rest for `bone_idx`.

----

|void| **reset_bone_poses**(reset_bone_skin_scale\: [bool](class_bool.md) = false) [🔗](class_skeleton3d.md)

Sets all bone poses to rests.

----

|void| **set_bone_enabled**(bone_idx\: [int](class_int.md), enabled\: [bool](class_bool.md) = true) [🔗](class_skeleton3d.md)

Disables the pose for the bone at `bone_idx` if `false`, enables the bone pose if `true`.

----

|void| **set_bone_global_pose**(bone_idx\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) [🔗](class_skeleton3d.md)

Sets the global pose transform, `pose`, for the bone at `bone_idx`.

**Note:** If other bone poses have been changed, this method executes a dirty poses recalculation and will cause performance to deteriorate. If you know that multiple global poses will be applied, consider using [set_bone_pose()](class_skeleton3d.md) with precalculation.

----

|void| **set_bone_global_pose_override**(bone_idx\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md), amount\: [float](class_float.md), persistent\: [bool](class_bool.md) = false) [🔗](class_skeleton3d.md)

**Deprecated:** This method may be changed or removed in future versions.

Sets the global pose transform, `pose`, for the bone at `bone_idx`.

`amount` is the interpolation strength that will be used when applying the pose, and `persistent` determines if the applied pose will remain.

**Note:** The pose transform needs to be a global pose! To convert a world transform from a [Node3D](class_node3d.md) to a global bone pose, multiply the [Transform3D.affine_inverse()](class_transform3d.md) of the node's [Node3D.global_transform](class_node3d.md) by the desired world transform.

----

|void| **set_bone_meta**(bone_idx\: [int](class_int.md), key\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_skeleton3d.md)

Sets the metadata with the given `key` to `value` for the bone at index `bone_idx`.

----

|void| **set_bone_name**(bone_idx\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_skeleton3d.md)

Sets the bone name, `name`, for the bone at `bone_idx`.

----

|void| **set_bone_parent**(bone_idx\: [int](class_int.md), parent_idx\: [int](class_int.md)) [🔗](class_skeleton3d.md)

Sets the bone index `parent_idx` as the parent of the bone at `bone_idx`. If -1, then bone has no parent.

**Note:** `parent_idx` must be less than `bone_idx`.

----

|void| **set_bone_pose**(bone_idx\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) [🔗](class_skeleton3d.md)

Sets the pose transform, `pose`, for the bone at `bone_idx`.

----

|void| **set_bone_pose_position**(bone_idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) [🔗](class_skeleton3d.md)

Sets the pose position of the bone at `bone_idx` to `position`. `position` is a [Vector3](class_vector3.md) describing a position in the local coordinate space of the bone's parent, or of the **Skeleton3D** node if the bone has no parent.

----

|void| **set_bone_pose_rotation**(bone_idx\: [int](class_int.md), rotation\: [Quaternion](class_quaternion.md)) [🔗](class_skeleton3d.md)

Sets the pose rotation of the bone at `bone_idx` to `rotation`. `rotation` is a [Quaternion](class_quaternion.md) describing a rotation in the bone's local coordinate space with respect to the rotation of any parent bones.

----

|void| **set_bone_pose_scale**(bone_idx\: [int](class_int.md), scale\: [Vector3](class_vector3.md)) [🔗](class_skeleton3d.md)

Sets the pose scale of the bone at `bone_idx` to `scale`.

----

|void| **set_bone_rest**(bone_idx\: [int](class_int.md), rest\: [Transform3D](class_transform3d.md)) [🔗](class_skeleton3d.md)

Sets the rest transform for bone `bone_idx`.

----

|void| **set_bone_skin_scale**(bone_idx\: [int](class_int.md), skin_scale\: [Vector3](class_vector3.md)) [🔗](class_skeleton3d.md)

Sets the skin scale of the bone at `bone_idx` to `skin_scale`. This scale does not affect bone children. This is useful for modifying the visual thickness of a skin.

Even if the skin is visually deformed, neither scaling nor repositioning of the bones occurs. This means that you may need to adjust the origin of the child bone to synchronize its joint position with the scaling by using [BoneSpaceAdjuster3D](class_bonespaceadjuster3d.md).

**Note:** The skin scaling may corrupt the appearance of the gizmo for some SkeletonModifier classes, such as SpringBoneSimulator and IKModifier3D, which rely on bone lengths for skinning.

----

|void| **unparent_bone_and_rest**(bone_idx\: [int](class_int.md)) [🔗](class_skeleton3d.md)

Unparents the bone at `bone_idx` and sets its rest position to that of its parent prior to being reset.
