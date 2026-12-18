---
title: "GLTFCamera"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gltfcamera.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gltfcamera.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gltfcamera.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f2374d4866455b49a8f093c17ce2da58c6f26f81c91807ffbd384cf7332bcb75
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GLTFCamera

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a glTF camera.

## Description

Represents a camera as defined by the base glTF spec.

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

- [glTF camera detailed specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#reference-camera)

- [glTF camera spec and example file](https://github.com/KhronosGroup/glTF-Tutorials/blob/master/gltfTutorial/gltfTutorial_015_SimpleCameras.md)

## Properties

| [float](class_float.md) | [depth_far](class_gltfcamera.md) | `4000.0` |
| --- | --- | --- |
| [float](class_float.md) | [depth_near](class_gltfcamera.md) | `0.05` |
| [float](class_float.md) | [fov](class_gltfcamera.md) | `1.3089969` |
| [bool](class_bool.md) | [perspective](class_gltfcamera.md) | `true` |
| [float](class_float.md) | [size_mag](class_gltfcamera.md) | `0.5` |

## Methods

| [GLTFCamera](class_gltfcamera.md) | [from_dictionary](class_gltfcamera.md)(dictionary\: [Dictionary](class_dictionary.md)) \|static\| |
| --- | --- |
| [GLTFCamera](class_gltfcamera.md) | [from_node](class_gltfcamera.md)(camera_node\: [Camera3D](class_camera3d.md)) \|static\| |
| [Dictionary](class_dictionary.md) | [to_dictionary](class_gltfcamera.md)() \|const\| |
| [Camera3D](class_camera3d.md) | [to_node](class_gltfcamera.md)() \|const\| |

----

## Property Descriptions

[float](class_float.md) **depth_far** = `4000.0` [🔗](class_gltfcamera.md)

- |void| **set_depth_far**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_far**()

The distance to the far culling boundary for this camera relative to its local Z axis, in meters. This maps to glTF's `zfar` property.

----

[float](class_float.md) **depth_near** = `0.05` [🔗](class_gltfcamera.md)

- |void| **set_depth_near**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth_near**()

The distance to the near culling boundary for this camera relative to its local Z axis, in meters. This maps to glTF's `znear` property.

----

[float](class_float.md) **fov** = `1.3089969` [🔗](class_gltfcamera.md)

- |void| **set_fov**(value\: [float](class_float.md))
- [float](class_float.md) **get_fov**()

The FOV of the camera. This class and glTF define the camera FOV in radians, while Godot uses degrees. This maps to glTF's `yfov` property. This value is only used for perspective cameras, when [perspective](class_gltfcamera.md) is `true`.

----

[bool](class_bool.md) **perspective** = `true` [🔗](class_gltfcamera.md)

- |void| **set_perspective**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_perspective**()

If `true`, the camera is in perspective mode. Otherwise, the camera is in orthographic/orthogonal mode. This maps to glTF's camera `type` property. See [Camera3D.projection](class_camera3d.md) and the glTF spec for more information.

----

[float](class_float.md) **size_mag** = `0.5` [🔗](class_gltfcamera.md)

- |void| **set_size_mag**(value\: [float](class_float.md))
- [float](class_float.md) **get_size_mag**()

The size of the camera. This class and glTF define the camera size magnitude as a radius in meters, while Godot defines it as a diameter in meters. This maps to glTF's `ymag` property. This value is only used for orthographic/orthogonal cameras, when [perspective](class_gltfcamera.md) is `false`.

----

## Method Descriptions

[GLTFCamera](class_gltfcamera.md) **from_dictionary**(dictionary\: [Dictionary](class_dictionary.md)) |static| [🔗](class_gltfcamera.md)

Creates a new GLTFCamera instance by parsing the given [Dictionary](class_dictionary.md).

----

[GLTFCamera](class_gltfcamera.md) **from_node**(camera_node\: [Camera3D](class_camera3d.md)) |static| [🔗](class_gltfcamera.md)

Create a new GLTFCamera instance from the given Godot [Camera3D](class_camera3d.md) node.

----

[Dictionary](class_dictionary.md) **to_dictionary**() |const| [🔗](class_gltfcamera.md)

Serializes this GLTFCamera instance into a [Dictionary](class_dictionary.md).

----

[Camera3D](class_camera3d.md) **to_node**() |const| [🔗](class_gltfcamera.md)

Converts this GLTFCamera instance into a Godot [Camera3D](class_camera3d.md) node.
