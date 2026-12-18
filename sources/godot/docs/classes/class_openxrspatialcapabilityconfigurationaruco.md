---
title: "OpenXRSpatialCapabilityConfigurationAruco"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcapabilityconfigurationaruco.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcapabilityconfigurationaruco.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcapabilityconfigurationaruco.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f6d46e439f253249ad0fe420eb39ae07c770fa55ccfadc42f6ae32e2347c19fc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialCapabilityConfigurationAruco

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Configuration header for ArUco markers.

## Description

Configuration header for ArUco markers. Pass this to [OpenXRSpatialEntityExtension.create_spatial_context()](class_openxrspatialentityextension.md) to create a spatial context that can detect ArUco markers.

## Properties

| [ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) | [aruco_dict](class_openxrspatialcapabilityconfigurationaruco.md) | `16` |
| --- | --- | --- |

## Methods

| [PackedInt64Array](class_packedint64array.md) | [get_enabled_components](class_openxrspatialcapabilityconfigurationaruco.md)() \|const\| |
| --- | --- |

----

## Enumerations

enum **ArucoDict**: [🔗](class_openxrspatialcapabilityconfigurationaruco.md)

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_4X4_50** = `1`

4 by 4 pixel ArUco marker dictionary with 50 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_4X4_100** = `2`

4 by 4 pixel ArUco marker dictionary with 100 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_4X4_250** = `3`

4 by 4 pixel ArUco marker dictionary with 250 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_4X4_1000** = `4`

4 by 4 pixel ArUco marker dictionary with 1000 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_5X5_50** = `5`

5 by 5 pixel ArUco marker dictionary with 50 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_5X5_100** = `6`

5 by 5 pixel ArUco marker dictionary with 100 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_5X5_250** = `7`

5 by 5 pixel ArUco marker dictionary with 250 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_5X5_1000** = `8`

5 by 5 pixel ArUco marker dictionary with 1000 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_6X6_50** = `9`

6 by 6 pixel ArUco marker dictionary with 50 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_6X6_100** = `10`

6 by 6 pixel ArUco marker dictionary with 100 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_6X6_250** = `11`

6 by 6 pixel ArUco marker dictionary with 250 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_6X6_1000** = `12`

6 by 6 pixel ArUco marker dictionary with 1000 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_7X7_50** = `13`

7 by 7 pixel ArUco marker dictionary with 50 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_7X7_100** = `14`

7 by 7 pixel ArUco marker dictionary with 100 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_7X7_250** = `15`

7 by 7 pixel ArUco marker dictionary with 250 IDs.

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **ARUCO_DICT_7X7_1000** = `16`

7 by 7 pixel ArUco marker dictionary with 1000 IDs.

----

## Property Descriptions

[ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **aruco_dict** = `16` [🔗](class_openxrspatialcapabilityconfigurationaruco.md)

- |void| **set_aruco_dict**(value\: [ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md))
- [ArucoDict](class_openxrspatialcapabilityconfigurationaruco.md) **get_aruco_dict**()

Dictionary to use to decode ArUco markers.

**Note:** Must be set before using this configuration to create a spatial context.

----

## Method Descriptions

[PackedInt64Array](class_packedint64array.md) **get_enabled_components**() |const| [🔗](class_openxrspatialcapabilityconfigurationaruco.md)

Returns the components enabled by this configuration.

**Note:** Only valid after this configuration was used to create a spatial context.
