---
title: "OpenXRSpatialComponentPlaneSemanticLabelList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentplanesemanticlabellist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentplanesemanticlabellist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentplanesemanticlabellist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5b48a10b8e004c4e6f2e9d47d03c2eab54ceb971db905dbeca55b19428879a7e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentPlaneSemanticLabelList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries plane semantic label result data.

## Description

Object for storing the queries plane semantic label result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) | [get_plane_semantic_label](class_openxrspatialcomponentplanesemanticlabellist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |

----

## Enumerations

enum **PlaneSemanticLabel**: [🔗](class_openxrspatialcomponentplanesemanticlabellist.md)

[PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) **PLANE_SEMANTIC_LABEL_UNCATEGORIZED** = `1`

Uncategorized plane.

[PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) **PLANE_SEMANTIC_LABEL_FLOOR** = `2`

Plane represents a floor.

[PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) **PLANE_SEMANTIC_LABEL_WALL** = `3`

Plane represents a wall.

[PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) **PLANE_SEMANTIC_LABEL_CEILING** = `4`

Plane represents a ceiling.

[PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) **PLANE_SEMANTIC_LABEL_TABLE** = `5`

Plane represents the surface of a table.

----

## Method Descriptions

[PlaneSemanticLabel](class_openxrspatialcomponentplanesemanticlabellist.md) **get_plane_semantic_label**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentplanesemanticlabellist.md)

Returns the plane semantic label for the parent entity at this `index`.
