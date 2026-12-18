---
title: "CameraAttributesPhysical"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cameraattributesphysical.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cameraattributesphysical.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cameraattributesphysical.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ae6a9de8edb479d01a9b62ab8bd3b316a7042b972e4515a744000b6a4806d41e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CameraAttributesPhysical

**Inherits:** [CameraAttributes](class_cameraattributes.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Physically-based camera settings.

## Description

**CameraAttributesPhysical** is used to set rendering settings based on a physically-based camera's settings. It is responsible for exposure, auto-exposure, and depth of field.

When used in a [WorldEnvironment](class_worldenvironment.md), it provides default settings for exposure, auto-exposure, and depth of field that will be used by all cameras without their own [CameraAttributes](class_cameraattributes.md), including the editor camera. When used in a [Camera3D](class_camera3d.md), it will override any [CameraAttributes](class_cameraattributes.md) set in the [WorldEnvironment](class_worldenvironment.md) and will override the [Camera3D](class_camera3d.md)'s [Camera3D.far](class_camera3d.md), [Camera3D.near](class_camera3d.md), [Camera3D.fov](class_camera3d.md), and [Camera3D.keep_aspect](class_camera3d.md) properties. When used in [VoxelGI](class_voxelgi.md) or [LightmapGI](class_lightmapgi.md), only the exposure settings will be used.

The default values are intended for use in an outdoor environment; tips for values to use in an indoor environment can be found in each setting's documentation.

**Note:** Depth of field blur is only supported in the Forward+ and Mobile rendering methods, not Compatibility.

**Note:** Auto-exposure is only supported in the Forward+ rendering method, not Mobile or Compatibility.

## Tutorials

- [Physical light and camera units](../tutorials/3d/physical_light_and_camera_units.md)

## Properties

| [float](class_float.md) | [auto_exposure_max_exposure_value](class_cameraattributesphysical.md) | `10.0` |
| --- | --- | --- |
| [float](class_float.md) | [auto_exposure_min_exposure_value](class_cameraattributesphysical.md) | `-8.0` |
| [float](class_float.md) | [exposure_aperture](class_cameraattributesphysical.md) | `16.0` |
| [float](class_float.md) | [exposure_shutter_speed](class_cameraattributesphysical.md) | `100.0` |
| [float](class_float.md) | [frustum_far](class_cameraattributesphysical.md) | `4000.0` |
| [float](class_float.md) | [frustum_focal_length](class_cameraattributesphysical.md) | `35.0` |
| [float](class_float.md) | [frustum_focus_distance](class_cameraattributesphysical.md) | `10.0` |
| [float](class_float.md) | [frustum_near](class_cameraattributesphysical.md) | `0.05` |

## Methods

| [float](class_float.md) | [get_fov](class_cameraattributesphysical.md)() \|const\| |
| --- | --- |

----

## Property Descriptions

[float](class_float.md) **auto_exposure_max_exposure_value** = `10.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_auto_exposure_max_exposure_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_auto_exposure_max_exposure_value**()

The maximum luminance (in EV100) used when calculating auto exposure. When calculating scene average luminance, color values will be clamped to at least this value. This limits the auto-exposure from exposing below a certain brightness, resulting in a cut off point where the scene will remain bright.

----

[float](class_float.md) **auto_exposure_min_exposure_value** = `-8.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_auto_exposure_min_exposure_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_auto_exposure_min_exposure_value**()

The minimum luminance (in EV100) used when calculating auto exposure. When calculating scene average luminance, color values will be clamped to at least this value. This limits the auto-exposure from exposing above a certain brightness, resulting in a cut off point where the scene will remain dark.

----

[float](class_float.md) **exposure_aperture** = `16.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_aperture**(value\: [float](class_float.md))
- [float](class_float.md) **get_aperture**()

Size of the aperture of the camera, measured in f-stops. An f-stop is a unitless ratio between the focal length of the camera and the diameter of the aperture. A high aperture setting will result in a smaller aperture which leads to a dimmer image and sharper focus. A low aperture results in a wide aperture which lets in more light resulting in a brighter, less-focused image. Default is appropriate for outdoors at daytime (i.e. for use with a default [DirectionalLight3D](class_directionallight3d.md)), for indoor lighting, a value between 2 and 4 is more appropriate.

Only available when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is enabled.

----

[float](class_float.md) **exposure_shutter_speed** = `100.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_shutter_speed**(value\: [float](class_float.md))
- [float](class_float.md) **get_shutter_speed**()

Time for shutter to open and close, evaluated as `1 / shutter_speed` seconds. A higher value will allow less light (leading to a darker image), while a lower value will allow more light (leading to a brighter image).

Only available when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is enabled.

----

[float](class_float.md) **frustum_far** = `4000.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_far**(value\: [float](class_float.md))
- [float](class_float.md) **get_far**()

Override value for [Camera3D.far](class_camera3d.md). Used internally when calculating depth of field. When attached to a [Camera3D](class_camera3d.md) as its [Camera3D.attributes](class_camera3d.md), it will override the [Camera3D.far](class_camera3d.md) property.

----

[float](class_float.md) **frustum_focal_length** = `35.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_focal_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_focal_length**()

Distance between camera lens and camera aperture, measured in millimeters. Controls field of view and depth of field. A larger focal length will result in a smaller field of view and a narrower depth of field meaning fewer objects will be in focus. A smaller focal length will result in a wider field of view and a larger depth of field meaning more objects will be in focus. When attached to a [Camera3D](class_camera3d.md) as its [Camera3D.attributes](class_camera3d.md), it will override the [Camera3D.fov](class_camera3d.md) property and the [Camera3D.keep_aspect](class_camera3d.md) property.

----

[float](class_float.md) **frustum_focus_distance** = `10.0` [🔗](class_cameraattributesphysical.md)

- |void| **set_focus_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_focus_distance**()

Distance from camera of object that will be in focus, measured in meters. Internally this will be clamped to be at least 1 millimeter larger than [frustum_focal_length](class_cameraattributesphysical.md).

----

[float](class_float.md) **frustum_near** = `0.05` [🔗](class_cameraattributesphysical.md)

- |void| **set_near**(value\: [float](class_float.md))
- [float](class_float.md) **get_near**()

Override value for [Camera3D.near](class_camera3d.md). Used internally when calculating depth of field. When attached to a [Camera3D](class_camera3d.md) as its [Camera3D.attributes](class_camera3d.md), it will override the [Camera3D.near](class_camera3d.md) property.

----

## Method Descriptions

[float](class_float.md) **get_fov**() |const| [🔗](class_cameraattributesphysical.md)

Returns the vertical field of view that corresponds to the [frustum_focal_length](class_cameraattributesphysical.md). This value is calculated internally whenever [frustum_focal_length](class_cameraattributesphysical.md) is changed.
