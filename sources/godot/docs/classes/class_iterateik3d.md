---
title: "IterateIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_iterateik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_iterateik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_iterateik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fc3a6e9e50c4ef141ede9c988df91f39bd29da29e0cb7f3791a0448060476eb0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# IterateIK3D

**Inherits:** [ChainIK3D](class_chainik3d.md) **<** [IKModifier3D](class_ikmodifier3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CCDIK3D](class_ccdik3d.md), [FABRIK3D](class_fabrik3d.md), [JacobianIK3D](class_jacobianik3d.md)

A [SkeletonModifier3D](class_skeletonmodifier3d.md) to approach the goal by repeating small rotations.

## Description

Base class of [SkeletonModifier3D](class_skeletonmodifier3d.md) to approach the goal by repeating small rotations.

Each bone chain (setting) has one effector, which is processed in order of the setting list. You can set some limitations for each joint.

**Note:** All the methods in this class take an `index` parameter. This parameter specifies which setting list entry to return if the IK has multiple entries (e.g. `settings/<index>/target_node`).

**Note:** When [set_joint_rotation_axis()](class_iterateik3d.md) or [set_joint_limitation()](class_iterateik3d.md) is set, the IK tip may not reach the target. This occurs because IK calculates the path through iterations, and in some cases, it may hit a limit during the process and fail to resolve. In some cases, this can be resolved by splitting the IK into several [SkeletonModifier3D](class_skeletonmodifier3d.md)s and setting the iteration order manually.

## Properties

| [float](class_float.md) | [angular_delta_limit](class_iterateik3d.md) | `0.034906585` |
| --- | --- | --- |
| [bool](class_bool.md) | [deterministic](class_iterateik3d.md) | `false` |
| [int](class_int.md) | [max_iterations](class_iterateik3d.md) | `4` |
| [float](class_float.md) | [min_distance](class_iterateik3d.md) | `0.001` |
| [int](class_int.md) | [setting_count](class_iterateik3d.md) | `0` |

## Methods

| [JointLimitation3D](class_jointlimitation3d.md) | [get_joint_limitation](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| --- | --- |
| [SecondaryDirection](class_skeletonmodifier3d.md) | [get_joint_limitation_right_axis](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_joint_limitation_right_axis_vector](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [get_joint_limitation_rotation_offset](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [RotationAxis](class_skeletonmodifier3d.md) | [get_joint_rotation_axis](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_joint_rotation_axis_vector](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| [NodePath](class_nodepath.md) | [get_target_node](class_iterateik3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_joint_using_rest_for_limitation](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md)) \|const\| |
| \|void\| | [set_joint_limitation](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), limitation\: [JointLimitation3D](class_jointlimitation3d.md)) |
| \|void\| | [set_joint_limitation_right_axis](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), direction\: [SecondaryDirection](class_skeletonmodifier3d.md)) |
| \|void\| | [set_joint_limitation_right_axis_vector](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) |
| \|void\| | [set_joint_limitation_rotation_offset](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), offset\: [Quaternion](class_quaternion.md)) |
| \|void\| | [set_joint_rotation_axis](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), axis\: [RotationAxis](class_skeletonmodifier3d.md)) |
| \|void\| | [set_joint_rotation_axis_vector](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), axis_vector\: [Vector3](class_vector3.md)) |
| \|void\| | [set_joint_use_rest_for_limitation](class_iterateik3d.md)(index\: [int](class_int.md), joint\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_target_node](class_iterateik3d.md)(index\: [int](class_int.md), target_node\: [NodePath](class_nodepath.md)) |

----

## Property Descriptions

[float](class_float.md) **angular_delta_limit** = `0.034906585` [🔗](class_iterateik3d.md)

- |void| **set_angular_delta_limit**(value\: [float](class_float.md))
- [float](class_float.md) **get_angular_delta_limit**()

The maximum amount each bone can rotate in a single iteration.

**Note:** This limitation is applied during each iteration. For example, if [max_iterations](class_iterateik3d.md) is `4` and [angular_delta_limit](class_iterateik3d.md) is `5` degrees, the maximum rotation possible in a single frame is `20` degrees.

----

[bool](class_bool.md) **deterministic** = `false` [🔗](class_iterateik3d.md)

- |void| **set_deterministic**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deterministic**()

If `false`, the result is calculated from the previous frame's **IterateIK3D** result as the initial state.

If `true`, the previous frame's **IterateIK3D** result is discarded. At this point, the new result is calculated from the bone pose excluding the **IterateIK3D** as the initial state. This means the result will be always equal as long as the target position and the previous bone pose are the same. However, if [angular_delta_limit](class_iterateik3d.md) and [max_iterations](class_iterateik3d.md) are set too small, the end bone of the chain will never reach the target.

----

[int](class_int.md) **max_iterations** = `4` [🔗](class_iterateik3d.md)

- |void| **set_max_iterations**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_iterations**()

The number of iteration loops used by the IK solver to produce more accurate results.

----

[float](class_float.md) **min_distance** = `0.001` [🔗](class_iterateik3d.md)

- |void| **set_min_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_distance**()

The minimum distance between the end bone and the target. If the distance is below this value, the IK solver stops any further iterations.

----

[int](class_int.md) **setting_count** = `0` [🔗](class_iterateik3d.md)

- |void| **set_setting_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_setting_count**()

The number of settings.

----

## Method Descriptions

[JointLimitation3D](class_jointlimitation3d.md) **get_joint_limitation**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the joint limitation at `joint` in the bone chain's joint list.

----

[SecondaryDirection](class_skeletonmodifier3d.md) **get_joint_limitation_right_axis**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the joint limitation right axis at `joint` in the bone chain's joint list.

----

[Vector3](class_vector3.md) **get_joint_limitation_right_axis_vector**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the joint limitation right axis vector at `joint` in the bone chain's joint list.

If [get_joint_limitation_right_axis()](class_iterateik3d.md) is [SkeletonModifier3D.SECONDARY_DIRECTION_NONE](class_skeletonmodifier3d.md), this method returns `Vector3(0, 0, 0)`.

----

[Quaternion](class_quaternion.md) **get_joint_limitation_rotation_offset**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the joint limitation rotation offset at `joint` in the bone chain's joint list.

Rotation is done in the local space which is constructed by the bone direction (in general parent to child) as the +Y axis and [get_joint_limitation_right_axis_vector()](class_iterateik3d.md) as the +X axis.

If the +X and +Y axes are not orthogonal, the +X axis is implicitly modified to make it orthogonal.

Also, if the length of [get_joint_limitation_right_axis_vector()](class_iterateik3d.md) is zero, the space is created by rotating the reference pose using the shortest arc that rotates the +Y axis of the reference pose to match the bone direction.

In here, the reference pose is the bone rest or bone pose immediately before processing IK depending on the [is_joint_using_rest_for_limitation()](class_iterateik3d.md).

----

[RotationAxis](class_skeletonmodifier3d.md) **get_joint_rotation_axis**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the rotation axis at `joint` in the bone chain's joint list.

----

[Vector3](class_vector3.md) **get_joint_rotation_axis_vector**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the rotation axis vector for the specified joint in the bone chain. This vector represents the axis around which the joint can rotate. It is determined based on the rotation axis set for the joint.

If [get_joint_rotation_axis()](class_iterateik3d.md) is [SkeletonModifier3D.ROTATION_AXIS_ALL](class_skeletonmodifier3d.md), this method returns `Vector3(0, 0, 0)`.

----

[NodePath](class_nodepath.md) **get_target_node**(index\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns the target node that the end bone is trying to reach.

----

[bool](class_bool.md) **is_joint_using_rest_for_limitation**(index\: [int](class_int.md), joint\: [int](class_int.md)) |const| [🔗](class_iterateik3d.md)

Returns whether the limitation at `joint` in the bone chain's joint list is applied based on the [Skeleton3D.get_bone_rest()](class_skeleton3d.md).

----

|void| **set_joint_limitation**(index\: [int](class_int.md), joint\: [int](class_int.md), limitation\: [JointLimitation3D](class_jointlimitation3d.md)) [🔗](class_iterateik3d.md)

Sets the joint limitation at `joint` in the bone chain's joint list.

----

|void| **set_joint_limitation_right_axis**(index\: [int](class_int.md), joint\: [int](class_int.md), direction\: [SecondaryDirection](class_skeletonmodifier3d.md)) [🔗](class_iterateik3d.md)

Sets the joint limitation right axis at `joint` in the bone chain's joint list.

----

|void| **set_joint_limitation_right_axis_vector**(index\: [int](class_int.md), joint\: [int](class_int.md), vector\: [Vector3](class_vector3.md)) [🔗](class_iterateik3d.md)

Sets the optional joint limitation right axis vector at `joint` in the bone chain's joint list.

----

|void| **set_joint_limitation_rotation_offset**(index\: [int](class_int.md), joint\: [int](class_int.md), offset\: [Quaternion](class_quaternion.md)) [🔗](class_iterateik3d.md)

Sets the joint limitation rotation offset at `joint` in the bone chain's joint list.

Rotation is done in the local space which is constructed by the bone direction (in general parent to child) as the +Y axis and [get_joint_limitation_right_axis_vector()](class_iterateik3d.md) as the +X axis.

If the +X and +Y axes are not orthogonal, the +X axis is implicitly modified to make it orthogonal.

Also, if the length of [get_joint_limitation_right_axis_vector()](class_iterateik3d.md) is zero, the space is created by rotating the reference pose using the shortest arc that rotates the +Y axis of the reference pose to match the bone direction.

In here, the reference pose is the bone pose immediately before processing IK.

----

|void| **set_joint_rotation_axis**(index\: [int](class_int.md), joint\: [int](class_int.md), axis\: [RotationAxis](class_skeletonmodifier3d.md)) [🔗](class_iterateik3d.md)

Sets the rotation axis at `joint` in the bone chain's joint list.

The axes are based on the reference pose's space, if `axis` is [SkeletonModifier3D.ROTATION_AXIS_CUSTOM](class_skeletonmodifier3d.md), you can specify any axis.

In here, the reference pose is the bone pose immediately before processing IK.

**Note:** The rotation axis and the forward vector shouldn't be colinear to avoid unintended rotation since [ChainIK3D](class_chainik3d.md) does not factor in twisting forces.

**Note:** Since **IterateIK3D** never modifies the twist, the twist is not fixed by [set_joint_rotation_axis()](class_iterateik3d.md) even if [is_joint_using_rest_for_limitation()](class_iterateik3d.md) is `true`.

----

|void| **set_joint_rotation_axis_vector**(index\: [int](class_int.md), joint\: [int](class_int.md), axis_vector\: [Vector3](class_vector3.md)) [🔗](class_iterateik3d.md)

Sets the rotation axis vector for the specified joint in the bone chain.

This vector is normalized by an internal process and represents the axis around which the bone chain can rotate.

If the vector length is `0`, it is considered synonymous with [SkeletonModifier3D.ROTATION_AXIS_ALL](class_skeletonmodifier3d.md).

----

|void| **set_joint_use_rest_for_limitation**(index\: [int](class_int.md), joint\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_iterateik3d.md)

Sets whether the limitation and the rotation axis at `joint` in the bone chain's joint list are applied based on the [Skeleton3D.get_bone_rest()](class_skeleton3d.md). See also [set_joint_rotation_axis()](class_iterateik3d.md).

**Note:** The limitation is applied to the rotation computed by this modifier. If the reference pose is rotated around the same axis, the limitation behaves as if it also limits the rotation of the reference pose. A rotation that this modifier does not change, such as the twist, is not limited.

**Note:** The rendered gizmo's limitation shape will only respect the reference pose when this option is `false` and the modifier is active.

----

|void| **set_target_node**(index\: [int](class_int.md), target_node\: [NodePath](class_nodepath.md)) [🔗](class_iterateik3d.md)

Sets the target node that the end bone is trying to reach.
