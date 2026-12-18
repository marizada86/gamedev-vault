---
title: "OpenXRSpatialContextPersistenceConfig"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcontextpersistenceconfig.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcontextpersistenceconfig.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcontextpersistenceconfig.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0aa40be2ba3e33887fe15767bb1442a907de6f78210155de6b343bbbb5080494
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialContextPersistenceConfig

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRStructureBase](class_openxrstructurebase.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration header for spatial persistence.

## Description

Configuration header for spatial persistence. Pass this to [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md) as the next parameter to create a spatial context with spatial persistence capabilities.

## Methods

| \|void\| | [add_persistence_context](class_openxrspatialcontextpersistenceconfig.md)(persistence_context\: [RID](class_rid.md)) |
| --- | --- |
| [Array](class_array.md) | [get_persistence_contexts](class_openxrspatialcontextpersistenceconfig.md)() \|const\| |
| \|void\| | [remove_persistence_context](class_openxrspatialcontextpersistenceconfig.md)(persistence_context\: [RID](class_rid.md)) |

----

## Method Descriptions

|void| **add_persistence_context**(persistence_context\: [RID](class_rid.md)) [🔗](class_openxrspatialcontextpersistenceconfig.md)

Adds a persistence context to this configuration. You must add at least one persistence context to create a valid configuration. You can create a persistence context by calling [OpenXRSpatialAnchorCapability.create_persistence_context()](class_openxrspatialanchorcapability.md).

----

[Array](class_array.md) **get_persistence_contexts**() |const| [🔗](class_openxrspatialcontextpersistenceconfig.md)

Gets the persistence context(s) (as [RID](class_rid.md)s) received by [add_persistence_context()](class_openxrspatialcontextpersistenceconfig.md).

----

|void| **remove_persistence_context**(persistence_context\: [RID](class_rid.md)) [🔗](class_openxrspatialcontextpersistenceconfig.md)

Removes a persistence context.
