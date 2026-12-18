---
title: "ConcavePolygonShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_concavepolygonshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_concavepolygonshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_concavepolygonshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c7ae4538a8b15703205d02f601e5b5dd97a9987da144622b452d0a1b12aedb46
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConcavePolygonShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D trimesh shape used for physics collision.

## Description

A 3D trimesh shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.md).

Being just a collection of interconnected triangles, **ConcavePolygonShape3D** is the most freely configurable single 3D shape. It can be used to form polyhedra of any nature, or even shapes that don't enclose a volume. However, **ConcavePolygonShape3D** is *hollow* even if the interconnected triangles do enclose a volume, which often makes it unsuitable for physics or detection.

**Note:** When used for collision, **ConcavePolygonShape3D** is intended to work with static [CollisionShape3D](class_collisionshape3d.md) nodes like [StaticBody3D](class_staticbody3d.md) and will likely not behave well for [CharacterBody3D](class_characterbody3d.md)s or [RigidBody3D](class_rigidbody3d.md)s in a mode other than Static.

**Warning:** Physics bodies that are small have a chance to clip through this shape when moving fast. This happens because on one frame, the physics body may be on the "outside" of the shape, and on the next frame it may be "inside" it. **ConcavePolygonShape3D** is hollow, so it won't detect a collision.

**Performance:** Due to its complexity, **ConcavePolygonShape3D** is the slowest 3D collision shape to check collisions against. Its use should generally be limited to level geometry. For convex geometry, [ConvexPolygonShape3D](class_convexpolygonshape3d.md) should be used. For dynamic physics bodies that need concave collision, several [ConvexPolygonShape3D](class_convexpolygonshape3d.md)s can be used to represent its collision by using convex decomposition; see [ConvexPolygonShape3D](class_convexpolygonshape3d.md)'s documentation for instructions.

## Tutorials

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

## Properties

| [bool](class_bool.md) | [backface_collision](class_concavepolygonshape3d.md) | `false` |
| --- | --- | --- |

## Methods

| [PackedVector3Array](class_packedvector3array.md) | [get_faces](class_concavepolygonshape3d.md)() \|const\| |
| --- | --- |
| \|void\| | [set_faces](class_concavepolygonshape3d.md)(faces\: [PackedVector3Array](class_packedvector3array.md)) |

----

## Property Descriptions

[bool](class_bool.md) **backface_collision** = `false` [🔗](class_concavepolygonshape3d.md)

- |void| **set_backface_collision_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_backface_collision_enabled**()

If set to `true`, collisions occur on both sides of the concave shape faces. Otherwise they occur only along the face normals.

----

## Method Descriptions

[PackedVector3Array](class_packedvector3array.md) **get_faces**() |const| [🔗](class_concavepolygonshape3d.md)

Returns the faces of the trimesh shape as an array of vertices. The array (of length divisible by three) is naturally divided into triples; each triple of vertices defines a triangle.

----

|void| **set_faces**(faces\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_concavepolygonshape3d.md)

Sets the faces of the trimesh shape from an array of vertices. The `faces` array should be composed of triples such that each triple of vertices defines a triangle.
