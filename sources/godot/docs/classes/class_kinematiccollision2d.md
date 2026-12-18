---
title: "KinematicCollision2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_kinematiccollision2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_kinematiccollision2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_kinematiccollision2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 07308384ee594e2dbc2f46bf5e3da6016c7fe32dafb053ed8f6e869c300d5b4f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# KinematicCollision2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds collision data from the movement of a [PhysicsBody2D](class_physicsbody2d.md).

## Description

Holds collision data from the movement of a [PhysicsBody2D](class_physicsbody2d.md), usually from [PhysicsBody2D.move_and_collide()](class_physicsbody2d.md). When a [PhysicsBody2D](class_physicsbody2d.md) is moved, it stops if it detects a collision with another body. If a collision is detected, a **KinematicCollision2D** object is returned.

The collision data includes the colliding object, the remaining motion, and the collision position. This data can be used to determine a custom response to the collision.

## Methods

| [float](class_float.md) | [get_angle](class_kinematiccollision2d.md)(up_direction\: [Vector2](class_vector2.md) = Vector2(0, -1)) \|const\| |
| --- | --- |
| [Object](class_object.md) | [get_collider](class_kinematiccollision2d.md)() \|const\| |
| [int](class_int.md) | [get_collider_id](class_kinematiccollision2d.md)() \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_kinematiccollision2d.md)() \|const\| |
| [Object](class_object.md) | [get_collider_shape](class_kinematiccollision2d.md)() \|const\| |
| [int](class_int.md) | [get_collider_shape_index](class_kinematiccollision2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_collider_velocity](class_kinematiccollision2d.md)() \|const\| |
| [float](class_float.md) | [get_depth](class_kinematiccollision2d.md)() \|const\| |
| [Object](class_object.md) | [get_local_shape](class_kinematiccollision2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_normal](class_kinematiccollision2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_position](class_kinematiccollision2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_remainder](class_kinematiccollision2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_travel](class_kinematiccollision2d.md)() \|const\| |

----

## Method Descriptions

[float](class_float.md) **get_angle**(up_direction\: [Vector2](class_vector2.md) = Vector2(0, -1)) |const| [🔗](class_kinematiccollision2d.md)

Returns the collision angle according to `up_direction`, which is [Vector2.UP](class_vector2.md) by default. This value is always positive.

----

[Object](class_object.md) **get_collider**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's attached [Object](class_object.md).

----

[int](class_int.md) **get_collider_id**() |const| [🔗](class_kinematiccollision2d.md)

Returns the unique instance ID of the colliding body's attached [Object](class_object.md). See [Object.get_instance_id()](class_object.md).

----

[RID](class_rid.md) **get_collider_rid**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's [RID](class_rid.md) used by the [PhysicsServer2D](class_physicsserver2d.md).

----

[Object](class_object.md) **get_collider_shape**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's shape.

----

[int](class_int.md) **get_collider_shape_index**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's shape index. See [CollisionObject2D](class_collisionobject2d.md).

----

[Vector2](class_vector2.md) **get_collider_velocity**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's velocity.

----

[float](class_float.md) **get_depth**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's length of overlap along the collision normal.

----

[Object](class_object.md) **get_local_shape**() |const| [🔗](class_kinematiccollision2d.md)

Returns the moving object's colliding shape.

----

[Vector2](class_vector2.md) **get_normal**() |const| [🔗](class_kinematiccollision2d.md)

Returns the colliding body's shape's normal at the point of collision.

----

[Vector2](class_vector2.md) **get_position**() |const| [🔗](class_kinematiccollision2d.md)

Returns the point of collision in global coordinates.

----

[Vector2](class_vector2.md) **get_remainder**() |const| [🔗](class_kinematiccollision2d.md)

Returns the moving object's remaining movement vector.

----

[Vector2](class_vector2.md) **get_travel**() |const| [🔗](class_kinematiccollision2d.md)

Returns the moving object's travel before collision.
