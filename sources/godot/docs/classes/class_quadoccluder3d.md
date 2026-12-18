---
title: "QuadOccluder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_quadoccluder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_quadoccluder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_quadoccluder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e063cd5b890b2828eb8b8aa2eed1392a40985e6bb3a4d9b2d02ae9ac6ddf0c13
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# QuadOccluder3D

**Inherits:** [Occluder3D](class_occluder3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Flat plane shape for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.md).

## Description

**QuadOccluder3D** stores a flat plane shape that can be used by the engine's occlusion culling system. See also [PolygonOccluder3D](class_polygonoccluder3d.md) if you need to customize the quad's shape.

See [OccluderInstance3D](class_occluderinstance3d.md)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Properties

| [Vector2](class_vector2.md) | [size](class_quadoccluder3d.md) | `Vector2(1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector2](class_vector2.md) **size** = `Vector2(1, 1)` [🔗](class_quadoccluder3d.md)

- |void| **set_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_size**()

The quad's size in 3D units.
