---
title: "Joint3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_joint3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_joint3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_joint3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 02e048d2bc53db4a89988b51fff20cb631dd020abe96d2b0595473d0df774fa9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Joint3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [ConeTwistJoint3D](class_conetwistjoint3d.md), [Generic6DOFJoint3D](class_generic6dofjoint3d.md), [HingeJoint3D](class_hingejoint3d.md), [PinJoint3D](class_pinjoint3d.md), [SliderJoint3D](class_sliderjoint3d.md)

Abstract base class for all 3D physics joints.

## Description

Abstract base class for all joints in 3D physics. 3D joints bind together two physics bodies ([node_a](class_joint3d.md) and [node_b](class_joint3d.md)) and apply a constraint. If only one body is defined, it is attached to a fixed [StaticBody3D](class_staticbody3d.md) without collision shapes.

## Tutorials

- [3D Truck Town Demo](https://store.godotengine.org/asset/godot-foundation/truck-town-demo/)

## Properties

| [bool](class_bool.md) | [exclude_nodes_from_collision](class_joint3d.md) | `true` |
| --- | --- | --- |
| [NodePath](class_nodepath.md) | [node_a](class_joint3d.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [node_b](class_joint3d.md) | `NodePath("")` |
| [int](class_int.md) | [solver_priority](class_joint3d.md) | `1` |

## Methods

| [RID](class_rid.md) | [get_rid](class_joint3d.md)() \|const\| |
| --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **exclude_nodes_from_collision** = `true` [🔗](class_joint3d.md)

- |void| **set_exclude_nodes_from_collision**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_exclude_nodes_from_collision**()

If `true`, the two bodies bound together do not collide with each other.

----

[NodePath](class_nodepath.md) **node_a** = `NodePath("")` [🔗](class_joint3d.md)

- |void| **set_node_a**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_node_a**()

Path to the first node (A) attached to the joint. The node must inherit [PhysicsBody3D](class_physicsbody3d.md).

If left empty and [node_b](class_joint3d.md) is set, the body is attached to a fixed [StaticBody3D](class_staticbody3d.md) without collision shapes.

----

[NodePath](class_nodepath.md) **node_b** = `NodePath("")` [🔗](class_joint3d.md)

- |void| **set_node_b**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_node_b**()

Path to the second node (B) attached to the joint. The node must inherit [PhysicsBody3D](class_physicsbody3d.md).

If left empty and [node_a](class_joint3d.md) is set, the body is attached to a fixed [StaticBody3D](class_staticbody3d.md) without collision shapes.

----

[int](class_int.md) **solver_priority** = `1` [🔗](class_joint3d.md)

- |void| **set_solver_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_solver_priority**()

The priority specifies how accurately a joint is solved. Generally, higher values improve accuracy. This has very different implementations between Godot Physics and Jolt Physics:

**Godot Physics:** *Values above 1 have a performance impact*. Joint is solved `max(1, solver_priority) * iterations` times. A value of `4` would solve the same joint *4× additional times per physics step*.

**Jolt Physics:** Aside from sorting the joints, there is no performance impact with higher values. Joints with *high* priorities are solved *later*. A value of `4` would solve *after priorities of 0, 1, 2, and 3*. Later joints have the final say between the two bodies they connect.

Negative values are not allowed and will be silently `max(0, solver_priority)` when set.

----

## Method Descriptions

[RID](class_rid.md) **get_rid**() |const| [🔗](class_joint3d.md)

Returns the joint's internal [RID](class_rid.md) from the [PhysicsServer3D](class_physicsserver3d.md).
