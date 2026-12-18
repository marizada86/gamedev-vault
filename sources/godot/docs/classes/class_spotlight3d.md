---
title: "SpotLight3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_spotlight3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_spotlight3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_spotlight3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4baac401837c01363e52e9b9bb873b7139b06e7a88b2551d8b576c42acede62e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpotLight3D

**Inherits:** [Light3D](class_light3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A spotlight, such as a reflector spotlight or a lantern.

## Description

A Spotlight is a type of [Light3D](class_light3d.md) node that emits lights in a specific direction, in the shape of a cone. The light is attenuated through the distance. This attenuation can be configured by changing the energy, radius and attenuation parameters of [Light3D](class_light3d.md).

Light is emitted in the -Z direction of the node's global basis. For an unrotated light, this means that the light is emitted forwards, illuminating the front side of a 3D model (see [Vector3.FORWARD](class_vector3.md) and [Vector3.MODEL_FRONT](class_vector3.md)).

**Note:** When using the Mobile rendering method, only 8 spot lights can be displayed on each mesh resource. Attempting to display more than 8 spot lights on a single mesh resource will result in spot lights flickering in and out as the camera moves. When using the Compatibility rendering method, only 8 spot lights can be displayed on each mesh resource by default, but this can be increased by adjusting [ProjectSettings.rendering/limits/opengl/max_lights_per_object](class_projectsettings.md).

**Note:** When using the Mobile or Compatibility rendering methods, spot lights will only correctly affect meshes whose visibility AABB intersects with the light's AABB. If using a shader to deform the mesh in a way that makes it go outside its AABB, [GeometryInstance3D.extra_cull_margin](class_geometryinstance3d.md) must be increased on the mesh. Otherwise, the light may not be visible on the mesh.

## Tutorials

- [3D lights and shadows](../tutorials/3d/lights_and_shadows.html#spot-light)

- [Faking global illumination](../tutorials/3d/global_illumination/faking_global_illumination.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [float](class_float.md) | light_specular | `0.5` (overrides [Light3D](class_light3d.md)) |
| --- | --- | --- |
| [float](class_float.md) | shadow_bias | `0.03` (overrides [Light3D](class_light3d.md)) |
| [float](class_float.md) | shadow_normal_bias | `1.0` (overrides [Light3D](class_light3d.md)) |
| [float](class_float.md) | [spot_angle](class_spotlight3d.md) | `45.0` |
| [float](class_float.md) | [spot_angle_attenuation](class_spotlight3d.md) | `1.0` |
| [float](class_float.md) | [spot_attenuation](class_spotlight3d.md) | `1.0` |
| [float](class_float.md) | [spot_range](class_spotlight3d.md) | `5.0` |

----

## Property Descriptions

[float](class_float.md) **spot_angle** = `45.0` [🔗](class_spotlight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The spotlight's angle in degrees. This is the angular radius, meaning the angle from the -Z axis, the cone's center, to the edge of the cone. The default angular radius of 45 degrees corresponds to a cone with an angular diameter of 90 degrees.

**Note:** [spot_angle](class_spotlight3d.md) is not affected by [Node3D.scale](class_node3d.md) (the light's scale or its parent's scale).

----

[float](class_float.md) **spot_angle_attenuation** = `1.0` [🔗](class_spotlight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The spotlight's *angular* attenuation curve. See also [spot_attenuation](class_spotlight3d.md).

----

[float](class_float.md) **spot_attenuation** = `1.0` [🔗](class_spotlight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

Controls the distance attenuation function for spotlights.

A value of `0.0` will maintain a constant brightness through most of the range, but smoothly attenuate the light at the edge of the range. Use a value of `2.0` for physically accurate lights as it results in the proper inverse square attenutation.

**Note:** Setting attenuation to `2.0` or higher may result in distant objects receiving minimal light, even within range. For example, with a range of `4096`, an object at `100` units is attenuated by a factor of `0.0001`. With a default brightness of `1`, the light would not be visible at that distance.

**Note:** Using negative or values higher than `10.0` may lead to unexpected results.

----

[float](class_float.md) **spot_range** = `5.0` [🔗](class_spotlight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The maximal range that can be reached by the spotlight. Note that the effectively lit area may appear to be smaller depending on the [spot_attenuation](class_spotlight3d.md) in use. No matter the [spot_attenuation](class_spotlight3d.md) in use, the light will never reach anything outside this range.

**Note:** [spot_range](class_spotlight3d.md) is not affected by [Node3D.scale](class_node3d.md) (the light's scale or its parent's scale).
