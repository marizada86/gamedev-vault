---
title: "PhysicsIntersectRayResult3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsintersectrayresult3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsintersectrayresult3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsintersectrayresult3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: de59a015141a4730bf962ae775b190c91ac2265da0ef97e0136cb7cf81228209
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsIntersectRayResult3D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores the result of a ray intersection query.

## Description

This object contains the intersection information produced by [PhysicsDirectSpaceState3D.intersect_ray_into()](class_physicsdirectspacestate3d.md).

After calling [PhysicsDirectSpaceState3D.intersect_ray_into()](class_physicsdirectspacestate3d.md), the fields of this object will be populated with the hit information if the ray intersects a shape. If no intersection occurred, the values remain unchanged from the previous state.

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [Object](class_object.md) | [collider](class_physicsintersectrayresult3d.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [collider_face_index](class_physicsintersectrayresult3d.md) | `-1` |
| [int](class_int.md) | [collider_id](class_physicsintersectrayresult3d.md) | `0` |
| [RID](class_rid.md) | [collider_rid](class_physicsintersectrayresult3d.md) | `RID()` |
| [int](class_int.md) | [collider_shape](class_physicsintersectrayresult3d.md) | `0` |
| [Vector3](class_vector3.md) | [normal](class_physicsintersectrayresult3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [position](class_physicsintersectrayresult3d.md) | `Vector3(0, 0, 0)` |

----

## Property Descriptions

[Object](class_object.md) **collider** [🔗](class_physicsintersectrayresult3d.md)

- [Object](class_object.md) **get_collider**()

The colliding object.

----

[int](class_int.md) **collider_face_index** = `-1` [🔗](class_physicsintersectrayresult3d.md)

- [int](class_int.md) **get_collider_face_index**()

The face index at the intersection point.

**Note:** Returns a valid number only if the intersected shape is a [ConcavePolygonShape3D](class_concavepolygonshape3d.md). Otherwise, `-1` is returned.

----

[int](class_int.md) **collider_id** = `0` [🔗](class_physicsintersectrayresult3d.md)

- [int](class_int.md) **get_collider_id**()

The colliding object's ID.

----

[RID](class_rid.md) **collider_rid** = `RID()` [🔗](class_physicsintersectrayresult3d.md)

- [RID](class_rid.md) **get_collider_rid**()

The intersecting object's [RID](class_rid.md).

----

[int](class_int.md) **collider_shape** = `0` [🔗](class_physicsintersectrayresult3d.md)

- [int](class_int.md) **get_collider_shape**()

The shape index of the colliding shape.

----

[Vector3](class_vector3.md) **normal** = `Vector3(0, 0, 0)` [🔗](class_physicsintersectrayresult3d.md)

- [Vector3](class_vector3.md) **get_normal**()

The object's surface normal at the intersection point, or `Vector3(0, 0, 0)` if the ray starts inside the shape and [PhysicsRayQueryParameters3D.hit_from_inside](class_physicsrayqueryparameters3d.md) is `true`.

----

[Vector3](class_vector3.md) **position** = `Vector3(0, 0, 0)` [🔗](class_physicsintersectrayresult3d.md)

- [Vector3](class_vector3.md) **get_position**()

The intersection point.
