---
title: "OpenXRSpatialContainerExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrspatialcontainerextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrspatialcontainerextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrspatialcontainerextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 54fd47927bc91329174ce4a5a8e4da6c3ca1d2b9466018f11f9df522a1a967b5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRSpatialContainerExtension

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

OpenXR extension that handles spatial containers.

## Description

OpenXR extension that handles spatial containers. Enabling this extension will automatically create a main spatial container, and update the lifecycle of the XR application.

## Methods

| [Vector3](class_vector3.md) | [get_spatial_container_bounds](class_openxrspatialcontainerextension.md)() |
| --- | --- |
| [OpenXRSpatialContainerState](class_openxrspatialcontainerstate.md) | [get_spatial_container_state](class_openxrspatialcontainerextension.md)() |
| [Array](class_array.md) | [get_supported_bounds_modes](class_openxrspatialcontainerextension.md)() |
| [bool](class_bool.md) | [is_enabled](class_openxrspatialcontainerextension.md)() \|const\| |
| [bool](class_bool.md) | [is_spatial_container_active](class_openxrspatialcontainerextension.md)() \|const\| |
| [bool](class_bool.md) | [request_spatial_container_bounds_mode](class_openxrspatialcontainerextension.md)(bounds_mode\: [BoundsMode](class_openxrspatialcontainerstate.md)) |
| [bool](class_bool.md) | [request_spatial_container_visible](class_openxrspatialcontainerextension.md)(visible\: [bool](class_bool.md)) |

----

## Signals

**spatial_container_bounds_changed**(spatial_container_rid\: [RID](class_rid.md), spatial_container_infinite_bounds\: [bool](class_bool.md), spatial_container_bounds_mode\: [int](class_int.md), spatial_container_bounds\: [Vector3](class_vector3.md)) [🔗](class_openxrspatialcontainerextension.md)

Emitted when the bounds of the spatial container specified by `spatial_container_rid` are updated.

----

**spatial_container_bounds_mode_request_denied**(spatial_container_rid\: [RID](class_rid.md)) [🔗](class_openxrspatialcontainerextension.md)

Emitted when a request to update the bounds mode of the spatial container specified by `spatial_container_rid` is denied by the runtime.

----

**spatial_container_closed**(spatial_container_rid\: [RID](class_rid.md)) [🔗](class_openxrspatialcontainerextension.md)

Emitted when the spatial container specified by `spatial_container_rid` is closed.

----

**spatial_container_interactable_changed**(spatial_container_rid\: [RID](class_rid.md), spatial_container_interactable\: [bool](class_bool.md)) [🔗](class_openxrspatialcontainerextension.md)

Emitted when the interactability of the spatial container specified by `spatial_container_rid` is updated.

----

**spatial_container_visible_changed**(spatial_container_rid\: [RID](class_rid.md), spatial_container_visible\: [bool](class_bool.md)) [🔗](class_openxrspatialcontainerextension.md)

Emitted when the visibility of the spatial container specified by `spatial_container_rid` is updated.

----

**spatial_container_visible_request_denied**(spatial_container_rid\: [RID](class_rid.md)) [🔗](class_openxrspatialcontainerextension.md)

Emitted when the runtime denies the visibility request of the spatial container specified by `spatial_container_rid`.

----

## Method Descriptions

[Vector3](class_vector3.md) **get_spatial_container_bounds**() [🔗](class_openxrspatialcontainerextension.md)

Retrieves the bounds of the main spatial container.

----

[OpenXRSpatialContainerState](class_openxrspatialcontainerstate.md) **get_spatial_container_state**() [🔗](class_openxrspatialcontainerextension.md)

Retrieves the [OpenXRSpatialContainerState](class_openxrspatialcontainerstate.md) of the main spatial container.

----

[Array](class_array.md) **get_supported_bounds_modes**() [🔗](class_openxrspatialcontainerextension.md)

Returns an array of supported spatial container bounds mode, see [BoundsMode](class_openxrspatialcontainerstate.md).

----

[bool](class_bool.md) **is_enabled**() |const| [🔗](class_openxrspatialcontainerextension.md)

Returns `true` if spatial containers are enabled in the project settings and available on the current runtime.

----

[bool](class_bool.md) **is_spatial_container_active**() |const| [🔗](class_openxrspatialcontainerextension.md)

Returns `true` if the main spatial container is active.

----

[bool](class_bool.md) **request_spatial_container_bounds_mode**(bounds_mode\: [BoundsMode](class_openxrspatialcontainerstate.md)) [🔗](class_openxrspatialcontainerextension.md)

Sends a request to the runtime to update the bounds mode of the main spatial container.

If the request is accepted, [spatial_container_bounds_changed](class_openxrspatialcontainerextension.md) will be emitted with the updated bounds mode.

Otherwise, [spatial_container_bounds_mode_request_denied](class_openxrspatialcontainerextension.md) will be emitted.

----

[bool](class_bool.md) **request_spatial_container_visible**(visible\: [bool](class_bool.md)) [🔗](class_openxrspatialcontainerextension.md)

Sends a request to the runtime to update the visibility of the spatial container.

If the request is accepted, [spatial_container_visible_changed](class_openxrspatialcontainerextension.md) will be emitted with the updated visibility.

Otherwise, [spatial_container_visible_request_denied](class_openxrspatialcontainerextension.md) will be emitted.
