---
title: "OpenXRSpatialComponentMarkerList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcomponentmarkerlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcomponentmarkerlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcomponentmarkerlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 349bed5ab7a7fcd4cef9b2dfc871358d7a55ce21a9e289d5fbda7b94c420438c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialComponentMarkerList

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Object for storing the queries marker result data.

## Description

Object for storing the queries marker result data when calling [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

## Methods

| [Variant](class_variant.md) | [get_marker_data](class_openxrspatialcomponentmarkerlist.md)(snapshot\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_marker_id](class_openxrspatialcomponentmarkerlist.md)(index\: [int](class_int.md)) \|const\| |
| [MarkerType](class_openxrspatialcomponentmarkerlist.md) | [get_marker_type](class_openxrspatialcomponentmarkerlist.md)(index\: [int](class_int.md)) \|const\| |

----

## Enumerations

enum **MarkerType**: [🔗](class_openxrspatialcomponentmarkerlist.md)

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **MARKER_TYPE_UNKNOWN** = `0`

Unknown or unset marker type.

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **MARKER_TYPE_QRCODE** = `1`

Marker based on a QR code.

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **MARKER_TYPE_MICRO_QRCODE** = `2`

Marker based on a micro QR code.

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **MARKER_TYPE_ARUCO** = `3`

Marker based on an ArUco code.

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **MARKER_TYPE_APRIL_TAG** = `4`

Marker based on an April Tag.

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **MARKER_TYPE_MAX** = `5`

Maximum value for this enum.

----

## Method Descriptions

[Variant](class_variant.md) **get_marker_data**(snapshot\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmarkerlist.md)

Returns either a [String](class_string.md) or a [PackedByteArray](class_packedbytearray.md) buffer with data for the marker at this `index`. Only applicable for QR code markers.

----

[int](class_int.md) **get_marker_id**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmarkerlist.md)

Returns the marker ID for the marker at this `index`. Only applicable for ArUco or April Tag markers.

----

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **get_marker_type**(index\: [int](class_int.md)) |const| [🔗](class_openxrspatialcomponentmarkerlist.md)

Returns the marker type for the marker at this `index`.
