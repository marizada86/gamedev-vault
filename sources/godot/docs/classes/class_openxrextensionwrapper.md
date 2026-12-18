---
title: "OpenXRExtensionWrapper"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrextensionwrapper.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrextensionwrapper.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrextensionwrapper.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4f687b7f1b4b9630e3c09fd0b981ca3daa0743bca7f939575440748f324e5c08
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRExtensionWrapper

**Inherits:** [Object](class_object.md)

**Inherited By:** [OpenXRAndroidThreadSettingsExtension](class_openxrandroidthreadsettingsextension.md), [OpenXRExtensionWrapperExtension](class_openxrextensionwrapperextension.md), [OpenXRFrameSynthesisExtension](class_openxrframesynthesisextension.md), [OpenXRFutureExtension](class_openxrfutureextension.md), [OpenXRRenderModelExtension](class_openxrrendermodelextension.md), [OpenXRSpatialAnchorCapability](class_openxrspatialanchorcapability.md), [OpenXRSpatialContainerExtension](class_openxrspatialcontainerextension.md), [OpenXRSpatialContainerSelfRenderingExtension](class_openxrspatialcontainerselfrenderingextension.md), [OpenXRSpatialEntityExtension](class_openxrspatialentityextension.md), [OpenXRSpatialMarkerTrackingCapability](class_openxrspatialmarkertrackingcapability.md), [OpenXRSpatialPlaneTrackingCapability](class_openxrspatialplanetrackingcapability.md)

Allows implementing OpenXR extensions with GDExtension.

## Description

**OpenXRExtensionWrapper** allows implementing OpenXR extensions with GDExtension. The extension should be registered with [register_extension_wrapper()](class_openxrextensionwrapper.md).

When [OpenXRInterface](class_openxrinterface.md) is initialized as the primary interface and any [Viewport](class_viewport.md) has [Viewport.use_xr](class_viewport.md) set to `true`, OpenXR will become involved in Godot's rendering process. If [ProjectSettings.rendering/driver/threads/thread_model](class_projectsettings.md) is set to "Separate", Godot's renderer will run on its own thread, and special care must be taken in all **OpenXRExtensionWrapper**s in order to prevent crashes or unexpected behavior. Some virtual methods will be called on the render thread, and any data they access should not be directly written to on the main thread. This is to prevent two potential issues:

1. Changes intended for the next frame, taking effect on the current frame. When using the "Separate" thread model, the main thread will immediately start working on the next frame while the render thread may still be rendering the current frame. If the main thread changes anything used by the render thread directly, the change could end up being used one frame earlier than intended.

2. Reading and writing to the same data at the same time from different threads can lead to the render thread using data in an invalid state.

In most cases, the solution is to use [RenderingServer.call_on_render_thread()](class_renderingserver.md) to schedule [Callable](class_callable.md)s to write to any data used on the render thread. When using the "Separate" thread model, these [Callable](class_callable.md)s will run after the renderer finishes the current frame and before it starts rendering the next frame. When not using this mode, they'll run immediately, so it's recommended to always use [RenderingServer.call_on_render_thread()](class_renderingserver.md) in these cases, which will allow your code to do the right thing regardless of the thread model.

Any virtual methods that run on the render thread will be noted below.

## Methods

| [Array](class_array.md)\[[Transform3D](class_transform3d.md)\] | [_get_camera_offsets](class_openxrextensionwrapper.md)(tracker_name\: [StringName](class_stringname.md)) \|virtual\| |
| --- | --- |
| [Array](class_array.md)\[[Projection](class_projection.md)\] | [_get_camera_projections](class_openxrextensionwrapper.md)(tracker_name\: [StringName](class_stringname.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) \|virtual\| |
| [int](class_int.md) | [_get_composition_layer](class_openxrextensionwrapper.md)(index\: [int](class_int.md)) \|virtual\| |
| [int](class_int.md) | [_get_composition_layer_count](class_openxrextensionwrapper.md)() \|virtual\| |
| [int](class_int.md) | [_get_composition_layer_order](class_openxrextensionwrapper.md)(index\: [int](class_int.md)) \|virtual\| |
| [Dictionary](class_dictionary.md) | [_get_requested_extensions](class_openxrextensionwrapper.md)(xr_version\: [int](class_int.md)) \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_suggested_tracker_names](class_openxrextensionwrapper.md)() \|virtual\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_viewport_composition_layer_extension_properties](class_openxrextensionwrapper.md)() \|virtual\| |
| [Dictionary](class_dictionary.md) | [_get_viewport_composition_layer_extension_property_defaults](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_before_instance_created](class_openxrextensionwrapper.md)() \|virtual\| |
| [bool](class_bool.md) | [_on_event_polled](class_openxrextensionwrapper.md)(event\: `const void*`) \|virtual\| |
| \|void\| | [_on_instance_created](class_openxrextensionwrapper.md)(instance\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_on_instance_destroyed](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_main_swapchains_created](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_post_draw_viewport](class_openxrextensionwrapper.md)(viewport\: [RID](class_rid.md)) \|virtual\| |
| \|void\| | [_on_pre_draw_viewport](class_openxrextensionwrapper.md)(viewport\: [RID](class_rid.md)) \|virtual\| |
| \|void\| | [_on_pre_render](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_process](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_register_metadata](class_openxrextensionwrapper.md)(interaction_profile_metadata\: [OpenXRInteractionProfileMetadata](class_openxrinteractionprofilemetadata.md)) \|virtual\| |
| \|void\| | [_on_session_created](class_openxrextensionwrapper.md)(session\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_on_session_destroyed](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_exiting](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_focused](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_idle](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_loss_pending](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_ready](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_stopping](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_synchronized](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_state_visible](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_sync_actions](class_openxrextensionwrapper.md)() \|virtual\| |
| \|void\| | [_on_viewport_composition_layer_destroyed](class_openxrextensionwrapper.md)(layer\: `const void*`) \|virtual\| |
| \|void\| | [_prepare_view_configuration](class_openxrextensionwrapper.md)(view_count\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_print_view_configuration_info](class_openxrextensionwrapper.md)(view\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_set_android_surface_swapchain_create_info_and_get_next_pointer](class_openxrextensionwrapper.md)(property_values\: [Dictionary](class_dictionary.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_frame_end_info_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_frame_wait_info_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_hand_joint_locations_and_get_next_pointer](class_openxrextensionwrapper.md)(hand_index\: [int](class_int.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_instance_create_info_and_get_next_pointer](class_openxrextensionwrapper.md)(xr_version\: [int](class_int.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_projection_layer_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_projection_views_and_get_next_pointer](class_openxrextensionwrapper.md)(view_index\: [int](class_int.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_reference_space_create_info_and_get_next_pointer](class_openxrextensionwrapper.md)(reference_space_type\: [int](class_int.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_session_create_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_spatial_container_create_info_and_get_next_pointer](class_openxrextensionwrapper.md)(spatial_container\: [RID](class_rid.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_spatial_container_views_locate_info_and_get_next_pointer](class_openxrextensionwrapper.md)(spatial_container\: [RID](class_rid.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_swapchain_create_info_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_system_properties_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_view_configuration_and_get_next_pointer](class_openxrextensionwrapper.md)(view\: [int](class_int.md), next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_view_locate_info_and_get_next_pointer](class_openxrextensionwrapper.md)(next_pointer\: `void*`) \|virtual\| |
| [int](class_int.md) | [_set_viewport_composition_layer_and_get_next_pointer](class_openxrextensionwrapper.md)(layer\: `const void*`, property_values\: [Dictionary](class_dictionary.md), next_pointer\: `void*`) \|virtual\| |
| [OpenXRAPIExtension](class_openxrapiextension.md) | [get_openxr_api](class_openxrextensionwrapper.md)() |
| \|void\| | [register_extension_wrapper](class_openxrextensionwrapper.md)() |

----

## Method Descriptions

[Array](class_array.md)\[[Transform3D](class_transform3d.md)\] **_get_camera_offsets**(tracker_name\: [StringName](class_stringname.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Returns an array of offsets for each view rendered for the given camera, if this camera is handled by this extension. `tracker_name` refers to the camera tracker for which we're retrieving this.

----

[Array](class_array.md)\[[Projection](class_projection.md)\] **_get_camera_projections**(tracker_name\: [StringName](class_stringname.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Returns an array of projections for each view rendered for the given camera, if this camera is handled by this extension. `tracker_name` refers to the camera tracker for which we're retrieving this.

----

[int](class_int.md) **_get_composition_layer**(index\: [int](class_int.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Returns a pointer to an `XrCompositionLayerBaseHeader` struct to provide the given composition layer.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_composition_layer_provider()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[int](class_int.md) **_get_composition_layer_count**() |virtual| [🔗](class_openxrextensionwrapper.md)

Returns the number of composition layers this extension wrapper provides via [_get_composition_layer()](class_openxrextensionwrapper.md).

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_composition_layer_provider()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[int](class_int.md) **_get_composition_layer_order**(index\: [int](class_int.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Returns an integer that will be used to sort the given composition layer provided via [_get_composition_layer()](class_openxrextensionwrapper.md). Lower numbers will move the layer to the front of the list, and higher numbers to the end. The default projection layer has an order of `0`, so layers provided by this method should probably be above or below (but not exactly) `0`.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_composition_layer_provider()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[Dictionary](class_dictionary.md) **_get_requested_extensions**(xr_version\: [int](class_int.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Returns a [Dictionary](class_dictionary.md) of OpenXR extensions related to this extension. `xr_version` specifies the OpenXR version we're instantiating. This will be zero if the editor requests this list to flag supported features. The [Dictionary](class_dictionary.md) should contain the name of the extension, mapped to a `bool *` cast to an integer:

- If the `bool *` is a `nullptr` this extension is mandatory.

- If the `bool *` points to a boolean, the boolean will be updated to `true` if the extension is enabled.

----

[PackedStringArray](class_packedstringarray.md) **_get_suggested_tracker_names**() |virtual| [🔗](class_openxrextensionwrapper.md)

Returns a [PackedStringArray](class_packedstringarray.md) of positional tracker names that are used within the extension wrapper.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_viewport_composition_layer_extension_properties**() |virtual| [🔗](class_openxrextensionwrapper.md)

Gets an array of [Dictionary](class_dictionary.md)s that represent properties, just like [Object._get_property_list()](class_object.md), that will be added to [OpenXRCompositionLayer](class_openxrcompositionlayer.md) nodes.

**Note:** This virtual method will be called on the render thread.

----

[Dictionary](class_dictionary.md) **_get_viewport_composition_layer_extension_property_defaults**() |virtual| [🔗](class_openxrextensionwrapper.md)

Gets a [Dictionary](class_dictionary.md) containing the default values for the properties returned by [_get_viewport_composition_layer_extension_properties()](class_openxrextensionwrapper.md).

----

|void| **_on_before_instance_created**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called before the OpenXR instance is created.

**Note:** This virtual method will be called on the main thread, however, it will be called *before* OpenXR becomes involved in rendering, so it is safe to write to data that will be used by the render thread.

----

[bool](class_bool.md) **_on_event_polled**(event\: `const void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Called when there is an OpenXR event to process. When implementing, return `true` if the event was handled, return `false` otherwise.

----

|void| **_on_instance_created**(instance\: [int](class_int.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Called right after the OpenXR instance is created.

**Note:** This virtual method will be called on the main thread, however, it will be called *before* OpenXR becomes involved in rendering, so it is safe to write to data that will be used by the render thread.

----

|void| **_on_instance_destroyed**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called right before the OpenXR instance is destroyed.

**Note:** This virtual method will be called on the main thread, however, it will be called *after* OpenXR is done being involved in rendering, so it is safe to write to data that was used by the render thread.

----

|void| **_on_main_swapchains_created**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called right after the main swapchains are (re)created.

**Note:** This virtual method will be called on the render thread.

----

|void| **_on_post_draw_viewport**(viewport\: [RID](class_rid.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Called right after the given viewport is rendered.

**Note:** The draw commands might only be queued at this point, not executed.

**Note:** This virtual method will be called on the render thread.

----

|void| **_on_pre_draw_viewport**(viewport\: [RID](class_rid.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Called right before the given viewport is rendered.

**Note:** This virtual method will be called on the render thread.

----

|void| **_on_pre_render**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called right before the XR viewports begin their rendering step.

**Note:** This virtual method will be called on the render thread.

----

|void| **_on_process**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called as part of the OpenXR process handling. This happens right before general and physics processing steps of the main loop. During this step controller data is queried and made available to game logic.

----

|void| **_on_register_metadata**(interaction_profile_metadata\: [OpenXRInteractionProfileMetadata](class_openxrinteractionprofilemetadata.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Allows extensions to register additional controller metadata. This function is called even when the OpenXR API is not constructed as the metadata needs to be available to the editor.

Extensions should also provide metadata regardless of whether they are supported on the host system. The controller data is used to setup action maps for users who may have access to the relevant hardware.

----

|void| **_on_session_created**(session\: [int](class_int.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Called right after the OpenXR session is created.

**Note:** This virtual method will be called on the main thread, however, it will be called *before* OpenXR becomes involved in rendering, so it is safe to write to data that will be used by the render thread.

----

|void| **_on_session_destroyed**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called right before the OpenXR session is destroyed.

**Note:** This virtual method will be called on the main thread, however, it will be called *after* OpenXR is done being involved in rendering, so it is safe to write to data that was used by the render thread.

----

|void| **_on_state_exiting**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to exiting.

----

|void| **_on_state_focused**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to focused. This state is the active state when the game runs.

----

|void| **_on_state_idle**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to idle.

----

|void| **_on_state_loss_pending**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to loss pending.

----

|void| **_on_state_ready**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to ready. This means OpenXR is ready to set up the session.

----

|void| **_on_state_stopping**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to stopping.

----

|void| **_on_state_synchronized**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to synchronized. OpenXR also returns to this state when the application loses focus.

----

|void| **_on_state_visible**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when the OpenXR session state is changed to visible. This means OpenXR is now ready to receive frames.

----

|void| **_on_sync_actions**() |virtual| [🔗](class_openxrextensionwrapper.md)

Called when OpenXR has performed its action sync.

----

|void| **_on_viewport_composition_layer_destroyed**(layer\: `const void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Called when a composition layer created via [OpenXRCompositionLayer](class_openxrcompositionlayer.md) is destroyed.

`layer` is a pointer to an `XrCompositionLayerBaseHeader` struct.

----

|void| **_prepare_view_configuration**(view_count\: [int](class_int.md)) |virtual| [🔗](class_openxrextensionwrapper.md)

Called before [_set_view_configuration_and_get_next_pointer()](class_openxrextensionwrapper.md) to allow the extension to reserve data for the given number of views.

----

|void| **_print_view_configuration_info**(view\: [int](class_int.md)) |virtual| |const| [🔗](class_openxrextensionwrapper.md)

Called to allow an extension to print additional information about its view configuration, if applicable. This will only be called if verbose output is enabled.

----

[int](class_int.md) **_set_android_surface_swapchain_create_info_and_get_next_pointer**(property_values\: [Dictionary](class_dictionary.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to Android surface swapchains created by [OpenXRCompositionLayer](class_openxrcompositionlayer.md).

`property_values` contains the values of the properties returned by [_get_viewport_composition_layer_extension_properties()](class_openxrextensionwrapper.md).

**Note:** This virtual method will be called on the render thread.

----

[int](class_int.md) **_set_frame_end_info_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to `XrFrameEndInfo`.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_frame_info_extension()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[int](class_int.md) **_set_frame_wait_info_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to `XrFrameWaitInfo`.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_frame_info_extension()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread.

----

[int](class_int.md) **_set_hand_joint_locations_and_get_next_pointer**(hand_index\: [int](class_int.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when each hand tracker is created.

----

[int](class_int.md) **_set_instance_create_info_and_get_next_pointer**(xr_version\: [int](class_int.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when the OpenXR instance is created. `xr_version` specifies the OpenXR version we're instantiating.

----

[int](class_int.md) **_set_projection_layer_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Adds additional data structures to `XrCompositionLayerProjection`.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_projection_layer_extension()](class_openxrapiextension.md).

----

[int](class_int.md) **_set_projection_views_and_get_next_pointer**(view_index\: [int](class_int.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to the projection view of the given `view_index`.

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[int](class_int.md) **_set_reference_space_create_info_and_get_next_pointer**(reference_space_type\: [int](class_int.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to `XrReferenceSpaceCreateInfo`.

----

[int](class_int.md) **_set_session_create_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when the OpenXR session is created.

----

[int](class_int.md) **_set_spatial_container_create_info_and_get_next_pointer**(spatial_container\: [RID](class_rid.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when the spatial container is created.

----

[int](class_int.md) **_set_spatial_container_views_locate_info_and_get_next_pointer**(spatial_container\: [RID](class_rid.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to `XrSpatialContainerViewsLocateInfoEXT` for the spatial container specified by `spatial_container`.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_frame_info_extension()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[int](class_int.md) **_set_swapchain_create_info_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when creating OpenXR swapchains.

----

[int](class_int.md) **_set_system_properties_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when querying OpenXR system abilities.

----

[int](class_int.md) **_set_view_configuration_and_get_next_pointer**(view\: [int](class_int.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures when querying OpenXR view configuration.

----

[int](class_int.md) **_set_view_locate_info_and_get_next_pointer**(next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to `XrViewLocateInfo`.

This will only be called if the extension previously registered itself with [OpenXRAPIExtension.register_frame_info_extension()](class_openxrapiextension.md).

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[int](class_int.md) **_set_viewport_composition_layer_and_get_next_pointer**(layer\: `const void*`, property_values\: [Dictionary](class_dictionary.md), next_pointer\: `void*`) |virtual| [🔗](class_openxrextensionwrapper.md)

Add additional data structures to composition layers created by [OpenXRCompositionLayer](class_openxrcompositionlayer.md).

`property_values` contains the values of the properties returned by [_get_viewport_composition_layer_extension_properties()](class_openxrextensionwrapper.md).

`layer` is a pointer to an `XrCompositionLayerBaseHeader` struct.

**Note:** This virtual method will be called on the render thread. Additionally, the data it returns will be used shortly after this method is called, so it needs to remain valid until the next time [_on_pre_render()](class_openxrextensionwrapper.md) runs.

----

[OpenXRAPIExtension](class_openxrapiextension.md) **get_openxr_api**() [🔗](class_openxrextensionwrapper.md)

Returns the created [OpenXRAPIExtension](class_openxrapiextension.md), which can be used to access the OpenXR API.

----

|void| **register_extension_wrapper**() [🔗](class_openxrextensionwrapper.md)

Registers the extension. This should happen at core module initialization level.

**Note:** This cannot be called once OpenXR has been initialized.
