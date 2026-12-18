---
title: "OpenXRSpatialCapabilityConfigurationAprilTag"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcapabilityconfigurationapriltag.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcapabilityconfigurationapriltag.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcapabilityconfigurationapriltag.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 280ff71c8218ea5b989430ed8a61a8d0c4ac478ffd27d2c2c6d13688a5b15071
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialCapabilityConfigurationAprilTag

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration header for April tag markers.

## Description

Configuration header for April tag markers. Pass this to [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md) to create a spatial context that can detect April tags.

## Properties

| [AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) | [april_dict](class_openxrspatialcapabilityconfigurationapriltag.md) | `4` |
| --- | --- | --- |

## Methods

| [PackedInt64Array](class_packedint64array.md) | [get_enabled_components](class_openxrspatialcapabilityconfigurationapriltag.md)() \|const\| |
| --- | --- |

----

## Enumerations

enum **AprilTagDict**: [🔗](class_openxrspatialcapabilityconfigurationapriltag.md)

[AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) **APRIL_TAG_DICT_16H5** = `1`

4 by 4 bits, minimum Hamming distance between any two codes = 5, 30 codes.

[AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) **APRIL_TAG_DICT_25H9** = `2`

5 by 5 bits, minimum Hamming distance between any two codes = 9, 35 codes.

[AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) **APRIL_TAG_DICT_36H10** = `3`

6 by 6 bits, minimum Hamming distance between any two codes = 10, 2320 codes.

[AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) **APRIL_TAG_DICT_36H11** = `4`

6 by 6 bits, minimum Hamming distance between any two codes = 11, 587 codes.

----

## Property Descriptions

[AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) **april_dict** = `4` [🔗](class_openxrspatialcapabilityconfigurationapriltag.md)

- |void| **set_april_dict**(value\: [AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md))
- [AprilTagDict](class_openxrspatialcapabilityconfigurationapriltag.md) **get_april_dict**()

Dictionary to use to decode April tags.

**Note:** Must be set before using this configuration to create a spatial context.

----

## Method Descriptions

[PackedInt64Array](class_packedint64array.md) **get_enabled_components**() |const| [🔗](class_openxrspatialcapabilityconfigurationapriltag.md)

Returns the components enabled by this configuration.

**Note:** Only valid after this configuration was used to create a spatial context.
