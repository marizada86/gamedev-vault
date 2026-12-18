---
title: "SkeletonModification2DCCDIK"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2dccdik.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2dccdik.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2dccdik.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a0a2706bde8590671316b7c7adf48c965ed9f2f2b8d96c54d83edc9da931cea8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DCCDIK

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that uses CCDIK to manipulate a series of bones to reach a target in 2D.

## Description

This [SkeletonModification2D](class_skeletonmodification2d.md) uses an algorithm called Cyclic Coordinate Descent Inverse Kinematics, or CCDIK, to manipulate a chain of bones in a [Skeleton2D](class_skeleton2d.md) so it reaches a defined target.

CCDIK works by rotating a set of bones, typically called a "bone chain", on a single axis. Each bone is rotated to face the target from the tip (by default), which over a chain of bones allow it to rotate properly to reach the target. Because the bones only rotate on a single axis, CCDIK *can* look more robotic than other IK solvers.

**Note:** The CCDIK modifier has `ccdik_joints`, which are the data objects that hold the data for each joint in the CCDIK chain. This is different from a bone! CCDIK joints hold the data needed for each bone in the bone chain used by CCDIK.

CCDIK also fully supports angle constraints, allowing for more control over how a solution is met.

## Properties

| [int](class_int.md) | [ccdik_data_chain_length](class_skeletonmodification2dccdik.md) | `0` |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [target_nodepath](class_skeletonmodification2dccdik.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [tip_nodepath](class_skeletonmodification2dccdik.md) | `NodePath("")` |

## Methods

| [NodePath](class_nodepath.md) | [get_ccdik_joint_bone2d_node](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_ccdik_joint_bone_index](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_ccdik_joint_constraint_angle_invert](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_ccdik_joint_constraint_angle_max](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_ccdik_joint_constraint_angle_min](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_ccdik_joint_enable_constraint](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_ccdik_joint_rotate_from_joint](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_ccdik_joint_bone2d_node](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), bone2d_nodepath\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_ccdik_joint_bone_index](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), bone_idx\: [int](class_int.md)) |
| \|void\| | [set_ccdik_joint_constraint_angle_invert](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), invert\: [bool](class_bool.md)) |
| \|void\| | [set_ccdik_joint_constraint_angle_max](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), angle_max\: [float](class_float.md)) |
| \|void\| | [set_ccdik_joint_constraint_angle_min](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), angle_min\: [float](class_float.md)) |
| \|void\| | [set_ccdik_joint_enable_constraint](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), enable_constraint\: [bool](class_bool.md)) |
| \|void\| | [set_ccdik_joint_rotate_from_joint](class_skeletonmodification2dccdik.md)(joint_idx\: [int](class_int.md), rotate_from_joint\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **ccdik_data_chain_length** = `0` [🔗](class_skeletonmodification2dccdik.md)

- |void| **set_ccdik_data_chain_length**(value\: [int](class_int.md))
- [int](class_int.md) **get_ccdik_data_chain_length**()

The number of CCDIK joints in the CCDIK modification.

----

[NodePath](class_nodepath.md) **target_nodepath** = `NodePath("")` [🔗](class_skeletonmodification2dccdik.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

The NodePath to the node that is the target for the CCDIK modification. This node is what the CCDIK chain will attempt to rotate the bone chain to.

----

[NodePath](class_nodepath.md) **tip_nodepath** = `NodePath("")` [🔗](class_skeletonmodification2dccdik.md)

- |void| **set_tip_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_tip_node**()

The end position of the CCDIK chain. Typically, this should be a child of a [Bone2D](class_bone2d.md) node attached to the final [Bone2D](class_bone2d.md) in the CCDIK chain.

----

## Method Descriptions

[NodePath](class_nodepath.md) **get_ccdik_joint_bone2d_node**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns the [Bone2D](class_bone2d.md) node assigned to the CCDIK joint at `joint_idx`.

----

[int](class_int.md) **get_ccdik_joint_bone_index**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns the index of the [Bone2D](class_bone2d.md) node assigned to the CCDIK joint at `joint_idx`.

----

[bool](class_bool.md) **get_ccdik_joint_constraint_angle_invert**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns whether the CCDIK joint at `joint_idx` uses an inverted joint constraint. See [set_ccdik_joint_constraint_angle_invert()](class_skeletonmodification2dccdik.md) for details.

----

[float](class_float.md) **get_ccdik_joint_constraint_angle_max**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns the maximum angle constraint for the joint at `joint_idx`.

----

[float](class_float.md) **get_ccdik_joint_constraint_angle_min**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns the minimum angle constraint for the joint at `joint_idx`.

----

[bool](class_bool.md) **get_ccdik_joint_enable_constraint**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns whether angle constraints on the CCDIK joint at `joint_idx` are enabled.

----

[bool](class_bool.md) **get_ccdik_joint_rotate_from_joint**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dccdik.md)

Returns whether the joint at `joint_idx` is set to rotate from the joint, `true`, or to rotate from the tip, `false`. The default is to rotate from the tip.

----

|void| **set_ccdik_joint_bone2d_node**(joint_idx\: [int](class_int.md), bone2d_nodepath\: [NodePath](class_nodepath.md)) [🔗](class_skeletonmodification2dccdik.md)

Sets the [Bone2D](class_bone2d.md) node assigned to the CCDIK joint at `joint_idx`.

----

|void| **set_ccdik_joint_bone_index**(joint_idx\: [int](class_int.md), bone_idx\: [int](class_int.md)) [🔗](class_skeletonmodification2dccdik.md)

Sets the bone index, `bone_idx`, of the CCDIK joint at `joint_idx`. When possible, this will also update the `bone2d_node` of the CCDIK joint based on data provided by the linked skeleton.

----

|void| **set_ccdik_joint_constraint_angle_invert**(joint_idx\: [int](class_int.md), invert\: [bool](class_bool.md)) [🔗](class_skeletonmodification2dccdik.md)

Sets whether the CCDIK joint at `joint_idx` uses an inverted joint constraint.

An inverted joint constraint only constraints the CCDIK joint to the angles *outside of* the inputted minimum and maximum angles. For this reason, it is referred to as an inverted joint constraint, as it constraints the joint to the outside of the inputted values.

----

|void| **set_ccdik_joint_constraint_angle_max**(joint_idx\: [int](class_int.md), angle_max\: [float](class_float.md)) [🔗](class_skeletonmodification2dccdik.md)

Sets the maximum angle constraint for the joint at `joint_idx`.

----

|void| **set_ccdik_joint_constraint_angle_min**(joint_idx\: [int](class_int.md), angle_min\: [float](class_float.md)) [🔗](class_skeletonmodification2dccdik.md)

Sets the minimum angle constraint for the joint at `joint_idx`.

----

|void| **set_ccdik_joint_enable_constraint**(joint_idx\: [int](class_int.md), enable_constraint\: [bool](class_bool.md)) [🔗](class_skeletonmodification2dccdik.md)

Determines whether angle constraints on the CCDIK joint at `joint_idx` are enabled. When `true`, constraints will be enabled and taken into account when solving.

----

|void| **set_ccdik_joint_rotate_from_joint**(joint_idx\: [int](class_int.md), rotate_from_joint\: [bool](class_bool.md)) [🔗](class_skeletonmodification2dccdik.md)

Sets whether the joint at `joint_idx` is set to rotate from the joint, `true`, or to rotate from the tip, `false`.
