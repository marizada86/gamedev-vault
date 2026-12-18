---
title: "OpenXRSpatialComponentMesh3DList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentmesh3dlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentmesh3dlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentmesh3dlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3815517d9995d717e02ce9b190248e02895b04f53c174ed2c5a8f88eb07618b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentMesh3DList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries mesh3d result data.

## Description

Object for storing the queries 3d mesh result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [Mesh](class_mesh.md) | [get_mesh](class_openxrspatialcomponentmesh3dlist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [Transform3D](class_transform3d.md) | [get_transform](class_openxrspatialcomponentmesh3dlist.md)(index\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

[Mesh](class_mesh.md) **get_mesh**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmesh3dlist.md)

Returns the mesh for the entity at this `index`.

----

[Transform3D](class_transform3d.md) **get_transform**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmesh3dlist.md)

Returns the transform for positioning our mesh for the entity at this `index`.
