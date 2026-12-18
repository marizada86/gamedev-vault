---
title: "OpenXRSpatialComponentPersistenceList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentpersistencelist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentpersistencelist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentpersistencelist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4eb900fbdfa12d70bfcc2f862e2cc98fb1402995eaa79818b2bd9c54c8776f69
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentPersistenceList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the query persistence result data.

## Description

Object for storing the query persistence result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [int](class_int.md) | [get_persistent_state](class_openxrspatialcomponentpersistencelist.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [String](class_string.md) | [get_persistent_uuid](class_openxrspatialcomponentpersistencelist.md)(index\: [int](class_int.md)) \|const\| |

----

## Method Descriptions

[int](class_int.md) **get_persistent_state**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentpersistencelist.md)

Returns the persistent state (`XrSpatialPersistenceStateEXT`) for the entity at this `index`.

----

[String](class_string.md) **get_persistent_uuid**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentpersistencelist.md)

Returns the persistent uuid for the entity at this `index`.
