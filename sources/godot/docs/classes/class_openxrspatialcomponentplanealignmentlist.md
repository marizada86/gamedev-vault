---
title: "OpenXRSpatialComponentPlaneAlignmentList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentplanealignmentlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentplanealignmentlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentplanealignmentlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 35f4e13eb417b35874c11f164917d4da05dab433ba4231c20de8b57ed45d122e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentPlaneAlignmentList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries plane alignment result data.

## Description

Object for storing the queries plane alignment result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) | [get_plane_alignment](class_openxrspatialcomponentplanealignmentlist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |

----

## Enumerations

enum **PlaneAlignment**: [🔗](class_openxrspatialcomponentplanealignmentlist.md)

[PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **PLANE_ALIGNMENT_HORIZONTAL_UPWARD** = `0`

Plane is facing upward.

[PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **PLANE_ALIGNMENT_HORIZONTAL_DOWNWARD** = `1`

Plane is facing downwards.

[PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **PLANE_ALIGNMENT_VERTICAL** = `2`

Plane is vertically aligned.

[PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **PLANE_ALIGNMENT_ARBITRARY** = `3`

Plane has an arbitrary alignment.

----

## Method Descriptions

[PlaneAlignment](class_openxrspatialcomponentplanealignmentlist.md) **get_plane_alignment**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentplanealignmentlist.md)

Returns the plane alignment for the parent entity at this `index`.
