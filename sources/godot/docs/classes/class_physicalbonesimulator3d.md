---
title: "PhysicalBoneSimulator3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicalbonesimulator3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicalbonesimulator3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicalbonesimulator3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6d09dcbd394ed258a5c0560ac5a701537af58841508d6fade605a2b2854ca9fa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicalBoneSimulator3D

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node that can be the parent of [PhysicalBone3D](class_physicalbone3d.md) and can apply the simulation results to [Skeleton3D](class_skeleton3d.md).

## Description

Node that can be the parent of [PhysicalBone3D](class_physicalbone3d.md) and can apply the simulation results to [Skeleton3D](class_skeleton3d.md).

## Methods

| [bool](class_bool.md) | [is_simulating_physics](class_physicalbonesimulator3d.md)() \|const\| |
| --- | --- |
| \|void\| | [physical_bones_add_collision_exception](class_physicalbonesimulator3d.md)(exception\: [RID](class_rid.md)) |
| \|void\| | [physical_bones_remove_collision_exception](class_physicalbonesimulator3d.md)(exception\: [RID](class_rid.md)) |
| \|void\| | [physical_bones_start_simulation](class_physicalbonesimulator3d.md)(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) |
| \|void\| | [physical_bones_stop_simulation](class_physicalbonesimulator3d.md)() |

----

## Method Descriptions

[bool](class_bool.md) **is_simulating_physics**() |const| [🔗](class_physicalbonesimulator3d.md)

Returns a boolean that indicates whether the **PhysicalBoneSimulator3D** is running and simulating.

----

|void| **physical_bones_add_collision_exception**(exception\: [RID](class_rid.md)) [🔗](class_physicalbonesimulator3d.md)

Adds a collision exception to the physical bone.

Works just like the [RigidBody3D](class_rigidbody3d.md) node.

----

|void| **physical_bones_remove_collision_exception**(exception\: [RID](class_rid.md)) [🔗](class_physicalbonesimulator3d.md)

Removes a collision exception to the physical bone.

Works just like the [RigidBody3D](class_rigidbody3d.md) node.

----

|void| **physical_bones_start_simulation**(bones\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) [🔗](class_physicalbonesimulator3d.md)

Tells the [PhysicalBone3D](class_physicalbone3d.md) nodes in the Skeleton to start simulating and reacting to the physics world.

Optionally, a list of bone names can be passed-in, allowing only the passed-in bones to be simulated.

----

|void| **physical_bones_stop_simulation**() [🔗](class_physicalbonesimulator3d.md)

Tells the [PhysicalBone3D](class_physicalbone3d.md) nodes in the Skeleton to stop simulating.
