---
title: "AreaLight3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_arealight3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_arealight3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_arealight3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e5f30c23ab3a5df45b9aaa5c12dc09913d172c172411c175c4a4ed53360f6c9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AreaLight3D

**Inherits:** [Light3D](class_light3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An area light, such as a neon light tube or a screen.

## Description

An area light is a type of [Light3D](class_light3d.md) node that emits light over a two-dimensional area, in the shape of a rectangle. The light is attenuated throughout the distance. This attenuation can be configured by changing the energy, [area_attenuation](class_arealight3d.md), and [area_range](class_arealight3d.md).

Light is emitted in the -Z direction of the node's global basis. For an unrotated light, this means that the light is emitted forwards, illuminating the front side of a 3D model (see [Vector3.FORWARD](class_vector3.md) and [Vector3.MODEL_FRONT](class_vector3.md)).

Area lights can cast soft shadows using PCSS, which you can control by tweaking the size parameter. The shadow map is drawn from the center of the light.

**Note:** Area lights have limited support in the Mobile and Compatibility renderers. In the Mobile renderer, the size of the penumbra doesn't vary as it should with PCSS. In Compatibility, area lights cannot cast shadows.

**Warning:** Shadows cast by an area light may look incorrect if the object casting shadows doesn't have enough subdivisions and it's very close to the area light. This is the same limitation as the Dual Paraboloid shadow mode on an [OmniLight3D](class_omnilight3d.md).

**Performance:** Area lights are more demanding on the GPU compared to omni and spot lights. In Forward+, there is an additional GPU cost on *all* rendered objects as soon as one area light is present in the view frustum (due to the nature of clustered lighting). Consider using them only for cinematics or when targeting high-end devices.

## Tutorials

- [3D lights and shadows](../tutorials/3d/lights_and_shadows.html#area-light)

## Properties

| [float](class_float.md) | [area_attenuation](class_arealight3d.md) | `1.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [area_normalize_energy](class_arealight3d.md) | `true` |
| [float](class_float.md) | [area_range](class_arealight3d.md) | `5.0` |
| [Vector2](class_vector2.md) | [area_size](class_arealight3d.md) | `Vector2(1, 1)` |
| [Texture2D](class_texture2d.md) | [area_texture](class_arealight3d.md) |  |
| [float](class_float.md) | light_size | `0.5` (overrides [Light3D](class_light3d.md)) |
| [float](class_float.md) | shadow_normal_bias | `1.0` (overrides [Light3D](class_light3d.md)) |

----

## Property Descriptions

[float](class_float.md) **area_attenuation** = `1.0` [🔗](class_arealight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

Controls the distance attenuation function for this area light.

A value of `0.0` will maintain a constant brightness through most of the range, but will smoothly attenuate the light at the edge of the range. Use a value of `2.0` for physically accurate lights as it results in the proper inverse square attenuation.

**Note:** Setting attenuation to `2.0` or higher may result in distant objects receiving minimal light, even when within range. For example, with a range of `4096`, an object at `100` units is attenuated by a factor of `0.0001`. With a default brightness of `1`, the light would not be visible at that distance.

**Note:** Using negative values or values higher than `10.0` may lead to unexpected results.

----

[bool](class_bool.md) **area_normalize_energy** = `true` [🔗](class_arealight3d.md)

- |void| **set_area_normalize_energy**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_area_normalizing_energy**()

Defines whether the energy is normalized (divided) by the surface area of the light. If set to `true`, changing the size does not affect the total energy output, and does not dramatically alter the brightness of the scene.

----

[float](class_float.md) **area_range** = `5.0` [🔗](class_arealight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The range of the area in meters. This determines the maximum distance from any point on the area at which the area can still emit light.

----

[Vector2](class_vector2.md) **area_size** = `Vector2(1, 1)` [🔗](class_arealight3d.md)

- |void| **set_area_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_area_size**()

The extents (width and height) of the area in meters.

----

[Texture2D](class_texture2d.md) **area_texture** [🔗](class_arealight3d.md)

- |void| **set_area_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_area_texture**()

An optional texture to use as a light source. Changing the texture at runtime might impact performance, as it needs to be drawn to the area light atlas with filtered mipmaps.

If no texture is assigned, the area light emits uniform light across its surface.

**Note:** Area light textures are only supported in the Forward+ and Mobile rendering methods, not Compatibility. To reduce the performance impact of switching textures at runtime, make sure each dimension of an area texture is either a multiple of 128 pixels, or a power of two. This removes the need for a scaling pass, which slows down texture changes. The textures don't necessarily have to be square to be optimal. Examples of optimal texture sizes include 32×64, 128×128, and 256×384.
