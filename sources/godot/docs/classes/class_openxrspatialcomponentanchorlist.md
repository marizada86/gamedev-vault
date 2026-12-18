---
title: "OpenXRSpatialComponentAnchorList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentanchorlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentanchorlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentanchorlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f2f971fede1e2ec0c917bb5bfdb2f8ea746f3a4d1c9ef5936bcb58275305afa4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentAnchorList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries anchor result data.

## Description

Object for storing the queries anchor result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [Transform3D](class_transform3d.md) | [get_entity_pose](class_openxrspatialcomponentanchorlist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |

----

## Method Descriptions

[Transform3D](class_transform3d.md) **get_entity_pose**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentanchorlist.md)

Returns the transform for the entity at this `index`.
