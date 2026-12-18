---
title: "Skeleton2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeleton2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeleton2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeleton2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ffdba59caf123d439fe330b6e51c403f0458cfaeb7b249cee23be19c9d749cc4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Skeleton2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

The parent of a hierarchy of [Bone2D](class_bone2d.md)s, used to create a 2D skeletal animation.

## Description

**Skeleton2D** parents a hierarchy of [Bone2D](class_bone2d.md) nodes. It holds a reference to each [Bone2D](class_bone2d.md)'s rest pose and acts as a single point of access to its bones.

To set up different types of inverse kinematics for the given Skeleton2D, a [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) should be created. The inverse kinematics be applied by increasing [SkeletonModificationStack2D.modification_count](class_skeletonmodificationstack2d.md) and creating the desired number of modifications.

## Tutorials

- [2D skeletons](../tutorials/animation/2d_skeletons.md)

## Methods

| \|void\| | [execute_modifications](class_skeleton2d.md)(delta\: [float](class_float.md), execution_mode\: [int](class_int.md)) |
| --- | --- |
| [Bone2D](class_bone2d.md) | [get_bone](class_skeleton2d.md)(idx\: [int](class_int.md)) |
| [int](class_int.md) | [get_bone_count](class_skeleton2d.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_bone_local_pose_override](class_skeleton2d.md)(bone_idx\: [int](class_int.md)) |
| [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) | [get_modification_stack](class_skeleton2d.md)() \|const\| |
| [RID](class_rid.md) | [get_skeleton](class_skeleton2d.md)() \|const\| |
| \|void\| | [set_bone_local_pose_override](class_skeleton2d.md)(bone_idx\: [int](class_int.md), override_pose\: [Transform2D](class_transform2d.md), strength\: [float](class_float.md), persistent\: [bool](class_bool.md)) |
| \|void\| | [set_modification_stack](class_skeleton2d.md)(modification_stack\: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md)) |

----

## Signals

**bone_setup_changed**() [🔗](class_skeleton2d.md)

Emitted when the [Bone2D](class_bone2d.md) setup attached to this skeletons changes. This is primarily used internally within the skeleton.

----

## Method Descriptions

|void| **execute_modifications**(delta\: [float](class_float.md), execution_mode\: [int](class_int.md)) [🔗](class_skeleton2d.md)

Executes all the modifications on the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md), if the Skeleton2D has one assigned.

----

[Bone2D](class_bone2d.md) **get_bone**(idx\: [int](class_int.md)) [🔗](class_skeleton2d.md)

Returns a [Bone2D](class_bone2d.md) from the node hierarchy parented by Skeleton2D. The object to return is identified by the parameter `idx`. Bones are indexed by descending the node hierarchy from top to bottom, adding the children of each branch before moving to the next sibling.

----

[int](class_int.md) **get_bone_count**() |const| [🔗](class_skeleton2d.md)

Returns the number of [Bone2D](class_bone2d.md) nodes in the node hierarchy parented by Skeleton2D.

----

[Transform2D](class_transform2d.md) **get_bone_local_pose_override**(bone_idx\: [int](class_int.md)) [🔗](class_skeleton2d.md)

Returns the local pose override transform for `bone_idx`.

----

[SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) **get_modification_stack**() |const| [🔗](class_skeleton2d.md)

Returns the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) attached to this skeleton, if one exists.

----

[RID](class_rid.md) **get_skeleton**() |const| [🔗](class_skeleton2d.md)

Returns the [RID](class_rid.md) of a Skeleton2D instance.

----

|void| **set_bone_local_pose_override**(bone_idx\: [int](class_int.md), override_pose\: [Transform2D](class_transform2d.md), strength\: [float](class_float.md), persistent\: [bool](class_bool.md)) [🔗](class_skeleton2d.md)

Sets the local pose transform, `override_pose`, for the bone at `bone_idx`.

`strength` is the interpolation strength that will be used when applying the pose, and `persistent` determines if the applied pose will remain.

**Note:** The pose transform needs to be a local transform relative to the [Bone2D](class_bone2d.md) node at `bone_idx`!

----

|void| **set_modification_stack**(modification_stack\: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md)) [🔗](class_skeleton2d.md)

Sets the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md) attached to this skeleton.
