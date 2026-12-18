---
title: "SkeletonModification2DFABRIK"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2dfabrik.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2dfabrik.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2dfabrik.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4bd33503e2b414da99938c64a49a3b8c34ffc73c9faba37eda546bd700572840
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DFABRIK

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that uses FABRIK to manipulate a series of [Bone2D](class_bone2d.md) nodes to reach a target.

## Description

This [SkeletonModification2D](class_skeletonmodification2d.md) uses an algorithm called Forward And Backward Reaching Inverse Kinematics, or FABRIK, to rotate a bone chain so that it reaches a target.

FABRIK works by knowing the positions and lengths of a series of bones, typically called a "bone chain". It first starts by running a forward pass, which places the final bone at the target's position. Then all other bones are moved towards the tip bone, so they stay at the defined bone length away. Then a backwards pass is performed, where the root/first bone in the FABRIK chain is placed back at the origin. Then all other bones are moved so they stay at the defined bone length away. This positions the bone chain so that it reaches the target when possible, but all of the bones stay the correct length away from each other.

Because of how FABRIK works, it often gives more natural results than those seen in [SkeletonModification2DCCDIK](class_skeletonmodification2dccdik.md).

**Note:** The FABRIK modifier has `fabrik_joints`, which are the data objects that hold the data for each joint in the FABRIK chain. This is different from [Bone2D](class_bone2d.md) nodes! FABRIK joints hold the data needed for each [Bone2D](class_bone2d.md) in the bone chain used by FABRIK.

To help control how the FABRIK joints move, a magnet vector can be passed, which can nudge the bones in a certain direction prior to solving, giving a level of control over the final result.

## Properties

| [int](class_int.md) | [fabrik_data_chain_length](class_skeletonmodification2dfabrik.md) | `0` |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [target_nodepath](class_skeletonmodification2dfabrik.md) | `NodePath("")` |

## Methods

| [NodePath](class_nodepath.md) | [get_fabrik_joint_bone2d_node](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_fabrik_joint_bone_index](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_fabrik_joint_magnet_position](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_fabrik_joint_use_target_rotation](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_fabrik_joint_bone2d_node](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md), bone2d_nodepath\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_fabrik_joint_bone_index](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md), bone_idx\: [int](class_int.md)) |
| \|void\| | [set_fabrik_joint_magnet_position](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md), magnet_position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_fabrik_joint_use_target_rotation](class_skeletonmodification2dfabrik.md)(joint_idx\: [int](class_int.md), use_target_rotation\: [bool](class_bool.md)) |

----

## Property Descriptions

[int](class_int.md) **fabrik_data_chain_length** = `0` [🔗](class_skeletonmodification2dfabrik.md)

- |void| **set_fabrik_data_chain_length**(value\: [int](class_int.md))
- [int](class_int.md) **get_fabrik_data_chain_length**()

The number of FABRIK joints in the FABRIK modification.

----

[NodePath](class_nodepath.md) **target_nodepath** = `NodePath("")` [🔗](class_skeletonmodification2dfabrik.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

The NodePath to the node that is the target for the FABRIK modification. This node is what the FABRIK chain will attempt to rotate the bone chain to.

----

## Method Descriptions

[NodePath](class_nodepath.md) **get_fabrik_joint_bone2d_node**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dfabrik.md)

Returns the [Bone2D](class_bone2d.md) node assigned to the FABRIK joint at `joint_idx`.

----

[int](class_int.md) **get_fabrik_joint_bone_index**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dfabrik.md)

Returns the index of the [Bone2D](class_bone2d.md) node assigned to the FABRIK joint at `joint_idx`.

----

[Vector2](class_vector2.md) **get_fabrik_joint_magnet_position**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dfabrik.md)

Returns the magnet position vector for the joint at `joint_idx`.

----

[bool](class_bool.md) **get_fabrik_joint_use_target_rotation**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dfabrik.md)

Returns whether the joint is using the target's rotation rather than allowing FABRIK to rotate the joint. This option only applies to the tip/final joint in the chain.

----

|void| **set_fabrik_joint_bone2d_node**(joint_idx\: [int](class_int.md), bone2d_nodepath\: [NodePath](class_nodepath.md)) [🔗](class_skeletonmodification2dfabrik.md)

Sets the [Bone2D](class_bone2d.md) node assigned to the FABRIK joint at `joint_idx`.

----

|void| **set_fabrik_joint_bone_index**(joint_idx\: [int](class_int.md), bone_idx\: [int](class_int.md)) [🔗](class_skeletonmodification2dfabrik.md)

Sets the bone index, `bone_idx`, of the FABRIK joint at `joint_idx`. When possible, this will also update the `bone2d_node` of the FABRIK joint based on data provided by the linked skeleton.

----

|void| **set_fabrik_joint_magnet_position**(joint_idx\: [int](class_int.md), magnet_position\: [Vector2](class_vector2.md)) [🔗](class_skeletonmodification2dfabrik.md)

Sets the magnet position vector for the joint at `joint_idx`.

----

|void| **set_fabrik_joint_use_target_rotation**(joint_idx\: [int](class_int.md), use_target_rotation\: [bool](class_bool.md)) [🔗](class_skeletonmodification2dfabrik.md)

Sets whether the joint at `joint_idx` will use the target node's rotation rather than letting FABRIK rotate the node.

**Note:** This option only works for the tip/final joint in the chain. For all other nodes, this option will be ignored.
