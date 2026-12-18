---
title: "Occluder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_occluder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_occluder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_occluder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f136bdd79e205d719374aef5a427c541c624b1bfc622d37914b620a95ba018ee
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Occluder3D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [ArrayOccluder3D](class_arrayoccluder3d.md), [BoxOccluder3D](class_boxoccluder3d.md), [PolygonOccluder3D](class_polygonoccluder3d.md), [QuadOccluder3D](class_quadoccluder3d.md), [SphereOccluder3D](class_sphereoccluder3d.md)

Occluder shape resource for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.md).

## Description

**Occluder3D** stores an occluder shape that can be used by the engine's occlusion culling system.

See [OccluderInstance3D](class_occluderinstance3d.md)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Methods

| [PackedInt32Array](class_packedint32array.md) | [get_indices](class_occluder3d.md)() \|const\| |
| --- | --- |
| [PackedVector3Array](class_packedvector3array.md) | [get_vertices](class_occluder3d.md)() \|const\| |

----

## Method Descriptions

[PackedInt32Array](class_packedint32array.md) **get_indices**() |const| [🔗](class_occluder3d.md)

Returns the occluder shape's vertex indices.

----

[PackedVector3Array](class_packedvector3array.md) **get_vertices**() |const| [🔗](class_occluder3d.md)

Returns the occluder shape's vertex positions.
