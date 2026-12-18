---
title: "PhysicsDirectSpaceState2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsdirectspacestate2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsdirectspacestate2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsdirectspacestate2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4803d472fdd55b73e0e618f0d54aec3074df2a5f0c1e36217957869a8b8794cc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsDirectSpaceState2D

**Inherits:** [Object](class_object.md)

**Inherited By:** [PhysicsDirectSpaceState2DExtension](class_physicsdirectspacestate2dextension.md)

Provides direct access to a physics space in the [PhysicsServer2D](class_physicsserver2d.md).

## Description

Provides direct access to a physics space in the [PhysicsServer2D](class_physicsserver2d.md). It's used mainly to do queries against objects and areas residing in a given space.

**Note:** This class is not meant to be instantiated directly. Use [World2D.direct_space_state](class_world2d.md) to get the world's physics 2D space state.

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.md)

- [Ray-casting](../tutorials/physics/ray-casting.md)

## Methods

| [PackedFloat32Array](class_packedfloat32array.md) | [cast_motion](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md)) |
| --- | --- |
| [bool](class_bool.md) | [cast_motion_into](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsCastMotionResult2D](class_physicscastmotionresult2d.md)) |
| [Array](class_array.md)\[[Vector2](class_vector2.md)\] | [collide_shape](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), max_results\: [int](class_int.md) = 32) |
| [bool](class_bool.md) | [collide_shape_into](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsCollideShapeResult2D](class_physicscollideshaperesult2d.md)) |
| [Dictionary](class_dictionary.md) | [get_rest_info](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md)) |
| [bool](class_bool.md) | [get_rest_info_into](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsGetRestInfoResult2D](class_physicsgetrestinforesult2d.md)) |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [intersect_point](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsPointQueryParameters2D](class_physicspointqueryparameters2d.md), max_results\: [int](class_int.md) = 32) |
| [bool](class_bool.md) | [intersect_point_into](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsPointQueryParameters2D](class_physicspointqueryparameters2d.md), result\: [PhysicsIntersectPointResult2D](class_physicsintersectpointresult2d.md)) |
| [Dictionary](class_dictionary.md) | [intersect_ray](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md)) |
| [bool](class_bool.md) | [intersect_ray_into](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md), result\: [PhysicsIntersectRayResult2D](class_physicsintersectrayresult2d.md)) |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [intersect_shape](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), max_results\: [int](class_int.md) = 32) |
| [bool](class_bool.md) | [intersect_shape_into](class_physicsdirectspacestate2d.md)(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsIntersectShapeResult2D](class_physicsintersectshaperesult2d.md)) |

----

## Method Descriptions

[PackedFloat32Array](class_packedfloat32array.md) **cast_motion**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks how far a [Shape2D](class_shape2d.md) can move without colliding. All the parameters for the query, including the shape and the motion, are supplied through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object.

Returns an array with the safe and unsafe proportions (between 0 and 1) of the motion. The safe proportion is the maximum fraction of the motion that can be made without a collision. The unsafe proportion is the minimum fraction of the distance that must be moved for a collision. If no collision is detected a result of `[1.0, 1.0]` will be returned.

**Note:** Any [Shape2D](class_shape2d.md)s that the shape is already colliding with e.g. inside of, will be ignored. Use [collide_shape()](class_physicsdirectspacestate2d.md) to determine the [Shape2D](class_shape2d.md)s that the shape is already colliding with.

----

[bool](class_bool.md) **cast_motion_into**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsCastMotionResult2D](class_physicscastmotionresult2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks how far a [Shape2D](class_shape2d.md) can move without colliding. All the parameters for the query, including the shape and the motion, are supplied through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object.

If the query is successful, this method returns `true` and writes the motion results into the [PhysicsCastMotionResult2D](class_physicscastmotionresult2d.md) object passed in `result`. If no collision occurs, it returns `false`.

**Note:** Any [Shape2D](class_shape2d.md)s that the shape is already colliding with e.g. inside of, will be ignored. Use [collide_shape_into()](class_physicsdirectspacestate2d.md) to determine the [Shape2D](class_shape2d.md)s that the shape is already colliding with.

----

[Array](class_array.md)\[[Vector2](class_vector2.md)\] **collide_shape**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), max_results\: [int](class_int.md) = 32) [🔗](class_physicsdirectspacestate2d.md)

Checks the intersections of a shape, given through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, against the space. The resulting array contains a list of points where the shape intersects another. Like with [intersect_shape()](class_physicsdirectspacestate2d.md), the number of returned results can be limited to save processing time.

Returned points are a list of pairs of contact points. For each pair the first one is in the shape passed in [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, second one is in the collided shape from the physics space.

----

[bool](class_bool.md) **collide_shape_into**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsCollideShapeResult2D](class_physicscollideshaperesult2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks the intersections of a shape, given through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, against the space.

If intersections are found, this method returns `true` and writes the collision points into the [PhysicsCollideShapeResult2D](class_physicscollideshaperesult2d.md) object passed in `result`. If no intersections are found, it returns `false`.

The number of returned results can be limited using [PhysicsCollideShapeResult2D.max_collisions](class_physicscollideshaperesult2d.md), to reduce the processing time.

----

[Dictionary](class_dictionary.md) **get_rest_info**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks the intersections of a shape, given through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, against the space. If it collides with more than one shape, the nearest one is selected. The returned object is a dictionary containing the following fields:

`collider_id`: The colliding object's ID.

`linear_velocity`: The colliding object's velocity [Vector2](class_vector2.md). If the object is an [Area2D](class_area2d.md), the result is `(0, 0)`.

`normal`: The collision normal of the query shape at the intersection point, pointing away from the intersecting object.

`point`: The intersection point.

`rid`: The intersecting object's [RID](class_rid.md).

`shape`: The shape index of the colliding shape.

If the shape did not intersect anything, then an empty dictionary is returned instead.

----

[bool](class_bool.md) **get_rest_info_into**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsGetRestInfoResult2D](class_physicsgetrestinforesult2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks the intersections of a shape, given through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, against the space.

If the shape collides with one or more shapes, this method returns `true` and writes the nearest collision information into the [PhysicsGetRestInfoResult2D](class_physicsgetrestinforesult2d.md) object passed in `result`. If no collisions occur, it returns `false`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **intersect_point**(parameters\: [PhysicsPointQueryParameters2D](class_physicspointqueryparameters2d.md), max_results\: [int](class_int.md) = 32) [🔗](class_physicsdirectspacestate2d.md)

Checks whether a point is inside any solid shape. Position and other parameters are defined through [PhysicsPointQueryParameters2D](class_physicspointqueryparameters2d.md). The shapes the point is inside of are returned in an array containing dictionaries with the following fields:

`collider`: The colliding object.

`collider_id`: The colliding object's ID.

`rid`: The intersecting object's [RID](class_rid.md).

`shape`: The shape index of the colliding shape.

The number of intersections can be limited with the `max_results` parameter, to reduce the processing time.

**Note:** [ConcavePolygonShape2D](class_concavepolygonshape2d.md)s and [CollisionPolygon2D](class_collisionpolygon2d.md)s in `Segments` build mode are not solid shapes. Therefore, they will not be detected.

----

[bool](class_bool.md) **intersect_point_into**(parameters\: [PhysicsPointQueryParameters2D](class_physicspointqueryparameters2d.md), result\: [PhysicsIntersectPointResult2D](class_physicsintersectpointresult2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks whether a point is inside any solid shape. Position and other parameters are defined through [PhysicsPointQueryParameters2D](class_physicspointqueryparameters2d.md).

If one or more shapes overlap the point, this method returns `true` and writes the intersection data into the [PhysicsIntersectPointResult2D](class_physicsintersectpointresult2d.md) object passed in `result`. If no intersections are found, it returns `false`.

The number of intersections can be limited using [PhysicsIntersectPointResult2D.max_intersections](class_physicsintersectpointresult2d.md), to reduce the processing time.

**Note:** [ConcavePolygonShape2D](class_concavepolygonshape2d.md)s and [CollisionPolygon2D](class_collisionpolygon2d.md)s in `Segments` build mode are not solid shapes. Therefore, they will not be detected.

----

[Dictionary](class_dictionary.md) **intersect_ray**(parameters\: [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Intersects a ray in a given space. Ray position and other parameters are defined through [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md). The returned object is a dictionary with the following fields:

`collider`: The colliding object.

`collider_id`: The colliding object's ID.

`normal`: The object's surface normal at the intersection point, or `Vector2(0, 0)` if the ray starts inside the shape and [PhysicsRayQueryParameters2D.hit_from_inside](class_physicsrayqueryparameters2d.md) is `true`.

`position`: The intersection point.

`rid`: The intersecting object's [RID](class_rid.md).

`shape`: The shape index of the colliding shape.

If the ray did not intersect anything, then an empty dictionary is returned instead.

----

[bool](class_bool.md) **intersect_ray_into**(parameters\: [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md), result\: [PhysicsIntersectRayResult2D](class_physicsintersectrayresult2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Intersects a ray in a given space. Ray position and other parameters are defined through [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md).

If the ray hits a shape, this method returns `true` and writes the intersection information into the [PhysicsIntersectRayResult2D](class_physicsintersectrayresult2d.md) object passed in `result`. If nothing is hit, it returns `false`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **intersect_shape**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), max_results\: [int](class_int.md) = 32) [🔗](class_physicsdirectspacestate2d.md)

Checks the intersections of a shape, given through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, against the space. The intersected shapes are returned in an array containing dictionaries with the following fields:

`collider`: The colliding object.

`collider_id`: The colliding object's ID.

`rid`: The intersecting object's [RID](class_rid.md).

`shape`: The shape index of the colliding shape.

The number of intersections can be limited with the `max_results` parameter, to reduce the processing time.

----

[bool](class_bool.md) **intersect_shape_into**(parameters\: [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md), result\: [PhysicsIntersectShapeResult2D](class_physicsintersectshaperesult2d.md)) [🔗](class_physicsdirectspacestate2d.md)

Checks the intersections of a shape, given through a [PhysicsShapeQueryParameters2D](class_physicsshapequeryparameters2d.md) object, against the space.

If one or more shapes are found to intersect, this method returns `true` and writes the intersection data into the [PhysicsIntersectShapeResult2D](class_physicsintersectshaperesult2d.md) object passed in `result`. If no shapes are found to intersect, it returns `false`.

The number of intersections can be limited using [PhysicsIntersectShapeResult2D.max_intersections](class_physicsintersectshaperesult2d.md), to reduce the processing time.
