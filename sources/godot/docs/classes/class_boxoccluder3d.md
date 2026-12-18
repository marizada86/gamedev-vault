---
title: "BoxOccluder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_boxoccluder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_boxoccluder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_boxoccluder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2a20c16cc73e84c2d47154a7926bb35f6ce14b3b68cae46346989367e3d02044
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BoxOccluder3D

**Inherits:** [Occluder3D](class_occluder3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Cuboid shape for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.md).

## Description

**BoxOccluder3D** stores a cuboid shape that can be used by the engine's occlusion culling system.

See [OccluderInstance3D](class_occluderinstance3d.md)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Properties

| [Vector3](class_vector3.md) | [size](class_boxoccluder3d.md) | `Vector3(1, 1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector3](class_vector3.md) **size** = `Vector3(1, 1, 1)` [🔗](class_boxoccluder3d.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

The box's size in 3D units.
