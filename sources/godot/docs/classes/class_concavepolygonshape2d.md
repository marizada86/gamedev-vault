---
title: "ConcavePolygonShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_concavepolygonshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_concavepolygonshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_concavepolygonshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0feba662bd668ec8705b66cf8a52c0ab8d063d66302ec230f36df733e2d435ba
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConcavePolygonShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D polyline shape used for physics collision.

## Description

A 2D polyline shape, intended for use in physics. Used internally in [CollisionPolygon2D](class_collisionpolygon2d.md) when it's in [CollisionPolygon2D.BUILD_SEGMENTS](class_collisionpolygon2d.md) mode.

Being just a collection of interconnected line segments, **ConcavePolygonShape2D** is the most freely configurable single 2D shape. It can be used to form polygons of any nature, or even shapes that don't enclose an area. However, **ConcavePolygonShape2D** is *hollow* even if the interconnected line segments do enclose an area, which often makes it unsuitable for physics or detection.

**Note:** When used for collision, **ConcavePolygonShape2D** is intended to work with static [CollisionShape2D](class_collisionshape2d.md) nodes like [StaticBody2D](class_staticbody2d.md) and will likely not behave well for [CharacterBody2D](class_characterbody2d.md)s or [RigidBody2D](class_rigidbody2d.md)s in a mode other than Static.

**Warning:** Physics bodies that are small have a chance to clip through this shape when moving fast. This happens because on one frame, the physics body may be on the "outside" of the shape, and on the next frame it may be "inside" it. **ConcavePolygonShape2D** is hollow, so it won't detect a collision.

**Performance:** Due to its complexity, **ConcavePolygonShape2D** is the slowest 2D collision shape to check collisions against. Its use should generally be limited to level geometry. If the polyline is closed, [CollisionPolygon2D](class_collisionpolygon2d.md)'s [CollisionPolygon2D.BUILD_SOLIDS](class_collisionpolygon2d.md) mode can be used, which decomposes the polygon into convex ones; see [ConvexPolygonShape2D](class_convexpolygonshape2d.md)'s documentation for instructions.

## Properties

| [PackedVector2Array](class_packedvector2array.md) | [segments](class_concavepolygonshape2d.md) | `PackedVector2Array()` |
| --- | --- | --- |

----

## Property Descriptions

[PackedVector2Array](class_packedvector2array.md) **segments** = `PackedVector2Array()` [🔗](class_concavepolygonshape2d.md)

- |void| **set_segments**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_segments**()

The array of points that make up the **ConcavePolygonShape2D**'s line segments. The array (of length divisible by two) is naturally divided into pairs (one pair for each segment); each pair consists of the starting point of a segment and the endpoint of a segment.

