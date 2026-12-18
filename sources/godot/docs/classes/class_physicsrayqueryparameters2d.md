---
title: "PhysicsRayQueryParameters2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsrayqueryparameters2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsrayqueryparameters2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsrayqueryparameters2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bdc183dd338f1a71f3e936dd5e15eafb2c13d84578a566c1764a07067a5f9e00
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsRayQueryParameters2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides parameters for [PhysicsDirectSpaceState2D.intersect_ray()](class_physicsdirectspacestate2d.md).

## Description

By changing various properties of this object, such as the ray position, you can configure the parameters for [PhysicsDirectSpaceState2D.intersect_ray()](class_physicsdirectspacestate2d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [bool](class_bool.md) | [collide_with_areas](class_physicsrayqueryparameters2d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [collide_with_bodies](class_physicsrayqueryparameters2d.md) | `true` |
| [int](class_int.md) | [collision_mask](class_physicsrayqueryparameters2d.md) | `4294967295` |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [exclude](class_physicsrayqueryparameters2d.md) | `[]` |
| [Vector2](class_vector2.md) | [from](class_physicsrayqueryparameters2d.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [hit_from_inside](class_physicsrayqueryparameters2d.md) | `false` |
| [Vector2](class_vector2.md) | [to](class_physicsrayqueryparameters2d.md) | `Vector2(0, 0)` |

## Methods

| [PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md) | [create](class_physicsrayqueryparameters2d.md)(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), collision_mask\: [int](class_int.md) = 4294967295, exclude\: [Array](class_array.md)\[[RID](class_rid.md)\] = []) \|static\| |
| --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **collide_with_areas** = `false` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_collide_with_areas**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_areas_enabled**()

If `true`, the query will take [Area2D](class_area2d.md)s into account.

----

[bool](class_bool.md) **collide_with_bodies** = `true` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_collide_with_bodies**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_bodies_enabled**()

If `true`, the query will take [PhysicsBody2D](class_physicsbody2d.md)s into account.

----

[int](class_int.md) **collision_mask** = `4294967295` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers the query will detect (as a bitmask). By default, all collision layers are detected. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **exclude** = `[]` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_exclude**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_exclude**()

The list of object [RID](class_rid.md)s that will be excluded from collisions. Use [CollisionObject2D.get_rid()](class_collisionobject2d.md) to get the [RID](class_rid.md) associated with a [CollisionObject2D](class_collisionobject2d.md)-derived node.

**Note:** The returned array is copied and any changes to it will not update the original property value. To update the value you need to modify the returned array, and then assign it to the property again.

----

[Vector2](class_vector2.md) **from** = `Vector2(0, 0)` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_from**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_from**()

The starting point of the ray being queried for, in global coordinates.

----

[bool](class_bool.md) **hit_from_inside** = `false` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_hit_from_inside**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hit_from_inside_enabled**()

If `true`, the query will detect a hit when starting inside shapes. In this case the collision normal will be `Vector2(0, 0)`. Does not affect concave polygon shapes.

----

[Vector2](class_vector2.md) **to** = `Vector2(0, 0)` [🔗](class_physicsrayqueryparameters2d.md)

- |void| **set_to**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_to**()

The ending point of the ray being queried for, in global coordinates.

----

## Method Descriptions

[PhysicsRayQueryParameters2D](class_physicsrayqueryparameters2d.md) **create**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), collision_mask\: [int](class_int.md) = 4294967295, exclude\: [Array](class_array.md)\[[RID](class_rid.md)\] = []) |static| [🔗](class_physicsrayqueryparameters2d.md)

Returns a new, pre-configured **PhysicsRayQueryParameters2D** object. Use it to quickly create query parameters using the most common options.

```
var query = PhysicsRayQueryParameters2D.create(global_position, global_position + Vector2(0, 100))
var collision = get_world_2d().direct_space_state.intersect_ray(query)
```
