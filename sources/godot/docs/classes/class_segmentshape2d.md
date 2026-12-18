---
title: "SegmentShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_segmentshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_segmentshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_segmentshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 435688e22d5f6917e5525a1f9abcbc498cbd4b3b356f2b664009259292d0cf8c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SegmentShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D line segment shape used for physics collision.

## Description

A 2D line segment shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape2D](class_collisionshape2d.md).

## Properties

| [Vector2](class_vector2.md) | [a](class_segmentshape2d.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [b](class_segmentshape2d.md) | `Vector2(0, 10)` |

----

## Property Descriptions

[Vector2](class_vector2.md) **a** = `Vector2(0, 0)` [🔗](class_segmentshape2d.md)

- |void| **set_a**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_a**()

The segment's first point position.

----

[Vector2](class_vector2.md) **b** = `Vector2(0, 10)` [🔗](class_segmentshape2d.md)

- |void| **set_b**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_b**()

The segment's second point position.
