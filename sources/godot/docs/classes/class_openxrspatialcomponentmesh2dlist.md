---
title: "OpenXRSpatialComponentMesh2DList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentmesh2dlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentmesh2dlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentmesh2dlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d0a16a4d468a108bfa79f36fcc4075fcf77a66d5741fca0eab45f7e3ca1e7762
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentMesh2DList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries mesh2d result data.

## Description

Object for storing the queries 2D mesh result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [PackedInt32Array](class_packedint32array.md) | [get_indices](class_openxrspatialcomponentmesh2dlist.md)(snapshot\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [Transform3D](class_transform3d.md) | [get_transform](class_openxrspatialcomponentmesh2dlist.md)(index\: [int](class_int.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_vertices](class_openxrspatialcomponentmesh2dlist.md)(snapshot\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

[PackedInt32Array](class_packedint32array.md) **get_indices**(snapshot\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmesh2dlist.md)

Returns the mesh indices for the entity at this `index`.

----

[Transform3D](class_transform3d.md) **get_transform**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmesh2dlist.md)

Returns the transform for positioning our mesh for the entity at this `index`.

----

[PackedVector2Array](class_packedvector2array.md) **get_vertices**(snapshot\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmesh2dlist.md)

Returns the mesh vertices for the entity at this `index`.
