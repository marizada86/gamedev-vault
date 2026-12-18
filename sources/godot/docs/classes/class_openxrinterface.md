---
title: "OpenXRInterface"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrinterface.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrinterface.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrinterface.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a30eb4d4f4e01bb49dc5c25e105f297f0d8eda5e33879533e80e35c922ba8a92
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRInterface

**Inherits:** [XRInterface](class_xrinterface.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Our OpenXR interface.

## Description

The OpenXR interface allows Godot to interact with OpenXR runtimes and make it possible to create XR experiences and games.

Due to the needs of OpenXR this interface works slightly different than other plugin based XR interfaces. It needs to be initialized when Godot starts. You need to enable OpenXR, settings for this can be found in your games project settings under the XR heading. You do need to mark a viewport for use with XR in order for Godot to know which render result should be output to the headset.

## Tutorials

- [Setting up XR](../tutorials/xr/setting_up_xr.md)

## Properties

| [float](class_float.md) | [display_refresh_rate](class_openxrinterface.md) | `0.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [foveation_dynamic](class_openxrinterface.md) | `false` |
| [int](class_int.md) | [foveation_level](class_openxrinterface.md) | `0` |
| [bool](class_bool.md) | [foveation_with_subsampled_images](class_openxrinterface.md) | `false` |
| [float](class_float.md) | [render_target_size_multiplier](class_openxrinterface.md) | `1.0` |
| [float](class_float.md) | [vrs_min_radius](class_openxrinterface.md) | `20.0` |
| [float](class_float.md) | [vrs_strength](class_openxrinterface.md) | `1.0` |

## Methods

| [Array](class_array.md) | [get_action_sets](class_openxrinterface.md)() \|const\| |
| --- | --- |
| [ViewConfiguration](class_openxrinterface.md) | [get_active_view_configuration](class_openxrinterface.md)() \|const\| |
| [Array](class_array.md) | [get_available_display_refresh_rates](class_openxrinterface.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_hand_joint_angular_velocity](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) \|const\| |
| \|bitfield\|\[[HandJointFlags](class_openxrinterface.md)\] | [get_hand_joint_flags](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_hand_joint_linear_velocity](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_hand_joint_position](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) \|const\| |
| [float](class_float.md) | [get_hand_joint_radius](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [get_hand_joint_rotation](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) \|const\| |
| [HandTrackedSource](class_openxrinterface.md) | [get_hand_tracking_source](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md)) \|const\| |
| [HandMotionRange](class_openxrinterface.md) | [get_motion_range](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_recommended_target_size](class_openxrinterface.md)() \|const\| |
| [SessionState](class_openxrinterface.md) | [get_session_state](class_openxrinterface.md)() |
| [bool](class_bool.md) | [is_action_set_active](class_openxrinterface.md)(name\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_eye_gaze_interaction_supported](class_openxrinterface.md)() |
| [bool](class_bool.md) | [is_foveation_supported](class_openxrinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_hand_interaction_supported](class_openxrinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_hand_tracking_supported](class_openxrinterface.md)() |
| [bool](class_bool.md) | [is_user_presence_supported](class_openxrinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_user_present](class_openxrinterface.md)() \|const\| |
| \|void\| | [set_action_set_active](class_openxrinterface.md)(name\: [String](class_string.md), active\: [bool](class_bool.md)) |
| \|void\| | [set_cpu_level](class_openxrinterface.md)(level\: [PerfSettingsLevel](class_openxrinterface.md)) |
| \|void\| | [set_gpu_level](class_openxrinterface.md)(level\: [PerfSettingsLevel](class_openxrinterface.md)) |
| \|void\| | [set_motion_range](class_openxrinterface.md)(hand\: [Hand](class_openxrinterface.md), motion_range\: [HandMotionRange](class_openxrinterface.md)) |

----

## Signals

**cpu_level_changed**(sub_domain\: [int](class_int.md), from_level\: [int](class_int.md), to_level\: [int](class_int.md)) [🔗](class_openxrinterface.md)

Informs the device CPU performance level has changed in the specified subdomain.

----

**gpu_level_changed**(sub_domain\: [int](class_int.md), from_level\: [int](class_int.md), to_level\: [int](class_int.md)) [🔗](class_openxrinterface.md)

Informs the device GPU performance level has changed in the specified subdomain.

----

**instance_exiting**() [🔗](class_openxrinterface.md)

Informs our OpenXR instance is exiting.

----

**pose_recentered**() [🔗](class_openxrinterface.md)

Informs the user queued a recenter of the player position.

----

**refresh_rate_changed**(refresh_rate\: [float](class_float.md)) [🔗](class_openxrinterface.md)

Informs the user the HMD refresh rate has changed.

**Note:** Only emitted if XR runtime supports the refresh rate extension.

----

**session_begun**() [🔗](class_openxrinterface.md)

Informs our OpenXR session has been started.

----

**session_focussed**() [🔗](class_openxrinterface.md)

Informs our OpenXR session now has focus, for example output is sent to the HMD and we're receiving XR input.

----

**session_loss_pending**() [🔗](class_openxrinterface.md)

Informs our OpenXR session is in the process of being lost.

----

**session_stopping**() [🔗](class_openxrinterface.md)

Informs our OpenXR session is stopping.

----

**session_synchronized**() [🔗](class_openxrinterface.md)

Informs our OpenXR session has been synchronized.

----

**session_visible**() [🔗](class_openxrinterface.md)

Informs our OpenXR session is now visible, for example output is sent to the HMD but we don't receive XR input.

----

**user_presence_changed**(is_user_present\: [bool](class_bool.md)) [🔗](class_openxrinterface.md)

Signal emitted when the user presence value changes.

**Note:** This signal will not be emitted during application startup and application shutdown. Developers should assume user presence is gained on startup and lost on shutdown.

----

## Enumerations

enum **SessionState**: [🔗](class_openxrinterface.md)

[SessionState](class_openxrinterface.md) **SESSION_STATE_UNKNOWN** = `0`

The state of the session is unknown, we haven't tried setting up OpenXR yet.

[SessionState](class_openxrinterface.md) **SESSION_STATE_IDLE** = `1`

The initial state after the OpenXR session is created or after the session is destroyed.

[SessionState](class_openxrinterface.md) **SESSION_STATE_READY** = `2`

OpenXR is ready to begin our session. [session_begun](class_openxrinterface.md) is emitted when we change to this state.

[SessionState](class_openxrinterface.md) **SESSION_STATE_SYNCHRONIZED** = `3`

The application has synched its frame loop with the runtime but we're not rendering anything. [session_synchronized](class_openxrinterface.md) is emitted when we change to this state.

[SessionState](class_openxrinterface.md) **SESSION_STATE_VISIBLE** = `4`

The application has synched its frame loop with the runtime and we're rendering output to the user, however we receive no user input. [session_visible](class_openxrinterface.md) is emitted when we change to this state.

**Note:** This is the current state just before we get the focused state, whenever the user opens a system menu, switches to another application, or takes off their headset.

[SessionState](class_openxrinterface.md) **SESSION_STATE_FOCUSED** = `5`

The application has synched its frame loop with the runtime, we're rendering output to the user and we're receiving XR input. [session_focussed](class_openxrinterface.md) is emitted when we change to this state.

**Note:** This is the state OpenXR will be in when the user can fully interact with your game.

[SessionState](class_openxrinterface.md) **SESSION_STATE_STOPPING** = `6`

Our session is being stopped. [session_stopping](class_openxrinterface.md) is emitted when we change to this state.

[SessionState](class_openxrinterface.md) **SESSION_STATE_LOSS_PENDING** = `7`

The session is about to be lost. [session_loss_pending](class_openxrinterface.md) is emitted when we change to this state.

[SessionState](class_openxrinterface.md) **SESSION_STATE_EXITING** = `8`

The OpenXR instance is about to be destroyed and we're exiting. [instance_exiting](class_openxrinterface.md) is emitted when we change to this state.

----

enum **ViewConfiguration**: [🔗](class_openxrinterface.md)

[ViewConfiguration](class_openxrinterface.md) **VIEW_CONFIGURATION_MONO** = `0`

Our XR output configuration is monoscopic.

[ViewConfiguration](class_openxrinterface.md) **VIEW_CONFIGURATION_STEREO** = `1`

Our XR output configuration is stereoscopic.

[ViewConfiguration](class_openxrinterface.md) **VIEW_CONFIGURATION_STEREO_WITH_INSET** = `2`

Our XR output configuration is stereoscopic with an additional foveated inset render.

[ViewConfiguration](class_openxrinterface.md) **VIEW_CONFIGURATION_UNSET** = `254`

Our XR output configuration has not yet been determined.

[ViewConfiguration](class_openxrinterface.md) **VIEW_CONFIGURATION_UNKNOWN** = `255`

Our XR output configuration is unknown.

----

enum **Hand**: [🔗](class_openxrinterface.md)

[Hand](class_openxrinterface.md) **HAND_LEFT** = `0`

Left hand.

[Hand](class_openxrinterface.md) **HAND_RIGHT** = `1`

Right hand.

[Hand](class_openxrinterface.md) **HAND_MAX** = `2`

Maximum value for the hand enum.

----

enum **HandMotionRange**: [🔗](class_openxrinterface.md)

[HandMotionRange](class_openxrinterface.md) **HAND_MOTION_RANGE_UNOBSTRUCTED** = `0`

Full hand range, if user closes their hands, we make a full fist.

[HandMotionRange](class_openxrinterface.md) **HAND_MOTION_RANGE_CONFORM_TO_CONTROLLER** = `1`

Conform to controller, if user closes their hands, the tracked data conforms to the shape of the controller.

[HandMotionRange](class_openxrinterface.md) **HAND_MOTION_RANGE_MAX** = `2`

Maximum value for the motion range enum.

----

enum **HandTrackedSource**: [🔗](class_openxrinterface.md)

[HandTrackedSource](class_openxrinterface.md) **HAND_TRACKED_SOURCE_UNKNOWN** = `0`

The source of hand tracking data is unknown (the extension is likely unsupported).

[HandTrackedSource](class_openxrinterface.md) **HAND_TRACKED_SOURCE_UNOBSTRUCTED** = `1`

The source of hand tracking is unobstructed, this means that an accurate method of hand tracking is used, e.g. optical hand tracking, data gloves, etc.

[HandTrackedSource](class_openxrinterface.md) **HAND_TRACKED_SOURCE_CONTROLLER** = `2`

The source of hand tracking is a controller, bone positions are inferred from controller inputs.

[HandTrackedSource](class_openxrinterface.md) **HAND_TRACKED_SOURCE_MAX** = `3`

Represents the size of the [HandTrackedSource](class_openxrinterface.md) enum.

----

enum **HandJoints**: [🔗](class_openxrinterface.md)

[HandJoints](class_openxrinterface.md) **HAND_JOINT_PALM** = `0`

Palm joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_WRIST** = `1`

Wrist joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_THUMB_METACARPAL** = `2`

Thumb metacarpal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_THUMB_PROXIMAL** = `3`

Thumb proximal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_THUMB_DISTAL** = `4`

Thumb distal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_THUMB_TIP** = `5`

Thumb tip joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_INDEX_METACARPAL** = `6`

Index finger metacarpal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_INDEX_PROXIMAL** = `7`

Index finger phalanx proximal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_INDEX_INTERMEDIATE** = `8`

Index finger phalanx intermediate joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_INDEX_DISTAL** = `9`

Index finger phalanx distal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_INDEX_TIP** = `10`

Index finger tip joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_MIDDLE_METACARPAL** = `11`

Middle finger metacarpal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_MIDDLE_PROXIMAL** = `12`

Middle finger phalanx proximal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_MIDDLE_INTERMEDIATE** = `13`

Middle finger phalanx intermediate joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_MIDDLE_DISTAL** = `14`

Middle finger phalanx distal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_MIDDLE_TIP** = `15`

Middle finger tip joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_RING_METACARPAL** = `16`

Ring finger metacarpal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_RING_PROXIMAL** = `17`

Ring finger phalanx proximal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_RING_INTERMEDIATE** = `18`

Ring finger phalanx intermediate joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_RING_DISTAL** = `19`

Ring finger phalanx distal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_RING_TIP** = `20`

Ring finger tip joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_LITTLE_METACARPAL** = `21`

Pinky finger metacarpal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_LITTLE_PROXIMAL** = `22`

Pinky finger phalanx proximal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_LITTLE_INTERMEDIATE** = `23`

Pinky finger phalanx intermediate joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_LITTLE_DISTAL** = `24`

Pinky finger phalanx distal joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_LITTLE_TIP** = `25`

Pinky finger tip joint.

[HandJoints](class_openxrinterface.md) **HAND_JOINT_MAX** = `26`

Represents the size of the [HandJoints](class_openxrinterface.md) enum.

----

enum **PerfSettingsLevel**: [🔗](class_openxrinterface.md)

[PerfSettingsLevel](class_openxrinterface.md) **PERF_SETTINGS_LEVEL_POWER_SAVINGS** = `0`

The application has entered a non-XR section (head-locked / static screen), during which power savings are to be prioritized.

[PerfSettingsLevel](class_openxrinterface.md) **PERF_SETTINGS_LEVEL_SUSTAINED_LOW** = `1`

The application has entered a low and stable complexity section, during which reducing power is more important than occasional late rendering frames.

[PerfSettingsLevel](class_openxrinterface.md) **PERF_SETTINGS_LEVEL_SUSTAINED_HIGH** = `2`

The application has entered a high or dynamic complexity section, during which the XR Runtime strives for consistent XR compositing and frame rendering within a thermally sustainable range.

[PerfSettingsLevel](class_openxrinterface.md) **PERF_SETTINGS_LEVEL_BOOST** = `3`

The application has entered a section with very high complexity, during which the XR Runtime is allowed to step up beyond the thermally sustainable range.

----

enum **PerfSettingsSubDomain**: [🔗](class_openxrinterface.md)

[PerfSettingsSubDomain](class_openxrinterface.md) **PERF_SETTINGS_SUB_DOMAIN_COMPOSITING** = `0`

The compositing performance within the runtime has reached a new level.

[PerfSettingsSubDomain](class_openxrinterface.md) **PERF_SETTINGS_SUB_DOMAIN_RENDERING** = `1`

The application rendering performance has reached a new level.

[PerfSettingsSubDomain](class_openxrinterface.md) **PERF_SETTINGS_SUB_DOMAIN_THERMAL** = `2`

The temperature of the device has reached a new level.

----

enum **PerfSettingsNotificationLevel**: [🔗](class_openxrinterface.md)

[PerfSettingsNotificationLevel](class_openxrinterface.md) **PERF_SETTINGS_NOTIF_LEVEL_NORMAL** = `0`

The sub-domain has reached a level where no further actions other than currently applied are necessary.

[PerfSettingsNotificationLevel](class_openxrinterface.md) **PERF_SETTINGS_NOTIF_LEVEL_WARNING** = `1`

The sub-domain has reached an early warning level where the application should start proactive mitigation actions.

[PerfSettingsNotificationLevel](class_openxrinterface.md) **PERF_SETTINGS_NOTIF_LEVEL_IMPAIRED** = `2`

The sub-domain has reached a critical level where the application should start drastic mitigation actions.

----

flags **HandJointFlags**: [🔗](class_openxrinterface.md)

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_NONE** = `0`

No flags are set.

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_ORIENTATION_VALID** = `1`

If set, the orientation data is valid, otherwise, the orientation data is unreliable and should not be used.

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_ORIENTATION_TRACKED** = `2`

If set, the orientation data comes from tracking data, otherwise, the orientation data contains predicted data.

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_POSITION_VALID** = `4`

If set, the positional data is valid, otherwise, the positional data is unreliable and should not be used.

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_POSITION_TRACKED** = `8`

If set, the positional data comes from tracking data, otherwise, the positional data contains predicted data.

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_LINEAR_VELOCITY_VALID** = `16`

If set, our linear velocity data is valid, otherwise, the linear velocity data is unreliable and should not be used.

[HandJointFlags](class_openxrinterface.md) **HAND_JOINT_ANGULAR_VELOCITY_VALID** = `32`

If set, our angular velocity data is valid, otherwise, the angular velocity data is unreliable and should not be used.

----

## Property Descriptions

[float](class_float.md) **display_refresh_rate** = `0.0` [🔗](class_openxrinterface.md)

- |void| **set_display_refresh_rate**(value\: [float](class_float.md))
- [float](class_float.md) **get_display_refresh_rate**()

The display refresh rate for the current HMD. Only functional if this feature is supported by the OpenXR runtime and after the interface has been initialized.

----

[bool](class_bool.md) **foveation_dynamic** = `false` [🔗](class_openxrinterface.md)

- |void| **set_foveation_dynamic**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_foveation_dynamic**()

If `true`, enables dynamic foveation adjustment. The interface must be initialized before this is accessible. If enabled, foveation will automatically be adjusted between low and [foveation_level](class_openxrinterface.md).

----

[int](class_int.md) **foveation_level** = `0` [🔗](class_openxrinterface.md)

- |void| **set_foveation_level**(value\: [int](class_int.md))
- [int](class_int.md) **get_foveation_level**()

The foveation level, from `0` (off) to `3` (high). The interface must be initialized before this is accessible.

----

[bool](class_bool.md) **foveation_with_subsampled_images** = `false` [🔗](class_openxrinterface.md)

- |void| **set_foveation_with_subsampled_images**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_foveation_with_subsampled_images**()

If `true`, enables subsampled images with foveation, which can provide a performance boost on Vulkan.

----

[float](class_float.md) **render_target_size_multiplier** = `1.0` [🔗](class_openxrinterface.md)

- |void| **set_render_target_size_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_render_target_size_multiplier**()

The render size multiplier for the current HMD. Must be set before the interface has been initialized.

----

[float](class_float.md) **vrs_min_radius** = `20.0` [🔗](class_openxrinterface.md)

- |void| **set_vrs_min_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_vrs_min_radius**()

The minimum radius around the focal point where full quality is guaranteed if VRS is used as a percentage of screen size.

**Note:** Mobile and Forward+ renderers only. Requires [Viewport.vrs_mode](class_viewport.md) to be set to [Viewport.VRS_XR](class_viewport.md).

----

[float](class_float.md) **vrs_strength** = `1.0` [🔗](class_openxrinterface.md)

- |void| **set_vrs_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_vrs_strength**()

The strength used to calculate the VRS density map. The greater this value, the more noticeable VRS is. This improves performance at the cost of quality.

**Note:** Mobile and Forward+ renderers only. Requires [Viewport.vrs_mode](class_viewport.md) to be set to [Viewport.VRS_XR](class_viewport.md).

----

## Method Descriptions

[Array](class_array.md) **get_action_sets**() |const| [🔗](class_openxrinterface.md)

Returns a list of action sets registered with Godot (loaded from the action map at runtime).

----

[ViewConfiguration](class_openxrinterface.md) **get_active_view_configuration**() |const| [🔗](class_openxrinterface.md)

Gets the active view configuration.

**Note:** This will only return a valid value after OpenXR is initialized.

----

[Array](class_array.md) **get_available_display_refresh_rates**() |const| [🔗](class_openxrinterface.md)

Returns a list of display refresh rates supported by the current HMD. Only returned if this feature is supported by the OpenXR runtime and after the interface has been initialized.

----

[Vector3](class_vector3.md) **get_hand_joint_angular_velocity**(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.get_hand_joint_angular_velocity()](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled, returns the angular velocity of a joint (`joint`) of a hand (`hand`) as provided by OpenXR. This is relative to [XROrigin3D](class_xrorigin3d.md)!

----

|bitfield|\[[HandJointFlags](class_openxrinterface.md)\] **get_hand_joint_flags**(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.get_hand_joint_flags()](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled, returns flags that inform us of the validity of the tracking data.

----

[Vector3](class_vector3.md) **get_hand_joint_linear_velocity**(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.get_hand_joint_linear_velocity()](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled, returns the linear velocity of a joint (`joint`) of a hand (`hand`) as provided by OpenXR. This is relative to [XROrigin3D](class_xrorigin3d.md) without worldscale applied!

----

[Vector3](class_vector3.md) **get_hand_joint_position**(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.get_hand_joint_transform()](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled, returns the position of a joint (`joint`) of a hand (`hand`) as provided by OpenXR. This is relative to [XROrigin3D](class_xrorigin3d.md) without worldscale applied!

----

[float](class_float.md) **get_hand_joint_radius**(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.get_hand_joint_radius()](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled, returns the radius of a joint (`joint`) of a hand (`hand`) as provided by OpenXR. This is without worldscale applied!

----

[Quaternion](class_quaternion.md) **get_hand_joint_rotation**(hand\: [Hand](class_openxrinterface.md), joint\: [HandJoints](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.get_hand_joint_transform()](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled, returns the rotation of a joint (`joint`) of a hand (`hand`) as provided by OpenXR.

----

[HandTrackedSource](class_openxrinterface.md) **get_hand_tracking_source**(hand\: [Hand](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

**Deprecated:** Use [XRHandTracker.hand_tracking_source](class_xrhandtracker.md) obtained from [XRServer.get_tracker()](class_xrserver.md) instead.

If handtracking is enabled and hand tracking source is supported, gets the source of the hand tracking data for `hand`.

----

[HandMotionRange](class_openxrinterface.md) **get_motion_range**(hand\: [Hand](class_openxrinterface.md)) |const| [🔗](class_openxrinterface.md)

If handtracking is enabled and motion range is supported, gets the currently configured motion range for `hand`.

----

[Vector2](class_vector2.md) **get_recommended_target_size**() |const| [🔗](class_openxrinterface.md)

Returns the recommended render target size from the OpenXR runtime.

This may not match the current render target size returned by [XRInterface.get_render_target_size()](class_xrinterface.md).

----

[SessionState](class_openxrinterface.md) **get_session_state**() [🔗](class_openxrinterface.md)

Returns the current state of our OpenXR session.

----

[bool](class_bool.md) **is_action_set_active**(name\: [String](class_string.md)) |const| [🔗](class_openxrinterface.md)

Returns `true` if the given action set is active.

----

[bool](class_bool.md) **is_eye_gaze_interaction_supported**() [🔗](class_openxrinterface.md)

Returns the capabilities of the eye gaze interaction extension.

**Note:** This only returns a valid value after OpenXR has been initialized.

----

[bool](class_bool.md) **is_foveation_supported**() |const| [🔗](class_openxrinterface.md)

Returns `true` if OpenXR's foveation extension is supported. The interface must be initialized before this returns a valid value.

**Note:** When using the Vulkan rendering driver, [Viewport.vrs_mode](class_viewport.md) must be set to [Viewport.VRS_XR](class_viewport.md) to support foveation.

----

[bool](class_bool.md) **is_hand_interaction_supported**() |const| [🔗](class_openxrinterface.md)

Returns `true` if OpenXR's hand interaction profile is supported and enabled.

**Note:** This only returns a valid value after OpenXR has been initialized.

----

[bool](class_bool.md) **is_hand_tracking_supported**() [🔗](class_openxrinterface.md)

Returns `true` if OpenXR's hand tracking is supported and enabled.

**Note:** This only returns a valid value after OpenXR has been initialized.

----

[bool](class_bool.md) **is_user_presence_supported**() |const| [🔗](class_openxrinterface.md)

Returns `true` if OpenXR's user presence extension is supported and enabled.

**Note:** This only returns a valid value after OpenXR has been initialized.

----

[bool](class_bool.md) **is_user_present**() |const| [🔗](class_openxrinterface.md)

Returns `true` if system has detected the presence of a user in the XR experience.

----

|void| **set_action_set_active**(name\: [String](class_string.md), active\: [bool](class_bool.md)) [🔗](class_openxrinterface.md)

Sets the given action set as active or inactive.

----

|void| **set_cpu_level**(level\: [PerfSettingsLevel](class_openxrinterface.md)) [🔗](class_openxrinterface.md)

Sets the CPU performance level of the OpenXR device.

----

|void| **set_gpu_level**(level\: [PerfSettingsLevel](class_openxrinterface.md)) [🔗](class_openxrinterface.md)

Sets the GPU performance level of the OpenXR device.

----

|void| **set_motion_range**(hand\: [Hand](class_openxrinterface.md), motion_range\: [HandMotionRange](class_openxrinterface.md)) [🔗](class_openxrinterface.md)

If handtracking is enabled and motion range is supported, sets the currently configured motion range for `hand` to `motion_range`.
