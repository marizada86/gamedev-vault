---
title: "SpringBoneCollisionCapsule3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_springbonecollisioncapsule3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_springbonecollisioncapsule3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_springbonecollisioncapsule3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 936f01f71e42b402a56fd10d35d539806b9fc475a04006c0037b525b9f6a90e2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpringBoneCollisionCapsule3D

**Inherits:** [SpringBoneCollision3D](class_springbonecollision3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A capsule shape collision that interacts with [SpringBoneSimulator3D](class_springbonesimulator3d.md).

## Description

A capsule shape collision that interacts with [SpringBoneSimulator3D](class_springbonesimulator3d.md).

## Properties

| [float](class_float.md) | [height](class_springbonecollisioncapsule3d.md) | `0.5` |
| --- | --- | --- |
| [bool](class_bool.md) | [inside](class_springbonecollisioncapsule3d.md) | `false` |
| [float](class_float.md) | [mid_height](class_springbonecollisioncapsule3d.md) |  |
| [float](class_float.md) | [radius](class_springbonecollisioncapsule3d.md) | `0.1` |

----

## Property Descriptions

[float](class_float.md) **height** = `0.5` [🔗](class_springbonecollisioncapsule3d.md)

- |void| **set_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_height**()

The capsule's full height, including the hemispheres.

**Note:** The [height](class_springbonecollisioncapsule3d.md) of a capsule must be at least twice its [radius](class_springbonecollisioncapsule3d.md). Otherwise, the capsule becomes a sphere. If the [height](class_springbonecollisioncapsule3d.md) is less than twice the [radius](class_springbonecollisioncapsule3d.md), the properties adjust to a valid value.

----

[bool](class_bool.md) **inside** = `false` [🔗](class_springbonecollisioncapsule3d.md)

- |void| **set_inside**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_inside**()

If `true`, the collision acts to trap the joint within the collision.

----

[float](class_float.md) **mid_height** [🔗](class_springbonecollisioncapsule3d.md)

- |void| **set_mid_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_mid_height**()

The capsule's height, excluding the hemispheres. This is the height of the central cylindrical part in the middle of the capsule, and is the distance between the centers of the two hemispheres. This is a wrapper for [height](class_springbonecollisioncapsule3d.md).

----

[float](class_float.md) **radius** = `0.1` [🔗](class_springbonecollisioncapsule3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The capsule's radius.

**Note:** The [radius](class_springbonecollisioncapsule3d.md) of a capsule cannot be greater than half of its [height](class_springbonecollisioncapsule3d.md). Otherwise, the capsule becomes a sphere. If the [radius](class_springbonecollisioncapsule3d.md) is greater than half of the [height](class_springbonecollisioncapsule3d.md), the properties adjust to a valid value.
