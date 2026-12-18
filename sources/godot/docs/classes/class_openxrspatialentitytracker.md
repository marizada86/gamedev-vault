---
title: "OpenXRSpatialEntityTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialentitytracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialentitytracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialentitytracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 601a2fc215223b67058a6bd1012db739a234abdf85ab2e70f64463b9a97dc714
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialEntityTracker

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRAnchorTracker](class_openxranchortracker.md), [OpenXRMarkerTracker](class_openxrmarkertracker.md), [OpenXRPlaneTracker](class_openxrplanetracker.md)

Base class for Positional trackers managed by OpenXR's spatial entity extensions.

## Description

These are trackers created and managed by OpenXR's spatial entity extensions that give access to specific data related to OpenXR's spatial entities. They will always be of type `TRACKER_ANCHOR`.

## Properties

| [RID](class_rid.md) | [entity](class_openxrspatialentitytracker.md) | `RID()` |
| --- | --- | --- |
| [EntityTrackingState](class_openxrspatialentitytracker.md) | [spatial_tracking_state](class_openxrspatialentitytracker.md) | `2` |
| [TrackerType](class_xrserver.md) | type | `8` (overrides [XRTracker](class_xrtracker.md)) |

## Methods

| \|void\| | [add_next](class_openxrspatialentitytracker.md)(next\: [OpenXRStructureBase](class_openxrstructurebase.md)) |
| --- | --- |
| [OpenXRStructureBase](class_openxrstructurebase.md) | [get_next](class_openxrspatialentitytracker.md)() \|const\| |
| [RID](class_rid.md) | [get_spatial_context](class_openxrspatialentitytracker.md)() \|const\| |
| \|void\| | [remove_next](class_openxrspatialentitytracker.md)(next\: [OpenXRStructureBase](class_openxrstructurebase.md)) |
| \|void\| | [set_spatial_context](class_openxrspatialentitytracker.md)(spatial_context\: [RID](class_rid.md)) |

----

## Signals

**next_changed**() [🔗](class_openxrspatialentitytracker.md)

Emitted when the next-chain changes, from either [add_next()](class_openxrspatialentitytracker.md) or [remove_next()](class_openxrspatialentitytracker.md).

----

**spatial_tracking_state_changed**(spatial_tracking_state\: [int](class_int.md)) [🔗](class_openxrspatialentitytracker.md)

contribute

There is currently no description for this signal. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Enumerations

enum **EntityTrackingState**: [🔗](class_openxrspatialentitytracker.md)

[EntityTrackingState](class_openxrspatialentitytracker.md) **ENTITY_TRACKING_STATE_STOPPED** = `1`

This anchor has stopped tracking.

[EntityTrackingState](class_openxrspatialentitytracker.md) **ENTITY_TRACKING_STATE_PAUSED** = `2`

Tracking is currently paused.

[EntityTrackingState](class_openxrspatialentitytracker.md) **ENTITY_TRACKING_STATE_TRACKING** = `3`

This anchor is currently being tracked.

----

## Property Descriptions

[RID](class_rid.md) **entity** = `RID()` [🔗](class_openxrspatialentitytracker.md)

- |void| **set_entity**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_entity**()

The spatial entity associated with this tracker.

----

[EntityTrackingState](class_openxrspatialentitytracker.md) **spatial_tracking_state** = `2` [🔗](class_openxrspatialentitytracker.md)

- |void| **set_spatial_tracking_state**(value\: [EntityTrackingState](class_openxrspatialentitytracker.md))
- [EntityTrackingState](class_openxrspatialentitytracker.md) **get_spatial_tracking_state**()

The spatial tracking state for this tracker.

----

## Method Descriptions

|void| **add_next**(next\: [OpenXRStructureBase](class_openxrstructurebase.md)) [🔗](class_openxrspatialentitytracker.md)

Adds a new [OpenXRStructureBase](class_openxrstructurebase.md) to the next-chain.

[get_next()](class_openxrspatialentitytracker.md) will return this `next` until either [add_next()](class_openxrspatialentitytracker.md) is called again or it's removed in [remove_next()](class_openxrspatialentitytracker.md).

----

[OpenXRStructureBase](class_openxrstructurebase.md) **get_next**() |const| [🔗](class_openxrspatialentitytracker.md)

Gets the head [OpenXRStructureBase](class_openxrstructurebase.md) in the next-chain.

See also [add_next()](class_openxrspatialentitytracker.md) and [remove_next()](class_openxrspatialentitytracker.md).

----

[RID](class_rid.md) **get_spatial_context**() |const| [🔗](class_openxrspatialentitytracker.md)

Gets the spatial context used to create this **OpenXRSpatialEntityTracker**.

----

|void| **remove_next**(next\: [OpenXRStructureBase](class_openxrstructurebase.md)) [🔗](class_openxrspatialentitytracker.md)

Removes a `next` object previously added in [add_next()](class_openxrspatialentitytracker.md) from the next-chain.

----

|void| **set_spatial_context**(spatial_context\: [RID](class_rid.md)) [🔗](class_openxrspatialentitytracker.md)

Sets the spatial context used to create this tracker.
