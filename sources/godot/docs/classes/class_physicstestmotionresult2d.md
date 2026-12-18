---
title: "PhysicsTestMotionResult2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicstestmotionresult2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicstestmotionresult2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicstestmotionresult2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c553489b782172415019cda5e1ef4693aeddae94d863f78e1b1539e00bdbd29
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsTestMotionResult2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Describes the motion and collision result from [PhysicsServer2D.body_test_motion()](class_physicsserver2d.md).

## Description

Describes the motion and collision result from [PhysicsServer2D.body_test_motion()](class_physicsserver2d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Methods

| [Object](class_object.md) | [get_collider](class_physicstestmotionresult2d.md)() \|const\| |
| --- | --- |
| [int](class_int.md) | [get_collider_id](class_physicstestmotionresult2d.md)() \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_physicstestmotionresult2d.md)() \|const\| |
| [int](class_int.md) | [get_collider_shape](class_physicstestmotionresult2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_collider_velocity](class_physicstestmotionresult2d.md)() \|const\| |
| [float](class_float.md) | [get_collision_depth](class_physicstestmotionresult2d.md)() \|const\| |
| [int](class_int.md) | [get_collision_local_shape](class_physicstestmotionresult2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_collision_normal](class_physicstestmotionresult2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_collision_point](class_physicstestmotionresult2d.md)() \|const\| |
| [float](class_float.md) | [get_collision_safe_fraction](class_physicstestmotionresult2d.md)() \|const\| |
| [float](class_float.md) | [get_collision_unsafe_fraction](class_physicstestmotionresult2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_remainder](class_physicstestmotionresult2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_travel](class_physicstestmotionresult2d.md)() \|const\| |

----

## Method Descriptions

[Object](class_object.md) **get_collider**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the colliding body's attached [Object](class_object.md), if a collision occurred.

----

[int](class_int.md) **get_collider_id**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the unique instance ID of the colliding body's attached [Object](class_object.md), if a collision occurred. See [Object.get_instance_id()](class_object.md).

----

[RID](class_rid.md) **get_collider_rid**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the colliding body's [RID](class_rid.md) used by the [PhysicsServer2D](class_physicsserver2d.md), if a collision occurred.

----

[int](class_int.md) **get_collider_shape**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the colliding body's shape index, if a collision occurred. See [CollisionObject2D](class_collisionobject2d.md).

----

[Vector2](class_vector2.md) **get_collider_velocity**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the colliding body's velocity, if a collision occurred.

----

[float](class_float.md) **get_collision_depth**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the length of overlap along the collision normal, if a collision occurred.

----

[int](class_int.md) **get_collision_local_shape**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the moving object's colliding shape, if a collision occurred.

----

[Vector2](class_vector2.md) **get_collision_normal**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the colliding body's shape's normal at the point of collision, if a collision occurred.

----

[Vector2](class_vector2.md) **get_collision_point**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the point of collision in global coordinates, if a collision occurred.

----

[float](class_float.md) **get_collision_safe_fraction**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the maximum fraction of the motion that can occur without a collision, between `0` and `1`.

----

[float](class_float.md) **get_collision_unsafe_fraction**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the minimum fraction of the motion needed to collide, if a collision occurred, between `0` and `1`.

----

[Vector2](class_vector2.md) **get_remainder**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the moving object's remaining movement vector.

----

[Vector2](class_vector2.md) **get_travel**() |const| [🔗](class_physicstestmotionresult2d.md)

Returns the moving object's travel before collision.
