---
title: "SphereOccluder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_sphereoccluder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_sphereoccluder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_sphereoccluder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2889913831e3900d2e15eaa97c44b6ea1bc3ad2b0916106c4c61552ac83f2ce6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SphereOccluder3D

**Inherits:** [Occluder3D](class_occluder3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Spherical shape for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.md).

## Description

**SphereOccluder3D** stores a sphere shape that can be used by the engine's occlusion culling system.

See [OccluderInstance3D](class_occluderinstance3d.md)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Properties

| [float](class_float.md) | [radius](class_sphereoccluder3d.md) | `1.0` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **radius** = `1.0` [🔗](class_sphereoccluder3d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The sphere's radius in 3D units.
