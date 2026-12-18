---
title: "OpenXRSpatialAnchorCapability"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialanchorcapability.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialanchorcapability.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialanchorcapability.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 09000b3380e87ea2860a1f739e54e5969288ab08291088f547568412ee45f41e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialAnchorCapability

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

Implementation for handling spatial entity anchor logic.

## Description

This is an internal class that handles the OpenXR anchor spatial entity extension.

## Methods

| [OpenXRFutureResult](class_openxrfutureresult.md) | [create_default_persistence_context](class_openxrspatialanchorcapability.md)(user_callback\: [Callable](class_callable.md) = Callable()) |
| --- | --- |
| [OpenXRAnchorTracker](class_openxranchortracker.md) | [create_new_anchor](class_openxrspatialanchorcapability.md)(transform\: [Transform3D](class_transform3d.md), spatial_context\: [RID](class_rid.md) = RID(), next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [create_persistence_context](class_openxrspatialanchorcapability.md)(scope\: [PersistenceScope](class_openxrspatialanchorcapability.md), user_callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [do_entity_update](class_openxrspatialanchorcapability.md)(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) |
| \|void\| | [free_persistence_context](class_openxrspatialanchorcapability.md)(persistence_context\: [RID](class_rid.md)) |
| [int](class_int.md) | [get_persistence_context_handle](class_openxrspatialanchorcapability.md)(persistence_context\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [is_persistence_scope_supported](class_openxrspatialanchorcapability.md)(scope\: [PersistenceScope](class_openxrspatialanchorcapability.md)) |
| [bool](class_bool.md) | [is_spatial_anchor_supported](class_openxrspatialanchorcapability.md)() |
| [bool](class_bool.md) | [is_spatial_persistence_supported](class_openxrspatialanchorcapability.md)() |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [persist_anchor](class_openxrspatialanchorcapability.md)(anchor_tracker\: [OpenXRAnchorTracker](class_openxranchortracker.md), persistence_context\: [RID](class_rid.md) = RID(), user_callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [remove_anchor](class_openxrspatialanchorcapability.md)(anchor_tracker\: [OpenXRAnchorTracker](class_openxranchortracker.md)) |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [start_entity_discovery](class_openxrspatialanchorcapability.md)(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [unpersist_anchor](class_openxrspatialanchorcapability.md)(anchor_tracker\: [OpenXRAnchorTracker](class_openxranchortracker.md), persistence_context\: [RID](class_rid.md) = RID(), user_callback\: [Callable](class_callable.md) = Callable()) |

----

## Enumerations

enum **PersistenceScope**: [🔗](class_openxrspatialanchorcapability.md)

[PersistenceScope](class_openxrspatialanchorcapability.md) **PERSISTENCE_SCOPE_SYSTEM_MANAGED** = `1`

Provides the application with read-only access (i.e. application cannot modify this scope) to spatial entities persisted and managed by the system. The application can use the UUID in the persistence component for this scope to correlate entities across spatial contexts and device reboots.

[PersistenceScope](class_openxrspatialanchorcapability.md) **PERSISTENCE_SCOPE_LOCAL_ANCHORS** = `1000781000`

Persistence operations and data access is limited to spatial anchors, on the same device, for the same user and same app (using [persist_anchor()](class_openxrspatialanchorcapability.md) and [unpersist_anchor()](class_openxrspatialanchorcapability.md) functions)

----

## Method Descriptions

[OpenXRFutureResult](class_openxrfutureresult.md) **create_default_persistence_context**(user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialanchorcapability.md)

Calls [create_persistence_context()](class_openxrspatialanchorcapability.md) with a configuration that likely works with the XR runtime.

`user_callback` is called when the context is created.

----

[OpenXRAnchorTracker](class_openxranchortracker.md) **create_new_anchor**(transform\: [Transform3D](class_transform3d.md), spatial_context\: [RID](class_rid.md) = RID(), next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) [🔗](class_openxrspatialanchorcapability.md)

Creates a new anchor that will be tracked by the XR runtime. The `transform` should be a transform in the local space of your [XROrigin3D](class_xrorigin3d.md) node. If `spatial_context` is not specified the default will be used, this requires [ProjectSettings.xr/openxr/extensions/spatial_entity/enable_builtin_anchor_detection](class_projectsettings.md) to be set. The returned tracker will track the location in case our reference space changes.

`next` must be a valid next object for the `XrSpatialAnchorCreateInfoEXT` chain.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **create_persistence_context**(scope\: [PersistenceScope](class_openxrspatialanchorcapability.md), user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialanchorcapability.md)

Creates a new persistence context for storing persistent data.

**Note:** This is an asynchronous method and returns an [OpenXRFutureResult](class_openxrfutureresult.md) object with which to track the status, discarding this object will not cancel the creation process. On success `user_callback` will be called if specified. The result value for this function is the [RID](class_rid.md) for our persistence context.

----

|void| **do_entity_update**(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) [🔗](class_openxrspatialanchorcapability.md)

Calls [OpenXRSpatialEntityExtension.update_spatial_entities()](class_openxrspatialentityextension.md) and [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md) with the anchor entities associated with `spatial_context`.

`component_data` are the [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)s to update for this anchor capability.

If `next_snapshot_create` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.update_spatial_entities()](class_openxrspatialentityextension.md).

If `next_snapshot_query` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

----

|void| **free_persistence_context**(persistence_context\: [RID](class_rid.md)) [🔗](class_openxrspatialanchorcapability.md)

Frees a persistence context previously created with [create_persistence_context()](class_openxrspatialanchorcapability.md).

----

[int](class_int.md) **get_persistence_context_handle**(persistence_context\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialanchorcapability.md)

Returns the internal handle for this persistence context.

**Note:** For GDExtension implementations.

----

[bool](class_bool.md) **is_persistence_scope_supported**(scope\: [PersistenceScope](class_openxrspatialanchorcapability.md)) [🔗](class_openxrspatialanchorcapability.md)

Returns `true` if this persistence scope is supported by our spatial anchor capability.

**Note:** Only valid after an OpenXR instance has been created.

----

[bool](class_bool.md) **is_spatial_anchor_supported**() [🔗](class_openxrspatialanchorcapability.md)

Returns `true` if spatial anchors are supported by the hardware. Only returns a valid value after OpenXR has been initialized.

----

[bool](class_bool.md) **is_spatial_persistence_supported**() [🔗](class_openxrspatialanchorcapability.md)

Returns `true` if persistent spatial anchors are supported by the hardware. Only returns a valid value after OpenXR has been initialized.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **persist_anchor**(anchor_tracker\: [OpenXRAnchorTracker](class_openxranchortracker.md), persistence_context\: [RID](class_rid.md) = RID(), user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialanchorcapability.md)

Changes this anchor into a persistent anchor. This means its location will be stored on the device and the anchor will be restored the next time your application starts. If `persistence_context` is not specified the default will be used, this requires [ProjectSettings.xr/openxr/extensions/spatial_entity/enable_builtin_anchor_detection](class_projectsettings.md) to be set.

**Note:** This is an asynchronous method and returns an [OpenXRFutureResult](class_openxrfutureresult.md) object with which to track the status, discarding this object will not cancel the creation process. On success `user_callback` will be called if specified. The result value for this function is a boolean which will be set to `true` on successful completion.

----

|void| **remove_anchor**(anchor_tracker\: [OpenXRAnchorTracker](class_openxranchortracker.md)) [🔗](class_openxrspatialanchorcapability.md)

Remove an anchor previously created with [create_new_anchor()](class_openxrspatialanchorcapability.md). If this anchor was persistent you must first call [unpersist_anchor()](class_openxrspatialanchorcapability.md) and await its callback.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **start_entity_discovery**(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next_snapshot_create\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, next_snapshot_query\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialanchorcapability.md)

Calls [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md) and [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md) with the anchor entities associated with `spatial_context`.

`component_data` are the [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)s to discover for this anchor capability.

If `next_snapshot_create` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md).

If `next_snapshot_query` is non-null, then pass this to the `next` parameter in [OpenXRSpatialEntityExtension.query_snapshot()](class_openxrspatialentityextension.md).

`user_callback`, when non-null, is called with two parameters usually twice. The first parameter is the [RID](class_rid.md) of the discovery snapshot and the second parameter is a boolean where `false` indicates the discovery snapshot is about to be processed, and `true` indicates the discovery snapshot has been processed and `component_data` has valid data. The second call is skipped if an error was encountered.

The returned [OpenXRFutureResult](class_openxrfutureresult.md) is identical to the return from [OpenXRSpatialEntityExtension.discover_spatial_entities()](class_openxrspatialentityextension.md).

----

[OpenXRFutureResult](class_openxrfutureresult.md) **unpersist_anchor**(anchor_tracker\: [OpenXRAnchorTracker](class_openxranchortracker.md), persistence_context\: [RID](class_rid.md) = RID(), user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialanchorcapability.md)

Removes the persistent data from this anchor. The runtime will not recreate the anchor when your application restarts. If `persistence_context` is not specified the default will be used, this requires [ProjectSettings.xr/openxr/extensions/spatial_entity/enabled](class_projectsettings.md) to be set.

**Note:** This is an asynchronous method and returns an [OpenXRFutureResult](class_openxrfutureresult.md) object with which to track the status, discarding this object will not cancel the creation process. On success `user_callback` will be called if specified. The result value for this function is a boolean which will be set to `true` on successful completion.
