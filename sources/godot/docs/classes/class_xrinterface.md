---
title: "XRInterface"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrinterface.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrinterface.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrinterface.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 363e84e5cd731c152b1bd87c0b350d8eeb3f6b880357969f7fd1a2e3834853b8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRInterface

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [MobileVRInterface](class_mobilevrinterface.md), [OpenXRInterface](class_openxrinterface.md), [VisionOSXRInterface](class_visionosxrinterface.md), [WebXRInterface](class_webxrinterface.md), [XRInterfaceExtension](class_xrinterfaceextension.md)

Base class for an XR interface implementation.

## Description

This class needs to be implemented to make an AR or VR platform available to Godot and these should be implemented as C++ modules or GDExtension modules. Part of the interface is exposed to GDScript so you can detect, enable and configure an AR or VR platform.

Interfaces should be written in such a way that simply enabling them will give us a working setup. You can query the available interfaces through [XRServer](class_xrserver.md).

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [bool](class_bool.md) | [ar_is_anchor_detection_enabled](class_xrinterface.md) | `false` |
| --- | --- | --- |
| [EnvironmentBlendMode](class_xrinterface.md) | [environment_blend_mode](class_xrinterface.md) | `0` |
| [bool](class_bool.md) | [interface_is_primary](class_xrinterface.md) | `false` |
| [PlayAreaMode](class_xrinterface.md) | [xr_play_area_mode](class_xrinterface.md) | `0` |

## Methods

| [int](class_int.md) | [get_camera_feed_id](class_xrinterface.md)() |
| --- | --- |
| [Array](class_array.md)\[[Transform3D](class_transform3d.md)\] | [get_camera_offsets](class_xrinterface.md)(tracker_name\: [StringName](class_stringname.md)) |
| [Array](class_array.md)\[[Projection](class_projection.md)\] | [get_camera_projections](class_xrinterface.md)(tracker_name\: [StringName](class_stringname.md), aspect\: [float](class_float.md), near\: [float](class_float.md), far\: [float](class_float.md)) |
| [int](class_int.md) | [get_capabilities](class_xrinterface.md)() \|const\| |
| [StringName](class_stringname.md) | [get_name](class_xrinterface.md)() \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [get_play_area](class_xrinterface.md)() \|const\| |
| [Projection](class_projection.md) | [get_projection_for_view](class_xrinterface.md)(view\: [int](class_int.md), aspect\: [float](class_float.md), near\: [float](class_float.md), far\: [float](class_float.md)) |
| [Vector2](class_vector2.md) | [get_render_target_size](class_xrinterface.md)() |
| [Array](class_array.md) | [get_supported_environment_blend_modes](class_xrinterface.md)() |
| [Dictionary](class_dictionary.md) | [get_system_info](class_xrinterface.md)() |
| [TrackingStatus](class_xrinterface.md) | [get_tracking_status](class_xrinterface.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [get_transform_for_view](class_xrinterface.md)(view\: [int](class_int.md), cam_transform\: [Transform3D](class_transform3d.md)) |
| [int](class_int.md) | [get_view_count](class_xrinterface.md)() |
| [bool](class_bool.md) | [initialize](class_xrinterface.md)() |
| [bool](class_bool.md) | [is_initialized](class_xrinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_passthrough_enabled](class_xrinterface.md)() |
| [bool](class_bool.md) | [is_passthrough_supported](class_xrinterface.md)() |
| [bool](class_bool.md) | [set_environment_blend_mode](class_xrinterface.md)(mode\: [EnvironmentBlendMode](class_xrinterface.md)) |
| [bool](class_bool.md) | [set_play_area_mode](class_xrinterface.md)(mode\: [PlayAreaMode](class_xrinterface.md)) |
| [bool](class_bool.md) | [start_passthrough](class_xrinterface.md)() |
| \|void\| | [stop_passthrough](class_xrinterface.md)() |
| [bool](class_bool.md) | [supports_play_area_mode](class_xrinterface.md)(mode\: [PlayAreaMode](class_xrinterface.md)) |
| \|void\| | [trigger_haptic_pulse](class_xrinterface.md)(action_name\: [String](class_string.md), tracker_name\: [StringName](class_stringname.md), frequency\: [float](class_float.md), amplitude\: [float](class_float.md), duration_sec\: [float](class_float.md), delay_sec\: [float](class_float.md)) |
| \|void\| | [uninitialize](class_xrinterface.md)() |

----

## Signals

**play_area_changed**(mode\: [int](class_int.md)) [🔗](class_xrinterface.md)

Emitted when the play area is changed. This can be a result of the player resetting the boundary or entering a new play area, the player changing the play area mode, the world scale changing or the player resetting their headset orientation.

----

## Enumerations

enum **Capabilities**: [🔗](class_xrinterface.md)

[Capabilities](class_xrinterface.md) **XR_NONE** = `0`

No XR capabilities.

[Capabilities](class_xrinterface.md) **XR_MONO** = `1`

This interface can work with normal rendering output (non-HMD based AR).

[Capabilities](class_xrinterface.md) **XR_STEREO** = `2`

This interface supports stereoscopic rendering.

[Capabilities](class_xrinterface.md) **XR_QUAD** = `4`

This interface supports quad rendering (not yet supported by Godot).

[Capabilities](class_xrinterface.md) **XR_VR** = `8`

This interface supports VR.

[Capabilities](class_xrinterface.md) **XR_AR** = `16`

This interface supports AR (video background and real world tracking).

[Capabilities](class_xrinterface.md) **XR_EXTERNAL** = `32`

This interface outputs to an external device. If the main viewport is used, the on screen output is an unmodified buffer of either the left or right eye (stretched if the viewport size is not changed to the same aspect ratio of [get_render_target_size()](class_xrinterface.md)). Using a separate viewport node frees up the main viewport for other purposes.

----

enum **TrackingStatus**: [🔗](class_xrinterface.md)

[TrackingStatus](class_xrinterface.md) **XR_NORMAL_TRACKING** = `0`

Tracking is behaving as expected.

[TrackingStatus](class_xrinterface.md) **XR_EXCESSIVE_MOTION** = `1`

Tracking is hindered by excessive motion (the player is moving faster than tracking can keep up).

[TrackingStatus](class_xrinterface.md) **XR_INSUFFICIENT_FEATURES** = `2`

Tracking is hindered by insufficient features, it's too dark (for camera-based tracking), player is blocked, etc.

[TrackingStatus](class_xrinterface.md) **XR_UNKNOWN_TRACKING** = `3`

We don't know the status of the tracking or this interface does not provide feedback.

[TrackingStatus](class_xrinterface.md) **XR_NOT_TRACKING** = `4`

Tracking is not functional (camera not plugged in or obscured, lighthouses turned off, etc.).

----

enum **PlayAreaMode**: [🔗](class_xrinterface.md)

[PlayAreaMode](class_xrinterface.md) **XR_PLAY_AREA_UNKNOWN** = `0`

Play area mode not set or not available.

[PlayAreaMode](class_xrinterface.md) **XR_PLAY_AREA_3DOF** = `1`

Play area only supports orientation tracking, no positional tracking, area will center around player.

[PlayAreaMode](class_xrinterface.md) **XR_PLAY_AREA_SITTING** = `2`

Player is in seated position, limited positional tracking, fixed guardian around player.

[PlayAreaMode](class_xrinterface.md) **XR_PLAY_AREA_ROOMSCALE** = `3`

Player is free to move around, full positional tracking.

[PlayAreaMode](class_xrinterface.md) **XR_PLAY_AREA_STAGE** = `4`

Same as [XR_PLAY_AREA_ROOMSCALE](class_xrinterface.md) but origin point is fixed to the center of the physical space. In this mode, system-level recentering may be disabled, requiring the use of [XRServer.center_on_hmd()](class_xrserver.md).

[PlayAreaMode](class_xrinterface.md) **XR_PLAY_AREA_CUSTOM** = `2147483647`

Custom play area set by a GDExtension.

----

enum **EnvironmentBlendMode**: [🔗](class_xrinterface.md)

[EnvironmentBlendMode](class_xrinterface.md) **XR_ENV_BLEND_MODE_OPAQUE** = `0`

Opaque blend mode. This is typically used for VR devices.

[EnvironmentBlendMode](class_xrinterface.md) **XR_ENV_BLEND_MODE_ADDITIVE** = `1`

Additive blend mode. This is typically used for AR devices or VR devices with passthrough.

[EnvironmentBlendMode](class_xrinterface.md) **XR_ENV_BLEND_MODE_ALPHA_BLEND** = `2`

Alpha blend mode. This is typically used for AR or VR devices with passthrough capabilities. The alpha channel controls how much of the passthrough is visible. Alpha of 0.0 means the passthrough is visible and this pixel works in ADDITIVE mode. Alpha of 1.0 means that the passthrough is not visible and this pixel works in OPAQUE mode.

----

enum **VRSTextureFormat**: [🔗](class_xrinterface.md)

[VRSTextureFormat](class_xrinterface.md) **XR_VRS_TEXTURE_FORMAT_UNIFIED** = `0`

The texture format is the same as returned by [XRVRS.make_vrs_texture()](class_xrvrs.md).

[VRSTextureFormat](class_xrinterface.md) **XR_VRS_TEXTURE_FORMAT_FRAGMENT_SHADING_RATE** = `1`

The texture format is the same as expected by the Vulkan `VK_KHR_fragment_shading_rate` extension.

[VRSTextureFormat](class_xrinterface.md) **XR_VRS_TEXTURE_FORMAT_FRAGMENT_DENSITY_MAP** = `2`

The texture format is the same as expected by the Vulkan `VK_EXT_fragment_density_map` extension.

[VRSTextureFormat](class_xrinterface.md) **XR_VRS_TEXTURE_FORMAT_RASTERIZATION_RATE_MAP** = `3`

The texture contains a Metal `rasterizationRateMap`, used for foveated rendering on Apple platforms. It's not a real texture, but instead an opaque wrapper for an `MTLRasterizationRateMap` object.

----

## Property Descriptions

[bool](class_bool.md) **ar_is_anchor_detection_enabled** = `false` [🔗](class_xrinterface.md)

- |void| **set_anchor_detection_is_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_anchor_detection_is_enabled**()

On an AR interface, `true` if anchor detection is enabled.

----

[EnvironmentBlendMode](class_xrinterface.md) **environment_blend_mode** = `0` [🔗](class_xrinterface.md)

- [bool](class_bool.md) **set_environment_blend_mode**(mode\: [EnvironmentBlendMode](class_xrinterface.md))
- [EnvironmentBlendMode](class_xrinterface.md) **get_environment_blend_mode**()

Specify how XR should blend in the environment. This is specific to certain AR and passthrough devices where camera images are blended in by the XR compositor.

----

[bool](class_bool.md) **interface_is_primary** = `false` [🔗](class_xrinterface.md)

- |void| **set_primary**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_primary**()

`true` if this is the primary interface.

----

[PlayAreaMode](class_xrinterface.md) **xr_play_area_mode** = `0` [🔗](class_xrinterface.md)

- [bool](class_bool.md) **set_play_area_mode**(mode\: [PlayAreaMode](class_xrinterface.md))
- [PlayAreaMode](class_xrinterface.md) **get_play_area_mode**()

The play area mode for this interface.

----

## Method Descriptions

[int](class_int.md) **get_camera_feed_id**() [🔗](class_xrinterface.md)

If this is an AR interface that requires displaying a camera feed as the background, this method returns the feed ID in the [CameraServer](class_cameraserver.md) for this interface.

----

[Array](class_array.md)\[[Transform3D](class_transform3d.md)\] **get_camera_offsets**(tracker_name\: [StringName](class_stringname.md)) [🔗](class_xrinterface.md)

Gets an array of offset transforms for each view for tracker `tracker_name`. `tracker_name` must refer to an [XRPositionalTracker](class_xrpositionaltracker.md) used as a camera. Returns an empty array if this interface is not responsible for this tracker.

----

[Array](class_array.md)\[[Projection](class_projection.md)\] **get_camera_projections**(tracker_name\: [StringName](class_stringname.md), aspect\: [float](class_float.md), near\: [float](class_float.md), far\: [float](class_float.md)) [🔗](class_xrinterface.md)

Gets an array of projection matrices for each view for tracker `tracker_name`. `tracker_name` must refer to an [XRPositionalTracker](class_xrpositionaltracker.md) used as a camera. Returns an empty array if this interface is not responsible for this tracker.

----

[int](class_int.md) **get_capabilities**() |const| [🔗](class_xrinterface.md)

Returns a combination of [Capabilities](class_xrinterface.md) flags providing information about the capabilities of this interface.

----

[StringName](class_stringname.md) **get_name**() |const| [🔗](class_xrinterface.md)

Returns the name of this interface (`"OpenXR"`, `"OpenVR"`, `"OpenHMD"`, `"ARKit"`, etc.).

----

[PackedVector3Array](class_packedvector3array.md) **get_play_area**() |const| [🔗](class_xrinterface.md)

Returns an array of vectors that represent the physical play area mapped to the virtual space around the [XROrigin3D](class_xrorigin3d.md) point. The points form a convex polygon that can be used to react to or visualize the play area. This returns an empty array if this feature is not supported or if the information is not yet available.

----

[Projection](class_projection.md) **get_projection_for_view**(view\: [int](class_int.md), aspect\: [float](class_float.md), near\: [float](class_float.md), far\: [float](class_float.md)) [🔗](class_xrinterface.md)

**Deprecated:** Use get_camera_projections

Returns the projection matrix for a view/eye.

----

[Vector2](class_vector2.md) **get_render_target_size**() [🔗](class_xrinterface.md)

Returns the resolution at which we should render our intermediate results before things like lens distortion are applied by the VR platform.

----

[Array](class_array.md) **get_supported_environment_blend_modes**() [🔗](class_xrinterface.md)

Returns the an array of supported environment blend modes, see [EnvironmentBlendMode](class_xrinterface.md).

----

[Dictionary](class_dictionary.md) **get_system_info**() [🔗](class_xrinterface.md)

Returns a [Dictionary](class_dictionary.md) with extra system info. Interfaces are expected to return `XRRuntimeName` and `XRRuntimeVersion` providing info about the used XR runtime. Additional entries may be provided specific to an interface.

**Note:**This information may only be available after [initialize()](class_xrinterface.md) was successfully called.

----

[TrackingStatus](class_xrinterface.md) **get_tracking_status**() |const| [🔗](class_xrinterface.md)

If supported, returns the status of our tracking. This will allow you to provide feedback to the user whether there are issues with positional tracking.

----

[Transform3D](class_transform3d.md) **get_transform_for_view**(view\: [int](class_int.md), cam_transform\: [Transform3D](class_transform3d.md)) [🔗](class_xrinterface.md)

**Deprecated:** Use get_camera_offsets

Returns the transform for a view/eye.

`view` is the view/eye index.

`cam_transform` is the transform that maps device coordinates to scene coordinates, typically the [Node3D.global_transform](class_node3d.md) of the current XROrigin3D.

----

[int](class_int.md) **get_view_count**() [🔗](class_xrinterface.md)

Returns the number of views that need to be rendered for this device. 1 for Monoscopic, 2 for Stereoscopic.

----

[bool](class_bool.md) **initialize**() [🔗](class_xrinterface.md)

Call this to initialize this interface. The first interface that is initialized is identified as the primary interface and it will be used for rendering output.

After initializing the interface you want to use you then need to enable the AR/VR mode of a viewport and rendering should commence.

**Note:** You must enable the XR mode on the main viewport for any device that uses the main output of Godot, such as for mobile VR.

If you do this for a platform that handles its own output (such as OpenVR) Godot will show just one eye without distortion on screen. Alternatively, you can add a separate viewport node to your scene and enable AR/VR on that viewport. It will be used to output to the HMD, leaving you free to do anything you like in the main window, such as using a separate camera as a spectator camera or rendering something completely different.

While currently not used, you can activate additional interfaces. You may wish to do this if you want to track controllers from other platforms. However, at this point in time only one interface can render to an HMD.

----

[bool](class_bool.md) **is_initialized**() |const| [🔗](class_xrinterface.md)

Returns `true` if this interface has been initialized.

----

[bool](class_bool.md) **is_passthrough_enabled**() [🔗](class_xrinterface.md)

**Deprecated:** Check if [environment_blend_mode](class_xrinterface.md) is [XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md), instead.

Returns `true` if passthrough is enabled.

----

[bool](class_bool.md) **is_passthrough_supported**() [🔗](class_xrinterface.md)

**Deprecated:** Check that [XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md) is supported using [get_supported_environment_blend_modes()](class_xrinterface.md), instead.

Returns `true` if this interface supports passthrough.

----

[bool](class_bool.md) **set_environment_blend_mode**(mode\: [EnvironmentBlendMode](class_xrinterface.md)) [🔗](class_xrinterface.md)

Sets the active environment blend mode.

`mode` is the environment blend mode starting with the next frame.

**Note:** Not all runtimes support all environment blend modes, so it is important to check this at startup. For example:

```
func _ready():
    var xr_interface = XRServer.find_interface("OpenXR")
    if xr_interface and xr_interface.is_initialized():
        var vp = get_viewport()
        vp.use_xr = true
        var acceptable_modes = [XRInterface.XR_ENV_BLEND_MODE_OPAQUE, XRInterface.XR_ENV_BLEND_MODE_ADDITIVE]
        var modes = xr_interface.get_supported_environment_blend_modes()
        for mode in acceptable_modes:
            if mode in modes:
                xr_interface.set_environment_blend_mode(mode)
                break
```

----

[bool](class_bool.md) **set_play_area_mode**(mode\: [PlayAreaMode](class_xrinterface.md)) [🔗](class_xrinterface.md)

Sets the active play area mode, will return `false` if the mode can't be used with this interface.

**Note:** Changing this after the interface has already been initialized can be jarring for the player, so it's recommended to recenter on the HMD with [XRServer.center_on_hmd()](class_xrserver.md) (if switching to [XR_PLAY_AREA_STAGE](class_xrinterface.md)) or make the switch during a scene change.

----

[bool](class_bool.md) **start_passthrough**() [🔗](class_xrinterface.md)

**Deprecated:** Set the [environment_blend_mode](class_xrinterface.md) to [XR_ENV_BLEND_MODE_ALPHA_BLEND](class_xrinterface.md), instead.

Starts passthrough, will return `false` if passthrough couldn't be started.

**Note:** The viewport used for XR must have a transparent background, otherwise passthrough may not properly render.

----

|void| **stop_passthrough**() [🔗](class_xrinterface.md)

**Deprecated:** Set the [environment_blend_mode](class_xrinterface.md) to [XR_ENV_BLEND_MODE_OPAQUE](class_xrinterface.md), instead.

Stops passthrough.

----

[bool](class_bool.md) **supports_play_area_mode**(mode\: [PlayAreaMode](class_xrinterface.md)) [🔗](class_xrinterface.md)

Call this to find out if a given play area mode is supported by this interface.

----

|void| **trigger_haptic_pulse**(action_name\: [String](class_string.md), tracker_name\: [StringName](class_stringname.md), frequency\: [float](class_float.md), amplitude\: [float](class_float.md), duration_sec\: [float](class_float.md), delay_sec\: [float](class_float.md)) [🔗](class_xrinterface.md)

Triggers a haptic pulse on a device associated with this interface.

`action_name` is the name of the action for this pulse.

`tracker_name` is optional and can be used to direct the pulse to a specific device provided that device is bound to this haptic.

`frequency` is the frequency of the pulse, set to `0.0` to have the system use a default frequency.

`amplitude` is the amplitude of the pulse between `0.0` and `1.0`.

`duration_sec` is the duration of the pulse in seconds.

`delay_sec` is a delay in seconds before the pulse is given.

----

|void| **uninitialize**() [🔗](class_xrinterface.md)

Turns the interface off.
