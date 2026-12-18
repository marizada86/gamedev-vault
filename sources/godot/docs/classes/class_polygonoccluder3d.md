---
title: "PolygonOccluder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_polygonoccluder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_polygonoccluder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_polygonoccluder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 64a38b52637d2a3bdee27f3da437b528c930dae942f4d730cbcb1d90cac48bff
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PolygonOccluder3D

**Inherits:** [Occluder3D](class_occluder3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Flat 2D polygon shape for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.md).

## Description

**PolygonOccluder3D** stores a polygon shape that can be used by the engine's occlusion culling system. When an [OccluderInstance3D](class_occluderinstance3d.md) with a **PolygonOccluder3D** is selected in the editor, an editor will appear at the top of the 3D viewport so you can add/remove points. All points must be placed on the same 2D plane, which means it is not possible to create arbitrary 3D shapes with a single **PolygonOccluder3D**. To use arbitrary 3D shapes as occluders, use [ArrayOccluder3D](class_arrayoccluder3d.md) or [OccluderInstance3D](class_occluderinstance3d.md)'s baking feature instead.

See [OccluderInstance3D](class_occluderinstance3d.md)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Properties

| [PackedVector2Array](class_packedvector2array.md) | [polygon](class_polygonoccluder3d.md) | `PackedVector2Array()` |
| --- | --- | --- |

----

## Property Descriptions

[PackedVector2Array](class_packedvector2array.md) **polygon** = `PackedVector2Array()` [🔗](class_polygonoccluder3d.md)

- |void| **set_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_polygon**()

The polygon to use for occlusion culling. The polygon can be convex or concave, but it should have as few points as possible to maximize performance.

The polygon must *not* have intersecting lines. Otherwise, triangulation will fail (with an error message printed).

