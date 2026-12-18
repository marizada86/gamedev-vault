---
title: "ArrayOccluder3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_arrayoccluder3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_arrayoccluder3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_arrayoccluder3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9f1ebfb00f4c412416ed0564b81a346ae60e9cfbb67b666622cddabcf114a0e7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ArrayOccluder3D

**Inherits:** [Occluder3D](class_occluder3d.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

3D polygon shape for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.md).

## Description

**ArrayOccluder3D** stores an arbitrary 3D polygon shape that can be used by the engine's occlusion culling system. This is analogous to [ArrayMesh](class_arraymesh.md), but for occluders.

See [OccluderInstance3D](class_occluderinstance3d.md)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.md)

## Properties

| [PackedInt32Array](class_packedint32array.md) | [indices](class_arrayoccluder3d.md) | `PackedInt32Array()` |
| --- | --- | --- |
| [PackedVector3Array](class_packedvector3array.md) | [vertices](class_arrayoccluder3d.md) | `PackedVector3Array()` |

## Methods

| \|void\| | [set_arrays](class_arrayoccluder3d.md)(vertices\: [PackedVector3Array](class_packedvector3array.md), indices\: [PackedInt32Array](class_packedint32array.md)) |
| --- | --- |

----

## Property Descriptions

[PackedInt32Array](class_packedint32array.md) **indices** = `PackedInt32Array()` [🔗](class_arrayoccluder3d.md)

- |void| **set_indices**(value\: [PackedInt32Array](class_packedint32array.md))
- [PackedInt32Array](class_packedint32array.md) **get_indices**()

The occluder's index position. Indices determine which points from the [vertices](class_arrayoccluder3d.md) array should be drawn, and in which order.

**Note:** The occluder is always updated after setting this value. If creating occluders procedurally, consider using [set_arrays()](class_arrayoccluder3d.md) instead to avoid updating the occluder twice when it's created.

----

[PackedVector3Array](class_packedvector3array.md) **vertices** = `PackedVector3Array()` [🔗](class_arrayoccluder3d.md)

- |void| **set_vertices**(value\: [PackedVector3Array](class_packedvector3array.md))
- [PackedVector3Array](class_packedvector3array.md) **get_vertices**()

The occluder's vertex positions in local 3D coordinates.

**Note:** The occluder is always updated after setting this value. If creating occluders procedurally, consider using [set_arrays()](class_arrayoccluder3d.md) instead to avoid updating the occluder twice when it's created.

----

## Method Descriptions

|void| **set_arrays**(vertices\: [PackedVector3Array](class_packedvector3array.md), indices\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_arrayoccluder3d.md)

Sets [indices](class_arrayoccluder3d.md) and [vertices](class_arrayoccluder3d.md), while updating the final occluder only once after both values are set.
