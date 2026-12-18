---
title: "LookAtModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lookatmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lookatmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lookatmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9f17f81f36513dd6526594f676c194ece3f053c588b264e64e3675ff874efd4f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LookAtModifier3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

The **LookAtModifier3D** rotates a bone to look at a target.

## Description

This [SkeletonModifier3D](class_skeletonmodifier3d.md) rotates a bone to look at a target. This is helpful for moving a character's head to look at the player, rotating a turret to look at a target, or any other case where you want to make a bone rotate towards something quickly and easily.

When applying multiple **LookAtModifier3D**s, the **LookAtModifier3D** assigned to the parent bone must be put above the **LookAtModifier3D** assigned to the child bone in the list in order for the child bone results to be correct.

## Properties

| [int](class_int.md) | [bone](class_lookatmodifier3d.md) | `-1` |
| --- | --- | --- |
| [String](class_string.md) | [bone_name](class_lookatmodifier3d.md) | `""` |
| [float](class_float.md) | [duration](class_lookatmodifier3d.md) | `0.0` |
| [EaseType](class_tween.md) | [ease_type](class_lookatmodifier3d.md) | `0` |
| [BoneAxis](class_skeletonmodifier3d.md) | [forward_axis](class_lookatmodifier3d.md) | `4` |
| [int](class_int.md) | [origin_bone](class_lookatmodifier3d.md) |  |
| [String](class_string.md) | [origin_bone_name](class_lookatmodifier3d.md) |  |
| [NodePath](class_nodepath.md) | [origin_external_node](class_lookatmodifier3d.md) |  |
| [OriginFrom](class_lookatmodifier3d.md) | [origin_from](class_lookatmodifier3d.md) | `0` |
| [Vector3](class_vector3.md) | [origin_offset](class_lookatmodifier3d.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [origin_safe_margin](class_lookatmodifier3d.md) | `0.1` |
| [float](class_float.md) | [primary_damp_threshold](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [primary_limit_angle](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [primary_negative_damp_threshold](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [primary_negative_limit_angle](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [primary_positive_damp_threshold](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [primary_positive_limit_angle](class_lookatmodifier3d.md) |  |
| [Axis](class_vector3.md) | [primary_rotation_axis](class_lookatmodifier3d.md) | `1` |
| [bool](class_bool.md) | [relative](class_lookatmodifier3d.md) | `false` |
| [float](class_float.md) | [secondary_damp_threshold](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [secondary_limit_angle](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [secondary_negative_damp_threshold](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [secondary_negative_limit_angle](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [secondary_positive_damp_threshold](class_lookatmodifier3d.md) |  |
| [float](class_float.md) | [secondary_positive_limit_angle](class_lookatmodifier3d.md) |  |
| [bool](class_bool.md) | [symmetry_limitation](class_lookatmodifier3d.md) |  |
| [NodePath](class_nodepath.md) | [target_node](class_lookatmodifier3d.md) | `NodePath("")` |
| [TransitionType](class_tween.md) | [transition_type](class_lookatmodifier3d.md) | `0` |
| [bool](class_bool.md) | [use_angle_limitation](class_lookatmodifier3d.md) | `false` |
| [bool](class_bool.md) | [use_rest_for_limitation](class_lookatmodifier3d.md) |  |
| [bool](class_bool.md) | [use_secondary_rotation](class_lookatmodifier3d.md) | `true` |

## Methods

| [float](class_float.md) | [get_interpolation_remaining](class_lookatmodifier3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_interpolating](class_lookatmodifier3d.md)() \|const\| |
| [bool](class_bool.md) | [is_target_within_limitation](class_lookatmodifier3d.md)() \|const\| |

----

## Enumerations

enum **OriginFrom**: [🔗](class_lookatmodifier3d.md)

[OriginFrom](class_lookatmodifier3d.md) **ORIGIN_FROM_SELF** = `0`

The bone rest position of the bone specified in [bone](class_lookatmodifier3d.md) is used as origin.

[OriginFrom](class_lookatmodifier3d.md) **ORIGIN_FROM_SPECIFIC_BONE** = `1`

The bone global pose position of the bone specified in [origin_bone](class_lookatmodifier3d.md) is used as origin.

**Note:** It is recommended that you select only the parent bone unless you are familiar with the bone processing process. The specified bone pose at the time the **LookAtModifier3D** is processed is used as a reference. In other words, if you specify a child bone and the **LookAtModifier3D** causes the child bone to move, the rendered result and direction will not match.

[OriginFrom](class_lookatmodifier3d.md) **ORIGIN_FROM_EXTERNAL_NODE** = `2`

The global position of the [Node3D](class_node3d.md) specified in [origin_external_node](class_lookatmodifier3d.md) is used as origin.

**Note:** Same as [ORIGIN_FROM_SPECIFIC_BONE](class_lookatmodifier3d.md), when specifying a [BoneAttachment3D](class_boneattachment3d.md) with a child bone assigned, the rendered result and direction will not match.

----

## Property Descriptions

[int](class_int.md) **bone** = `-1` [🔗](class_lookatmodifier3d.md)

- |void| **set_bone**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone**()

Index of the [bone_name](class_lookatmodifier3d.md) in the parent [Skeleton3D](class_skeleton3d.md).

----

[String](class_string.md) **bone_name** = `""` [🔗](class_lookatmodifier3d.md)

- |void| **set_bone_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_bone_name**()

The bone name of the [Skeleton3D](class_skeleton3d.md) that the modification will operate on.

----

[float](class_float.md) **duration** = `0.0` [🔗](class_lookatmodifier3d.md)

- |void| **set_duration**(value\: [float](class_float.md))
- [float](class_float.md) **get_duration**()

The duration of the time-based interpolation. Interpolation is triggered at the following cases:

- When the target node is changed

- When an axis is flipped due to angle limitation

**Note:** The flipping occurs when the target is outside the angle limitation and the internally computed secondary rotation axis of the forward vector is flipped. Visually, it occurs when the target is outside the angle limitation and crosses the plane of the [forward_axis](class_lookatmodifier3d.md) and [primary_rotation_axis](class_lookatmodifier3d.md).

----

[EaseType](class_tween.md) **ease_type** = `0` [🔗](class_lookatmodifier3d.md)

- |void| **set_ease_type**(value\: [EaseType](class_tween.md))
- [EaseType](class_tween.md) **get_ease_type**()

The ease type of the time-based interpolation. See also [EaseType](class_tween.md).

----

[BoneAxis](class_skeletonmodifier3d.md) **forward_axis** = `4` [🔗](class_lookatmodifier3d.md)

- |void| **set_forward_axis**(value\: [BoneAxis](class_skeletonmodifier3d.md))
- [BoneAxis](class_skeletonmodifier3d.md) **get_forward_axis**()

The forward axis of the bone. This [SkeletonModifier3D](class_skeletonmodifier3d.md) modifies the bone so that this axis points toward the [target_node](class_lookatmodifier3d.md).

----

[int](class_int.md) **origin_bone** [🔗](class_lookatmodifier3d.md)

- |void| **set_origin_bone**(value\: [int](class_int.md))
- [int](class_int.md) **get_origin_bone**()

Index of the [origin_bone_name](class_lookatmodifier3d.md) in the parent [Skeleton3D](class_skeleton3d.md).

----

[String](class_string.md) **origin_bone_name** [🔗](class_lookatmodifier3d.md)

- |void| **set_origin_bone_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_origin_bone_name**()

If [origin_from](class_lookatmodifier3d.md) is [ORIGIN_FROM_SPECIFIC_BONE](class_lookatmodifier3d.md), the bone global pose position specified for this is used as origin.

----

[NodePath](class_nodepath.md) **origin_external_node** [🔗](class_lookatmodifier3d.md)

- |void| **set_origin_external_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_origin_external_node**()

If [origin_from](class_lookatmodifier3d.md) is [ORIGIN_FROM_EXTERNAL_NODE](class_lookatmodifier3d.md), the global position of the [Node3D](class_node3d.md) specified for this is used as origin.

----

[OriginFrom](class_lookatmodifier3d.md) **origin_from** = `0` [🔗](class_lookatmodifier3d.md)

- |void| **set_origin_from**(value\: [OriginFrom](class_lookatmodifier3d.md))
- [OriginFrom](class_lookatmodifier3d.md) **get_origin_from**()

This value determines from what origin is retrieved for use in the calculation of the forward vector.

----

[Vector3](class_vector3.md) **origin_offset** = `Vector3(0, 0, 0)` [🔗](class_lookatmodifier3d.md)

- |void| **set_origin_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_origin_offset**()

The offset of the bone pose origin. Matching the origins by offset is useful for cases where multiple bones must always face the same direction, such as the eyes.

**Note:** This value indicates the local position of the object set in [origin_from](class_lookatmodifier3d.md).

----

[float](class_float.md) **origin_safe_margin** = `0.1` [🔗](class_lookatmodifier3d.md)

- |void| **set_origin_safe_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_origin_safe_margin**()

If the target passes through too close to the origin than this value, time-based interpolation is used even if the target is within the angular limitations, to prevent the angular velocity from becoming too high.

----

[float](class_float.md) **primary_damp_threshold** [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_damp_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_primary_damp_threshold**()

The threshold to start damping for [primary_limit_angle](class_lookatmodifier3d.md). It provides non-linear (b-spline) interpolation, let it feel more resistance the more it rotate to the edge limit. This is useful for simulating the limits of human motion.

If `1.0`, no damping is performed. If `0.0`, damping is always performed.

----

[float](class_float.md) **primary_limit_angle** [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_limit_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_primary_limit_angle**()

The limit angle of the primary rotation when [symmetry_limitation](class_lookatmodifier3d.md) is `true`, in radians.

----

[float](class_float.md) **primary_negative_damp_threshold** [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_negative_damp_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_primary_negative_damp_threshold**()

The threshold to start damping for [primary_negative_limit_angle](class_lookatmodifier3d.md).

----

[float](class_float.md) **primary_negative_limit_angle** [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_negative_limit_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_primary_negative_limit_angle**()

The limit angle of negative side of the primary rotation when [symmetry_limitation](class_lookatmodifier3d.md) is `false`, in radians.

----

[float](class_float.md) **primary_positive_damp_threshold** [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_positive_damp_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_primary_positive_damp_threshold**()

The threshold to start damping for [primary_positive_limit_angle](class_lookatmodifier3d.md).

----

[float](class_float.md) **primary_positive_limit_angle** [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_positive_limit_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_primary_positive_limit_angle**()

The limit angle of positive side of the primary rotation when [symmetry_limitation](class_lookatmodifier3d.md) is `false`, in radians.

----

[Axis](class_vector3.md) **primary_rotation_axis** = `1` [🔗](class_lookatmodifier3d.md)

- |void| **set_primary_rotation_axis**(value\: [Axis](class_vector3.md))
- [Axis](class_vector3.md) **get_primary_rotation_axis**()

The axis of the first rotation. This [SkeletonModifier3D](class_skeletonmodifier3d.md) works by compositing the rotation by Euler angles to prevent to rotate the [forward_axis](class_lookatmodifier3d.md).

**Note:** Since **LookAtModifier3D** never modifies the twist when [use_secondary_rotation](class_lookatmodifier3d.md) is `false` and [relative](class_lookatmodifier3d.md) is `true`, the twist is not fixed even if [use_rest_for_limitation](class_lookatmodifier3d.md) is `true`.

----

[bool](class_bool.md) **relative** = `false` [🔗](class_lookatmodifier3d.md)

- |void| **set_relative**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_relative**()

The relative option. If `true`, the rotation is applied relative to the pose. If `false`, the rotation is applied relative to the rest. It means to replace the current pose with the **LookAtModifier3D**'s result.

----

[float](class_float.md) **secondary_damp_threshold** [🔗](class_lookatmodifier3d.md)

- |void| **set_secondary_damp_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_secondary_damp_threshold**()

The threshold to start damping for [secondary_limit_angle](class_lookatmodifier3d.md).

----

[float](class_float.md) **secondary_limit_angle** [🔗](class_lookatmodifier3d.md)

- |void| **set_secondary_limit_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_secondary_limit_angle**()

The limit angle of the secondary rotation when [symmetry_limitation](class_lookatmodifier3d.md) is `true`, in radians.

----

[float](class_float.md) **secondary_negative_damp_threshold** [🔗](class_lookatmodifier3d.md)

- |void| **set_secondary_negative_damp_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_secondary_negative_damp_threshold**()

The threshold to start damping for [secondary_negative_limit_angle](class_lookatmodifier3d.md).

----

[float](class_float.md) **secondary_negative_limit_angle** [🔗](class_lookatmodifier3d.md)

- |void| **set_secondary_negative_limit_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_secondary_negative_limit_angle**()

The limit angle of negative side of the secondary rotation when [symmetry_limitation](class_lookatmodifier3d.md) is `false`, in radians.

----

[float](class_float.md) **secondary_positive_damp_threshold** [🔗](class_lookatmodifier3d.md)

- |void| **set_secondary_positive_damp_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_secondary_positive_damp_threshold**()

The threshold to start damping for [secondary_positive_limit_angle](class_lookatmodifier3d.md).

----

[float](class_float.md) **secondary_positive_limit_angle** [🔗](class_lookatmodifier3d.md)

- |void| **set_secondary_positive_limit_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_secondary_positive_limit_angle**()

The limit angle of positive side of the secondary rotation when [symmetry_limitation](class_lookatmodifier3d.md) is `false`, in radians.

----

[bool](class_bool.md) **symmetry_limitation** [🔗](class_lookatmodifier3d.md)

- |void| **set_symmetry_limitation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_limitation_symmetry**()

If `true`, the limitations are spread from the bone symmetrically.

If `false`, the limitation can be specified separately for each side of the reference pose. In here, the reference pose is the bone pose immediately before processing this modifier.

----

[NodePath](class_nodepath.md) **target_node** = `NodePath("")` [🔗](class_lookatmodifier3d.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

The [NodePath](class_nodepath.md) to the node that is the target for the look at modification. This node is what the modification will rotate the bone to.

----

[TransitionType](class_tween.md) **transition_type** = `0` [🔗](class_lookatmodifier3d.md)

- |void| **set_transition_type**(value\: [TransitionType](class_tween.md))
- [TransitionType](class_tween.md) **get_transition_type**()

The transition type of the time-based interpolation. See also [TransitionType](class_tween.md).

----

[bool](class_bool.md) **use_angle_limitation** = `false` [🔗](class_lookatmodifier3d.md)

- |void| **set_use_angle_limitation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_angle_limitation**()

If `true`, limits the amount of rotation. For example, this helps to prevent a character's neck from rotating 360 degrees.

**Note:** As with [AnimationTree](class_animationtree.md) blending, interpolation is provided that favors [Skeleton3D.get_bone_rest()](class_skeleton3d.md) or [Skeleton3D.get_bone_pose()](class_skeleton3d.md) depends on the [relative](class_lookatmodifier3d.md) option. This means that interpolation does not select the shortest path in some cases.

**Note:** Some values for [transition_type](class_lookatmodifier3d.md) (such as [Tween.TRANS_BACK](class_tween.md), [Tween.TRANS_ELASTIC](class_tween.md), and [Tween.TRANS_SPRING](class_tween.md)) may exceed the limitations. If interpolation occurs while overshooting the limitations, the result might not respect the bone rest.

----

[bool](class_bool.md) **use_rest_for_limitation** [🔗](class_lookatmodifier3d.md)

- |void| **set_use_rest_for_limitation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_rest_for_limitation**()

If `true`, the angle limitation and the rotation axes are applied based on the [Skeleton3D.get_bone_rest()](class_skeleton3d.md).

If `false`, the angle limitation is applied based on the reference pose. In here, the reference pose is the bone pose immediately before processing this modifier.

**Note:** The limitation is applied to the rotation computed by this modifier. If the reference pose is rotated around the same axis, the limitation behaves as if it also limits the rotation of the reference pose. A rotation that this modifier does not change, such as the twist, is not limited.

----

[bool](class_bool.md) **use_secondary_rotation** = `true` [🔗](class_lookatmodifier3d.md)

- |void| **set_use_secondary_rotation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_secondary_rotation**()

If `true`, provides rotation by two axes.

----

## Method Descriptions

[float](class_float.md) **get_interpolation_remaining**() |const| [🔗](class_lookatmodifier3d.md)

Returns the remaining seconds of the time-based interpolation.

----

[bool](class_bool.md) **is_interpolating**() |const| [🔗](class_lookatmodifier3d.md)

Returns `true` if time-based interpolation is running. If `false`, it is equivalent to [get_interpolation_remaining()](class_lookatmodifier3d.md) returning `0.0`.

This is useful to determine whether a **LookAtModifier3D** can be removed safely.

----

[bool](class_bool.md) **is_target_within_limitation**() |const| [🔗](class_lookatmodifier3d.md)

Returns whether the target is within the angle limitations. It is useful for unsetting the [target_node](class_lookatmodifier3d.md) when the target is outside of the angle limitations.

**Note:** The value is updated after [SkeletonModifier3D._process_modification()](class_skeletonmodifier3d.md). To retrieve this value correctly, we recommend using the signal [SkeletonModifier3D.modification_processed](class_skeletonmodifier3d.md).
