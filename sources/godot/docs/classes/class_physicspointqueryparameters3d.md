---
title: "PhysicsPointQueryParameters3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicspointqueryparameters3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicspointqueryparameters3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicspointqueryparameters3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 258c24ff16099dbbc63eef69c15a5703daed4521b42678299e4db8c164d84af6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsPointQueryParameters3D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides parameters for [PhysicsDirectSpaceState3D.intersect_point()](class_physicsdirectspacestate3d.md).

## Description

By changing various properties of this object, such as the point position, you can configure the parameters for [PhysicsDirectSpaceState3D.intersect_point()](class_physicsdirectspacestate3d.md).

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [bool](class_bool.md) | [collide_with_areas](class_physicspointqueryparameters3d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [collide_with_bodies](class_physicspointqueryparameters3d.md) | `true` |
| [int](class_int.md) | [collision_mask](class_physicspointqueryparameters3d.md) | `4294967295` |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [exclude](class_physicspointqueryparameters3d.md) | `[]` |
| [Vector3](class_vector3.md) | [position](class_physicspointqueryparameters3d.md) | `Vector3(0, 0, 0)` |

----

## Property Descriptions

[bool](class_bool.md) **collide_with_areas** = `false` [🔗](class_physicspointqueryparameters3d.md)

- |void| **set_collide_with_areas**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_areas_enabled**()

If `true`, the query will take [Area3D](class_area3d.md)s into account.

----

[bool](class_bool.md) **collide_with_bodies** = `true` [🔗](class_physicspointqueryparameters3d.md)

- |void| **set_collide_with_bodies**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_bodies_enabled**()

If `true`, the query will take [PhysicsBody3D](class_physicsbody3d.md)s into account.

----

[int](class_int.md) **collision_mask** = `4294967295` [🔗](class_physicspointqueryparameters3d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers the query will detect (as a bitmask). By default, all collision layers are detected. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **exclude** = `[]` [🔗](class_physicspointqueryparameters3d.md)

- |void| **set_exclude**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_exclude**()

The list of object [RID](class_rid.md)s that will be excluded from collisions. Use [CollisionObject3D.get_rid()](class_collisionobject3d.md) to get the [RID](class_rid.md) associated with a [CollisionObject3D](class_collisionobject3d.md)-derived node.

**Note:** The returned array is copied and any changes to it will not update the original property value. To update the value you need to modify the returned array, and then assign it to the property again.

----

[Vector3](class_vector3.md) **position** = `Vector3(0, 0, 0)` [🔗](class_physicspointqueryparameters3d.md)

- |void| **set_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_position**()

The position being queried for, in global coordinates.
