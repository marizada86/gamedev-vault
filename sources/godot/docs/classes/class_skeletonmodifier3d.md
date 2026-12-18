---
title: "SkeletonModifier3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodifier3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodifier3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodifier3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6f9bec6bfb1c263393c90b11fdf76434b9c8cba861e6acaeb8b9d6e133517efb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModifier3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [BoneConstraint3D](class_boneconstraint3d.md), [BoneSpaceAdjuster3D](class_bonespaceadjuster3d.md), [BoneTwistDisperser3D](class_bonetwistdisperser3d.md), [IKModifier3D](class_ikmodifier3d.md), [LimitAngularVelocityModifier3D](class_limitangularvelocitymodifier3d.md), [LookAtModifier3D](class_lookatmodifier3d.md), [ModifierBoneTarget3D](class_modifierbonetarget3d.md), [PhysicalBoneSimulator3D](class_physicalbonesimulator3d.md), [RetargetModifier3D](class_retargetmodifier3d.md), [SkeletonIK3D](class_skeletonik3d.md), [SpringBoneSimulator3D](class_springbonesimulator3d.md), [XRBodyModifier3D](class_xrbodymodifier3d.md), [XRHandModifier3D](class_xrhandmodifier3d.md)

A node that may modify a Skeleton3D's bones.

## Description

**SkeletonModifier3D** retrieves a target [Skeleton3D](class_skeleton3d.md) by having a [Skeleton3D](class_skeleton3d.md) parent.

If there is an [AnimationMixer](class_animationmixer.md), a modification always performs after playback process of the [AnimationMixer](class_animationmixer.md).

This node should be used to implement custom IK solvers, constraints, or skeleton physics.

## Tutorials

- [Design of the Skeleton Modifier 3D](https://godotengine.org/article/design-of-the-skeleton-modifier-3d/)

## Properties

| [bool](class_bool.md) | [active](class_skeletonmodifier3d.md) | `true` |
| --- | --- | --- |
| [float](class_float.md) | [influence](class_skeletonmodifier3d.md) | `1.0` |

## Methods

| \|void\| | [_process_modification](class_skeletonmodifier3d.md)() \|virtual\| |
| --- | --- |
| \|void\| | [_process_modification_with_delta](class_skeletonmodifier3d.md)(delta\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_skeleton_changed](class_skeletonmodifier3d.md)(old_skeleton\: [Skeleton3D](class_skeleton3d.md), new_skeleton\: [Skeleton3D](class_skeleton3d.md)) \|virtual\| |
| \|void\| | [_validate_bone_names](class_skeletonmodifier3d.md)() \|virtual\| |
| [Skeleton3D](class_skeleton3d.md) | [get_skeleton](class_skeletonmodifier3d.md)() \|const\| |

----

## Signals

**modification_processed**() [🔗](class_skeletonmodifier3d.md)

Notifies when the modification have been finished.

**Note:** If you want to get the modified bone pose by the modifier, you must use [Skeleton3D.get_bone_pose()](class_skeleton3d.md) or [Skeleton3D.get_bone_global_pose()](class_skeleton3d.md) at the moment this signal is fired.

----

## Enumerations

enum **BoneAxis**: [🔗](class_skeletonmodifier3d.md)

[BoneAxis](class_skeletonmodifier3d.md) **BONE_AXIS_PLUS_X** = `0`

Enumerated value for the +X axis.

[BoneAxis](class_skeletonmodifier3d.md) **BONE_AXIS_MINUS_X** = `1`

Enumerated value for the -X axis.

[BoneAxis](class_skeletonmodifier3d.md) **BONE_AXIS_PLUS_Y** = `2`

Enumerated value for the +Y axis.

[BoneAxis](class_skeletonmodifier3d.md) **BONE_AXIS_MINUS_Y** = `3`

Enumerated value for the -Y axis.

[BoneAxis](class_skeletonmodifier3d.md) **BONE_AXIS_PLUS_Z** = `4`

Enumerated value for the +Z axis.

[BoneAxis](class_skeletonmodifier3d.md) **BONE_AXIS_MINUS_Z** = `5`

Enumerated value for the -Z axis.

----

enum **BoneDirection**: [🔗](class_skeletonmodifier3d.md)

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_PLUS_X** = `0`

Enumerated value for the +X axis.

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_MINUS_X** = `1`

Enumerated value for the -X axis.

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_PLUS_Y** = `2`

Enumerated value for the +Y axis.

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_MINUS_Y** = `3`

Enumerated value for the -Y axis.

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_PLUS_Z** = `4`

Enumerated value for the +Z axis.

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_MINUS_Z** = `5`

Enumerated value for the -Z axis.

[BoneDirection](class_skeletonmodifier3d.md) **BONE_DIRECTION_FROM_PARENT** = `6`

Enumerated value for the axis from a parent bone to the child bone.

----

enum **SecondaryDirection**: [🔗](class_skeletonmodifier3d.md)

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_NONE** = `0`

Enumerated value for the case when the axis is undefined.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_PLUS_X** = `1`

Enumerated value for the +X axis.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_MINUS_X** = `2`

Enumerated value for the -X axis.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_PLUS_Y** = `3`

Enumerated value for the +Y axis.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_MINUS_Y** = `4`

Enumerated value for the -Y axis.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_PLUS_Z** = `5`

Enumerated value for the +Z axis.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_MINUS_Z** = `6`

Enumerated value for the -Z axis.

[SecondaryDirection](class_skeletonmodifier3d.md) **SECONDARY_DIRECTION_CUSTOM** = `7`

Enumerated value for an optional axis.

----

enum **RotationAxis**: [🔗](class_skeletonmodifier3d.md)

[RotationAxis](class_skeletonmodifier3d.md) **ROTATION_AXIS_X** = `0`

Enumerated value for the rotation of the X axis.

[RotationAxis](class_skeletonmodifier3d.md) **ROTATION_AXIS_Y** = `1`

Enumerated value for the rotation of the Y axis.

[RotationAxis](class_skeletonmodifier3d.md) **ROTATION_AXIS_Z** = `2`

Enumerated value for the rotation of the Z axis.

[RotationAxis](class_skeletonmodifier3d.md) **ROTATION_AXIS_ALL** = `3`

Enumerated value for the unconstrained rotation.

[RotationAxis](class_skeletonmodifier3d.md) **ROTATION_AXIS_CUSTOM** = `4`

Enumerated value for an optional rotation axis.

----

## Property Descriptions

[bool](class_bool.md) **active** = `true` [🔗](class_skeletonmodifier3d.md)

- |void| **set_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_active**()

If `true`, the **SkeletonModifier3D** will be processing.

----

[float](class_float.md) **influence** = `1.0` [🔗](class_skeletonmodifier3d.md)

- |void| **set_influence**(value\: [float](class_float.md))
- [float](class_float.md) **get_influence**()

Sets the influence of the modification.

**Note:** This value is used by [Skeleton3D](class_skeleton3d.md) to blend, so the **SkeletonModifier3D** should always apply only 100% of the result without interpolation.

----

## Method Descriptions

|void| **_process_modification**() |virtual| [🔗](class_skeletonmodifier3d.md)

**Deprecated:** Use [_process_modification_with_delta()](class_skeletonmodifier3d.md) instead.

Override this virtual method to implement a custom skeleton modifier. You should do things like get the [Skeleton3D](class_skeleton3d.md)'s current pose and apply the pose here.

[_process_modification()](class_skeletonmodifier3d.md) must not apply [influence](class_skeletonmodifier3d.md) to bone poses because the [Skeleton3D](class_skeleton3d.md) automatically applies influence to all bone poses set by the modifier.

----

|void| **_process_modification_with_delta**(delta\: [float](class_float.md)) |virtual| [🔗](class_skeletonmodifier3d.md)

Override this virtual method to implement a custom skeleton modifier. You should do things like get the [Skeleton3D](class_skeleton3d.md)'s current pose and apply the pose here.

[_process_modification_with_delta()](class_skeletonmodifier3d.md) must not apply [influence](class_skeletonmodifier3d.md) to bone poses because the [Skeleton3D](class_skeleton3d.md) automatically applies influence to all bone poses set by the modifier.

`delta` is passed from parent [Skeleton3D](class_skeleton3d.md). See also [Skeleton3D.advance()](class_skeleton3d.md).

**Note:** This method may be called outside [Node._process()](class_node.md) and [Node._physics_process()](class_node.md) with `delta` is `0.0`, since the modification should be processed immediately after initialization of the [Skeleton3D](class_skeleton3d.md).

----

|void| **_skeleton_changed**(old_skeleton\: [Skeleton3D](class_skeleton3d.md), new_skeleton\: [Skeleton3D](class_skeleton3d.md)) |virtual| [🔗](class_skeletonmodifier3d.md)

Called when the skeleton is changed.

----

|void| **_validate_bone_names**() |virtual| [🔗](class_skeletonmodifier3d.md)

Called when bone names and indices need to be validated, such as when entering the scene tree or changing skeleton.

----

[Skeleton3D](class_skeleton3d.md) **get_skeleton**() |const| [🔗](class_skeletonmodifier3d.md)

Returns the parent [Skeleton3D](class_skeleton3d.md) node if it exists. Otherwise, returns `null`.
