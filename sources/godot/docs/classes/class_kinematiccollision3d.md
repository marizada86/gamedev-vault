---
title: "KinematicCollision3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_kinematiccollision3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_kinematiccollision3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_kinematiccollision3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 824b5723499cdde8a7347a99698cad936697f3716df24897bfa5b0b7c624e1f1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# KinematicCollision3D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds collision data from the movement of a [PhysicsBody3D](class_physicsbody3d.md).

## Description

Holds collision data from the movement of a [PhysicsBody3D](class_physicsbody3d.md), usually from [PhysicsBody3D.move_and_collide()](class_physicsbody3d.md). When a [PhysicsBody3D](class_physicsbody3d.md) is moved, it stops if it detects a collision with another body. If a collision is detected, a **KinematicCollision3D** object is returned.

The collision data includes the colliding object, the remaining motion, and the collision position. This data can be used to determine a custom response to the collision.

## Methods

| [float](class_float.md) | [get_angle](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0, up_direction\: [Vector3](class_vector3.md) = Vector3(0, 1, 0)) \|const\| |
| --- | --- |
| [Object](class_object.md) | [get_collider](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_collider_id](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Object](class_object.md) | [get_collider_shape](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_collider_shape_index](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_collider_velocity](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_collision_count](class_kinematiccollision3d.md)() \|const\| |
| [float](class_float.md) | [get_depth](class_kinematiccollision3d.md)() \|const\| |
| [Object](class_object.md) | [get_local_shape](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_normal](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_position](class_kinematiccollision3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_remainder](class_kinematiccollision3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_travel](class_kinematiccollision3d.md)() \|const\| |

----

## Method Descriptions

[float](class_float.md) **get_angle**(collision_index\: [int](class_int.md) = 0, up_direction\: [Vector3](class_vector3.md) = Vector3(0, 1, 0)) |const| [🔗](class_kinematiccollision3d.md)

Returns the collision angle according to `up_direction`, which is [Vector3.UP](class_vector3.md) by default. This value is always positive.

----

[Object](class_object.md) **get_collider**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's attached [Object](class_object.md) given a collision index (the deepest collision by default).

----

[int](class_int.md) **get_collider_id**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the unique instance ID of the colliding body's attached [Object](class_object.md) given a collision index (the deepest collision by default). See [Object.get_instance_id()](class_object.md).

----

[RID](class_rid.md) **get_collider_rid**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's [RID](class_rid.md) used by the [PhysicsServer3D](class_physicsserver3d.md) given a collision index (the deepest collision by default).

----

[Object](class_object.md) **get_collider_shape**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's shape given a collision index (the deepest collision by default).

----

[int](class_int.md) **get_collider_shape_index**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's shape index given a collision index (the deepest collision by default). See [CollisionObject3D](class_collisionobject3d.md).

----

[Vector3](class_vector3.md) **get_collider_velocity**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's velocity given a collision index (the deepest collision by default).

----

[int](class_int.md) **get_collision_count**() |const| [🔗](class_kinematiccollision3d.md)

Returns the number of detected collisions.

----

[float](class_float.md) **get_depth**() |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's length of overlap along the collision normal.

----

[Object](class_object.md) **get_local_shape**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the moving object's colliding shape given a collision index (the deepest collision by default).

----

[Vector3](class_vector3.md) **get_normal**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the colliding body's shape's normal at the point of collision given a collision index (the deepest collision by default).

----

[Vector3](class_vector3.md) **get_position**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_kinematiccollision3d.md)

Returns the point of collision in global coordinates given a collision index (the deepest collision by default).

----

[Vector3](class_vector3.md) **get_remainder**() |const| [🔗](class_kinematiccollision3d.md)

Returns the moving object's remaining movement vector.

----

[Vector3](class_vector3.md) **get_travel**() |const| [🔗](class_kinematiccollision3d.md)

Returns the moving object's travel before collision.
