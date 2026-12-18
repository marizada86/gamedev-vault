---
title: "OpenXRSpatialQueryResultData"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialqueryresultdata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialqueryresultdata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialqueryresultdata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 14392e1c1e89b353a26469a77ad2db916a88e5a3dfd28f65a591677b9e7d3983
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialQueryResultData

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the main query result data.

## Description

Object for storing the main query result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md). This must always be the first component requested.

## Methods

| [int](class_int.md) | [get_capacity](class_openxrspatialqueryresultdata.md)() \|const\| |
| --- | --- |
| [int](class_int.md) | [get_entity_id](class_openxrspatialqueryresultdata.md)(index\: [int](class_int.md)) \|const\| |
| [EntityTrackingState](class_openxrspatialentitytracker.md) | [get_entity_state](class_openxrspatialqueryresultdata.md)(index\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

[int](class_int.md) **get_capacity**() |const| [🔗](class_openxrspatialqueryresultdata.md)

Returns the number of entities that were retrieved.

----

[int](class_int.md) **get_entity_id**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialqueryresultdata.md)

Returns the entity id (`XrSpatialEntityIdEXT`) for the entity at this `index`.

----

[EntityTrackingState](class_openxrspatialentitytracker.md) **get_entity_state**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialqueryresultdata.md)

Returns the entity state for the entity at this `index`.
