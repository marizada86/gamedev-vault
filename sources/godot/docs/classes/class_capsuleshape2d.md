---
title: "CapsuleShape2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_capsuleshape2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_capsuleshape2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_capsuleshape2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f1bc671a28cbf0bbf8f56996872111f8adcb3c839c7e8481d56a3d4e9c273966
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CapsuleShape2D

**Inherits:** [Shape2D](class_shape2d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D capsule shape used for physics collision.

## Description

A 2D capsule shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape2D](class_collisionshape2d.md).

**Performance:** **CapsuleShape2D** is fast to check collisions against, but it is slower than [RectangleShape2D](class_rectangleshape2d.md) and [CircleShape2D](class_circleshape2d.md).

## Properties

| [float](class_float.md) | [height](class_capsuleshape2d.md) | `30.0` |
| --- | --- | --- |
| [float](class_float.md) | [mid_height](class_capsuleshape2d.md) |  |
| [float](class_float.md) | [radius](class_capsuleshape2d.md) | `10.0` |

----

## Property Descriptions

[float](class_float.md) **height** = `30.0` [🔗](class_capsuleshape2d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The capsule's full height, including the semicircles.

**Note:** The [height](class_capsuleshape2d.md) of a capsule must be at least twice its [radius](class_capsuleshape2d.md). Otherwise, the capsule becomes a circle. If the [height](class_capsuleshape2d.md) is less than twice the [radius](class_capsuleshape2d.md), the properties adjust to a valid value.

----

[float](class_float.md) **mid_height** [🔗](class_capsuleshape2d.md)

- |void| **set_mid_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_mid_height**()

The capsule's height, excluding the semicircles. This is the height of the central rectangular part in the middle of the capsule, and is the distance between the centers of the two semicircles. This is a wrapper for [height](class_capsuleshape2d.md).

----

[float](class_float.md) **radius** = `10.0` [🔗](class_capsuleshape2d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The capsule's radius.

**Note:** The [radius](class_capsuleshape2d.md) of a capsule cannot be greater than half of its [height](class_capsuleshape2d.md). Otherwise, the capsule becomes a circle. If the [radius](class_capsuleshape2d.md) is greater than half of the [height](class_capsuleshape2d.md), the properties adjust to a valid value.
