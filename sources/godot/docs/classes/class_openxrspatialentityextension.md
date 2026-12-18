---
title: "OpenXRSpatialEntityExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialentityextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialentityextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialentityextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8812939a51964d4bebd5b4869dbb7d82ed930b7161d288ec35c43855f0d93eaa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialEntityExtension

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

OpenXR extension that handles spatial entities.

## Description

OpenXR extension that handles spatial entities and, when enabled, allows querying those spatial entities. This extension will also automatically manage [XRTracker](class_xrtracker.md) objects for static entities.

## Methods

| [RID](class_rid.md) | [add_spatial_entity](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md), entity_id\: [int](class_int.md), entity\: [int](class_int.md)) |
| --- | --- |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [create_spatial_context](class_openxrspatialentityextension.md)(capability_configurations\: [Array](class_array.md)\[[OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md)\], next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable(), failed_callback\: [Callable](class_callable.md) = Callable()) |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [discover_spatial_entities](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md), component_types\: [PackedInt64Array](class_packedint64array.md), next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) |
| [OpenXRFutureResult](class_openxrfutureresult.md) | [discover_spatial_entities_with_component_data](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) |
| [RID](class_rid.md) | [find_spatial_entity](class_openxrspatialentityextension.md)(entity_id\: [int](class_int.md)) |
| \|void\| | [free_spatial_context](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md)) |
| \|void\| | [free_spatial_entity](class_openxrspatialentityextension.md)(entity\: [RID](class_rid.md)) |
| \|void\| | [free_spatial_snapshot](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md)) |
| [PackedFloat32Array](class_packedfloat32array.md) | [get_float_buffer](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_spatial_context_handle](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [get_spatial_context_ready](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [get_spatial_entity_context](class_openxrspatialentityextension.md)(entity\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [get_spatial_entity_id](class_openxrspatialentityextension.md)(entity\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [get_spatial_snapshot_context](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [get_spatial_snapshot_handle](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [get_string](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [get_uint8_buffer](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_uint16_buffer](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_uint32_buffer](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_vector2_buffer](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [get_vector3_buffer](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [make_spatial_entity](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md), entity_id\: [int](class_int.md)) |
| [bool](class_bool.md) | [query_snapshot](class_openxrspatialentityextension.md)(spatial_snapshot\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) |
| [bool](class_bool.md) | [supports_capability](class_openxrspatialentityextension.md)(capability\: [Capability](class_openxrspatialentityextension.md)) |
| [bool](class_bool.md) | [supports_component_type](class_openxrspatialentityextension.md)(capability\: [Capability](class_openxrspatialentityextension.md), component_type\: [ComponentType](class_openxrspatialentityextension.md)) |
| [RID](class_rid.md) | [update_spatial_entities](class_openxrspatialentityextension.md)(spatial_context\: [RID](class_rid.md), entities\: [Array](class_array.md)\[[RID](class_rid.md)\], component_types\: [PackedInt64Array](class_packedint64array.md), next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) |

----

## Signals

**spatial_discovery_recommended**(spatial_context\: [RID](class_rid.md)) [🔗](class_openxrspatialentityextension.md)

Emitted when OpenXR recommends running a discovery query because entities managed by this spatial context have (likely) changed.

----

## Enumerations

enum **Capability**: [🔗](class_openxrspatialentityextension.md)

[Capability](class_openxrspatialentityextension.md) **CAPABILITY_PLANE_TRACKING** = `1000741000`

Plane tracking capability.

[Capability](class_openxrspatialentityextension.md) **CAPABILITY_MARKER_TRACKING_QR_CODE** = `1000743000`

QR code based marker tracking capability.

[Capability](class_openxrspatialentityextension.md) **CAPABILITY_MARKER_TRACKING_MICRO_QR_CODE** = `1000743001`

Micro QR code based marker tracking capability.

[Capability](class_openxrspatialentityextension.md) **CAPABILITY_MARKER_TRACKING_ARUCO_MARKER** = `1000743002`

ArUco marker based marker tracking capability.

[Capability](class_openxrspatialentityextension.md) **CAPABILITY_MARKER_TRACKING_APRIL_TAG** = `1000743003`

April tag based marker tracking capability.

[Capability](class_openxrspatialentityextension.md) **CAPABILITY_ANCHOR** = `1000762000`

Anchor capability.

----

enum **ComponentType**: [🔗](class_openxrspatialentityextension.md)

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_BOUNDED_2D** = `1`

Component that provides the 2D bounds for a spatial entity. The corresponding list structure is `XrSpatialComponentBounded2DListEXT`; the corresponding data structure is `XrSpatialBounded2DDataEXT`.

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_BOUNDED_3D** = `2`

Component that provides the 3D bounds for a spatial entity. The corresponding list structure is `XrSpatialComponentBounded3DListEXT`; the corresponding data structure is `XrBoxf`.

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_PARENT** = `3`

Component that provides the XrSpatialEntityIdEXT of the parent for a spatial entity. The corresponding list structure is `XrSpatialComponentParentListEXT`; the corresponding data structure is `XrSpatialEntityIdEXT`.

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_MESH_3D** = `4`

Component that provides a 3D mesh for a spatial entity. The corresponding list structure is `XrSpatialComponentMesh3DListEXT`; the corresponding data structure is `XrSpatialMeshDataEXT`.

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_PLANE_ALIGNMENT** = `1000741000`

Component that provides the plane alignment enum for a spatial entity. The corresponding list structure is `XrSpatialComponentPlaneAlignmentListEXT`; the corresponding data structure is `XrSpatialPlaneAlignmentEXT` (Added by the `XR_EXT_spatial_plane_tracking` extension).

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_MESH_2D** = `1000741001`

Component that provides a 2D mesh for a spatial entity. The corresponding list structure is `XrSpatialComponentMesh2DListEXT`; the corresponding data structure is `XrSpatialMeshDataEXT` (Added by the `XR_EXT_spatial_plane_tracking` extension).

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_POLYGON_2D** = `1000741002`

Component that provides a 2D boundary polygon for a spatial entity. The corresponding list structure is `XrSpatialComponentPolygon2DListEXT`; the corresponding data structure is `XrSpatialPolygon2DDataEXT` (Added by the `XR_EXT_spatial_plane_tracking` extension).

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_PLANE_SEMANTIC_LABEL** = `1000741003`

Component that provides a semantic label for a plane. The corresponding list structure is `XrSpatialComponentPlaneSemanticLabelListEXT`; the corresponding data structure is `XrSpatialPlaneSemanticLabelEXT` (Added by the `XR_EXT_spatial_plane_tracking` extension).

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_MARKER** = `1000743000`

A component describing the marker type, ID and location. The corresponding list structure is `XrSpatialComponentMarkerListEXT`; the corresponding data structure is `XrSpatialMarkerDataEXT` (Added by the `XR_EXT_spatial_marker_tracking` extension).

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_ANCHOR** = `1000762000`

Component that provides the location for an anchor. The corresponding list structure is `XrSpatialComponentAnchorListEXT`; the corresponding data structure is `XrPosef` (Added by the `XR_EXT_spatial_anchor` extension).

[ComponentType](class_openxrspatialentityextension.md) **COMPONENT_TYPE_PERSISTENCE** = `1000763000`

Component that provides the persisted UUID for a spatial entity. The corresponding list structure is `XrSpatialComponentPersistenceListEXT; the corresponding data structure is [code]XrSpatialPersistenceDataEXT` (Added by the `XR_EXT_spatial_persistence` extension).

----

enum **TrackingState**: [🔗](class_openxrspatialentityextension.md)

[TrackingState](class_openxrspatialentityextension.md) **TRACKING_UNSUPPORTED_CAPABILITY** = `-3`

A capability supplied when creating the spatial context for tracking is unsupported.

[TrackingState](class_openxrspatialentityextension.md) **TRACKING_NO_PERMISSION** = `-2`

A permission required by the tracking logic is missing.

[TrackingState](class_openxrspatialentityextension.md) **TRACKING_SETUP_FAILED** = `-1`

Setup of the tracking logic failed, consult the logs for more details.

[TrackingState](class_openxrspatialentityextension.md) **TRACKING_NOT_ACTIVE** = `0`

Tracking is currently not active.

[TrackingState](class_openxrspatialentityextension.md) **TRACKING_SETTING_UP** = `1`

Tracking is being set up.

[TrackingState](class_openxrspatialentityextension.md) **TRACKING_ENABLED** = `2`

Tracking is enabled and running.

----

## Method Descriptions

[RID](class_rid.md) **add_spatial_entity**(spatial_context\: [RID](class_rid.md), entity_id\: [int](class_int.md), entity\: [int](class_int.md)) [🔗](class_openxrspatialentityextension.md)

Registers an entity that was created directly on the OpenXR runtime.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **create_spatial_context**(capability_configurations\: [Array](class_array.md)\[[OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md)\], next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable(), failed_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialentityextension.md)

Creates a new spatial context that handles entities for the provided capability configurations. `capability_configurations` is an array of [OpenXRSpatialCapabilityConfigurationBaseHeader](class_openxrspatialcapabilityconfigurationbaseheader.md) with the needed capability configuration data.

`next` is an optional parameter that can contain additional information for creating our spatial context.

**Note:** This is an asynchronous method and returns an [OpenXRFutureResult](class_openxrfutureresult.md) object with which to track the status, discarding this object will not cancel the creation process.

On success `user_callback` will be called if specified. The result data for this function is the [RID](class_rid.md) for our spatial context - the argument will be the OpenXR result code (as an integer).

On failure `failed_callback` will be called if specified. The OpenXR result code will be supplied as an integer - the arguments will be the OpenXR result code (as an integer) and a boolean indicating whether requesting the result failed, or the execution failed.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **discover_spatial_entities**(spatial_context\: [RID](class_rid.md), component_types\: [PackedInt64Array](class_packedint64array.md), next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialentityextension.md)

Starts a new discovery query, this will gather all objects tracked by the `spatial_context` that have at least one of the component types specified in `component_types`.

`next` is an optional parameter that can contain additional information for executing the discovery query.

**Note:** This is an asynchronous method and returns an [OpenXRFutureResult](class_openxrfutureresult.md) object with which to track the status, discarding this object will not cancel the discovery process. On success `user_callback` will be called if specified. The result data for this function is the [RID](class_rid.md) for our snapshot.

----

[OpenXRFutureResult](class_openxrfutureresult.md) **discover_spatial_entities_with_component_data**(spatial_context\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null, user_callback\: [Callable](class_callable.md) = Callable()) [🔗](class_openxrspatialentityextension.md)

Convenience method when the caller only has an [Array](class_array.md) of [OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md) and needs to discover spatial entities.

----

[RID](class_rid.md) **find_spatial_entity**(entity_id\: [int](class_int.md)) [🔗](class_openxrspatialentityextension.md)

Returns the [RID](class_rid.md) for the specified spatial entity ID.

----

|void| **free_spatial_context**(spatial_context\: [RID](class_rid.md)) [🔗](class_openxrspatialentityextension.md)

Frees a spatial context previously created when calling [create_spatial_context()](class_openxrspatialentityextension.md). If the spatial context creation is still ongoing, the asynchronous process is cancelled.

----

|void| **free_spatial_entity**(entity\: [RID](class_rid.md)) [🔗](class_openxrspatialentityextension.md)

Frees an entity previously created when calling [add_spatial_entity()](class_openxrspatialentityextension.md) or [make_spatial_entity()](class_openxrspatialentityextension.md).

----

|void| **free_spatial_snapshot**(spatial_snapshot\: [RID](class_rid.md)) [🔗](class_openxrspatialentityextension.md)

Frees a spatial snapshot previously created when calling [discover_spatial_entities()](class_openxrspatialentityextension.md). If the spatial snapshot creation is still ongoing, the asynchronous process is cancelled.

----

[PackedFloat32Array](class_packedfloat32array.md) **get_float_buffer**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a buffer with floats from a buffer that was retrieved when taking a snapshot.

----

[int](class_int.md) **get_spatial_context_handle**(spatial_context\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns the OpenXR spatial context handle for this snapshot.

**Note:** This method is intended to be used from GDExtensions that implement spatial entity capability handlers.

----

[bool](class_bool.md) **get_spatial_context_ready**(spatial_context\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns `true` if the spatial context finished its creation and is ready to be used.

----

[RID](class_rid.md) **get_spatial_entity_context**(entity\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns the spatial context for this entity.

----

[int](class_int.md) **get_spatial_entity_id**(entity\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns the internal `XrSpatialEntityIdEXT` associated with the entity.

----

[RID](class_rid.md) **get_spatial_snapshot_context**(spatial_snapshot\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns the spatial context related to this spatial snapshot.

----

[int](class_int.md) **get_spatial_snapshot_handle**(spatial_snapshot\: [RID](class_rid.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns the OpenXR spatial snapshot handle for this snapshot.

**Note:** This method is intended to be used from GDExtensions that implement spatial entity capability handlers.

----

[String](class_string.md) **get_string**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a string from a buffer that was retrieved when taking a snapshot.

----

[PackedByteArray](class_packedbytearray.md) **get_uint8_buffer**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a buffer with 8 bit ints from a buffer that was retrieved when taking a snapshot.

----

[PackedInt32Array](class_packedint32array.md) **get_uint16_buffer**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a buffer with 16 bit ints from a buffer that was retrieved when taking a snapshot.

----

[PackedInt32Array](class_packedint32array.md) **get_uint32_buffer**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a buffer with 32 bit ints from a buffer that was retrieved when taking a snapshot.

----

[PackedVector2Array](class_packedvector2array.md) **get_vector2_buffer**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a buffer with [Vector2](class_vector2.md) entries from a buffer that was retrieved when taking a snapshot.

----

[PackedVector3Array](class_packedvector3array.md) **get_vector3_buffer**(spatial_snapshot\: [RID](class_rid.md), buffer_id\: [int](class_int.md)) |const| [🔗](class_openxrspatialentityextension.md)

Returns a buffer with [Vector3](class_vector3.md) entries from a buffer that was retrieved when taking a snapshot.

----

[RID](class_rid.md) **make_spatial_entity**(spatial_context\: [RID](class_rid.md), entity_id\: [int](class_int.md)) [🔗](class_openxrspatialentityextension.md)

Creates a new entity for this `entity_id`. The `spatial_context` should match the context that discovered the entity.

----

[bool](class_bool.md) **query_snapshot**(spatial_snapshot\: [RID](class_rid.md), component_data\: [Array](class_array.md)\[[OpenXRSpatialComponentData](class_openxrspatialcomponentdata.md)\], next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) [🔗](class_openxrspatialentityextension.md)

Queries the snapshot data. This will find all entities in the snapshot that contain all requested components in `component_data`. The objects held within `component_data` will then be populated with the queried data. `component_data` must always have an object of [OpenXRSpatialQueryResultData](class_openxrspatialqueryresultdata.md) as the first entry.

`next` is an optional parameter that can contain additional information passed when setting our query conditions.

----

[bool](class_bool.md) **supports_capability**(capability\: [Capability](class_openxrspatialentityextension.md)) [🔗](class_openxrspatialentityextension.md)

Returns `true` if this spatial entity `capability` is supported by the hardware used.

----

[bool](class_bool.md) **supports_component_type**(capability\: [Capability](class_openxrspatialentityextension.md), component_type\: [ComponentType](class_openxrspatialentityextension.md)) [🔗](class_openxrspatialentityextension.md)

Returns `true` if this `capability` supports the `component_type`.

----

[RID](class_rid.md) **update_spatial_entities**(spatial_context\: [RID](class_rid.md), entities\: [Array](class_array.md)\[[RID](class_rid.md)\], component_types\: [PackedInt64Array](class_packedint64array.md), next\: [OpenXRStructureBase](class_openxrstructurebase.md) = null) [🔗](class_openxrspatialentityextension.md)

Performs a snapshot for a limited number of entities. This is NOT an asynchronous method and will return the snapshot immediately.
