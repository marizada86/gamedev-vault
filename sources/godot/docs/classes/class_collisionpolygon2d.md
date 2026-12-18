---
title: "CollisionPolygon2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_collisionpolygon2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_collisionpolygon2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_collisionpolygon2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c00550b2007025ceeca8514933de4585a85694823c111a2f09d1dcac7cd386cd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CollisionPolygon2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that provides a polygon shape to a [CollisionObject2D](class_collisionobject2d.md) parent.

## Description

A node that provides a polygon shape to a [CollisionObject2D](class_collisionobject2d.md) parent and allows it to be edited. The polygon can be concave or convex. This can give a detection shape to an [Area2D](class_area2d.md), turn a [PhysicsBody2D](class_physicsbody2d.md) into a solid object, or give a hollow shape to a [StaticBody2D](class_staticbody2d.md).

**Warning:** A non-uniformly scaled **CollisionPolygon2D** will likely not behave as expected. Make sure to keep its scale the same on all axes and adjust its polygon instead.

## Properties

| [BuildMode](class_collisionpolygon2d.md) | [build_mode](class_collisionpolygon2d.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [disabled](class_collisionpolygon2d.md) | `false` |
| [bool](class_bool.md) | [one_way_collision](class_collisionpolygon2d.md) | `false` |
| [Vector2](class_vector2.md) | [one_way_collision_direction](class_collisionpolygon2d.md) | `Vector2(0, 1)` |
| [float](class_float.md) | [one_way_collision_margin](class_collisionpolygon2d.md) | `1.0` |
| [PackedVector2Array](class_packedvector2array.md) | [polygon](class_collisionpolygon2d.md) | `PackedVector2Array()` |

----

## Enumerations

enum **BuildMode**: [🔗](class_collisionpolygon2d.md)

[BuildMode](class_collisionpolygon2d.md) **BUILD_SOLIDS** = `0`

Collisions will include the polygon and its contained area. In this mode the node has the same effect as several [ConvexPolygonShape2D](class_convexpolygonshape2d.md) nodes, one for each convex shape in the convex decomposition of the polygon (but without the overhead of multiple nodes).

[BuildMode](class_collisionpolygon2d.md) **BUILD_SEGMENTS** = `1`

Collisions will only include the polygon edges. In this mode the node has the same effect as a single [ConcavePolygonShape2D](class_concavepolygonshape2d.md) made of segments, with the restriction that each segment (after the first one) starts where the previous one ends, and the last one ends where the first one starts (forming a closed but hollow polygon).

----

## Property Descriptions

[BuildMode](class_collisionpolygon2d.md) **build_mode** = `0` [🔗](class_collisionpolygon2d.md)

- |void| **set_build_mode**(value\: [BuildMode](class_collisionpolygon2d.md))
- [BuildMode](class_collisionpolygon2d.md) **get_build_mode**()

Collision build mode.

----

[bool](class_bool.md) **disabled** = `false` [🔗](class_collisionpolygon2d.md)

- |void| **set_disabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_disabled**()

If `true`, no collisions will be detected. This property should be changed with [Object.set_deferred()](class_object.md).

----

[bool](class_bool.md) **one_way_collision** = `false` [🔗](class_collisionpolygon2d.md)

- |void| **set_one_way_collision**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_one_way_collision_enabled**()

If `true`, only edges that face up, relative to **CollisionPolygon2D**'s rotation, will collide with other objects.

**Note:** This property has no effect if this **CollisionPolygon2D** is a child of an [Area2D](class_area2d.md) node.

**Note:** The one way collision direction can be configured by setting [one_way_collision_direction](class_collisionpolygon2d.md).

----

[Vector2](class_vector2.md) **one_way_collision_direction** = `Vector2(0, 1)` [🔗](class_collisionpolygon2d.md)

- |void| **set_one_way_collision_direction**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_one_way_collision_direction**()

The direction used for one-way collision.

----

[float](class_float.md) **one_way_collision_margin** = `1.0` [🔗](class_collisionpolygon2d.md)

- |void| **set_one_way_collision_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_one_way_collision_margin**()

The margin used for one-way collision (in pixels). Higher values will make the shape thicker, and work better for colliders that enter the polygon at a high velocity.

----

[PackedVector2Array](class_packedvector2array.md) **polygon** = `PackedVector2Array()` [🔗](class_collisionpolygon2d.md)

- |void| **set_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_polygon**()

The polygon's list of vertices. Each point will be connected to the next, and the final point will be connected to the first.

**Note:** The returned vertices are in the local coordinate space of the given **CollisionPolygon2D**.

