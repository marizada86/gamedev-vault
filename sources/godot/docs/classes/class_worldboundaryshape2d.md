---
title: "WorldBoundaryShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_worldboundaryshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_worldboundaryshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_worldboundaryshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e608ea2acc2e3cda405e7f049fbe836d825175a334f419dc2e0717d2ebc0ad65
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# WorldBoundaryShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D world boundary (half-plane) shape used for physics collision.

## Description

A 2D world boundary shape, intended for use in physics. **WorldBoundaryShape2D** works like an infinite straight line that forces all physics bodies to stay above it. The line's normal determines which direction is considered as "above" and in the editor, the smaller line over it represents this direction. It can for example be used for endless flat floors.

## Properties

| [float](class_float.md) | [distance](class_worldboundaryshape2d.md) | `0.0` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [normal](class_worldboundaryshape2d.md) | `Vector2(0, -1)` |

----

## Property Descriptions

[float](class_float.md) **distance** = `0.0` [🔗](class_worldboundaryshape2d.md)

- |void| **set_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance**()

The distance from the origin to the line, expressed in terms of [normal](class_worldboundaryshape2d.md) (according to its direction and magnitude). Actual absolute distance from the origin to the line can be calculated as `abs(distance) / normal.length()`.

In the scalar equation of the line `ax + by = d`, this is `d`, while the `(a, b)` coordinates are represented by the [normal](class_worldboundaryshape2d.md) property.

----

[Vector2](class_vector2.md) **normal** = `Vector2(0, -1)` [🔗](class_worldboundaryshape2d.md)

- |void| **set_normal**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_normal**()

The line's normal, typically a unit vector. Its direction indicates the non-colliding half-plane. Can be of any length but zero. Defaults to [Vector2.UP](class_vector2.md).
