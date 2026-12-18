---
title: "PhysicalBone2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicalbone2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicalbone2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicalbone2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63adf6a921f04f033f69175104253b0654a62164b4157dbe9462ebbc358184dd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicalBone2D

**Inherits:** [RigidBody2D](class_rigidbody2d.md) **<** [PhysicsBody2D](class_physicsbody2d.md) **<** [CollisionObject2D](class_collisionobject2d.md) **<** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A [RigidBody2D](class_rigidbody2d.md)-derived node used to make [Bone2D](class_bone2d.md)s in a [Skeleton2D](class_skeleton2d.md) react to physics.

## Description

The **PhysicalBone2D** node is a [RigidBody2D](class_rigidbody2d.md)-based node that can be used to make [Bone2D](class_bone2d.md)s in a [Skeleton2D](class_skeleton2d.md) react to physics.

**Note:** To make the [Bone2D](class_bone2d.md)s visually follow the **PhysicalBone2D** node, use a [SkeletonModification2DPhysicalBones](class_skeletonmodification2dphysicalbones.md) modification on the [Skeleton2D](class_skeleton2d.md) parent.

**Note:** The **PhysicalBone2D** node does not automatically create a [Joint2D](class_joint2d.md) node to keep **PhysicalBone2D** nodes together. They must be created manually. For most cases, you want to use a [PinJoint2D](class_pinjoint2d.md) node. The **PhysicalBone2D** node will automatically configure the [Joint2D](class_joint2d.md) node once it's been added as a child node.

## Properties

| [bool](class_bool.md) | [auto_configure_joint](class_physicalbone2d.md) | `true` |
| --- | --- | --- |
| [int](class_int.md) | [bone2d_index](class_physicalbone2d.md) | `-1` |
| [NodePath](class_nodepath.md) | [bone2d_nodepath](class_physicalbone2d.md) | `NodePath("")` |
| [bool](class_bool.md) | [follow_bone_when_simulating](class_physicalbone2d.md) | `false` |
| [bool](class_bool.md) | [simulate_physics](class_physicalbone2d.md) | `false` |

## Methods

| [Joint2D](class_joint2d.md) | [get_joint](class_physicalbone2d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_simulating_physics](class_physicalbone2d.md)() \|const\| |

----

## Property Descriptions

[bool](class_bool.md) **auto_configure_joint** = `true` [🔗](class_physicalbone2d.md)

- |void| **set_auto_configure_joint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_auto_configure_joint**()

If `true`, the **PhysicalBone2D** will automatically configure the first [Joint2D](class_joint2d.md) child node. The automatic configuration is limited to setting up the node properties and positioning the [Joint2D](class_joint2d.md).

----

[int](class_int.md) **bone2d_index** = `-1` [🔗](class_physicalbone2d.md)

- |void| **set_bone2d_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_bone2d_index**()

The index of the [Bone2D](class_bone2d.md) that this **PhysicalBone2D** should simulate.

----

[NodePath](class_nodepath.md) **bone2d_nodepath** = `NodePath("")` [🔗](class_physicalbone2d.md)

- |void| **set_bone2d_nodepath**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_bone2d_nodepath**()

The [NodePath](class_nodepath.md) to the [Bone2D](class_bone2d.md) that this **PhysicalBone2D** should simulate.

----

[bool](class_bool.md) **follow_bone_when_simulating** = `false` [🔗](class_physicalbone2d.md)

- |void| **set_follow_bone_when_simulating**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_follow_bone_when_simulating**()

If `true`, the **PhysicalBone2D** will keep the transform of the bone it is bound to when simulating physics.

----

[bool](class_bool.md) **simulate_physics** = `false` [🔗](class_physicalbone2d.md)

- |void| **set_simulate_physics**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_simulate_physics**()

If `true`, the **PhysicalBone2D** will start simulating using physics. If `false`, the **PhysicalBone2D** will follow the transform of the [Bone2D](class_bone2d.md) node.

**Note:** To have the [Bone2D](class_bone2d.md)s visually follow the **PhysicalBone2D**, use a [SkeletonModification2DPhysicalBones](class_skeletonmodification2dphysicalbones.md) modification on the [Skeleton2D](class_skeleton2d.md) node with the [Bone2D](class_bone2d.md) nodes.

----

## Method Descriptions

[Joint2D](class_joint2d.md) **get_joint**() |const| [🔗](class_physicalbone2d.md)

Returns the first [Joint2D](class_joint2d.md) child node, if one exists. This is mainly a helper function to make it easier to get the [Joint2D](class_joint2d.md) that the **PhysicalBone2D** is autoconfiguring.

----

[bool](class_bool.md) **is_simulating_physics**() |const| [🔗](class_physicalbone2d.md)

Returns a boolean that indicates whether the **PhysicalBone2D** is running and simulating using the Godot 2D physics engine. When `true`, the PhysicalBone2D node is using physics.
