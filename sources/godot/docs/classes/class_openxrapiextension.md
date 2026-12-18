---
title: "OpenXRAPIExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrapiextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrapiextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrapiextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63f6bd58b54c06b891aaa093f444ec8c6dabdd0751452539cfcb6424bc325de9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRAPIExtension

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Makes the OpenXR API available for GDExtension.

## Description

**OpenXRAPIExtension** makes OpenXR available for GDExtension. It provides the OpenXR API to GDExtension through the [get_instance_proc_addr()](class_openxrapiextension.md) method, and the OpenXR instance through [get_instance()](class_openxrapiextension.md).

It also provides methods for querying the status of OpenXR initialization, and helper methods for ease of use of the API with GDExtension.

## Tutorials

- [XrResult documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrResult.html)

- [XrInstance documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrInstance.html)

- [XrSpace documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSpace.html)

- [XrSession documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSession.html)

- [XrSystemId documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSystemId.html)

- [xrBeginSession documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/xrBeginSession.html)

- [XrPosef documentation](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrPosef.html)

## Methods

| [int](class_int.md) | [action_get_handle](class_openxrapiextension.md)(action\: [RID](class_rid.md)) |
| --- | --- |
| \|void\| | [begin_debug_label_region](class_openxrapiextension.md)(label_name\: [String](class_string.md)) |
| [bool](class_bool.md) | [can_render](class_openxrapiextension.md)() |
| \|void\| | [end_debug_label_region](class_openxrapiextension.md)() |
| [RID](class_rid.md) | [find_action](class_openxrapiextension.md)(name\: [String](class_string.md), action_set\: [RID](class_rid.md)) |
| [String](class_string.md) | [get_error_string](class_openxrapiextension.md)(result\: [int](class_int.md)) |
| [int](class_int.md) | [get_hand_tracker](class_openxrapiextension.md)(hand_index\: [int](class_int.md)) |
| [int](class_int.md) | [get_instance](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_instance_proc_addr](class_openxrapiextension.md)(name\: [String](class_string.md)) |
| [int](class_int.md) | [get_next_frame_time](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_openxr_version](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_play_space](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_predicted_display_time](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_primary_view_count](class_openxrapiextension.md)() \|const\| |
| [int](class_int.md) | [get_projection_layer](class_openxrapiextension.md)() |
| [float](class_float.md) | [get_render_state_z_far](class_openxrapiextension.md)() |
| [float](class_float.md) | [get_render_state_z_near](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_session](class_openxrapiextension.md)() |
| [PackedInt64Array](class_packedint64array.md) | [get_supported_swapchain_formats](class_openxrapiextension.md)() |
| [String](class_string.md) | [get_swapchain_format_name](class_openxrapiextension.md)(swapchain_format\: [int](class_int.md)) |
| [int](class_int.md) | [get_system_id](class_openxrapiextension.md)() |
| [int](class_int.md) | [get_view_configuration](class_openxrapiextension.md)() \|const\| |
| [int](class_int.md) | [get_view_count](class_openxrapiextension.md)() \|const\| |
| \|void\| | [insert_debug_label](class_openxrapiextension.md)(label_name\: [String](class_string.md)) |
| [OpenXRAlphaBlendModeSupport](class_openxrapiextension.md) | [is_environment_blend_mode_alpha_supported](class_openxrapiextension.md)() |
| [bool](class_bool.md) | [is_initialized](class_openxrapiextension.md)() |
| [bool](class_bool.md) | [is_running](class_openxrapiextension.md)() |
| [bool](class_bool.md) | [openxr_is_enabled](class_openxrapiextension.md)(check_run_in_editor\: [bool](class_bool.md)) \|static\| |
| \|void\| | [openxr_swapchain_acquire](class_openxrapiextension.md)(swapchain\: [int](class_int.md)) |
| [int](class_int.md) | [openxr_swapchain_create](class_openxrapiextension.md)(create_flags\: [int](class_int.md), usage_flags\: [int](class_int.md), swapchain_format\: [int](class_int.md), width\: [int](class_int.md), height\: [int](class_int.md), sample_count\: [int](class_int.md), array_size\: [int](class_int.md)) |
| \|void\| | [openxr_swapchain_free](class_openxrapiextension.md)(swapchain\: [int](class_int.md)) |
| [RID](class_rid.md) | [openxr_swapchain_get_image](class_openxrapiextension.md)(swapchain\: [int](class_int.md)) |
| [int](class_int.md) | [openxr_swapchain_get_swapchain](class_openxrapiextension.md)(swapchain\: [int](class_int.md)) |
| \|void\| | [openxr_swapchain_release](class_openxrapiextension.md)(swapchain\: [int](class_int.md)) |
| \|void\| | [register_composition_layer_provider](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [register_frame_info_extension](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [register_projection_layer_extension](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [register_projection_views_extension](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [set_custom_play_space](class_openxrapiextension.md)(space\: `const void*`) |
| \|void\| | [set_emulate_environment_blend_mode_alpha_blend](class_openxrapiextension.md)(enabled\: [bool](class_bool.md)) |
| \|void\| | [set_object_name](class_openxrapiextension.md)(object_type\: [int](class_int.md), object_handle\: [int](class_int.md), object_name\: [String](class_string.md)) |
| \|void\| | [set_render_region](class_openxrapiextension.md)(render_region\: [Rect2i](class_rect2i.md)) |
| \|void\| | [set_velocity_depth_texture](class_openxrapiextension.md)(render_target\: [RID](class_rid.md)) |
| \|void\| | [set_velocity_target_size](class_openxrapiextension.md)(target_size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [set_velocity_texture](class_openxrapiextension.md)(render_target\: [RID](class_rid.md)) |
| [Transform3D](class_transform3d.md) | [transform_from_pose](class_openxrapiextension.md)(pose\: `const void*`) |
| \|void\| | [unregister_composition_layer_provider](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [unregister_frame_info_extension](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [unregister_projection_layer_extension](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [unregister_projection_views_extension](class_openxrapiextension.md)(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) |
| \|void\| | [update_main_swapchain_size](class_openxrapiextension.md)() |
| [bool](class_bool.md) | [xr_result](class_openxrapiextension.md)(result\: [int](class_int.md), format\: [String](class_string.md), args\: [Array](class_array.md)) |

----

## Enumerations

enum **OpenXRAlphaBlendModeSupport**: [🔗](class_openxrapiextension.md)

[OpenXRAlphaBlendModeSupport](class_openxrapiextension.md) **OPENXR_ALPHA_BLEND_MODE_SUPPORT_NONE** = `0`

Means that [XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md) isn't supported at all.

[OpenXRAlphaBlendModeSupport](class_openxrapiextension.md) **OPENXR_ALPHA_BLEND_MODE_SUPPORT_REAL** = `1`

Means that [XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md) is really supported.

[OpenXRAlphaBlendModeSupport](class_openxrapiextension.md) **OPENXR_ALPHA_BLEND_MODE_SUPPORT_EMULATING** = `2`

Means that [XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md) is emulated.

----

## Method Descriptions

[int](class_int.md) **action_get_handle**(action\: [RID](class_rid.md)) [🔗](class_openxrapiextension.md)

Returns the corresponding `XrAction` OpenXR handle for the given action RID.

----

|void| **begin_debug_label_region**(label_name\: [String](class_string.md)) [🔗](class_openxrapiextension.md)

Begins a new debug label region, this label will be reported in debug messages for any calls following this until [end_debug_label_region()](class_openxrapiextension.md) is called. Debug labels can be stacked.

----

[bool](class_bool.md) **can_render**() [🔗](class_openxrapiextension.md)

Returns `true` if OpenXR is initialized for rendering with an XR viewport.

----

|void| **end_debug_label_region**() [🔗](class_openxrapiextension.md)

Marks the end of a debug label region. Removes the latest debug label region added by calling [begin_debug_label_region()](class_openxrapiextension.md).

----

[RID](class_rid.md) **find_action**(name\: [String](class_string.md), action_set\: [RID](class_rid.md)) [🔗](class_openxrapiextension.md)

Returns the [RID](class_rid.md) corresponding to an `Action` of a matching name, optionally limited to a specified action set.

----

[String](class_string.md) **get_error_string**(result\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Returns an error string for the given [XrResult](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrResult.html).

----

[int](class_int.md) **get_hand_tracker**(hand_index\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Returns the corresponding `XRHandTrackerEXT` handle for the given hand index value.

----

[int](class_int.md) **get_instance**() [🔗](class_openxrapiextension.md)

Returns the [XrInstance](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrInstance.html) created during the initialization of the OpenXR API.

----

[int](class_int.md) **get_instance_proc_addr**(name\: [String](class_string.md)) [🔗](class_openxrapiextension.md)

Returns the function pointer of the OpenXR function with the specified name, cast to an integer. If the function with the given name does not exist, the method returns `0`.

**Note:** `openxr/util.h` contains utility macros for acquiring OpenXR functions, e.g. `GDEXTENSION_INIT_XR_FUNC_V(xrCreateAction)`.

----

[int](class_int.md) **get_next_frame_time**() [🔗](class_openxrapiextension.md)

Returns the predicted display timing for the next frame.

----

[int](class_int.md) **get_openxr_version**() [🔗](class_openxrapiextension.md)

Returns the version of OpenXR that was initialized. Only valid after the OpenXR instance has been created. See [XR_MAKE_VERSION](https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html#XR_MAKE_VERSION) for how the version is calculated.

----

[int](class_int.md) **get_play_space**() [🔗](class_openxrapiextension.md)

Returns the play space, which is an [XrSpace](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSpace.html) cast to an integer.

----

[int](class_int.md) **get_predicted_display_time**() [🔗](class_openxrapiextension.md)

Returns the predicted display timing for the current frame.

----

[int](class_int.md) **get_primary_view_count**() |const| [🔗](class_openxrapiextension.md)

Returns the view count for the primary viewport.

----

[int](class_int.md) **get_projection_layer**() [🔗](class_openxrapiextension.md)

Returns a pointer to the render state's `XrCompositionLayerProjection` struct.

**Note:** This method should only be called from the rendering thread.

----

[float](class_float.md) **get_render_state_z_far**() [🔗](class_openxrapiextension.md)

Returns the far boundary value of the camera frustum.

**Note:** This is only accessible in the render thread.

----

[float](class_float.md) **get_render_state_z_near**() [🔗](class_openxrapiextension.md)

Returns the near boundary value of the camera frustum.

**Note:** This is only accessible in the render thread.

----

[int](class_int.md) **get_session**() [🔗](class_openxrapiextension.md)

Returns the OpenXR session, which is an [XrSession](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSession.html) cast to an integer.

----

[PackedInt64Array](class_packedint64array.md) **get_supported_swapchain_formats**() [🔗](class_openxrapiextension.md)

Returns an array of supported swapchain formats.

----

[String](class_string.md) **get_swapchain_format_name**(swapchain_format\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Returns the name of the specified swapchain format.

----

[int](class_int.md) **get_system_id**() [🔗](class_openxrapiextension.md)

Returns the ID of the system, which is an [XrSystemId](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSystemId.html) cast to an integer.

----

[int](class_int.md) **get_view_configuration**() |const| [🔗](class_openxrapiextension.md)

Returns the view configuration type, which is an [XrViewConfigurationType](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrViewConfigurationType.html) cast to an integer.

----

[int](class_int.md) **get_view_count**() |const| [🔗](class_openxrapiextension.md)

Returns the number of views. It is usually two, one for each eye, but may differ with different view configurations.

----

|void| **insert_debug_label**(label_name\: [String](class_string.md)) [🔗](class_openxrapiextension.md)

Inserts a debug label, this label is reported in any debug message resulting from the OpenXR calls that follows, until any of [begin_debug_label_region()](class_openxrapiextension.md), [end_debug_label_region()](class_openxrapiextension.md), or [insert_debug_label()](class_openxrapiextension.md) is called.

----

[OpenXRAlphaBlendModeSupport](class_openxrapiextension.md) **is_environment_blend_mode_alpha_supported**() [🔗](class_openxrapiextension.md)

Returns [OpenXRAlphaBlendModeSupport](class_openxrapiextension.md) denoting if [XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md) is really supported, emulated or not supported at all.

----

[bool](class_bool.md) **is_initialized**() [🔗](class_openxrapiextension.md)

Returns `true` if OpenXR is initialized.

----

[bool](class_bool.md) **is_running**() [🔗](class_openxrapiextension.md)

Returns `true` if OpenXR is running ([xrBeginSession](https://registry.khronos.org/OpenXR/specs/1.0/man/html/xrBeginSession.html) was successfully called and the swapchains were created).

----

[bool](class_bool.md) **openxr_is_enabled**(check_run_in_editor\: [bool](class_bool.md)) |static| [🔗](class_openxrapiextension.md)

Returns `true` if OpenXR is enabled.

----

|void| **openxr_swapchain_acquire**(swapchain\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Acquires the image of the provided swapchain.

----

[int](class_int.md) **openxr_swapchain_create**(create_flags\: [int](class_int.md), usage_flags\: [int](class_int.md), swapchain_format\: [int](class_int.md), width\: [int](class_int.md), height\: [int](class_int.md), sample_count\: [int](class_int.md), array_size\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Returns a pointer to a new swapchain created using the provided parameters.

----

|void| **openxr_swapchain_free**(swapchain\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Destroys the provided swapchain and frees it from memory.

----

[RID](class_rid.md) **openxr_swapchain_get_image**(swapchain\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Returns the RID of the provided swapchain's image.

----

[int](class_int.md) **openxr_swapchain_get_swapchain**(swapchain\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Returns the `XrSwapchain` handle of the provided swapchain.

----

|void| **openxr_swapchain_release**(swapchain\: [int](class_int.md)) [🔗](class_openxrapiextension.md)

Releases the image of the provided swapchain.

----

|void| **register_composition_layer_provider**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Registers the given extension as a composition layer provider.

**Note:** This cannot be called after the OpenXR session has started. However, it can be called in [OpenXRExtensionWrapper._on_session_created()](class_openxrextensionwrapper.md).

----

|void| **register_frame_info_extension**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Registers the given extension as modifying frame info via the [OpenXRExtensionWrapper._set_frame_wait_info_and_get_next_pointer()](class_openxrextensionwrapper.md), [OpenXRExtensionWrapper._set_view_locate_info_and_get_next_pointer()](class_openxrextensionwrapper.md), or [OpenXRExtensionWrapper._set_frame_end_info_and_get_next_pointer()](class_openxrextensionwrapper.md) virtual methods.

**Note:** This cannot be called after the OpenXR session has started. However, it can be called in [OpenXRExtensionWrapper._on_session_created()](class_openxrextensionwrapper.md).

----

|void| **register_projection_layer_extension**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Registers the given extension as modifying `XrCompositionLayerProjection` via the [OpenXRExtensionWrapper._set_projection_layer_and_get_next_pointer()](class_openxrextensionwrapper.md) virtual method.

**Note:** This cannot be called after the OpenXR session has started. However, it can be called in [OpenXRExtensionWrapper._on_session_created()](class_openxrextensionwrapper.md).

----

|void| **register_projection_views_extension**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Registers the given extension as a provider of additional data structures to projections views.

**Note:** This cannot be called after the OpenXR session has started. However, it can be called in [OpenXRExtensionWrapper._on_session_created()](class_openxrextensionwrapper.md).

----

|void| **set_custom_play_space**(space\: `const void*`) [🔗](class_openxrapiextension.md)

Sets the reference space used by OpenXR to the given [XrSpace](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrSpace.html) (cast to a `void *`).

----

|void| **set_emulate_environment_blend_mode_alpha_blend**(enabled\: [bool](class_bool.md)) [🔗](class_openxrapiextension.md)

If set to `true`, an OpenXR extension is loaded which is capable of emulating the [XRInterface.XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md) blend mode.

----

|void| **set_object_name**(object_type\: [int](class_int.md), object_handle\: [int](class_int.md), object_name\: [String](class_string.md)) [🔗](class_openxrapiextension.md)

Set the object name of an OpenXR object, used for debug output. `object_type` must be a valid OpenXR `XrObjectType` enum and `object_handle` must be a valid OpenXR object handle.

----

|void| **set_render_region**(render_region\: [Rect2i](class_rect2i.md)) [🔗](class_openxrapiextension.md)

Sets the render region to `render_region`, overriding the normal render target's rect.

----

|void| **set_velocity_depth_texture**(render_target\: [RID](class_rid.md)) [🔗](class_openxrapiextension.md)

Sets the render target of the velocity depth texture.

----

|void| **set_velocity_target_size**(target_size\: [Vector2i](class_vector2i.md)) [🔗](class_openxrapiextension.md)

Sets the target size of the velocity and velocity depth textures.

----

|void| **set_velocity_texture**(render_target\: [RID](class_rid.md)) [🔗](class_openxrapiextension.md)

Sets the render target of the velocity texture.

----

[Transform3D](class_transform3d.md) **transform_from_pose**(pose\: `const void*`) [🔗](class_openxrapiextension.md)

Creates a [Transform3D](class_transform3d.md) from an [XrPosef](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrPosef.html).

----

|void| **unregister_composition_layer_provider**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Unregisters the given extension as a composition layer provider.

**Note:** This cannot be called while the OpenXR session is still running.

----

|void| **unregister_frame_info_extension**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Unregisters the given extension as modifying frame info.

**Note:** This cannot be called while the OpenXR session is still running.

----

|void| **unregister_projection_layer_extension**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Unregisters the given extension as modifying `XrCompositionLayerProjection`.

**Note:** This cannot be called while the OpenXR session is still running.

----

|void| **unregister_projection_views_extension**(extension\: [OpenXRExtensionWrapper](class_openxrextensionwrapper.md)) [🔗](class_openxrapiextension.md)

Unregisters the given extension as a provider of additional data structures to projections views.

**Note:** This cannot be called while the OpenXR session is still running.

----

|void| **update_main_swapchain_size**() [🔗](class_openxrapiextension.md)

Request the recommended resolution from the OpenXR runtime and update the main swapchain size if it has changed.

----

[bool](class_bool.md) **xr_result**(result\: [int](class_int.md), format\: [String](class_string.md), args\: [Array](class_array.md)) [🔗](class_openxrapiextension.md)

Returns `true` if the provided [XrResult](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrResult.html) (cast to an integer) is successful. Otherwise returns `false` and prints the [XrResult](https://registry.khronos.org/OpenXR/specs/1.0/man/html/XrResult.html) converted to a string, with the specified additional information.
