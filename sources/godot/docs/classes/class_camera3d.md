---
title: "Camera3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_camera3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_camera3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_camera3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2bf3ad8a9358093da37dd22628f392cc370ab7951e5b48c784a72c94355976b9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Camera3D

**Inherits:** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [XRCamera3D](class_xrcamera3d.md)

Camera node, displays from a point of view.

## Description

**Camera3D** is a special node that displays what is visible from its current location. Cameras register themselves in the nearest [Viewport](class_viewport.md) node (when ascending the tree). Only one camera can be active per viewport. If no viewport is available ascending the tree, the camera will register in the global viewport. In other words, a camera just provides 3D display capabilities to a [Viewport](class_viewport.md), and, without one, a scene registered in that [Viewport](class_viewport.md) (or higher viewports) can't be displayed.

## Tutorials

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [CameraAttributes](class_cameraattributes.md) | [attributes](class_camera3d.md) |  |
| --- | --- | --- |
| [Compositor](class_compositor.md) | [compositor](class_camera3d.md) |  |
| [int](class_int.md) | [cull_mask](class_camera3d.md) | `1048575` |
| [bool](class_bool.md) | [current](class_camera3d.md) | `false` |
| [DopplerTracking](class_camera3d.md) | [doppler_tracking](class_camera3d.md) | `0` |
| [Environment](class_environment.md) | [environment](class_camera3d.md) |  |
| [float](class_float.md) | [far](class_camera3d.md) | `4000.0` |
| [float](class_float.md) | [fov](class_camera3d.md) | `75.0` |
| [Vector2](class_vector2.md) | [frustum_offset](class_camera3d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [h_offset](class_camera3d.md) | `0.0` |
| [KeepAspect](class_camera3d.md) | [keep_aspect](class_camera3d.md) | `1` |
| [float](class_float.md) | [near](class_camera3d.md) | `0.05` |
| [ProjectionType](class_camera3d.md) | [projection](class_camera3d.md) | `0` |
| [float](class_float.md) | [size](class_camera3d.md) | `1.0` |
| [float](class_float.md) | [v_offset](class_camera3d.md) | `0.0` |

## Methods

| \|void\| | [clear_current](class_camera3d.md)(enable_next\: [bool](class_bool.md) = true) |
| --- | --- |
| [Projection](class_projection.md) | [get_camera_projection](class_camera3d.md)() \|const\| |
| [RID](class_rid.md) | [get_camera_rid](class_camera3d.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [get_camera_transform](class_camera3d.md)() \|const\| |
| [bool](class_bool.md) | [get_cull_mask_value](class_camera3d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Plane](class_plane.md)\] | [get_frustum](class_camera3d.md)() \|const\| |
| [RID](class_rid.md) | [get_pyramid_shape_rid](class_camera3d.md)() |
| [bool](class_bool.md) | [is_position_behind](class_camera3d.md)(world_point\: [Vector3](class_vector3.md)) \|const\| |
| [bool](class_bool.md) | [is_position_in_frustum](class_camera3d.md)(world_point\: [Vector3](class_vector3.md)) \|const\| |
| \|void\| | [make_current](class_camera3d.md)() |
| [Vector3](class_vector3.md) | [project_local_ray_normal](class_camera3d.md)(screen_point\: [Vector2](class_vector2.md)) \|const\| |
| [Vector3](class_vector3.md) | [project_position](class_camera3d.md)(screen_point\: [Vector2](class_vector2.md), z_depth\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [project_ray_normal](class_camera3d.md)(screen_point\: [Vector2](class_vector2.md)) \|const\| |
| [Vector3](class_vector3.md) | [project_ray_origin](class_camera3d.md)(screen_point\: [Vector2](class_vector2.md)) \|const\| |
| \|void\| | [set_cull_mask_value](class_camera3d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_frustum](class_camera3d.md)(size\: [float](class_float.md), offset\: [Vector2](class_vector2.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |
| \|void\| | [set_orthogonal](class_camera3d.md)(size\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |
| \|void\| | [set_perspective](class_camera3d.md)(fov\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |
| [Vector2](class_vector2.md) | [unproject_position](class_camera3d.md)(world_point\: [Vector3](class_vector3.md)) \|const\| |

----

## Enumerations

enum **ProjectionType**: [🔗](class_camera3d.md)

[ProjectionType](class_camera3d.md) **PROJECTION_PERSPECTIVE** = `0`

Perspective projection. Objects on the screen becomes smaller when they are far away.

[ProjectionType](class_camera3d.md) **PROJECTION_ORTHOGONAL** = `1`

Orthogonal projection, also known as orthographic projection. Objects remain the same size on the screen no matter how far away they are.

[ProjectionType](class_camera3d.md) **PROJECTION_FRUSTUM** = `2`

Frustum projection. This mode allows adjusting [frustum_offset](class_camera3d.md) to create "tilted frustum" effects.

----

enum **KeepAspect**: [🔗](class_camera3d.md)

[KeepAspect](class_camera3d.md) **KEEP_WIDTH** = `0`

Preserves the horizontal aspect ratio; also known as Vert- scaling. This is usually the best option for projects running in portrait mode, as taller aspect ratios will benefit from a wider vertical FOV.

[KeepAspect](class_camera3d.md) **KEEP_HEIGHT** = `1`

Preserves the vertical aspect ratio; also known as Hor+ scaling. This is usually the best option for projects running in landscape mode, as wider aspect ratios will automatically benefit from a wider horizontal FOV.

----

enum **DopplerTracking**: [🔗](class_camera3d.md)

[DopplerTracking](class_camera3d.md) **DOPPLER_TRACKING_DISABLED** = `0`

Disables [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) simulation (default).

[DopplerTracking](class_camera3d.md) **DOPPLER_TRACKING_IDLE_STEP** = `1`

Simulate [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) by tracking positions of objects that are changed in `_process`. Changes in the relative velocity of this camera compared to those objects affect how audio is perceived (changing the audio's [AudioStreamPlayer3D.pitch_scale](class_audiostreamplayer3d.md)).

[DopplerTracking](class_camera3d.md) **DOPPLER_TRACKING_PHYSICS_STEP** = `2`

Simulate [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) by tracking positions of objects that are changed in `_physics_process`. Changes in the relative velocity of this camera compared to those objects affect how audio is perceived (changing the audio's [AudioStreamPlayer3D.pitch_scale](class_audiostreamplayer3d.md)).

----

## Property Descriptions

[CameraAttributes](class_cameraattributes.md) **attributes** [🔗](class_camera3d.md)

- |void| **set_attributes**(value\: [CameraAttributes](class_cameraattributes.md))
- [CameraAttributes](class_cameraattributes.md) **get_attributes**()

The [CameraAttributes](class_cameraattributes.md) to use for this camera.

----

[Compositor](class_compositor.md) **compositor** [🔗](class_camera3d.md)

- |void| **set_compositor**(value\: [Compositor](class_compositor.md))
- [Compositor](class_compositor.md) **get_compositor**()

The [Compositor](class_compositor.md) to use for this camera.

----

[int](class_int.md) **cull_mask** = `1048575` [🔗](class_camera3d.md)

- |void| **set_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_cull_mask**()

The culling mask that describes which [VisualInstance3D.layers](class_visualinstance3d.md) are rendered by this camera. By default, all 20 user-visible layers are rendered.

**Note:** Since the [cull_mask](class_camera3d.md) allows for 32 layers to be stored in total, there are an additional 12 layers that are only used internally by the engine and aren't exposed in the editor. Setting [cull_mask](class_camera3d.md) using a script allows you to toggle those reserved layers, which can be useful for editor plugins.

To adjust [cull_mask](class_camera3d.md) more easily using a script, use [get_cull_mask_value()](class_camera3d.md) and [set_cull_mask_value()](class_camera3d.md).

**Note:** [VoxelGI](class_voxelgi.md), SDFGI and [LightmapGI](class_lightmapgi.md) will always take all layers into account to determine what contributes to global illumination. If this is an issue, set [GeometryInstance3D.gi_mode](class_geometryinstance3d.md) to [GeometryInstance3D.GI_MODE_DISABLED](class_geometryinstance3d.md) for meshes and [Light3D.light_bake_mode](class_light3d.md) to [Light3D.BAKE_DISABLED](class_light3d.md) for lights to exclude them from global illumination.

----

[bool](class_bool.md) **current** = `false` [🔗](class_camera3d.md)

- |void| **set_current**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_current**()

If `true`, the ancestor [Viewport](class_viewport.md) is currently using this camera.

If multiple cameras are in the scene, one will always be made current. For example, if two **Camera3D** nodes are present in the scene and only one is current, setting one camera's [current](class_camera3d.md) to `false` will cause the other camera to be made current.

----

[DopplerTracking](class_camera3d.md) **doppler_tracking** = `0` [🔗](class_camera3d.md)

- |void| **set_doppler_tracking**(value\: [DopplerTracking](class_camera3d.md))
- [DopplerTracking](class_camera3d.md) **get_doppler_tracking**()

If not [DOPPLER_TRACKING_DISABLED](class_camera3d.md), this camera will simulate the [Doppler effect](https://en.wikipedia.org/wiki/Doppler_effect) for objects changed in particular `_process` methods.

**Note:** The Doppler effect will only be heard on [AudioStreamPlayer3D](class_audiostreamplayer3d.md)s if [AudioStreamPlayer3D.doppler_tracking](class_audiostreamplayer3d.md) is not set to [AudioStreamPlayer3D.DOPPLER_TRACKING_DISABLED](class_audiostreamplayer3d.md).

----

[Environment](class_environment.md) **environment** [🔗](class_camera3d.md)

- |void| **set_environment**(value\: [Environment](class_environment.md))
- [Environment](class_environment.md) **get_environment**()

The [Environment](class_environment.md) to use for this camera.

----

[float](class_float.md) **far** = `4000.0` [🔗](class_camera3d.md)

- |void| **set_far**(value\: [float](class_float.md))
- [float](class_float.md) **get_far**()

The distance to the far culling boundary for this camera relative to its local Z axis. Higher values allow the camera to see further away, while decreasing [far](class_camera3d.md) can improve performance if it results in objects being partially or fully culled.

----

[float](class_float.md) **fov** = `75.0` [🔗](class_camera3d.md)

- |void| **set_fov**(value\: [float](class_float.md))
- [float](class_float.md) **get_fov**()

The camera's field of view (also known as FOV), as an angle in degrees. Only applicable in perspective mode. Since [keep_aspect](class_camera3d.md) locks one axis, this property sets the field of view on the other axis.

For reference, the default angle for the vertical FOV (`75.0`) is equivalent to a horizontal FOV of:

- ~91.31 degrees in a 4:3 viewport

- ~101.67 degrees in a 16:10 viewport

- ~107.51 degrees in a 16:9 viewport

- ~121.63 degrees in a 21:9 viewport

----

[Vector2](class_vector2.md) **frustum_offset** = `Vector2(0, 0)` [🔗](class_camera3d.md)

- |void| **set_frustum_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_frustum_offset**()

The camera's frustum offset. This can be changed from the default to create "tilted frustum" effects such as [Y-shearing](https://zdoom.org/wiki/Y-shearing).

**Note:** Only effective if [projection](class_camera3d.md) is [PROJECTION_FRUSTUM](class_camera3d.md).

----

[float](class_float.md) **h_offset** = `0.0` [🔗](class_camera3d.md)

- |void| **set_h_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_h_offset**()

The horizontal (X) offset of the camera viewport.

----

[KeepAspect](class_camera3d.md) **keep_aspect** = `1` [🔗](class_camera3d.md)

- |void| **set_keep_aspect_mode**(value\: [KeepAspect](class_camera3d.md))
- [KeepAspect](class_camera3d.md) **get_keep_aspect_mode**()

The axis to lock during [fov](class_camera3d.md)/[size](class_camera3d.md) adjustments. Can be either [KEEP_WIDTH](class_camera3d.md) or [KEEP_HEIGHT](class_camera3d.md).

----

[float](class_float.md) **near** = `0.05` [🔗](class_camera3d.md)

- |void| **set_near**(value\: [float](class_float.md))
- [float](class_float.md) **get_near**()

The distance to the near culling boundary for this camera relative to its local Z axis. Lower values allow the camera to see objects more up close to its origin, at the cost of lower precision across the *entire* range. Values lower than the default can lead to increased Z-fighting.

----

[ProjectionType](class_camera3d.md) **projection** = `0` [🔗](class_camera3d.md)

- |void| **set_projection**(value\: [ProjectionType](class_camera3d.md))
- [ProjectionType](class_camera3d.md) **get_projection**()

The camera's projection mode. In [PROJECTION_PERSPECTIVE](class_camera3d.md) mode, objects' Z distance from the camera's local space scales their perceived size.

----

[float](class_float.md) **size** = `1.0` [🔗](class_camera3d.md)

- |void| **set_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_size**()

The camera's size in meters measured as the diameter of the width or height, depending on [keep_aspect](class_camera3d.md). Only applicable in orthogonal and frustum modes.

----

[float](class_float.md) **v_offset** = `0.0` [🔗](class_camera3d.md)

- |void| **set_v_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_v_offset**()

The vertical (Y) offset of the camera viewport.

----

## Method Descriptions

|void| **clear_current**(enable_next\: [bool](class_bool.md) = true) [🔗](class_camera3d.md)

If this is the current camera, remove it from being current. If `enable_next` is `true`, request to make the next camera current, if any.

----

[Projection](class_projection.md) **get_camera_projection**() |const| [🔗](class_camera3d.md)

Returns the projection matrix that this camera uses to render to its associated viewport. The camera must be part of the scene tree to function.

----

[RID](class_rid.md) **get_camera_rid**() |const| [🔗](class_camera3d.md)

Returns the camera's RID from the [RenderingServer](class_renderingserver.md).

----

[Transform3D](class_transform3d.md) **get_camera_transform**() |const| [🔗](class_camera3d.md)

Returns the transform of the camera plus the vertical ([v_offset](class_camera3d.md)) and horizontal ([h_offset](class_camera3d.md)) offsets; and any other adjustments made to the position and orientation of the camera by subclassed cameras such as [XRCamera3D](class_xrcamera3d.md).

----

[bool](class_bool.md) **get_cull_mask_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_camera3d.md)

Returns whether or not the specified layer of the [cull_mask](class_camera3d.md) is enabled, given a `layer_number` between 1 and 20.

----

[Array](class_array.md)\[[Plane](class_plane.md)\] **get_frustum**() |const| [🔗](class_camera3d.md)

Returns the camera's frustum planes in world space units as an array of [Plane](class_plane.md)s in the following order: near, far, left, top, right, bottom. Not to be confused with [frustum_offset](class_camera3d.md).

----

[RID](class_rid.md) **get_pyramid_shape_rid**() [🔗](class_camera3d.md)

Returns the RID of a pyramid shape encompassing the camera's view frustum, ignoring the camera's near plane. The tip of the pyramid represents the position of the camera.

----

[bool](class_bool.md) **is_position_behind**(world_point\: [Vector3](class_vector3.md)) |const| [🔗](class_camera3d.md)

Returns `true` if the given position is behind the camera (the blue part of the linked diagram). [See this diagram](https://raw.githubusercontent.com/godotengine/godot-docs/master/img/camera3d_position_frustum.png) for an overview of position query methods.

**Note:** A position which returns `false` may still be outside the camera's field of view.

----

[bool](class_bool.md) **is_position_in_frustum**(world_point\: [Vector3](class_vector3.md)) |const| [🔗](class_camera3d.md)

Returns `true` if the given position is inside the camera's frustum (the green part of the linked diagram). [See this diagram](https://raw.githubusercontent.com/godotengine/godot-docs/master/img/camera3d_position_frustum.png) for an overview of position query methods.

----

|void| **make_current**() [🔗](class_camera3d.md)

Makes this camera the current camera for the [Viewport](class_viewport.md) (see class description). If the camera node is outside the scene tree, it will attempt to become current once it's added.

----

[Vector3](class_vector3.md) **project_local_ray_normal**(screen_point\: [Vector2](class_vector2.md)) |const| [🔗](class_camera3d.md)

Returns a normal vector from the screen point location directed along the camera. Orthogonal cameras are normalized. Perspective cameras account for perspective, screen width/height, etc.

----

[Vector3](class_vector3.md) **project_position**(screen_point\: [Vector2](class_vector2.md), z_depth\: [float](class_float.md)) |const| [🔗](class_camera3d.md)

Returns the 3D point in world space that maps to the given 2D coordinate in the [Viewport](class_viewport.md) rectangle on a plane that is the given `z_depth` distance into the scene away from the camera.

----

[Vector3](class_vector3.md) **project_ray_normal**(screen_point\: [Vector2](class_vector2.md)) |const| [🔗](class_camera3d.md)

Returns a normal vector in world space, that is the result of projecting a point on the [Viewport](class_viewport.md) rectangle by the inverse camera projection. This is useful for casting rays in the form of (origin, normal) for object intersection or picking.

----

[Vector3](class_vector3.md) **project_ray_origin**(screen_point\: [Vector2](class_vector2.md)) |const| [🔗](class_camera3d.md)

Returns a 3D position in world space, that is the result of projecting a point on the [Viewport](class_viewport.md) rectangle by the inverse camera projection. This is useful for casting rays in the form of (origin, normal) for object intersection or picking.

----

|void| **set_cull_mask_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_camera3d.md)

Based on `value`, enables or disables the specified layer in the [cull_mask](class_camera3d.md), given a `layer_number` between 1 and 20.

----

|void| **set_frustum**(size\: [float](class_float.md), offset\: [Vector2](class_vector2.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) [🔗](class_camera3d.md)

Sets the camera projection to frustum mode (see [PROJECTION_FRUSTUM](class_camera3d.md)), by specifying a `size`, an `offset`, and the `z_near` and `z_far` clip planes in world space units. The `size` parameter represents the size of the near plane, either its width or height depending on the value of [keep_aspect](class_camera3d.md). See also [frustum_offset](class_camera3d.md).

----

|void| **set_orthogonal**(size\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) [🔗](class_camera3d.md)

Sets the camera projection to orthogonal mode (see [PROJECTION_ORTHOGONAL](class_camera3d.md)), by specifying a `size`, and the `z_near` and `z_far` clip planes in world space units.

As a hint, 3D games that look 2D often use this projection, with `size` specified in pixels.

----

|void| **set_perspective**(fov\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) [🔗](class_camera3d.md)

Sets the camera projection to perspective mode (see [PROJECTION_PERSPECTIVE](class_camera3d.md)), by specifying a `fov` (field of view) angle in degrees, and the `z_near` and `z_far` clip planes in world space units.

----

[Vector2](class_vector2.md) **unproject_position**(world_point\: [Vector3](class_vector3.md)) |const| [🔗](class_camera3d.md)

Returns the 2D coordinate in the [Viewport](class_viewport.md) rectangle that maps to the given 3D point in world space.

**Note:** When using this to position GUI elements over a 3D viewport, use [is_position_behind()](class_camera3d.md) to prevent them from appearing if the 3D point is behind the camera:

```
# This code block is part of a script that inherits from Node3D.
# `control` is a reference to a node inheriting from Control.
control.visible = not get_viewport().get_camera_3d().is_position_behind(global_transform.origin)
control.position = get_viewport().get_camera_3d().unproject_position(global_transform.origin)
```
