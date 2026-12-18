---
title: "OpenXRSpatialCapabilityConfigurationPlaneTracking"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcapabilityconfigurationplanetracking.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcapabilityconfigurationplanetracking.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcapabilityconfigurationplanetracking.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a66bc6c8408501aebb53ce259f33c62c9903ab5e24c479473b82302786d3fbb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialCapabilityConfigurationPlaneTracking

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration header for plane tracking.

## Description

Configuration header for plane tracking. Pass this to [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md) to create a spatial context with plane tracking capabilities.

## Methods

| [PackedInt64Array](class_packedint64array.md) | [get_enabled_components](class_openxrspatialcapabilityconfigurationplanetracking.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [supports_labels](class_openxrspatialcapabilityconfigurationplanetracking.md)() |
| [bool](class_bool.md) | [supports_mesh_2d](class_openxrspatialcapabilityconfigurationplanetracking.md)() |
| [bool](class_bool.md) | [supports_polygons](class_openxrspatialcapabilityconfigurationplanetracking.md)() |

----

## Method Descriptions

[PackedInt64Array](class_packedint64array.md) **get_enabled_components**() |const| [🔗](class_openxrspatialcapabilityconfigurationplanetracking.md)

Returns the components enabled by this configuration.

**Note:** Only valid after this configuration was used to create a spatial context.

----

[bool](class_bool.md) **supports_labels**() [🔗](class_openxrspatialcapabilityconfigurationplanetracking.md)

Returns `true` if we support the plane semantic label component (only valid after the OpenXR session has started). You can query these using the [OpenXRSpatialComponentPlaneSemanticLabelList](class_openxrspatialcomponentplanesemanticlabellist.md) data object.

----

[bool](class_bool.md) **supports_mesh_2d**() [🔗](class_openxrspatialcapabilityconfigurationplanetracking.md)

Returns `true` if we support the mesh 2D component (only valid after the OpenXR session has started). You can query these using the [OpenXRSpatialComponentMesh2DList](class_openxrspatialcomponentmesh2dlist.md) data object.

----

[bool](class_bool.md) **supports_polygons**() [🔗](class_openxrspatialcapabilityconfigurationplanetracking.md)

Returns `true` if we support the polygon 2D component (only valid after the OpenXR session has started). You can query these using the [OpenXRSpatialComponentPolygon2DList](class_openxrspatialcomponentpolygon2dlist.md) data object.
