---
title: "OpenXRSpatialCapabilityConfigurationMicroQrCode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcapabilityconfigurationmicroqrcode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcapabilityconfigurationmicroqrcode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcapabilityconfigurationmicroqrcode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e7cd287cc6c64e7d40b1050940bc86fbea227d41aa000f9acbdf0db4d64fc7f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialCapabilityConfigurationMicroQrCode

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration header for QR code markers.

## Description

Configuration header for QR code markers. Pass this to [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md) to create a spatial context that can detect QR code markers.

## Methods

| [PackedInt64Array](class_packedint64array.md) | [get_enabled_components](class_openxrspatialcapabilityconfigurationmicroqrcode.md)() \|const\| |
| --- | --- |

----

## Method Descriptions

[PackedInt64Array](class_packedint64array.md) **get_enabled_components**() |const| [🔗](class_openxrspatialcapabilityconfigurationmicroqrcode.md)

Returns the components enabled by this configuration.

**Note:** Only valid after this configuration was used to create a spatial context.
