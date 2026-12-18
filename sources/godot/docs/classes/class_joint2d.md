---
title: "Joint2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_joint2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_joint2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_joint2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a3cba9ac802322e361b99885cb37b45d0b02dd102b62111c1b45e1a4e5e46e8d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Joint2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [DampedSpringJoint2D](class_dampedspringjoint2d.md), [GrooveJoint2D](class_groovejoint2d.md), [PinJoint2D](class_pinjoint2d.md)

Abstract base class for all 2D physics joints.

## Description

Abstract base class for all joints in 2D physics. 2D joints bind together two physics bodies ([node_a](class_joint2d.md) and [node_b](class_joint2d.md)) and apply a constraint.

## Properties

| [float](class_float.md) | [bias](class_joint2d.md) | `0.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [disable_collision](class_joint2d.md) | `true` |
| [NodePath](class_nodepath.md) | [node_a](class_joint2d.md) | `NodePath("")` |
| [NodePath](class_nodepath.md) | [node_b](class_joint2d.md) | `NodePath("")` |

## Methods

| [RID](class_rid.md) | [get_rid](class_joint2d.md)() \|const\| |
| --- | --- |

----

## Property Descriptions

[float](class_float.md) **bias** = `0.0` [🔗](class_joint2d.md)

- |void| **set_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_bias**()

When [node_a](class_joint2d.md) and [node_b](class_joint2d.md) move in different directions the [bias](class_joint2d.md) controls how fast the joint pulls them back to their original position. The lower the [bias](class_joint2d.md) the more the two bodies can pull on the joint.

When set to `0`, the default value from [ProjectSettings.physics/2d/solver/default_constraint_bias](class_projectsettings.md) is used.

----

[bool](class_bool.md) **disable_collision** = `true` [🔗](class_joint2d.md)

- |void| **set_exclude_nodes_from_collision**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_exclude_nodes_from_collision**()

If `true`, the two bodies bound together do not collide with each other.

----

[NodePath](class_nodepath.md) **node_a** = `NodePath("")` [🔗](class_joint2d.md)

- |void| **set_node_a**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_node_a**()

Path to the first body (A) attached to the joint. The node must inherit [PhysicsBody2D](class_physicsbody2d.md).

----

[NodePath](class_nodepath.md) **node_b** = `NodePath("")` [🔗](class_joint2d.md)

- |void| **set_node_b**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_node_b**()

Path to the second body (B) attached to the joint. The node must inherit [PhysicsBody2D](class_physicsbody2d.md).

----

## Method Descriptions

[RID](class_rid.md) **get_rid**() |const| [🔗](class_joint2d.md)

Returns the joint's internal [RID](class_rid.md) from the [PhysicsServer2D](class_physicsserver2d.md).
