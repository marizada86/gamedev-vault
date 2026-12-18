---
title: "BoxShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_boxshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_boxshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_boxshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 87e57607453cecd4f6b40d9a459cba01d64a59cd9504fd0f870ede10137485fe
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoxShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D box shape used for physics collision.

## Description

A 3D box shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.md).

**Performance:** **BoxShape3D** is fast to check collisions against. It is faster than [CapsuleShape3D](class_capsuleshape3d.md) and [CylinderShape3D](class_cylindershape3d.md), but slower than [SphereShape3D](class_sphereshape3d.md).

## Tutorials

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

- [3D Kinematic Character Demo](https://store.godotengine.org/asset/godot-foundation/kinematic-character-3d-demo/)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

## Properties

| [Vector3](class_vector3.md) | [size](class_boxshape3d.md) | `Vector3(1, 1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector3](class_vector3.md) **size** = `Vector3(1, 1, 1)` [🔗](class_boxshape3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The box's width, height and depth.
