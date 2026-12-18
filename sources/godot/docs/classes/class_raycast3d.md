---
title: "RayCast3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_raycast3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_raycast3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_raycast3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c53675460ebd7acfa313c1ab685df5b4adc0f23d646199bfa934ce978abc3ed9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RayCast3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A ray in 3D space, used to find the first collision object it intersects.

## Description

A raycast represents a ray from its origin to its [target_position](class_raycast3d.md) that finds the closest object along its path, if it intersects any.

**RayCast3D** can ignore some objects by adding them to an exception list, by making its detection reporting ignore [Area3D](class_area3d.md)s ([collide_with_areas](class_raycast3d.md)) or [PhysicsBody3D](class_physicsbody3d.md)s ([collide_with_bodies](class_raycast3d.md)), or by configuring physics layers.

**RayCast3D** calculates intersection every physics frame, and it holds the result until the next physics frame. For an immediate raycast, or if you want to configure a **RayCast3D** multiple times within the same physics frame, use [force_raycast_update()](class_raycast3d.md).

To sweep over a region of 3D space, you can approximate the region with multiple **RayCast3D**s or use [ShapeCast3D](class_shapecast3d.md).

## Tutorials

- [Ray-casting](../tutorials/physics/ray-casting.md)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [bool](class_bool.md) | [collide_with_areas](class_raycast3d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [collide_with_bodies](class_raycast3d.md) | `true` |
| [int](class_int.md) | [collision_mask](class_raycast3d.md) | `1` |
| [Color](class_color.md) | [debug_shape_custom_color](class_raycast3d.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [debug_shape_thickness](class_raycast3d.md) | `2` |
| [bool](class_bool.md) | [enabled](class_raycast3d.md) | `true` |
| [bool](class_bool.md) | [exclude_parent](class_raycast3d.md) | `true` |
| [bool](class_bool.md) | [hit_back_faces](class_raycast3d.md) | `true` |
| [bool](class_bool.md) | [hit_from_inside](class_raycast3d.md) | `false` |
| [Vector3](class_vector3.md) | [target_position](class_raycast3d.md) | `Vector3(0, -1, 0)` |

## Methods

| \|void\| | [add_exception](class_raycast3d.md)(node\: [CollisionObject3D](class_collisionobject3d.md)) |
| --- | --- |
| \|void\| | [add_exception_rid](class_raycast3d.md)(rid\: [RID](class_rid.md)) |
| \|void\| | [clear_exceptions](class_raycast3d.md)() |
| \|void\| | [force_raycast_update](class_raycast3d.md)() |
| [Object](class_object.md) | [get_collider](class_raycast3d.md)() \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_raycast3d.md)() \|const\| |
| [int](class_int.md) | [get_collider_shape](class_raycast3d.md)() \|const\| |
| [int](class_int.md) | [get_collision_face_index](class_raycast3d.md)() \|const\| |
| [bool](class_bool.md) | [get_collision_mask_value](class_raycast3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_collision_normal](class_raycast3d.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_collision_point](class_raycast3d.md)() \|const\| |
| [bool](class_bool.md) | [is_colliding](class_raycast3d.md)() \|const\| |
| \|void\| | [remove_exception](class_raycast3d.md)(node\: [CollisionObject3D](class_collisionobject3d.md)) |
| \|void\| | [remove_exception_rid](class_raycast3d.md)(rid\: [RID](class_rid.md)) |
| \|void\| | [set_collision_mask_value](class_raycast3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |

----

## Property Descriptions

[bool](class_bool.md) **collide_with_areas** = `false` [🔗](class_raycast3d.md)

- |void| **set_collide_with_areas**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_areas_enabled**()

If `true`, collisions with [Area3D](class_area3d.md)s will be reported.

----

[bool](class_bool.md) **collide_with_bodies** = `true` [🔗](class_raycast3d.md)

- |void| **set_collide_with_bodies**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_bodies_enabled**()

If `true`, collisions with [PhysicsBody3D](class_physicsbody3d.md)s will be reported.

----

[int](class_int.md) **collision_mask** = `1` [🔗](class_raycast3d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The ray's collision mask. Only objects in at least one collision layer enabled in the mask will be detected. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[Color](class_color.md) **debug_shape_custom_color** = `Color(0, 0, 0, 1)` [🔗](class_raycast3d.md)

- |void| **set_debug_shape_custom_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_shape_custom_color**()

The custom color to use to draw the shape in the editor and at run-time if **Visible Collision Shapes** is enabled in the **Debug** menu. This color will be highlighted at run-time if the **RayCast3D** is colliding with something.

If set to `Color(0.0, 0.0, 0.0)` (by default), the color set in [ProjectSettings.debug/shapes/collision/shape_color](class_projectsettings.md) is used.

----

[int](class_int.md) **debug_shape_thickness** = `2` [🔗](class_raycast3d.md)

- |void| **set_debug_shape_thickness**(value\: [int](class_int.md))
- [int](class_int.md) **get_debug_shape_thickness**()

If set to `1`, a line is used as the debug shape. Otherwise, a truncated pyramid is drawn to represent the **RayCast3D**. Requires **Visible Collision Shapes** to be enabled in the **Debug** menu for the debug shape to be visible at run-time.

----

[bool](class_bool.md) **enabled** = `true` [🔗](class_raycast3d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

If `true`, collisions will be reported.

----

[bool](class_bool.md) **exclude_parent** = `true` [🔗](class_raycast3d.md)

- |void| **set_exclude_parent_body**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_exclude_parent_body**()

If `true`, this raycast will not report collisions with its parent node. This property only has an effect if the parent node is a [CollisionObject3D](class_collisionobject3d.md). See also [Node.get_parent()](class_node.md) and [add_exception()](class_raycast3d.md).

----

[bool](class_bool.md) **hit_back_faces** = `true` [🔗](class_raycast3d.md)

- |void| **set_hit_back_faces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hit_back_faces_enabled**()

If `true`, the ray will hit back faces with concave polygon shapes with back face enabled or heightmap shapes.

----

[bool](class_bool.md) **hit_from_inside** = `false` [🔗](class_raycast3d.md)

- |void| **set_hit_from_inside**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hit_from_inside_enabled**()

If `true`, the ray will detect a hit when starting inside shapes. In this case the collision normal will be `Vector3(0, 0, 0)`. Does not affect shapes with no volume like concave polygon or heightmap.

----

[Vector3](class_vector3.md) **target_position** = `Vector3(0, -1, 0)` [🔗](class_raycast3d.md)

- |void| **set_target_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_target_position**()

The ray's destination point, relative to this raycast's [Node3D.position](class_node3d.md).

----

## Method Descriptions

|void| **add_exception**(node\: [CollisionObject3D](class_collisionobject3d.md)) [🔗](class_raycast3d.md)

Adds a collision exception so the ray does not report collisions with the specified `node`.

----

|void| **add_exception_rid**(rid\: [RID](class_rid.md)) [🔗](class_raycast3d.md)

Adds a collision exception so the ray does not report collisions with the specified [RID](class_rid.md).

----

|void| **clear_exceptions**() [🔗](class_raycast3d.md)

Removes all collision exceptions for this ray.

----

|void| **force_raycast_update**() [🔗](class_raycast3d.md)

Updates the collision information for the ray immediately, without waiting for the next `_physics_process` call. Use this method, for example, when the ray or its parent has changed state.

**Note:** [enabled](class_raycast3d.md) does not need to be `true` for this to work.

----

[Object](class_object.md) **get_collider**() |const| [🔗](class_raycast3d.md)

Returns the first object that the ray intersects, or `null` if no object is intersecting the ray (i.e. [is_colliding()](class_raycast3d.md) returns `false`).

**Note:** This object is not guaranteed to be a [CollisionObject3D](class_collisionobject3d.md). For example, if the ray intersects a [CSGShape3D](class_csgshape3d.md) or a [GridMap](class_gridmap.md), the method will return a [CSGShape3D](class_csgshape3d.md) or [GridMap](class_gridmap.md) instance.

----

[RID](class_rid.md) **get_collider_rid**() |const| [🔗](class_raycast3d.md)

Returns the [RID](class_rid.md) of the first object that the ray intersects, or an empty [RID](class_rid.md) if no object is intersecting the ray (i.e. [is_colliding()](class_raycast3d.md) returns `false`).

----

[int](class_int.md) **get_collider_shape**() |const| [🔗](class_raycast3d.md)

Returns the shape ID of the first object that the ray intersects, or `0` if no object is intersecting the ray (i.e. [is_colliding()](class_raycast3d.md) returns `false`).

To get the intersected shape node, for a [CollisionObject3D](class_collisionobject3d.md) target, use:

```gdscript
var target = get_collider() # A CollisionObject3D.
var shape_id = get_collider_shape() # The shape index in the collider.
var owner_id = target.shape_find_owner(shape_id) # The owner ID in the collider.
var shape = target.shape_owner_get_owner(owner_id)
```

```csharp
var target = (CollisionObject3D)GetCollider(); // A CollisionObject3D.
var shapeId = GetColliderShape(); // The shape index in the collider.
var ownerId = target.ShapeFindOwner(shapeId); // The owner ID in the collider.
var shape = target.ShapeOwnerGetOwner(ownerId);
```

----

[int](class_int.md) **get_collision_face_index**() |const| [🔗](class_raycast3d.md)

Returns the collision object's face index at the collision point, or `-1` if the shape intersecting the ray is not a [ConcavePolygonShape3D](class_concavepolygonshape3d.md).

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_raycast3d.md)

Returns whether or not the specified layer of the [collision_mask](class_raycast3d.md) is enabled, given a `layer_number` between 1 and 32.

----

[Vector3](class_vector3.md) **get_collision_normal**() |const| [🔗](class_raycast3d.md)

Returns the normal of the intersecting object's shape at the collision point, or `Vector3(0, 0, 0)` if the ray starts inside the shape and [hit_from_inside](class_raycast3d.md) is `true`.

**Note:** Check that [is_colliding()](class_raycast3d.md) returns `true` before calling this method to ensure the returned normal is valid and up-to-date.

----

[Vector3](class_vector3.md) **get_collision_point**() |const| [🔗](class_raycast3d.md)

Returns the collision point at which the ray intersects the closest object, in the global coordinate system. If [hit_from_inside](class_raycast3d.md) is `true` and the ray starts inside of a collision shape, this function will return the origin point of the ray.

**Note:** Check that [is_colliding()](class_raycast3d.md) returns `true` before calling this method to ensure the returned point is valid and up-to-date.

----

[bool](class_bool.md) **is_colliding**() |const| [🔗](class_raycast3d.md)

Returns whether any object is intersecting with the ray's vector (considering the vector length).

----

|void| **remove_exception**(node\: [CollisionObject3D](class_collisionobject3d.md)) [🔗](class_raycast3d.md)

Removes a collision exception so the ray can report collisions with the specified `node`.

----

|void| **remove_exception_rid**(rid\: [RID](class_rid.md)) [🔗](class_raycast3d.md)

Removes a collision exception so the ray can report collisions with the specified [RID](class_rid.md).

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_raycast3d.md)

Based on `value`, enables or disables the specified layer in the [collision_mask](class_raycast3d.md), given a `layer_number` between 1 and 32.
