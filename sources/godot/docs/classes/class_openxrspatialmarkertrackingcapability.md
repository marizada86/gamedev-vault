---
title: "OpenXRSpatialMarkerTrackingCapability"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialmarkertrackingcapability.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialmarkertrackingcapability.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialmarkertrackingcapability.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a383f2dfdd2d7dae2ba2d28521036a1fc095a4b900d76ba2a85757f7117bb42
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialMarkerTrackingCapability

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

Implementation for handling spatial entity marker tracking logic.

## Description

This class handles the OpenXR marker tracking spatial entity extension.

## Methods

| \|void\| | [do_entity_update](class_openxrspatialmarkertrackingcapability.md)(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) |
| --- | --- |
| [TrackingState](class_openxrspatialentityextension.md) | [get_built_in_tracking_state](class_openxrspatialmarkertrackingcapability.md)() |
| [bool](class_bool.md) | [is_april_tag_supported](class_openxrspatialmarkertrackingcapability.md)() |
| [bool](class_bool.md) | [is_aruco_supported](class_openxrspatialmarkertrackingcapability.md)() |
| [bool](class_bool.md) | [is_micro_qrcode_supported](class_openxrspatialmarkertrackingcapability.md)() |
| [bool](class_bool.md) | [is_qrcode_supported](class_openxrspatialmarkertrackingcapability.md)() |
| [bool](class_bool.md) | [start_built_in_tracking](class_openxrspatialmarkertrackingcapability.md)(marker_types\: \|bitfield\|\[[MarkerTypeFlags](class_openxrspatialmarkertrackingcapability.md)\]) |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [start_entity_discovery](class_openxrspatialmarkertrackingcapability.md)(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [stop_built_in_tracking](class_openxrspatialmarkertrackingcapability.md)(clear_trackers\: [bool](class_bool.md) = true) |

----

## Enumerations

flags **MarkerTypeFlags**: [🔗](class_openxrspatialmarkertrackingcapability.md)

[MarkerTypeFlags](class_openxrspatialmarkertrackingcapability.md) **MARKER_QR_CODE** = `1`

QR Code.

[MarkerTypeFlags](class_openxrspatialmarkertrackingcapability.md) **MARKER_MICRO_QR_CODE** = `2`

Micro QR Code.

[MarkerTypeFlags](class_openxrspatialmarkertrackingcapability.md) **MARKER_ARUCO** = `4`

ArUco marker.

[MarkerTypeFlags](class_openxrspatialmarkertrackingcapability.md) **MARKER_APRIL_TAG** = `8`

April tag.

----

## Method Descriptions

|void| **do_entity_update**(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) [🔗](class_openxrspatialmarkertrackingcapability.md)

Calls [OpenXRSpatialEntityExtension.update_spatial_entities()](class_openxrspatialentityextension.md) and [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md) with the marker entities associated with `spatial_context`.

`component_data` are the [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)s to update for this marker capability.

If `next_snapshot_create` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.update_spatial_entities()](class_openxrspatialentityextension.md).

If `next_snapshot_query` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

----

[TrackingState](class_openxrspatialentityextension.md) **get_built_in_tracking_state**() [🔗](class_openxrspatialmarkertrackingcapability.md)

Returns the state of the built-in tracking system.

----

[bool](class_bool.md) **is_april_tag_supported**() [🔗](class_openxrspatialmarkertrackingcapability.md)

Returns `true` if April tag marker tracking is supported by the current device.

----

[bool](class_bool.md) **is_aruco_supported**() [🔗](class_openxrspatialmarkertrackingcapability.md)

Returns `true` if ArUco marker tracking is supported by the current device.

----

[bool](class_bool.md) **is_micro_qrcode_supported**() [🔗](class_openxrspatialmarkertrackingcapability.md)

Returns `true` if micro QR code marker tracking is supported by the current device.

----

[bool](class_bool.md) **is_qrcode_supported**() [🔗](class_openxrspatialmarkertrackingcapability.md)

Returns `true` if QR code marker tracking is supported by the current device.

----

[bool](class_bool.md) **start_built_in_tracking**(marker_types\: |bitfield|\[[MarkerTypeFlags](class_openxrspatialmarkertrackingcapability.md)\]) [🔗](class_openxrspatialmarkertrackingcapability.md)

Starts the built-in marker tracking logic for the specified marker types. This will fail if built-in tracking is already enabled.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **start_entity_discovery**(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialmarkertrackingcapability.md)

Calls [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md) and [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md) with the marker entities associated with `spatial_context`.

`component_data` are the [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)s to discover for this marker capability.

If `next_snapshot_create` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md).

If `next_snapshot_query` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

`user_callback`, when non-null, is called with two parameters usually twice. The first parameter is the [RID](class_rid.md) of the discovery snapshot and the second parameter is a boolean where `false` indicates the discovery snapshot is about to be processed, and `true` indicates the discovery snapshot has been processed and `component_data` has valid data. The second call is skipped if an error was encountered.

The returned [OpenXRFutureResult](class_openxrfutureresult.md) is identical to the return from [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md).

----

|void| **stop_built_in_tracking**(clear_trackers\: [bool](class_bool.md) = true) [🔗](class_openxrspatialmarkertrackingcapability.md)

Stops the built-in marker tracking logic.
