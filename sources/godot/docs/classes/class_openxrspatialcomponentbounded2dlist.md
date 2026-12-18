---
title: "OpenXRSpatialComponentBounded2DList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentbounded2dlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentbounded2dlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentbounded2dlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5bf12ba1349eab17e0bfd0f6f3647efea06a98785350f4a9a0112607a9acef6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentBounded2DList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries bounded2d result data.

## Description

Object for storing the queries 2D bounding rectangle result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [Transform3D](class_transform3d.md) | [get_center_pose](class_openxrspatialcomponentbounded2dlist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [Vector2](class_vector2.md) | [get_size](class_openxrspatialcomponentbounded2dlist.md)(index\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

[Transform3D](class_transform3d.md) **get_center_pose**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentbounded2dlist.md)

Returns the center of our bounding rectangle for the entity at this `index`.

----

[Vector2](class_vector2.md) **get_size**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentbounded2dlist.md)

Returns the size of our bounding rectangle for the entity at this `index`.
