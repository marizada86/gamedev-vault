---
title: "RectangleShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rectangleshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rectangleshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rectangleshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: afe79a699bc2a03c8bfc67b69365005d4c4efaf4f1c5f1661591d6a9171ec484
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RectangleShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D rectangle shape used for physics collision.

## Description

A 2D rectangle shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape2D](class_collisionshape2d.md).

**Performance:** **RectangleShape2D** is fast to check collisions against. It is faster than [CapsuleShape2D](class_capsuleshape2d.md), but slower than [CircleShape2D](class_circleshape2d.md).

## Tutorials

- [2D Pong Demo](https://store.godotengine.org/asset/godot-foundation/pong-with-gdscript-demo/)

- [2D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-2d-demo/)

## Properties

| [Vector2](class_vector2.md) | [size](class_rectangleshape2d.md) | `Vector2(20, 20)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector2](class_vector2.md) **size** = `Vector2(20, 20)` [🔗](class_rectangleshape2d.md)

- |void| **set_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size**()

The rectangle's width and height.
