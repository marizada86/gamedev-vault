---
title: "OpenXRSpatialComponentParentList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentparentlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentparentlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentparentlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 60f8b5c9a462b71b91a4473e6c8554da9853dc3a768868bad8964890c86acb68
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentParentList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries parent result data.

## Description

Object for storing the queries parent result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [RID](class_rid.md) | [get_parent](class_openxrspatialcomponentparentlist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |

----

## Method Descriptions

[RID](class_rid.md) **get_parent**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentparentlist.md)

Returns the RID for the parent entity at this `index`.
