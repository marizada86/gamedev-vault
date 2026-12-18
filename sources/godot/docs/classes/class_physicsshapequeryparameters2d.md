---
title: "PhysicsShapeQueryParameters2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsshapequeryparameters2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsshapequeryparameters2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsshapequeryparameters2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e9975037b67ae0290811606dc420887df52f31ca4b316ba2314f90bed30f2a07
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsShapeQueryParameters2D

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides parameters for [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md)'s methods.

## Description

By changing various properties of this object, such as the shape, you can configure the parameters for [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md)'s methods.

**Note:** For optimal performance results, it is recommended to create this object in advance, store it, and reuse it for every subsequent query.

## Properties

| [bool](class_bool.md) | [collide_with_areas](class_physicsshapequeryparameters2d.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [collide_with_bodies](class_physicsshapequeryparameters2d.md) | `true` |
| [int](class_int.md) | [collision_mask](class_physicsshapequeryparameters2d.md) | `4294967295` |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [exclude](class_physicsshapequeryparameters2d.md) | `[]` |
| [float](class_float.md) | [margin](class_physicsshapequeryparameters2d.md) | `0.0` |
| [Vector2](class_vector2.md) | [motion](class_physicsshapequeryparameters2d.md) | `Vector2(0, 0)` |
| [Resource](class_resource.md) | [shape](class_physicsshapequeryparameters2d.md) |  |
| [RID](class_rid.md) | [shape_rid](class_physicsshapequeryparameters2d.md) | `RID()` |
| [Transform2D](class_transform2d.md) | [transform](class_physicsshapequeryparameters2d.md) | `Transform2D(1, 0, 0, 1, 0, 0)` |

----

## Property Descriptions

[bool](class_bool.md) **collide_with_areas** = `false` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_collide_with_areas**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_areas_enabled**()

If `true`, the query will take [Area2D](class_area2d.md)s into account.

----

[bool](class_bool.md) **collide_with_bodies** = `true` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_collide_with_bodies**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collide_with_bodies_enabled**()

If `true`, the query will take [PhysicsBody2D](class_physicsbody2d.md)s into account.

----

[int](class_int.md) **collision_mask** = `4294967295` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_collision_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_collision_mask**()

The physics layers the query will detect (as a bitmask). By default, all collision layers are detected. See [Collision layers and masks](../tutorials/physics/physics_introduction.html#collision-layers-and-masks) in the documentation for more information.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **exclude** = `[]` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_exclude**(value\: [Array](class_array.md)\[[RID](class_rid.md)\])
- [Array](class_array.md)\[[RID](class_rid.md)\] **get_exclude**()

The list of object [RID](class_rid.md)s that will be excluded from collisions. Use [CollisionObject2D.get_rid()](class_collisionobject2d.md) to get the [RID](class_rid.md) associated with a [CollisionObject2D](class_collisionobject2d.md)-derived node.

**Note:** The returned array is copied and any changes to it will not update the original property value. To update the value you need to modify the returned array, and then assign it to the property again.

----

[float](class_float.md) **margin** = `0.0` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_margin**()

The collision margin for the shape.

----

[Vector2](class_vector2.md) **motion** = `Vector2(0, 0)` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_motion**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_motion**()

The motion of the shape being queried for.

----

[Resource](class_resource.md) **shape** [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_shape**(value\: [Resource](class_resource.md))
- [Resource](class_resource.md) **get_shape**()

The [Shape2D](class_shape2d.md) that will be used for collision/intersection queries. This stores the actual reference which avoids the shape to be released while being used for queries, so always prefer using this over [shape_rid](class_physicsshapequeryparameters2d.md).

----

[RID](class_rid.md) **shape_rid** = `RID()` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_shape_rid**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_shape_rid**()

The queried shape's [RID](class_rid.md) that will be used for collision/intersection queries. Use this over [shape](class_physicsshapequeryparameters2d.md) if you want to optimize for performance using the Servers API:

```gdscript
var shape_rid = PhysicsServer2D.circle_shape_create()
var radius = 64
PhysicsServer2D.shape_set_data(shape_rid, radius)

var params = PhysicsShapeQueryParameters2D.new()
params.shape_rid = shape_rid

# Execute physics queries here...

# Release the shape when done with physics queries.
PhysicsServer2D.free_rid(shape_rid)
```

```csharp
RID shapeRid = PhysicsServer2D.CircleShapeCreate();
int radius = 64;
PhysicsServer2D.ShapeSetData(shapeRid, radius);

var params = new PhysicsShapeQueryParameters2D();
params.ShapeRid = shapeRid;

// Execute physics queries here...

// Release the shape when done with physics queries.
PhysicsServer2D.FreeRid(shapeRid);
```

----

[Transform2D](class_transform2d.md) **transform** = `Transform2D(1, 0, 0, 1, 0, 0)` [🔗](class_physicsshapequeryparameters2d.md)

- |void| **set_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_transform**()

The queried shape's transform matrix.
