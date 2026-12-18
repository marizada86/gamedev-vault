---
title: "OpenXRSpatialPlaneTrackingCapability"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialplanetrackingcapability.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialplanetrackingcapability.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialplanetrackingcapability.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7dfc844c48bbecdc00abbbbe39b732694ec64885b256ec80e73d24b7a693e27e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialPlaneTrackingCapability

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

Implementation for handling spatial entity plane tracking logic.

## Description

This class handles the OpenXR plane tracking spatial entity extension.

## Methods

| [TrackingState](class_openxrspatialentityextension.md) | [get_built_in_tracking_state](class_openxrspatialplanetrackingcapability.md)() |
| --- | --- |
| [bool](class_bool.md) | [is_supported](class_openxrspatialplanetrackingcapability.md)() |
| [bool](class_bool.md) | [start_built_in_tracking](class_openxrspatialplanetrackingcapability.md)() |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [start_entity_discovery](class_openxrspatialplanetrackingcapability.md)(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [stop_built_in_tracking](class_openxrspatialplanetrackingcapability.md)(clear_trackers\: [bool](class_bool.md) = true) |

----

## Method Descriptions

[TrackingState](class_openxrspatialentityextension.md) **get_built_in_tracking_state**() [🔗](class_openxrspatialplanetrackingcapability.md)

Returns the state of the built-in tracking system.

----

[bool](class_bool.md) **is_supported**() [🔗](class_openxrspatialplanetrackingcapability.md)

Returns `true` if plane tracking is supported by the current device.

----

[bool](class_bool.md) **start_built_in_tracking**() [🔗](class_openxrspatialplanetrackingcapability.md)

Starts the built-in plane tracking logic. This will fail if built-in tracking is already enabled.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **start_entity_discovery**(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialplanetrackingcapability.md)

Calls [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md) and [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md) with the plane entities associated with `spatial_context`.

`component_data` are the [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)s to discover for this plane capability.

If `next_snapshot_create` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md).

If `next_snapshot_query` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

`user_callback`, when non-null, is called with two parameters usually twice. The first parameter is the [RID](class_rid.md) of the discovery snapshot and the second parameter is a boolean where `false` indicates the discovery snapshot is about to be processed, and `true` indicates the discovery snapshot has been processed and `component_data` has valid data. The second call is skipped if an error was encountered.

The returned [OpenXRFutureResult](class_openxrfutureresult.md) is identical to the return from [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md).

----

|void| **stop_built_in_tracking**(clear_trackers\: [bool](class_bool.md) = true) [🔗](class_openxrspatialplanetrackingcapability.md)

Stops the built-in plane tracking logic.
