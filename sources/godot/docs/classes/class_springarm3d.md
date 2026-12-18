---
title: "SpringArm3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_springarm3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_springarm3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_springarm3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f8bdb28e084130ad9144d3a0ff071a8edbf1a46c6daa59dbc89eee631ebb0d0f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpringArm3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 3D raycast that dynamically moves its children near the collision point.

## Description

**SpringArm3D** casts a ray or a shape along its Z axis and moves all its direct children to the collision point, with an optional margin. This is useful for 3rd person cameras that move closer to the player when inside a tight space (you may need to exclude the player's collider from the **SpringArm3D**'s collision check).

## Tutorials

- [Third-person camera with spring arm](../tutorials/3d/spring_arm.md)

## Properties

| [int](class_int.md) | [collision_mask](class_springarm3d.md) | `1` |
| --- | --- | --- |
| [float](class_float.md) | [margin](class_springarm3d.md) | `0.01` |
| [Shape3D](class_shape3d.md) | [shape](class_springarm3d.md) |  |
| [float](class_float.md) | [spring_length](class_springarm3d.md) | `1.0` |

## Methods

| \|void\| | [add_excluded_object](class_springarm3d.md)(RID\: [RID](class_rid.md)) |
| --- | --- |
| \|void\| | [clear_excluded_objects](class_springarm3d.md)() |
| [float](class_float.md) | [get_hit_length](class_springarm3d.md)() |
| [bool](class_bool.md) | [remove_excluded_object](class_springarm3d.md)(RID\: [RID](class_rid.md)) |

----

## Property Descriptions

[int](class_int.md) **collision_mask** = `1` [🔗](class_springarm3d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The layers against which the collision check will be done. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[float](class_float.md) **margin** = `0.01` [🔗](class_springarm3d.md)

- |void| **set_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_margin**()

When the collision check is made, a candidate length for the SpringArm3D is given.

The margin is then subtracted to this length and the translation is applied to the child objects of the SpringArm3D.

This margin is useful for when the SpringArm3D has a [Camera3D](class_camera3d.md) as a child node: without the margin, the [Camera3D](class_camera3d.md) would be placed on the exact point of collision, while with the margin the [Camera3D](class_camera3d.md) would be placed close to the point of collision.

----

[Shape3D](class_shape3d.md) **shape** [🔗](class_springarm3d.md)

- |void| **set_shape**(value\: [Shape3D](class_shape3d.md))
- [Shape3D](class_shape3d.md) **get_shape**()

The [Shape3D](class_shape3d.md) to use for the SpringArm3D.

When the shape is set, the SpringArm3D will cast the [Shape3D](class_shape3d.md) on its z axis instead of performing a ray cast.

----

[float](class_float.md) **spring_length** = `1.0` [🔗](class_springarm3d.md)

- |void| **set_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_length**()

The maximum extent of the SpringArm3D. This is used as a length for both the ray and the shape cast used internally to calculate the desired position of the SpringArm3D's child nodes.

To know more about how to perform a shape cast or a ray cast, please consult the [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md) documentation.

----

## Method Descriptions

|void| **add_excluded_object**(RID\: [RID](class_rid.md)) [🔗](class_springarm3d.md)

Adds the [PhysicsBody3D](class_physicsbody3d.md) object with the given [RID](class_rid.md) to the list of [PhysicsBody3D](class_physicsbody3d.md) objects excluded from the collision check.

----

|void| **clear_excluded_objects**() [🔗](class_springarm3d.md)

Clears the list of [PhysicsBody3D](class_physicsbody3d.md) objects excluded from the collision check.

----

[float](class_float.md) **get_hit_length**() [🔗](class_springarm3d.md)

Returns the spring arm's current length.

----

[bool](class_bool.md) **remove_excluded_object**(RID\: [RID](class_rid.md)) [🔗](class_springarm3d.md)

Removes the given [RID](class_rid.md) from the list of [PhysicsBody3D](class_physicsbody3d.md) objects excluded from the collision check.
