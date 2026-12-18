---
title: "SkeletonModification2DTwoBoneIK"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2dtwoboneik.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2dtwoboneik.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2dtwoboneik.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b8a0b45fbfa09613762cfc7bba70b0c719874546546ccc7e0929cac70070979c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DTwoBoneIK

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that rotates two bones using the law of cosines to reach the target.

## Description

This [SkeletonModification2D](class_skeletonmodification2d.md) uses an algorithm typically called TwoBoneIK. This algorithm works by leveraging the law of cosines and the lengths of the bones to figure out what rotation the bones currently have, and what rotation they need to make a complete triangle, where the first bone, the second bone, and the target form the three vertices of the triangle. Because the algorithm works by making a triangle, it can only operate on two bones.

TwoBoneIK is great for arms, legs, and really any joints that can be represented by just two bones that bend to reach a target. This solver is more lightweight than [SkeletonModification2DFABRIK](class_skeletonmodification2dfabrik.md), but gives similar, natural looking results.

## Properties

| [bool](class_bool.md) | [flip_bend_direction](class_skeletonmodification2dtwoboneik.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [target_maximum_distance](class_skeletonmodification2dtwoboneik.md) | `0.0` |
| [float](class_float.md) | [target_minimum_distance](class_skeletonmodification2dtwoboneik.md) | `0.0` |
| [NodePath](class_nodepath.md) | [target_nodepath](class_skeletonmodification2dtwoboneik.md) | `NodePath("")` |

## Methods

| [NodePath](class_nodepath.md) | [get_joint_one_bone2d_node](class_skeletonmodification2dtwoboneik.md)() \|const\| |
| --- | --- |
| [int](class_int.md) | [get_joint_one_bone_idx](class_skeletonmodification2dtwoboneik.md)() \|const\| |
| [NodePath](class_nodepath.md) | [get_joint_two_bone2d_node](class_skeletonmodification2dtwoboneik.md)() \|const\| |
| [int](class_int.md) | [get_joint_two_bone_idx](class_skeletonmodification2dtwoboneik.md)() \|const\| |
| \|void\| | [set_joint_one_bone2d_node](class_skeletonmodification2dtwoboneik.md)(bone2d_node\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_joint_one_bone_idx](class_skeletonmodification2dtwoboneik.md)(bone_idx\: [int](class_int.md)) |
| \|void\| | [set_joint_two_bone2d_node](class_skeletonmodification2dtwoboneik.md)(bone2d_node\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_joint_two_bone_idx](class_skeletonmodification2dtwoboneik.md)(bone_idx\: [int](class_int.md)) |

----

## Property Descriptions

[bool](class_bool.md) **flip_bend_direction** = `false` [🔗](class_skeletonmodification2dtwoboneik.md)

- |void| **set_flip_bend_direction**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flip_bend_direction**()

If `true`, the bones in the modification will bend outward as opposed to inwards when contracting. If `false`, the bones will bend inwards when contracting.

----

[float](class_float.md) **target_maximum_distance** = `0.0` [🔗](class_skeletonmodification2dtwoboneik.md)

- |void| **set_target_maximum_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_target_maximum_distance**()

The maximum distance the target can be at. If the target is farther than this distance, the modification will solve as if it's at this maximum distance. When set to `0`, the modification will solve without distance constraints.

----

[float](class_float.md) **target_minimum_distance** = `0.0` [🔗](class_skeletonmodification2dtwoboneik.md)

- |void| **set_target_minimum_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_target_minimum_distance**()

The minimum distance the target can be at. If the target is closer than this distance, the modification will solve as if it's at this minimum distance. When set to `0`, the modification will solve without distance constraints.

----

[NodePath](class_nodepath.md) **target_nodepath** = `NodePath("")` [🔗](class_skeletonmodification2dtwoboneik.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

The NodePath to the node that is the target for the TwoBoneIK modification. This node is what the modification will use when bending the [Bone2D](class_bone2d.md) nodes.

----

## Method Descriptions

[NodePath](class_nodepath.md) **get_joint_one_bone2d_node**() |const| [🔗](class_skeletonmodification2dtwoboneik.md)

Returns the [Bone2D](class_bone2d.md) node that is being used as the first bone in the TwoBoneIK modification.

----

[int](class_int.md) **get_joint_one_bone_idx**() |const| [🔗](class_skeletonmodification2dtwoboneik.md)

Returns the index of the [Bone2D](class_bone2d.md) node that is being used as the first bone in the TwoBoneIK modification.

----

[NodePath](class_nodepath.md) **get_joint_two_bone2d_node**() |const| [🔗](class_skeletonmodification2dtwoboneik.md)

Returns the [Bone2D](class_bone2d.md) node that is being used as the second bone in the TwoBoneIK modification.

----

[int](class_int.md) **get_joint_two_bone_idx**() |const| [🔗](class_skeletonmodification2dtwoboneik.md)

Returns the index of the [Bone2D](class_bone2d.md) node that is being used as the second bone in the TwoBoneIK modification.

----

|void| **set_joint_one_bone2d_node**(bone2d_node\: [NodePath](class_nodepath.md)) [🔗](class_skeletonmodification2dtwoboneik.md)

Sets the [Bone2D](class_bone2d.md) node that is being used as the first bone in the TwoBoneIK modification.

----

|void| **set_joint_one_bone_idx**(bone_idx\: [int](class_int.md)) [🔗](class_skeletonmodification2dtwoboneik.md)

Sets the index of the [Bone2D](class_bone2d.md) node that is being used as the first bone in the TwoBoneIK modification.

----

|void| **set_joint_two_bone2d_node**(bone2d_node\: [NodePath](class_nodepath.md)) [🔗](class_skeletonmodification2dtwoboneik.md)

Sets the [Bone2D](class_bone2d.md) node that is being used as the second bone in the TwoBoneIK modification.

----

|void| **set_joint_two_bone_idx**(bone_idx\: [int](class_int.md)) [🔗](class_skeletonmodification2dtwoboneik.md)

Sets the index of the [Bone2D](class_bone2d.md) node that is being used as the second bone in the TwoBoneIK modification.
