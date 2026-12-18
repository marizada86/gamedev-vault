---
title: "PhysicsGetRestInfoResult3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsgetrestinforesult3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsgetrestinforesult3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsgetrestinforesult3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 55a06742b2e10696b0c83df7d1b60ce705a8502e3535b2c548b4e8388333ea81
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsGetRestInfoResult3D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores the nearest collision information of a shape query.

## Description

This class contains the collision data computed by [PhysicsDirectSpaceState3D.get_rest_info_into()](class_physicsdirectspacestate3d.md).

If the shape collides with multiple objects, only the nearest collision is stored.

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [int](class_int.md) | [collider_id](class_physicsgetrestinforesult3d.md) | `0` |
| --- | --- | --- |
| [RID](class_rid.md) | [collider_rid](class_physicsgetrestinforesult3d.md) | `RID()` |
| [int](class_int.md) | [collider_shape](class_physicsgetrestinforesult3d.md) | `0` |
| [Vector3](class_vector3.md) | [collider_velocity](class_physicsgetrestinforesult3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [normal](class_physicsgetrestinforesult3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [point](class_physicsgetrestinforesult3d.md) | `Vector3(0, 0, 0)` |

----

## Property Descriptions

[int](class_int.md) **collider_id** = `0` [🔗](class_physicsgetrestinforesult3d.md)

- [int](class_int.md) **get_collider_id**()

The colliding object's ID.

----

[RID](class_rid.md) **collider_rid** = `RID()` [🔗](class_physicsgetrestinforesult3d.md)

- [RID](class_rid.md) **get_collider_rid**()

The intersecting object's [RID](class_rid.md).

----

[int](class_int.md) **collider_shape** = `0` [🔗](class_physicsgetrestinforesult3d.md)

- [int](class_int.md) **get_collider_shape**()

The shape index of the colliding shape.

----

[Vector3](class_vector3.md) **collider_velocity** = `Vector3(0, 0, 0)` [🔗](class_physicsgetrestinforesult3d.md)

- [Vector3](class_vector3.md) **get_collider_velocity**()

The colliding object's velocity [Vector3](class_vector3.md). If the object is an [Area3D](class_area3d.md), the result is `(0, 0, 0)`.

----

[Vector3](class_vector3.md) **normal** = `Vector3(0, 0, 0)` [🔗](class_physicsgetrestinforesult3d.md)

- [Vector3](class_vector3.md) **get_normal**()

The collision normal of the query shape at the intersection point, pointing away from the intersecting object.

----

[Vector3](class_vector3.md) **point** = `Vector3(0, 0, 0)` [🔗](class_physicsgetrestinforesult3d.md)

- [Vector3](class_vector3.md) **get_point**()

The intersection point.
