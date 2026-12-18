---
title: "CapsuleShape3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_capsuleshape3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_capsuleshape3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_capsuleshape3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 509bf8be1a85c4f1cec8e69f4030d45308ede67789c9ea4918af7f2dd7d889e0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CapsuleShape3D

**Inherits:** [Shape3D](class_shape3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 3D capsule shape used for physics collision.

## Description

A 3D capsule shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.md).

**Performance:** **CapsuleShape3D** is fast to check collisions against. It is faster than [CylinderShape3D](class_cylindershape3d.md), but slower than [SphereShape3D](class_sphereshape3d.md) and [BoxShape3D](class_boxshape3d.md).

## Tutorials

- [3D Physics Tests Demo](https://store.godotengine.org/asset/godot-foundation/physics-tests-3d-demo/)

## Properties

| [float](class_float.md) | [height](class_capsuleshape3d.md) | `2.0` |
| --- | --- | --- |
| [float](class_float.md) | [mid_height](class_capsuleshape3d.md) |  |
| [float](class_float.md) | [radius](class_capsuleshape3d.md) | `0.5` |

----

## Property Descriptions

[float](class_float.md) **height** = `2.0` [🔗](class_capsuleshape3d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The capsule's full height, including the hemispheres.

**Note:** The [height](class_capsuleshape3d.md) of a capsule must be at least twice its [radius](class_capsuleshape3d.md). Otherwise, the capsule becomes a sphere. If the [height](class_capsuleshape3d.md) is less than twice the [radius](class_capsuleshape3d.md), the properties adjust to a valid value.

----

[float](class_float.md) **mid_height** [🔗](class_capsuleshape3d.md)

- |void| **set_mid_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_mid_height**()

The capsule's height, excluding the hemispheres. This is the height of the central cylindrical part in the middle of the capsule, and is the distance between the centers of the two hemispheres. This is a wrapper for [height](class_capsuleshape3d.md).

----

[float](class_float.md) **radius** = `0.5` [🔗](class_capsuleshape3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The capsule's radius.

**Note:** The [radius](class_capsuleshape3d.md) of a capsule cannot be greater than half of its [height](class_capsuleshape3d.md). Otherwise, the capsule becomes a sphere. If the [radius](class_capsuleshape3d.md) is greater than half of the [height](class_capsuleshape3d.md), the properties adjust to a valid value.
