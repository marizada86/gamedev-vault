---
title: "OpenXRSpatialCapabilityConfigurationBaseHeader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcapabilityconfigurationbaseheader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcapabilityconfigurationbaseheader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcapabilityconfigurationbaseheader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ed0261f091c9e46b675147f64d34de3805a95663919f0d09a503da71fc61f837
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialCapabilityConfigurationBaseHeader

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRSpatialCapabilityConfigurationAnchor](class_openxrspatialcapabilityconfigurationanchor.md), [OpenXRSpatialCapabilityConfigurationAprilTag](class_openxrspatialcapabilityconfigurationapriltag.md), [OpenXRSpatialCapabilityConfigurationAruco](class_openxrspatialcapabilityconfigurationaruco.md), [OpenXRSpatialCapabilityConfigurationMicroQrCode](class_openxrspatialcapabilityconfigurationmicroqrcode.md), [OpenXRSpatialCapabilityConfigurationPlaneTracking](class_openxrspatialcapabilityconfigurationplanetracking.md), [OpenXRSpatialCapabilityConfigurationQrCode](class_openxrspatialcapabilityconfigurationqrcode.md)

Wrapper base class for OpenXR Spatial Capability Configuration headers.

## Description

Wrapper base class for OpenXR Spatial Capability Configuration headers. This class needs to be implemented for each capability configuration structure usable within OpenXR's spatial entities system.

## Methods

| [int](class_int.md) | [_get_configuration](class_openxrspatialcapabilityconfigurationbaseheader.md)() \|virtual\| |
| --- | --- |
| [bool](class_bool.md) | [_has_valid_configuration](class_openxrspatialcapabilityconfigurationbaseheader.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [get_configuration](class_openxrspatialcapabilityconfigurationbaseheader.md)() |
| [bool](class_bool.md) | [has_valid_configuration](class_openxrspatialcapabilityconfigurationbaseheader.md)() \|const\| |

----

## Method Descriptions

[int](class_int.md) **_get_configuration**() |virtual| [🔗](class_openxrspatialcapabilityconfigurationbaseheader.md)

Return a pointer (encoded as an `int64_t`) to a struct holding the spatial capability configuration data. The memory for this struct should remain accessible as long as this object remains instantiated.

----

[bool](class_bool.md) **_has_valid_configuration**() |virtual| |const| [🔗](class_openxrspatialcapabilityconfigurationbaseheader.md)

Return `true` if this object contains a valid configuration that can be retrieved when calling [_get_configuration()](class_openxrspatialcapabilityconfigurationbaseheader.md).

----

[int](class_int.md) **get_configuration**() [🔗](class_openxrspatialcapabilityconfigurationbaseheader.md)

Gets a pointer to the `XrSpatialCapabilityConfigurationBaseHeaderEXT` struct.

**Note:** This method is intended to be used from GDExtensions.

----

[bool](class_bool.md) **has_valid_configuration**() |const| [🔗](class_openxrspatialcapabilityconfigurationbaseheader.md)

Returns `true` if this object contains a valid configuration that can be used when calling [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md).
