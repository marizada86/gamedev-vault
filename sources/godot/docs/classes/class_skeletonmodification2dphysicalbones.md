---
title: "SkeletonModification2DPhysicalBones"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonmodification2dphysicalbones.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonmodification2dphysicalbones.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonmodification2dphysicalbones.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 20b831b5288d62da65d3576f8780d9c25581f5c3dc27012fe0030fb7ed1488dc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonModification2DPhysicalBones

**Experimental:** Physical bones may be changed in the future to perform the position update of [Bone2D](class_bone2d.md) on their own, without needing this resource.

**Inherits:** [SkeletonModification2D](class_skeletonmodification2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A modification that applies the transforms of [PhysicalBone2D](class_physicalbone2d.md) nodes to [Bone2D](class_bone2d.md) nodes.

## Description

This modification takes the transforms of [PhysicalBone2D](class_physicalbone2d.md) nodes and applies them to [Bone2D](class_bone2d.md) nodes. This allows the [Bone2D](class_bone2d.md) nodes to react to physics thanks to the linked [PhysicalBone2D](class_physicalbone2d.md) nodes.

## Properties

| [int](class_int.md) | [physical_bone_chain_length](class_skeletonmodification2dphysicalbones.md) | `0` |
| --- | --- | --- |

## Methods

| \|void\| | [fetch_physical_bones](class_skeletonmodification2dphysicalbones.md)() |
| --- | --- |
| [NodePath](class_nodepath.md) | [get_physical_bone_node](class_skeletonmodification2dphysicalbones.md)(joint_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [set_physical_bone_node](class_skeletonmodification2dphysicalbones.md)(joint_idx\: [int](class_int.md), physicalbone2d_node\: [NodePath](class_nodepath.md)) |
| \|void\| | [start_simulation](class_skeletonmodification2dphysicalbones.md)(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) |
| \|void\| | [stop_simulation](class_skeletonmodification2dphysicalbones.md)(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) |

----

## Property Descriptions

[int](class_int.md) **physical_bone_chain_length** = `0` [🔗](class_skeletonmodification2dphysicalbones.md)

- |void| **set_physical_bone_chain_length**(value\: [int](class_int.md))
- [int](class_int.md) **get_physical_bone_chain_length**()

The number of [PhysicalBone2D](class_physicalbone2d.md) nodes linked in this modification.

----

## Method Descriptions

|void| **fetch_physical_bones**() [🔗](class_skeletonmodification2dphysicalbones.md)

Empties the list of [PhysicalBone2D](class_physicalbone2d.md) nodes and populates it with all [PhysicalBone2D](class_physicalbone2d.md) nodes that are children of the [Skeleton2D](class_skeleton2d.md).

----

[NodePath](class_nodepath.md) **get_physical_bone_node**(joint_idx\: [int](class_int.md)) |const| [🔗](class_skeletonmodification2dphysicalbones.md)

Returns the [PhysicalBone2D](class_physicalbone2d.md) node at `joint_idx`.

----

|void| **set_physical_bone_node**(joint_idx\: [int](class_int.md), physicalbone2d_node\: [NodePath](class_nodepath.md)) [🔗](class_skeletonmodification2dphysicalbones.md)

Sets the [PhysicalBone2D](class_physicalbone2d.md) node at `joint_idx`.

**Note:** This is just the index used for this modification, not the bone index used in the [Skeleton2D](class_skeleton2d.md).

----

|void| **start_simulation**(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) [🔗](class_skeletonmodification2dphysicalbones.md)

Tell the [PhysicalBone2D](class_physicalbone2d.md) nodes to start simulating and interacting with the physics world.

Optionally, an array of bone names can be passed to this function, and that will cause only [PhysicalBone2D](class_physicalbone2d.md) nodes with those names to start simulating.

----

|void| **stop_simulation**(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) [🔗](class_skeletonmodification2dphysicalbones.md)

Tell the [PhysicalBone2D](class_physicalbone2d.md) nodes to stop simulating and interacting with the physics world.

Optionally, an array of bone names can be passed to this function, and that will cause only [PhysicalBone2D](class_physicalbone2d.md) nodes with those names to stop simulating.
