---
title: "PhysicsPointQueryParameters2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicspointqueryparameters2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicspointqueryparameters2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicspointqueryparameters2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d2f5ae7a6bde45d1a8120b38a034fcb4d0528ef507e4672136aaee86db837dcb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsPointQueryParameters2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides parameters for [PhysicsDirectSpaceState2D.intersect_point()](class_physicsdirectspacestate2d.md).

## Description

By changing various properties of this object, such as the point position, you can configure the parameters for [PhysicsDirectSpaceState2D.intersect_point()](class_physicsdirectspacestate2d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [int](class_int.md) | [canvas_instance_id](class_physicspointqueryparameters2d.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [collide_with_areas](class_physicspointqueryparameters2d.md) | `false` |
| [bool](class_bool.md) | [collide_with_bodies](class_physicspointqueryparameters2d.md) | `true` |
| [int](class_int.md) | [collision_mask](class_physicspointqueryparameters2d.md) | `4294967295` |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [exclude](class_physicspointqueryparameters2d.md) | `[]` |
| [Vector2](class_vector2.md) | [position](class_physicspointqueryparameters2d.md) | `Vector2(0, 0)` |

----

## Property Descriptions

[int](class_int.md) **canvas_instance_id** = `0` [🔗](class_physicspointqueryparameters2d.md)

- |void| **set_canvas_instance_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_canvas_instance_id**()

If different from `0`, restricts the query to a specific canvas layer specified by its instance ID. See [Object.get_instance_id()](class_object.md).

If `0`, restricts the query to the Viewport's default canvas layer.

----

[bool](class_bool.md) **collide_with_areas** = `false` [🔗](class_physicspointqueryparameters2d.md)

- |void| **set_collide_with_areas**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_areas_enabled**()

If `true`, the query will take [Area2D](class_area2d.md)s into account.

----

[bool](class_bool.md) **collide_with_bodies** = `true` [🔗](class_physicspointqueryparameters2d.md)

- |void| **set_collide_with_bodies**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_bodies_enabled**()

If `true`, the query will take [PhysicsBody2D](class_physicsbody2d.md)s into account.

----

[int](class_int.md) **collision_mask** = `4294967295` [🔗](class_physicspointqueryparameters2d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers the query will detect (as a bitmask). By default, all collision layers are detected. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **exclude** = `[]` [🔗](class_physicspointqueryparameters2d.md)

- |void| **set_exclude**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_exclude**()

The list of object [RID](class_rid.md)s that will be excluded from collisions. Use [CollisionObject2D.get_rid()](class_collisionobject2d.md) to get the [RID](class_rid.md) associated with a [CollisionObject2D](class_collisionobject2d.md)-derived node.

**Note:** The returned array is copied and any changes to it will not update the original property value. To update the value you need to modify the returned array, and then assign it to the property again.

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_physicspointqueryparameters2d.md)

- |void| **set_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position**()

The position being queried for, in global coordinates.
