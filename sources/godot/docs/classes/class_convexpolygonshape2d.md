---
title: "ConvexPolygonShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_convexpolygonshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_convexpolygonshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_convexpolygonshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 145b61787866c513d2b654c31dacb64a8d1fa37b93ddb78fdc5c9fdec320ed19
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConvexPolygonShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D convex polygon shape used for physics collision.

## Description

A 2D convex polygon shape, intended for use in physics. Used internally in [CollisionPolygon2D](class_collisionpolygon2d.md) when it's in [CollisionPolygon2D.BUILD_SOLIDS](class_collisionpolygon2d.md) mode.

**ConvexPolygonShape2D** is *solid*, which means it detects collisions from objects that are fully inside it, unlike [ConcavePolygonShape2D](class_concavepolygonshape2d.md) which is hollow. This makes it more suitable for both detection and physics.

**Convex decomposition:** A concave polygon can be split up into several convex polygons. This allows dynamic physics bodies to have complex concave collisions (at a performance cost) and can be achieved by using several **ConvexPolygonShape2D** nodes or by using the [CollisionPolygon2D](class_collisionpolygon2d.md) node in [CollisionPolygon2D.BUILD_SOLIDS](class_collisionpolygon2d.md) mode. To generate a collision polygon from a sprite, select the [Sprite2D](class_sprite2d.md) node, go to the **Sprite2D** menu that appears above the viewport, and choose **Create Polygon2D Sibling**.

**Performance:** **ConvexPolygonShape2D** is faster to check collisions against compared to [ConcavePolygonShape2D](class_concavepolygonshape2d.md), but it is slower than primitive collision shapes such as [CircleShape2D](class_circleshape2d.md) and [RectangleShape2D](class_rectangleshape2d.md). Its use should generally be limited to medium-sized objects that cannot have their collision accurately represented by primitive shapes.

## Properties

| [PackedVector2Array](class_packedvector2array.md) | [points](class_convexpolygonshape2d.md) | `PackedVector2Array()` |
| --- | --- | --- |

## Methods

| \|void\| | [set_point_cloud](class_convexpolygonshape2d.md)(point_cloud\: [PackedVector2Array](class_packedvector2array.md)) |
| --- | --- |

----

## Property Descriptions

[PackedVector2Array](class_packedvector2array.md) **points** = `PackedVector2Array()` [🔗](class_convexpolygonshape2d.md)

- |void| **set_points**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_points**()

The polygon's list of vertices that form a convex hull. Can be in either clockwise or counterclockwise order.

**Warning:** Only set this property to a list of points that actually form a convex hull. Use [set_point_cloud()](class_convexpolygonshape2d.md) to generate the convex hull of an arbitrary set of points.

----

## Method Descriptions

|void| **set_point_cloud**(point_cloud\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_convexpolygonshape2d.md)

Based on the set of points provided, this assigns the [points](class_convexpolygonshape2d.md) property using the convex hull algorithm, removing all unneeded points. See [Geometry2D.convex_hull()](class_geometry2d.md) for details.
