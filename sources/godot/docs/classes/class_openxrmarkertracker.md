---
title: "OpenXRMarkerTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrmarkertracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrmarkertracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrmarkertracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d50de2c7f337a8aec120553654a04e123875095626360af3fb80aabc779db363
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRMarkerTracker

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRSpatialEntityTracker](class_openxrspatialentitytracker.md) **<** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Spatial entity tracker for our spatial entity marker tracking extension.

## Description

Spatial entity tracker for our OpenXR spatial entity marker tracking extension. These trackers identify entities in our real space detected by a visual marker such as a QRCode or ArUco code, and map their location to our virtual space.

## Properties

| [Vector2](class_vector2.md) | [bounds_size](class_openxrmarkertracker.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [int](class_int.md) | [marker_id](class_openxrmarkertracker.md) | `0` |
| [MarkerType](class_openxrspatialcomponentmarkerlist.md) | [marker_type](class_openxrmarkertracker.md) | `0` |

## Methods

| [Variant](class_variant.md) | [get_marker_data](class_openxrmarkertracker.md)() \|const\| |
| --- | --- |
| \|void\| | [set_marker_data](class_openxrmarkertracker.md)(marker_data\: [Variant](class_variant.md)) |

----

## Property Descriptions

[Vector2](class_vector2.md) **bounds_size** = `Vector2(0, 0)` [🔗](class_openxrmarkertracker.md)

- |void| **set_bounds_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_bounds_size**()

The bounds size for this marker.

----

[int](class_int.md) **marker_id** = `0` [🔗](class_openxrmarkertracker.md)

- |void| **set_marker_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_marker_id**()

The marker ID for this marker, this is only returned for ArUco and April Tag markers. Call [get_marker_data()](class_openxrmarkertracker.md) for QRCode markers.

----

[MarkerType](class_openxrspatialcomponentmarkerlist.md) **marker_type** = `0` [🔗](class_openxrmarkertracker.md)

- |void| **set_marker_type**(value\: [MarkerType](class_openxrspatialcomponentmarkerlist.md))
- [MarkerType](class_openxrspatialcomponentmarkerlist.md) **get_marker_type**()

The type of marker.

----

## Method Descriptions

[Variant](class_variant.md) **get_marker_data**() |const| [🔗](class_openxrmarkertracker.md)

Returns the marker data for this marker. This can return a [String](class_string.md) or [PackedByteArray](class_packedbytearray.md). Only applicable to QR Code based markers.

----

|void| **set_marker_data**(marker_data\: [Variant](class_variant.md)) [🔗](class_openxrmarkertracker.md)

Sets the marker data for this marker.

**Note:** This should only be set by marker discovery logic.
