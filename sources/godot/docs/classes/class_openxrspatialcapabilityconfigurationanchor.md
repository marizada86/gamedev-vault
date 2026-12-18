---
title: "OpenXRSpatialCapabilityConfigurationAnchor"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcapabilityconfigurationanchor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcapabilityconfigurationanchor.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcapabilityconfigurationanchor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c66bcc5bf4ccbf1b6284fb590c42c8519ba3432f6ae716cdb8982ec655ab296
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialCapabilityConfigurationAnchor

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration header for spatial anchors.

## Description

Configuration header for spatial anchors. Pass this to [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md) to create a spatial context with spatial anchor capabilities.

## Methods

| [PackedInt64Array](class_packedint64array.md) | [get_enabled_components](class_openxrspatialcapabilityconfigurationanchor.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[PackedInt64Array](class_packedint64array.md) **get_enabled_components**() |const| [🔗](class_openxrspatialcapabilityconfigurationanchor.md)

Returns the components enabled by this configuration.

**Note:** Only valid after this configuration was used to create a spatial context.
