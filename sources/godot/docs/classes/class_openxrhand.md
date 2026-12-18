---
title: "OpenXRHand"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrhand.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrhand.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrhand.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 321ca27225335a213b6d45bc34b34a1afcb189db533fc9204843a8d4fa3ee216
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRHand

**Deprecated:** Use [XRHandModifier3D](class_xrhandmodifier3d.md) instead.

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node supporting hand and finger tracking in OpenXR.

## Description

This node enables OpenXR's hand tracking functionality. The node should be a child node of an [XROrigin3D](class_xrorigin3d.md) node, tracking will update its position to the player's tracked hand Palm joint location (the center of the middle finger's metacarpal bone). This node also updates the skeleton of a properly skinned hand or avatar model.

If the skeleton is a hand (one of the hand bones is the root node of the skeleton), then the skeleton will be placed relative to the hand palm location and the hand mesh and skeleton should be children of the OpenXRHand node.

If the hand bones are part of a full skeleton, then the root of the hand will keep its location with the assumption that IK is used to position the hand and arm.

By default the skeleton hand bones are repositioned to match the size of the tracked hand. To preserve the modeled bone sizes change [bone_update](class_openxrhand.md) to apply rotation only.

## Properties

| [BoneUpdate](class_openxrhand.md) | [bone_update](class_openxrhand.md) | `0` |
| --- | --- | --- |
| [Hands](class_openxrhand.md) | [hand](class_openxrhand.md) | `0` |
| [NodePath](class_nodepath.md) | [hand_skeleton](class_openxrhand.md) | `NodePath("")` |
| [MotionRange](class_openxrhand.md) | [motion_range](class_openxrhand.md) | `0` |
| [SkeletonRig](class_openxrhand.md) | [skeleton_rig](class_openxrhand.md) | `0` |

----

## Enumerations

enum **Hands**: [🔗](class_openxrhand.md)

[Hands](class_openxrhand.md) **HAND_LEFT** = `0`

Tracking the player's left hand.

[Hands](class_openxrhand.md) **HAND_RIGHT** = `1`

Tracking the player's right hand.

[Hands](class_openxrhand.md) **HAND_MAX** = `2`

Maximum supported hands.

----

enum **MotionRange**: [🔗](class_openxrhand.md)

[MotionRange](class_openxrhand.md) **MOTION_RANGE_UNOBSTRUCTED** = `0`

When player grips, hand skeleton will form a full fist.

[MotionRange](class_openxrhand.md) **MOTION_RANGE_CONFORM_TO_CONTROLLER** = `1`

When player grips, hand skeleton conforms to the controller the player is holding.

[MotionRange](class_openxrhand.md) **MOTION_RANGE_MAX** = `2`

Maximum supported motion ranges.

----

enum **SkeletonRig**: [🔗](class_openxrhand.md)

[SkeletonRig](class_openxrhand.md) **SKELETON_RIG_OPENXR** = `0`

An OpenXR compliant skeleton.

[SkeletonRig](class_openxrhand.md) **SKELETON_RIG_HUMANOID** = `1`

A [SkeletonProfileHumanoid](class_skeletonprofilehumanoid.md) compliant skeleton.

[SkeletonRig](class_openxrhand.md) **SKELETON_RIG_MAX** = `2`

Maximum supported hands.

----

enum **BoneUpdate**: [🔗](class_openxrhand.md)

[BoneUpdate](class_openxrhand.md) **BONE_UPDATE_FULL** = `0`

The skeletons bones are fully updated (both position and rotation) to match the tracked bones.

[BoneUpdate](class_openxrhand.md) **BONE_UPDATE_ROTATION_ONLY** = `1`

The skeletons bones are only rotated to align with the tracked bones, preserving bone length.

[BoneUpdate](class_openxrhand.md) **BONE_UPDATE_MAX** = `2`

Maximum supported bone update mode.

----

## Property Descriptions

[BoneUpdate](class_openxrhand.md) **bone_update** = `0` [🔗](class_openxrhand.md)

- |void| **set_bone_update**(value\: [BoneUpdate](class_openxrhand.md))
- [BoneUpdate](class_openxrhand.md) **get_bone_update**()

Specify the type of updates to perform on the bone.

----

[Hands](class_openxrhand.md) **hand** = `0` [🔗](class_openxrhand.md)

- |void| **set_hand**(value\: [Hands](class_openxrhand.md))
- [Hands](class_openxrhand.md) **get_hand**()

Specifies whether this node tracks the left or right hand of the player.

----

[NodePath](class_nodepath.md) **hand_skeleton** = `NodePath("")` [🔗](class_openxrhand.md)

- |void| **set_hand_skeleton**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_hand_skeleton**()

Set a [Skeleton3D](class_skeleton3d.md) node for which the pose positions will be updated.

----

[MotionRange](class_openxrhand.md) **motion_range** = `0` [🔗](class_openxrhand.md)

- |void| **set_motion_range**(value\: [MotionRange](class_openxrhand.md))
- [MotionRange](class_openxrhand.md) **get_motion_range**()

Set the motion range (if supported) limiting the hand motion.

----

[SkeletonRig](class_openxrhand.md) **skeleton_rig** = `0` [🔗](class_openxrhand.md)

- |void| **set_skeleton_rig**(value\: [SkeletonRig](class_openxrhand.md))
- [SkeletonRig](class_openxrhand.md) **get_skeleton_rig**()

Set the type of skeleton rig the [hand_skeleton](class_openxrhand.md) is compliant with.
