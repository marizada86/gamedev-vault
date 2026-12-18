---
title: "SphereShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_sphereshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_sphereshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_sphereshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 20ba3146dc97453a151f820ad2a79c4ae9dca758f5a1c4438299599730d7f801
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SphereShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D sphere shape used for physics collision.

## Description

A 3D sphere shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.md).

**Performance:** **SphereShape3D** is fast to check collisions against. It is faster than [BoxShape3D](class_boxshape3d.md), [CapsuleShape3D](class_capsuleshape3d.md), and [CylinderShape3D](class_cylindershape3d.md).

## Tutorials

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

## Properties

| [float](class_float.md) | [radius](class_sphereshape3d.md) | `0.5` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **radius** = `0.5` [🔗](class_sphereshape3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The sphere's radius. The shape's diameter is double the radius.
