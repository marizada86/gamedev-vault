---
title: "ShapeCast3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shapecast3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shapecast3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shapecast3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 20b4a13ed07252e69e6980aeb23c02e392046e5d958299d4bb8b31251fa9400b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ShapeCast3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 3D shape that sweeps a region of space to detect [CollisionObject3D](class_collisionobject3d.md)s.

## Description

Shape casting allows to detect collision objects by sweeping its [shape](class_shapecast3d.md) along the cast direction determined by [target_position](class_shapecast3d.md). This is similar to [RayCast3D](class_raycast3d.md), but it allows for sweeping a region of space, rather than just a straight line. **ShapeCast3D** can detect multiple collision objects. It is useful for things like wide laser beams or snapping a simple shape to a floor.

Immediate collision overlaps can be done with the [target_position](class_shapecast3d.md) set to `Vector3(0, 0, 0)` and by calling [force_shapecast_update()](class_shapecast3d.md) within the same physics frame. This helps to overcome some limitations of [Area3D](class_area3d.md) when used as an instantaneous detection area, as collision information isn't immediately available to it.

**Note:** Shape casting is more computationally expensive than ray casting.

## Properties

| [bool](class_bool.md) | [collide_with_areas](class_shapecast3d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [collide_with_bodies](class_shapecast3d.md) | `true` |
| [int](class_int.md) | [collision_mask](class_shapecast3d.md) | `1` |
| [Array](class_array.md) | [collision_result](class_shapecast3d.md) | `[]` |
| [Color](class_color.md) | [debug_shape_custom_color](class_shapecast3d.md) | `Color(0, 0, 0, 1)` |
| [bool](class_bool.md) | [enabled](class_shapecast3d.md) | `true` |
| [bool](class_bool.md) | [exclude_parent](class_shapecast3d.md) | `true` |
| [float](class_float.md) | [margin](class_shapecast3d.md) | `0.0` |
| [int](class_int.md) | [max_results](class_shapecast3d.md) | `32` |
| [Shape3D](class_shape3d.md) | [shape](class_shapecast3d.md) |  |
| [Vector3](class_vector3.md) | [target_position](class_shapecast3d.md) | `Vector3(0, -1, 0)` |

## Methods

| \|void\| | [add_exception](class_shapecast3d.md)(node\: [CollisionObject3D](class_collisionobject3d.md)) |
| --- | --- |
| \|void\| | [add_exception_rid](class_shapecast3d.md)(rid\: [RID](class_rid.md)) |
| \|void\| | [clear_exceptions](class_shapecast3d.md)() |
| \|void\| | [force_shapecast_update](class_shapecast3d.md)() |
| [float](class_float.md) | [get_closest_collision_safe_fraction](class_shapecast3d.md)() \|const\| |
| [float](class_float.md) | [get_closest_collision_unsafe_fraction](class_shapecast3d.md)() \|const\| |
| [Object](class_object.md) | [get_collider](class_shapecast3d.md)(index\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_collider_rid](class_shapecast3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_collider_shape](class_shapecast3d.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_collision_count](class_shapecast3d.md)() \|const\| |
| [bool](class_bool.md) | [get_collision_mask_value](class_shapecast3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_collision_normal](class_shapecast3d.md)(index\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_collision_point](class_shapecast3d.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_colliding](class_shapecast3d.md)() \|const\| |
| \|void\| | [remove_exception](class_shapecast3d.md)(node\: [CollisionObject3D](class_collisionobject3d.md)) |
| \|void\| | [remove_exception_rid](class_shapecast3d.md)(rid\: [RID](class_rid.md)) |
| \|void\| | [resource_changed](class_shapecast3d.md)(resource\: [Resource](class_resource.md)) |
| \|void\| | [set_collision_mask_value](class_shapecast3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |

----

## Property Descriptions

[bool](class_bool.md) **collide_with_areas** = `false` [🔗](class_shapecast3d.md)

- |void| **set_collide_with_areas**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_areas_enabled**()

If `true`, collisions with [Area3D](class_area3d.md)s will be reported.

----

[bool](class_bool.md) **collide_with_bodies** = `true` [🔗](class_shapecast3d.md)

- |void| **set_collide_with_bodies**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_bodies_enabled**()

If `true`, collisions with [PhysicsBody3D](class_physicsbody3d.md)s will be reported.

----

[int](class_int.md) **collision_mask** = `1` [🔗](class_shapecast3d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The shape's collision mask. Only objects in at least one collision layer enabled in the mask will be detected. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[Array](class_array.md) **collision_result** = `[]` [🔗](class_shapecast3d.md)

- [Array](class_array.md) **get_collision_result**()

Returns the complete collision information from the collision sweep. The data returned is the same as in the [PhysicsDirectSpaceState3D.get_rest_info()](class_physicsdirectspacestate3d.md) method.

----

[Color](class_color.md) **debug_shape_custom_color** = `Color(0, 0, 0, 1)` [🔗](class_shapecast3d.md)

- |void| **set_debug_shape_custom_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_shape_custom_color**()

The custom color to use to draw the shape in the editor and at run-time if **Visible Collision Shapes** is enabled in the **Debug** menu. This color will be highlighted at run-time if the **ShapeCast3D** is colliding with something.

If set to `Color(0.0, 0.0, 0.0)` (by default), the color set in [ProjectSettings.debug/shapes/collision/shape_color](class_projectsettings.md) is used.

----

[bool](class_bool.md) **enabled** = `true` [🔗](class_shapecast3d.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

If `true`, collisions will be reported.

----

[bool](class_bool.md) **exclude_parent** = `true` [🔗](class_shapecast3d.md)

- |void| **set_exclude_parent_body**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_exclude_parent_body**()

If `true`, the parent node will be excluded from collision detection.

----

[float](class_float.md) **margin** = `0.0` [🔗](class_shapecast3d.md)

- |void| **set_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_margin**()

The collision margin for the shape. A larger margin helps detecting collisions more consistently, at the cost of precision.

----

[int](class_int.md) **max_results** = `32` [🔗](class_shapecast3d.md)

- |void| **set_max_results**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_results**()

The number of intersections can be limited with this parameter, to reduce the processing time.

----

[Shape3D](class_shape3d.md) **shape** [🔗](class_shapecast3d.md)

- |void| **set_shape**(value\: [Shape3D](class_shape3d.md))
- [Shape3D](class_shape3d.md) **get_shape**()

The shape to be used for collision queries.

----

[Vector3](class_vector3.md) **target_position** = `Vector3(0, -1, 0)` [🔗](class_shapecast3d.md)

- |void| **set_target_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_target_position**()

The shape's destination point, relative to this node's [Node3D.position](class_node3d.md).

----

## Method Descriptions

|void| **add_exception**(node\: [CollisionObject3D](class_collisionobject3d.md)) [🔗](class_shapecast3d.md)

Adds a collision exception so the shape does not report collisions with the specified node.

----

|void| **add_exception_rid**(rid\: [RID](class_rid.md)) [🔗](class_shapecast3d.md)

Adds a collision exception so the shape does not report collisions with the specified [RID](class_rid.md).

----

|void| **clear_exceptions**() [🔗](class_shapecast3d.md)

Removes all collision exceptions for this shape.

----

|void| **force_shapecast_update**() [🔗](class_shapecast3d.md)

Updates the collision information for the shape immediately, without waiting for the next `_physics_process` call. Use this method, for example, when the shape or its parent has changed state.

**Note:** Setting [enabled](class_shapecast3d.md) to `true` is not required for this to work.

----

[float](class_float.md) **get_closest_collision_safe_fraction**() |const| [🔗](class_shapecast3d.md)

Returns the fraction from this cast's origin to its [target_position](class_shapecast3d.md) of how far the shape can move without triggering a collision, as a value between `0.0` and `1.0`.

----

[float](class_float.md) **get_closest_collision_unsafe_fraction**() |const| [🔗](class_shapecast3d.md)

Returns the fraction from this cast's origin to its [target_position](class_shapecast3d.md) of how far the shape must move to trigger a collision, as a value between `0.0` and `1.0`.

In ideal conditions this would be the same as [get_closest_collision_safe_fraction()](class_shapecast3d.md), however shape casting is calculated in discrete steps, so the precise point of collision can occur between two calculated positions.

----

[Object](class_object.md) **get_collider**(index\: [int](class_int.md)) |const| [🔗](class_shapecast3d.md)

Returns the collided [Object](class_object.md) of one of the multiple collisions at `index`, or `null` if no object is intersecting the shape (i.e. [is_colliding()](class_shapecast3d.md) returns `false`).

----

[RID](class_rid.md) **get_collider_rid**(index\: [int](class_int.md)) |const| [🔗](class_shapecast3d.md)

Returns the [RID](class_rid.md) of the collided object of one of the multiple collisions at `index`.

----

[int](class_int.md) **get_collider_shape**(index\: [int](class_int.md)) |const| [🔗](class_shapecast3d.md)

Returns the shape ID of the colliding shape of one of the multiple collisions at `index`, or `0` if no object is intersecting the shape (i.e. [is_colliding()](class_shapecast3d.md) returns `false`).

----

[int](class_int.md) **get_collision_count**() |const| [🔗](class_shapecast3d.md)

The number of collisions detected at the point of impact. Use this to iterate over multiple collisions as provided by [get_collider()](class_shapecast3d.md), [get_collider_shape()](class_shapecast3d.md), [get_collision_point()](class_shapecast3d.md), and [get_collision_normal()](class_shapecast3d.md) methods.

----

[bool](class_bool.md) **get_collision_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_shapecast3d.md)

Returns whether or not the specified layer of the [collision_mask](class_shapecast3d.md) is enabled, given a `layer_number` between 1 and 32.

----

[Vector3](class_vector3.md) **get_collision_normal**(index\: [int](class_int.md)) |const| [🔗](class_shapecast3d.md)

Returns the normal of one of the multiple collisions at `index` of the intersecting object.

----

[Vector3](class_vector3.md) **get_collision_point**(index\: [int](class_int.md)) |const| [🔗](class_shapecast3d.md)

Returns the collision point of one of the multiple collisions at `index` where the shape intersects the colliding object.

**Note:** This point is in the **global** coordinate system.

----

[bool](class_bool.md) **is_colliding**() |const| [🔗](class_shapecast3d.md)

Returns whether any object is intersecting with the shape's vector (considering the vector length).

----

|void| **remove_exception**(node\: [CollisionObject3D](class_collisionobject3d.md)) [🔗](class_shapecast3d.md)

Removes a collision exception so the shape does report collisions with the specified node.

----

|void| **remove_exception_rid**(rid\: [RID](class_rid.md)) [🔗](class_shapecast3d.md)

Removes a collision exception so the shape does report collisions with the specified [RID](class_rid.md).

----

|void| **resource_changed**(resource\: [Resource](class_resource.md)) [🔗](class_shapecast3d.md)

**Deprecated:** Use [Resource.changed](class_resource.md) instead.

This method does nothing.

----

|void| **set_collision_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_shapecast3d.md)

Based on `value`, enables or disables the specified layer in the [collision_mask](class_shapecast3d.md), given a `layer_number` between 1 and 32.
