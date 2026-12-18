---
title: "CylinderShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cylindershape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cylindershape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cylindershape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f7c292c0e86caf9122fcb2c82bb4ad3e8bab4f491ebce4758b0376ff7e7c65e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CylinderShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D cylinder shape used for physics collision.

## Description

A 3D cylinder shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.md).

**Note:** There are several known bugs with cylinder collision shapes. Using [CapsuleShape3D](class_capsuleshape3d.md) or [BoxShape3D](class_boxshape3d.md) instead is recommended.

**Performance:** **CylinderShape3D** is fast to check collisions against, but it is slower than [CapsuleShape3D](class_capsuleshape3d.md), [BoxShape3D](class_boxshape3d.md), and [SphereShape3D](class_sphereshape3d.md).

## Tutorials

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [float](class_float.md) | [height](class_cylindershape3d.md) | `2.0` |
| --- | --- | --- |
| [float](class_float.md) | [radius](class_cylindershape3d.md) | `0.5` |

----

## Property Descriptions

[float](class_float.md) **height** = `2.0` [🔗](class_cylindershape3d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The cylinder's height.

----

[float](class_float.md) **radius** = `0.5` [🔗](class_cylindershape3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The cylinder's radius.
