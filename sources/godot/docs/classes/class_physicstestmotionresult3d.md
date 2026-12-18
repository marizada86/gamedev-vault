---
title: "PhysicsTestMotionResult3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicstestmotionresult3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicstestmotionresult3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicstestmotionresult3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24b882dbc0abcb4835d7ea47f5d08e17c9d3f1b8bdcbc4901277dbd9316b9657
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsTestMotionResult3D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Describes the motion and collision result from [PhysicsServer3D.body_test_motion()](class_physicsserver3d.md).

## Description

Describes the motion and collision result from [PhysicsServer3D.body_test_motion()](class_physicsserver3d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Methods

| [Object](class_object.md) | [get_collider](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_collider_id](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_collider_shape](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_collider_velocity](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_collision_count](class_physicstestmotionresult3d.md)() \|const\| |
| [float](class_float.md) | [get_collision_depth](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_collision_local_shape](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_collision_normal](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [Vector3](class_vector3.md) | [get_collision_point](class_physicstestmotionresult3d.md)(collision_index\: [int](class_int.md) = 0) \|const\| |
| [float](class_float.md) | [get_collision_safe_fraction](class_physicstestmotionresult3d.md)() \|const\| |
| [float](class_float.md) | [get_collision_unsafe_fraction](class_physicstestmotionresult3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_remainder](class_physicstestmotionresult3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_travel](class_physicstestmotionresult3d.md)() \|const\| |

----

## Method Descriptions

[Object](class_object.md) **get_collider**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the colliding body's attached [Object](class_object.md) given a collision index (the deepest collision by default), if a collision occurred.

----

[int](class_int.md) **get_collider_id**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the unique instance ID of the colliding body's attached [Object](class_object.md) given a collision index (the deepest collision by default), if a collision occurred. See [Object.get_instance_id()](class_object.md).

----

[RID](class_rid.md) **get_collider_rid**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the colliding body's [RID](class_rid.md) used by the [PhysicsServer3D](class_physicsserver3d.md) given a collision index (the deepest collision by default), if a collision occurred.

----

[int](class_int.md) **get_collider_shape**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the colliding body's shape index given a collision index (the deepest collision by default), if a collision occurred. See [CollisionObject3D](class_collisionobject3d.md).

----

[Vector3](class_vector3.md) **get_collider_velocity**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the colliding body's velocity given a collision index (the deepest collision by default), if a collision occurred.

----

[int](class_int.md) **get_collision_count**() |const| [🔗](class_physicstestmotionresult3d.md)

Returns the number of detected collisions.

----

[float](class_float.md) **get_collision_depth**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the length of overlap along the collision normal given a collision index (the deepest collision by default), if a collision occurred.

----

[int](class_int.md) **get_collision_local_shape**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the moving object's colliding shape given a collision index (the deepest collision by default), if a collision occurred.

----

[Vector3](class_vector3.md) **get_collision_normal**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the colliding body's shape's normal at the point of collision given a collision index (the deepest collision by default), if a collision occurred.

----

[Vector3](class_vector3.md) **get_collision_point**(collision_index\: [int](class_int.md) = 0) |const| [🔗](class_physicstestmotionresult3d.md)

Returns the point of collision in global coordinates given a collision index (the deepest collision by default), if a collision occurred.

----

[float](class_float.md) **get_collision_safe_fraction**() |const| [🔗](class_physicstestmotionresult3d.md)

Returns the maximum fraction of the motion that can occur without a collision, between `0` and `1`.

----

[float](class_float.md) **get_collision_unsafe_fraction**() |const| [🔗](class_physicstestmotionresult3d.md)

Returns the minimum fraction of the motion needed to collide, if a collision occurred, between `0` and `1`.

----

[Vector3](class_vector3.md) **get_remainder**() |const| [🔗](class_physicstestmotionresult3d.md)

Returns the moving object's remaining movement vector.

----

[Vector3](class_vector3.md) **get_travel**() |const| [🔗](class_physicstestmotionresult3d.md)

Returns the moving object's travel before collision.
