---
title: "CameraAttributes"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cameraattributes.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cameraattributes.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cameraattributes.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 762425f36c06a73a1b14afa1a7937e3797ca2e899f98d0042dfd3318eff501c6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CameraAttributes

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [CameraAttributesPhysical](class_cameraattributesphysical.md), [CameraAttributesPractical](class_cameraattributespractical.md)

Parent class for camera settings.

## Description

Controls camera-specific attributes such as depth of field and exposure override.

When used in a [WorldEnvironment](class_worldenvironment.md) it provides default settings for exposure, auto-exposure, and depth of field that will be used by all cameras without their own **CameraAttributes**, including the editor camera. When used in a [Camera3D](class_camera3d.md) it will override any **CameraAttributes** set in the [WorldEnvironment](class_worldenvironment.md). When used in [VoxelGI](class_voxelgi.md) or [LightmapGI](class_lightmapgi.md), only the exposure settings will be used.

See also [Environment](class_environment.md) for general 3D environment settings.

This is a pure virtual class that is inherited by [CameraAttributesPhysical](class_cameraattributesphysical.md) and [CameraAttributesPractical](class_cameraattributespractical.md).

## Properties

| [bool](class_bool.md) | [auto_exposure_enabled](class_cameraattributes.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [auto_exposure_scale](class_cameraattributes.md) | `0.4` |
| [float](class_float.md) | [auto_exposure_speed](class_cameraattributes.md) | `0.5` |
| [float](class_float.md) | [exposure_multiplier](class_cameraattributes.md) | `1.0` |
| [float](class_float.md) | [exposure_sensitivity](class_cameraattributes.md) | `100.0` |

----

## Property Descriptions

[bool](class_bool.md) **auto_exposure_enabled** = `false` [🔗](class_cameraattributes.md)

- |void| **set_auto_exposure_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_exposure_enabled**()

If `true`, enables the tonemapping auto exposure mode of the scene renderer. If `true`, the renderer will automatically determine the exposure setting to adapt to the scene's illumination and the observed light.

**Note:** Auto-exposure is only supported in the Forward+ rendering method, not Mobile or Compatibility.

----

[float](class_float.md) **auto_exposure_scale** = `0.4` [🔗](class_cameraattributes.md)

- |void| **set_auto_exposure_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_auto_exposure_scale**()

The scale of the auto exposure effect. Affects the intensity of auto exposure.

----

[float](class_float.md) **auto_exposure_speed** = `0.5` [🔗](class_cameraattributes.md)

- |void| **set_auto_exposure_speed**(value\: [float](class_float.md))
- [float](class_float.md) **get_auto_exposure_speed**()

The speed of the auto exposure effect. Affects the time needed for the camera to perform auto exposure.

----

[float](class_float.md) **exposure_multiplier** = `1.0` [🔗](class_cameraattributes.md)

- |void| **set_exposure_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_exposure_multiplier**()

Multiplier for the exposure amount. A higher value results in a brighter image.

----

[float](class_float.md) **exposure_sensitivity** = `100.0` [🔗](class_cameraattributes.md)

- |void| **set_exposure_sensitivity**(value\: [float](class_float.md))
- [float](class_float.md) **get_exposure_sensitivity**()

Sensitivity of camera sensors, measured in ISO. A higher sensitivity results in a brighter image.

If [auto_exposure_enabled](class_cameraattributes.md) is `true`, this can be used as a method of exposure compensation, doubling the value will increase the exposure value (measured in EV100) by 1 stop.

**Note:** Only available when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is enabled.
