---
title: "CircleShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_circleshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_circleshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_circleshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f94fdc4dfde24f34c8282de02c750579964bed07ba42c158cbfe0a69f5e0bcbc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CircleShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D circle shape used for physics collision.

## Description

A 2D circle shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape2D](class_collisionshape2d.md).

**Performance:** **CircleShape2D** is fast to check collisions against. It is faster than [RectangleShape2D](class_rectangleshape2d.md) and [CapsuleShape2D](class_capsuleshape2d.md).

## Properties

| [float](class_float.md) | [radius](class_circleshape2d.md) | `10.0` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **radius** = `10.0` [🔗](class_circleshape2d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The circle's radius.
