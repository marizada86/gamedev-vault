---
title: "RDAccelerationStructureGeometry"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rdaccelerationstructuregeometry.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rdaccelerationstructuregeometry.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rdaccelerationstructuregeometry.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8b8615ea214f6a979258c133ebaa30fd73e8ae345d361e727e654790e7276366
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RDAccelerationStructureGeometry

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Acceleration structure geometry (used by [RenderingDevice](class_renderingdevice.md)).

## Description

**RDAccelerationStructureGeometry** describes a set of triangles used as raytracing geometry in the [RenderingDevice.blas_create()](class_renderingdevice.md) method.

The geometry is always in triangle list form, either indexed or non-indexed. Triangle strips are not supported.

## Properties

| \|bitfield\|\[[AccelerationStructureGeometryFlagBits](class_renderingdevice.md)\] | [flags](class_rdaccelerationstructuregeometry.md) | `0` |
| --- | --- | --- |
| [RID](class_rid.md) | [index_buffer](class_rdaccelerationstructuregeometry.md) | `RID()` |
| [int](class_int.md) | [index_count](class_rdaccelerationstructuregeometry.md) | `0` |
| [int](class_int.md) | [index_offset](class_rdaccelerationstructuregeometry.md) | `0` |
| [RID](class_rid.md) | [vertex_buffer](class_rdaccelerationstructuregeometry.md) | `RID()` |
| [int](class_int.md) | [vertex_count](class_rdaccelerationstructuregeometry.md) | `0` |
| [DataFormat](class_renderingdevice.md) | [vertex_format](class_rdaccelerationstructuregeometry.md) | `232` |
| [int](class_int.md) | [vertex_offset](class_rdaccelerationstructuregeometry.md) | `0` |
| [int](class_int.md) | [vertex_stride](class_rdaccelerationstructuregeometry.md) | `0` |

----

## Property Descriptions

|bitfield|\[[AccelerationStructureGeometryFlagBits](class_renderingdevice.md)\] **flags** = `0` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_flags**(value\: |bitfield|\[[AccelerationStructureGeometryFlagBits](class_renderingdevice.md)\])
- |bitfield|\[[AccelerationStructureGeometryFlagBits](class_renderingdevice.md)\] **get_flags**()

Flags for the geometry.

----

[RID](class_rid.md) **index_buffer** = `RID()` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_index_buffer**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_index_buffer**()

Buffer containing vertex indices. If `null`, triangles are non-indexed.

----

[int](class_int.md) **index_count** = `0` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_index_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_index_count**()

Number of indices used by this geometry in [index_buffer](class_rdaccelerationstructuregeometry.md).

----

[int](class_int.md) **index_offset** = `0` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_index_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_index_offset**()

Byte offset of the first index in [index_buffer](class_rdaccelerationstructuregeometry.md).

----

[RID](class_rid.md) **vertex_buffer** = `RID()` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_vertex_buffer**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_vertex_buffer**()

Buffer containing vertices.

----

[int](class_int.md) **vertex_count** = `0` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_vertex_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_vertex_count**()

Number of vertices used by this geometry in [vertex_buffer](class_rdaccelerationstructuregeometry.md).

----

[DataFormat](class_renderingdevice.md) **vertex_format** = `232` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_vertex_format**(value\: [DataFormat](class_renderingdevice.md))
- [DataFormat](class_renderingdevice.md) **get_vertex_format**()

Format of the vertices in [vertex_buffer](class_rdaccelerationstructuregeometry.md).

----

[int](class_int.md) **vertex_offset** = `0` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_vertex_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_vertex_offset**()

Byte offset of the first vertex in [vertex_buffer](class_rdaccelerationstructuregeometry.md).

----

[int](class_int.md) **vertex_stride** = `0` [🔗](class_rdaccelerationstructuregeometry.md)

- |void| **set_vertex_stride**(value\: [int](class_int.md))
- [int](class_int.md) **get_vertex_stride**()

Number of bytes between each vertex in [vertex_buffer](class_rdaccelerationstructuregeometry.md).
