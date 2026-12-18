---
title: "OpenXRSpatialComponentData"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentdata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentdata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentdata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 12331125a6d2cddd06a3f404daa86d43b40bd2b3ca25a2fe1f6bd89c3401f037
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentData

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRSpatialComponentAnchorList](class_openxrspatialcomponentanchorlist.md), [OpenXRSpatialComponentBounded2DList](class_openxrspatialcomponentbounded2dlist.md), [OpenXRSpatialComponentBounded3DList](class_openxrspatialcomponentbounded3dlist.md), [OpenXRSpatialComponentMarkerList](class_openxrspatialcomponentmarkerlist.md), [OpenXRSpatialComponentMesh2DList](class_openxrspatialcomponentmesh2dlist.md), [OpenXRSpatialComponentMesh3DList](class_openxrspatialcomponentmesh3dlist.md), [OpenXRSpatialComponentParentList](class_openxrspatialcomponentparentlist.md), [OpenXRSpatialComponentPersistenceList](class_openxrspatialcomponentpersistencelist.md), [OpenXRSpatialComponentPlaneAlignmentList](class_openxrspatialcomponentplanealignmentlist.md), [OpenXRSpatialComponentPlaneSemanticLabelList](class_openxrspatialcomponentplanesemanticlabellist.md), [OpenXRSpatialComponentPolygon2DList](class_openxrspatialcomponentpolygon2dlist.md), [OpenXRSpatialQueryResultData](class_openxrspatialqueryresultdata.md)

Object for storing OpenXR spatial entity component data.

## Description

Object for storing OpenXR spatial entity component data.

## Methods

| [int](class_int.md) | [_get_component_type](class_openxrspatialcomponentdata.md)() \|virtual\| \|const\| |
| --- | --- |
| [int](class_int.md) | [_get_structure_data](class_openxrspatialcomponentdata.md)(next\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_set_capacity](class_openxrspatialcomponentdata.md)(capacity\: [int](class_int.md)) \|virtual\| |
| [int](class_int.md) | [get_component_type](class_openxrspatialcomponentdata.md)() \|const\| |
| \|void\| | [set_capacity](class_openxrspatialcomponentdata.md)(capacity\: [int](class_int.md)) |

----

## Method Descriptions

[int](class_int.md) **_get_component_type**() |virtual| |const| [🔗](class_openxrspatialcomponentdata.md)

Return the component type for the component we store data for.

----

[int](class_int.md) **_get_structure_data**(next\: [int](class_int.md)) |virtual| [🔗](class_openxrspatialcomponentdata.md)

Return a pointer to the structure data that will be submitted along with the snapshot query. This pointer must remain valid as long as this object is instantiated.

----

|void| **_set_capacity**(capacity\: [int](class_int.md)) |virtual| [🔗](class_openxrspatialcomponentdata.md)

Sets the expected capacity as provided by the spatial entities query system. Buffers should be initialized with the correct storage.

----

[int](class_int.md) **get_component_type**() |const| [🔗](class_openxrspatialcomponentdata.md)

Gets this **OpenXRSpatialComponentData**'s `XrSpatialComponentTypeEXT`.

----

|void| **set_capacity**(capacity\: [int](class_int.md)) [🔗](class_openxrspatialcomponentdata.md)

Sets the expected capacity as provided by the spatial entities query system. Buffers should be initialized with the correct storage.
