---
title: "Noise"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_noise.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_noise.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_noise.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c99909898079bdc80a20cceae205f3a99874491b716b802888fb2277ed4b68a9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Noise

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [FastNoiseLite](class_fastnoiselite.md)

Abstract base class for noise generators.

## Description

This class defines the interface for noise generation libraries to inherit from.

A default [get_seamless_image()](class_noise.md) implementation is provided for libraries that do not provide seamless noise. This function requests a larger image from the [get_image()](class_noise.md) method, reverses the quadrants of the image, then uses the strips of extra width to blend over the seams.

Inheriting noise classes can optionally override this function to provide a more optimal algorithm.

## Methods

| [Image](class_image.md) | [get_image](class_noise.md)(width\: [int](class_int.md), height\: [int](class_int.md), invert\: [bool](class_bool.md) = false, in_3d_space\: [bool](class_bool.md) = false, normalize\: [bool](class_bool.md) = true) \|const\| |
| --- | --- |
| [Array](class_array.md)\[[Image](class_image.md)\] | [get_image_3d](class_noise.md)(width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), invert\: [bool](class_bool.md) = false, normalize\: [bool](class_bool.md) = true) \|const\| |
| [float](class_float.md) | [get_noise_1d](class_noise.md)(x\: [float](class_float.md)) \|const\| |
| [float](class_float.md) | [get_noise_2d](class_noise.md)(x\: [float](class_float.md), y\: [float](class_float.md)) \|const\| |
| [float](class_float.md) | [get_noise_2dv](class_noise.md)(v\: [Vector2](class_vector2.md)) \|const\| |
| [float](class_float.md) | [get_noise_3d](class_noise.md)(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md)) \|const\| |
| [float](class_float.md) | [get_noise_3dv](class_noise.md)(v\: [Vector3](class_vector3.md)) \|const\| |
| [Image](class_image.md) | [get_seamless_image](class_noise.md)(width\: [int](class_int.md), height\: [int](class_int.md), invert\: [bool](class_bool.md) = false, in_3d_space\: [bool](class_bool.md) = false, skirt\: [float](class_float.md) = 0.1, normalize\: [bool](class_bool.md) = true) \|const\| |
| [Array](class_array.md)\[[Image](class_image.md)\] | [get_seamless_image_3d](class_noise.md)(width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), invert\: [bool](class_bool.md) = false, skirt\: [float](class_float.md) = 0.1, normalize\: [bool](class_bool.md) = true) \|const\| |

----

## Method Descriptions

[Image](class_image.md) **get_image**(width\: [int](class_int.md), height\: [int](class_int.md), invert\: [bool](class_bool.md) = false, in_3d_space\: [bool](class_bool.md) = false, normalize\: [bool](class_bool.md) = true) |const| [🔗](class_noise.md)

Returns an [Image](class_image.md) containing 2D noise values.

**Note:** With `normalize` set to `false`, the default implementation expects the noise generator to return values in the range `-1.0` to `1.0`.

----

[Array](class_array.md)\[[Image](class_image.md)\] **get_image_3d**(width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), invert\: [bool](class_bool.md) = false, normalize\: [bool](class_bool.md) = true) |const| [🔗](class_noise.md)

Returns an [Array](class_array.md) of [Image](class_image.md)s containing 3D noise values for use with [ImageTexture3D.create()](class_imagetexture3d.md).

**Note:** With `normalize` set to `false`, the default implementation expects the noise generator to return values in the range `-1.0` to `1.0`.

----

[float](class_float.md) **get_noise_1d**(x\: [float](class_float.md)) |const| [🔗](class_noise.md)

Returns the 1D noise value at the given (x) coordinate.

----

[float](class_float.md) **get_noise_2d**(x\: [float](class_float.md), y\: [float](class_float.md)) |const| [🔗](class_noise.md)

Returns the 2D noise value at the given position.

----

[float](class_float.md) **get_noise_2dv**(v\: [Vector2](class_vector2.md)) |const| [🔗](class_noise.md)

Returns the 2D noise value at the given position.

----

[float](class_float.md) **get_noise_3d**(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md)) |const| [🔗](class_noise.md)

Returns the 3D noise value at the given position.

----

[float](class_float.md) **get_noise_3dv**(v\: [Vector3](class_vector3.md)) |const| [🔗](class_noise.md)

Returns the 3D noise value at the given position.

----

[Image](class_image.md) **get_seamless_image**(width\: [int](class_int.md), height\: [int](class_int.md), invert\: [bool](class_bool.md) = false, in_3d_space\: [bool](class_bool.md) = false, skirt\: [float](class_float.md) = 0.1, normalize\: [bool](class_bool.md) = true) |const| [🔗](class_noise.md)

Returns an [Image](class_image.md) containing seamless 2D noise values.

**Note:** With `normalize` set to `false`, the default implementation expects the noise generator to return values in the range `-1.0` to `1.0`.

----

[Array](class_array.md)\[[Image](class_image.md)\] **get_seamless_image_3d**(width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), invert\: [bool](class_bool.md) = false, skirt\: [float](class_float.md) = 0.1, normalize\: [bool](class_bool.md) = true) |const| [🔗](class_noise.md)

Returns an [Array](class_array.md) of [Image](class_image.md)s containing seamless 3D noise values for use with [ImageTexture3D.create()](class_imagetexture3d.md).

**Note:** With `normalize` set to `false`, the default implementation expects the noise generator to return values in the range `-1.0` to `1.0`.
