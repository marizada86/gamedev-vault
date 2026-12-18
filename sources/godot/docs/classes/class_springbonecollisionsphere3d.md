---
title: "SpringBoneCollisionSphere3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_springbonecollisionsphere3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_springbonecollisionsphere3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_springbonecollisionsphere3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f526a3c8697eb6c65ed11fd0fb38b85ba5fc0949bcd588cb87dc2db9f403710b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpringBoneCollisionSphere3D

**Inherits:** [SpringBoneCollision3D](class_springbonecollision3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A sphere shape collision that interacts with [SpringBoneSimulator3D](class_springbonesimulator3d.md).

## Description

A sphere shape collision that interacts with [SpringBoneSimulator3D](class_springbonesimulator3d.md).

## Properties

| [bool](class_bool.md) | [inside](class_springbonecollisionsphere3d.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [radius](class_springbonecollisionsphere3d.md) | `0.1` |

----

## Property Descriptions

[bool](class_bool.md) **inside** = `false` [🔗](class_springbonecollisionsphere3d.md)

- |void| **set_inside**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_inside**()

If `true`, the collision acts to trap the joint within the collision.

----

[float](class_float.md) **radius** = `0.1` [🔗](class_springbonecollisionsphere3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The sphere's radius.
