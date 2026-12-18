---
title: "XRInterfaceExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrinterfaceextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrinterfaceextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrinterfaceextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 07d87fe8b4b27b0b3743be61f7df45527980c1d12ed85cdfac29823a8d7bf550
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRInterfaceExtension

**Inherits:** [XRInterface](class_xrinterface.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class for XR interface extensions (plugins).

## Description

External XR interface plugins should inherit from this class.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Methods

| \|void\| | [_end_frame](class_xrinterfaceextension.md)() \|virtual\| |
| --- | --- |
| [bool](class_bool.md) | [_get_anchor_detection_is_enabled](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_camera_feed_id](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [Array](class_array.md)\[[Transform3D](class_transform3d.md)\] | [_get_camera_offsets](class_xrinterfaceextension.md)(tracker_name\: [StringName](class_stringname.md)) \|virtual\| |
| [Array](class_array.md)\[[Projection](class_projection.md)\] | [_get_camera_projections](class_xrinterfaceextension.md)(tracker_name\: [StringName](class_stringname.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) \|virtual\| |
| [Transform3D](class_transform3d.md) | [_get_camera_transform](class_xrinterfaceextension.md)() \|virtual\| |
| [int](class_int.md) | [_get_capabilities](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [RID](class_rid.md) | [_get_color_texture](class_xrinterfaceextension.md)() \|virtual\| |
| [RID](class_rid.md) | [_get_depth_texture](class_xrinterfaceextension.md)() \|virtual\| |
| [StringName](class_stringname.md) | [_get_name](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [_get_play_area](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [PlayAreaMode](class_xrinterface.md) | [_get_play_area_mode](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [PackedFloat64Array](class_packedfloat64array.md) | [_get_projection_for_view](class_xrinterfaceextension.md)(view\: [int](class_int.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) \|virtual\| |
| [Vector2](class_vector2.md) | [_get_render_target_size](class_xrinterfaceextension.md)() \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_suggested_pose_names](class_xrinterfaceextension.md)(tracker_name\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_suggested_tracker_names](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_system_info](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [TrackingStatus](class_xrinterface.md) | [_get_tracking_status](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| [Transform3D](class_transform3d.md) | [_get_transform_for_view](class_xrinterfaceextension.md)(view\: [int](class_int.md), cam_transform\: [Transform3D](class_transform3d.md)) \|virtual\| |
| [RID](class_rid.md) | [_get_velocity_texture](class_xrinterfaceextension.md)() \|virtual\| |
| [int](class_int.md) | [_get_view_count](class_xrinterfaceextension.md)() \|virtual\| |
| [RID](class_rid.md) | [_get_vrs_texture](class_xrinterfaceextension.md)() \|virtual\| |
| [VRSTextureFormat](class_xrinterface.md) | [_get_vrs_texture_format](class_xrinterfaceextension.md)() \|virtual\| |
| [bool](class_bool.md) | [_initialize](class_xrinterfaceextension.md)() \|virtual\| |
| [bool](class_bool.md) | [_is_initialized](class_xrinterfaceextension.md)() \|virtual\| \|const\| |
| \|void\| | [_post_draw_viewport](class_xrinterfaceextension.md)(render_target\: [RID](class_rid.md), screen_rect\: [Rect2](class_rect2.md)) \|virtual\| |
| [bool](class_bool.md) | [_pre_draw_viewport](class_xrinterfaceextension.md)(render_target\: [RID](class_rid.md)) \|virtual\| |
| \|void\| | [_pre_render](class_xrinterfaceextension.md)() \|virtual\| |
| \|void\| | [_process](class_xrinterfaceextension.md)() \|virtual\| |
| \|void\| | [_set_anchor_detection_is_enabled](class_xrinterfaceextension.md)(enabled\: [bool](class_bool.md)) \|virtual\| |
| [bool](class_bool.md) | [_set_play_area_mode](class_xrinterfaceextension.md)(mode\: [PlayAreaMode](class_xrinterface.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_supports_play_area_mode](class_xrinterfaceextension.md)(mode\: [PlayAreaMode](class_xrinterface.md)) \|virtual\| \|const\| |
| \|void\| | [_trigger_haptic_pulse](class_xrinterfaceextension.md)(action_name\: [String](class_string.md), tracker_name\: [StringName](class_stringname.md), frequency\: [float](class_float.md), amplitude\: [float](class_float.md), duration_sec\: [float](class_float.md), delay_sec\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_uninitialize](class_xrinterfaceextension.md)() \|virtual\| |
| \|void\| | [add_blit](class_xrinterfaceextension.md)(render_target\: [RID](class_rid.md), src_rect\: [Rect2](class_rect2.md), dst_rect\: [Rect2i](class_rect2i.md), use_layer\: [bool](class_bool.md), layer\: [int](class_int.md), apply_lens_distortion\: [bool](class_bool.md), eye_center\: [Vector2](class_vector2.md), k1\: [float](class_float.md), k2\: [float](class_float.md), upscale\: [float](class_float.md), aspect_ratio\: [float](class_float.md)) |
| [RID](class_rid.md) | [get_color_texture](class_xrinterfaceextension.md)() |
| [RID](class_rid.md) | [get_depth_texture](class_xrinterfaceextension.md)() |
| [RID](class_rid.md) | [get_render_target_texture](class_xrinterfaceextension.md)(render_target\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [get_velocity_texture](class_xrinterfaceextension.md)() |

----

## Method Descriptions

|void| **_end_frame**() |virtual| [🔗](class_xrinterfaceextension.md)

Called if interface is active and queues have been submitted.

----

[bool](class_bool.md) **_get_anchor_detection_is_enabled**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Return `true` if anchor detection is enabled for this interface.

----

[int](class_int.md) **_get_camera_feed_id**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns the camera feed ID for the [CameraFeed](class_camerafeed.md) registered with the [CameraServer](class_cameraserver.md) that should be presented as the background on an AR capable device (if applicable).

----

[Array](class_array.md)\[[Transform3D](class_transform3d.md)\] **_get_camera_offsets**(tracker_name\: [StringName](class_stringname.md)) |virtual| [🔗](class_xrinterfaceextension.md)

Gets an array of offset transforms for each view for tracker `tracker_name`. `tracker_name` must refer to an [XRPositionalTracker](class_xrpositionaltracker.md) used as a camera. Returns an empty array if this interface is not responsible for this tracker.

----

[Array](class_array.md)\[[Projection](class_projection.md)\] **_get_camera_projections**(tracker_name\: [StringName](class_stringname.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |virtual| [🔗](class_xrinterfaceextension.md)

Gets an array of projection matrices for each view for tracker `tracker_name`. `tracker_name` must refer to an [XRPositionalTracker](class_xrpositionaltracker.md) used as a camera. Returns an empty array if this interface is not responsible for this tracker.

----

[Transform3D](class_transform3d.md) **_get_camera_transform**() |virtual| [🔗](class_xrinterfaceextension.md)

Returns the [Transform3D](class_transform3d.md) that positions the [XRCamera3D](class_xrcamera3d.md) in the world.

----

[int](class_int.md) **_get_capabilities**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns the capabilities of this interface.

----

[RID](class_rid.md) **_get_color_texture**() |virtual| [🔗](class_xrinterfaceextension.md)

Return color texture into which to render (if applicable).

----

[RID](class_rid.md) **_get_depth_texture**() |virtual| [🔗](class_xrinterfaceextension.md)

Return depth texture into which to render (if applicable).

----

[StringName](class_stringname.md) **_get_name**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns the name of this interface.

----

[PackedVector3Array](class_packedvector3array.md) **_get_play_area**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns a [PackedVector3Array](class_packedvector3array.md) that represents the play areas boundaries (if applicable).

----

[PlayAreaMode](class_xrinterface.md) **_get_play_area_mode**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns the play area mode that sets up our play area.

----

[PackedFloat64Array](class_packedfloat64array.md) **_get_projection_for_view**(view\: [int](class_int.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |virtual| [🔗](class_xrinterfaceextension.md)

**Deprecated:** Implement _get_camera_projections

Returns the projection matrix for the given view as a [PackedFloat64Array](class_packedfloat64array.md).

----

[Vector2](class_vector2.md) **_get_render_target_size**() |virtual| [🔗](class_xrinterfaceextension.md)

Returns the size of our render target for this interface, this overrides the size of the [Viewport](class_viewport.md) marked as the xr viewport.

----

[PackedStringArray](class_packedstringarray.md) **_get_suggested_pose_names**(tracker_name\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns a [PackedStringArray](class_packedstringarray.md) with pose names configured by this interface. Note that user configuration can override this list.

----

[PackedStringArray](class_packedstringarray.md) **_get_suggested_tracker_names**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns a [PackedStringArray](class_packedstringarray.md) with tracker names configured by this interface. Note that user configuration can override this list.

----

[Dictionary](class_dictionary.md) **_get_system_info**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns a [Dictionary](class_dictionary.md) with system information related to this interface.

----

[TrackingStatus](class_xrinterface.md) **_get_tracking_status**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns the current status of our tracking.

----

[Transform3D](class_transform3d.md) **_get_transform_for_view**(view\: [int](class_int.md), cam_transform\: [Transform3D](class_transform3d.md)) |virtual| [🔗](class_xrinterfaceextension.md)

**Deprecated:** Implement _get_camera_offsets

Returns a [Transform3D](class_transform3d.md) for a given view.

----

[RID](class_rid.md) **_get_velocity_texture**() |virtual| [🔗](class_xrinterfaceextension.md)

Return velocity texture into which to render (if applicable).

----

[int](class_int.md) **_get_view_count**() |virtual| [🔗](class_xrinterfaceextension.md)

Returns the number of views this interface requires, 1 for mono, 2 for stereoscopic.

----

[RID](class_rid.md) **_get_vrs_texture**() |virtual| [🔗](class_xrinterfaceextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[VRSTextureFormat](class_xrinterface.md) **_get_vrs_texture_format**() |virtual| [🔗](class_xrinterfaceextension.md)

Returns the format of the texture returned by [_get_vrs_texture()](class_xrinterfaceextension.md).

----

[bool](class_bool.md) **_initialize**() |virtual| [🔗](class_xrinterfaceextension.md)

Initializes the interface, returns `true` on success.

----

[bool](class_bool.md) **_is_initialized**() |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns `true` if this interface has been initialized.

----

|void| **_post_draw_viewport**(render_target\: [RID](class_rid.md), screen_rect\: [Rect2](class_rect2.md)) |virtual| [🔗](class_xrinterfaceextension.md)

Called after the XR [Viewport](class_viewport.md) draw logic has completed.

----

[bool](class_bool.md) **_pre_draw_viewport**(render_target\: [RID](class_rid.md)) |virtual| [🔗](class_xrinterfaceextension.md)

Called if this is our primary **XRInterfaceExtension** before we start processing a [Viewport](class_viewport.md) for every active XR [Viewport](class_viewport.md), returns `true` if that viewport should be rendered. An XR interface may return `false` if the user has taken off their headset and we can pause rendering.

----

|void| **_pre_render**() |virtual| [🔗](class_xrinterfaceextension.md)

Called if this **XRInterfaceExtension** is active before rendering starts. Most XR interfaces will sync tracking at this point in time.

----

|void| **_process**() |virtual| [🔗](class_xrinterfaceextension.md)

Called if this **XRInterfaceExtension** is active before our physics and game process is called. Most XR interfaces will update its [XRPositionalTracker](class_xrpositionaltracker.md)s at this point in time.

----

|void| **_set_anchor_detection_is_enabled**(enabled\: [bool](class_bool.md)) |virtual| [🔗](class_xrinterfaceextension.md)

Enables anchor detection on this interface if supported.

----

[bool](class_bool.md) **_set_play_area_mode**(mode\: [PlayAreaMode](class_xrinterface.md)) |virtual| |const| [🔗](class_xrinterfaceextension.md)

Set the play area mode for this interface.

----

[bool](class_bool.md) **_supports_play_area_mode**(mode\: [PlayAreaMode](class_xrinterface.md)) |virtual| |const| [🔗](class_xrinterfaceextension.md)

Returns `true` if this interface supports this play area mode.

----

|void| **_trigger_haptic_pulse**(action_name\: [String](class_string.md), tracker_name\: [StringName](class_stringname.md), frequency\: [float](class_float.md), amplitude\: [float](class_float.md), duration_sec\: [float](class_float.md), delay_sec\: [float](class_float.md)) |virtual| [🔗](class_xrinterfaceextension.md)

Triggers a haptic pulse to be emitted on the specified tracker.

----

|void| **_uninitialize**() |virtual| [🔗](class_xrinterfaceextension.md)

Uninitialize the interface.

----

|void| **add_blit**(render_target\: [RID](class_rid.md), src_rect\: [Rect2](class_rect2.md), dst_rect\: [Rect2i](class_rect2i.md), use_layer\: [bool](class_bool.md), layer\: [int](class_int.md), apply_lens_distortion\: [bool](class_bool.md), eye_center\: [Vector2](class_vector2.md), k1\: [float](class_float.md), k2\: [float](class_float.md), upscale\: [float](class_float.md), aspect_ratio\: [float](class_float.md)) [🔗](class_xrinterfaceextension.md)

Blits our render results to screen optionally applying lens distortion. This can only be called while processing `_commit_views`.

----

[RID](class_rid.md) **get_color_texture**() [🔗](class_xrinterfaceextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **get_depth_texture**() [🔗](class_xrinterfaceextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[RID](class_rid.md) **get_render_target_texture**(render_target\: [RID](class_rid.md)) [🔗](class_xrinterfaceextension.md)

Returns a valid [RID](class_rid.md) for a texture to which we should render the current frame if supported by the interface.

----

[RID](class_rid.md) **get_velocity_texture**() [🔗](class_xrinterfaceextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
