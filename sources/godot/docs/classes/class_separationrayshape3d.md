---
title: "SeparationRayShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_separationrayshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_separationrayshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_separationrayshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eb65bf62563f81beeda7798a4571f68f121fe0d35ef0df3b422d325e08f67907
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SeparationRayShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D ray shape used for physics collision that tries to separate itself from any collider.

## Description

A 3D ray shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.md). When a **SeparationRayShape3D** collides with an object, it tries to separate itself from it by moving its endpoint to the collision point. For example, a **SeparationRayShape3D** next to a character can allow it to instantly move up when touching stairs.

## Properties

| [float](class_float.md) | [length](class_separationrayshape3d.md) | `1.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [slide_on_slope](class_separationrayshape3d.md) | `false` |

----

## Property Descriptions

[float](class_float.md) **length** = `1.0` [🔗](class_separationrayshape3d.md)

- |void| **set_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_length**()

The ray's length.

----

[bool](class_bool.md) **slide_on_slope** = `false` [🔗](class_separationrayshape3d.md)

- |void| **set_slide_on_slope**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_slide_on_slope**()

If `false` (default), the shape always separates and returns a normal along its own direction.

If `true`, the shape can return the correct normal and separate in any direction, allowing sliding motion on slopes.
