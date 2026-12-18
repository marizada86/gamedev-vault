---
title: "OmniLight3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_omnilight3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_omnilight3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_omnilight3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 39593e2842c07d1e02a829b3f1f0b897ae632c213a33921060eae8c0dde5fd87
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OmniLight3D

**Inherits:** [Light3D](class_light3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Omnidirectional light, such as a light bulb or a candle.

## Description

An Omnidirectional light is a type of [Light3D](class_light3d.md) that emits light in all directions. The light is attenuated by distance and this attenuation can be configured by changing its energy, radius, and attenuation parameters.

**Note:** When using the Mobile rendering method, only 8 omni lights can be displayed on each mesh resource. Attempting to display more than 8 omni lights on a single mesh resource will result in omni lights flickering in and out as the camera moves. When using the Compatibility rendering method, only 8 omni lights can be displayed on each mesh resource by default, but this can be increased by adjusting [ProjectSettings.rendering/limits/opengl/max_lights_per_object](class_projectsettings.md).

**Note:** When using the Mobile or Compatibility rendering methods, omni lights will only correctly affect meshes whose visibility AABB intersects with the light's AABB. If using a shader to deform the mesh in a way that makes it go outside its AABB, [GeometryInstance3D.extra_cull_margin](class_geometryinstance3d.md) must be increased on the mesh. Otherwise, the light may not be visible on the mesh.

## Tutorials

- [3D lights and shadows](../tutorials/3d/lights_and_shadows.html#omni-light)

- [Faking global illumination](../tutorials/3d/global_illumination/faking_global_illumination.md)

## Properties

| [float](class_float.md) | light_specular | `0.5` (overrides [Light3D](class_light3d.md)) |
| --- | --- | --- |
| [float](class_float.md) | [omni_attenuation](class_omnilight3d.md) | `1.0` |
| [float](class_float.md) | [omni_range](class_omnilight3d.md) | `5.0` |
| [ShadowMode](class_omnilight3d.md) | [omni_shadow_mode](class_omnilight3d.md) | `1` |
| [float](class_float.md) | shadow_normal_bias | `1.0` (overrides [Light3D](class_light3d.md)) |

----

## Enumerations

enum **ShadowMode**: [🔗](class_omnilight3d.md)

[ShadowMode](class_omnilight3d.md) **SHADOW_DUAL_PARABOLOID** = `0`

Shadows are rendered to a dual-paraboloid texture. Faster than [SHADOW_CUBE](class_omnilight3d.md), but lower-quality.

[ShadowMode](class_omnilight3d.md) **SHADOW_CUBE** = `1`

Shadows are rendered to a cubemap. Slower than [SHADOW_DUAL_PARABOLOID](class_omnilight3d.md), but higher-quality.

----

## Property Descriptions

[float](class_float.md) **omni_attenuation** = `1.0` [🔗](class_omnilight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

Controls the distance attenuation function for omnilights.

A value of `0.0` will maintain a constant brightness through most of the range, but smoothly attenuate the light at the edge of the range. Use a value of `2.0` for physically accurate lights as it results in the proper inverse square attenutation.

**Note:** Setting attenuation to `2.0` or higher may result in distant objects receiving minimal light, even within range. For example, with a range of `4096`, an object at `100` units is attenuated by a factor of `0.0001`. With a default brightness of `1`, the light would not be visible at that distance.

**Note:** Using negative or values higher than `10.0` may lead to unexpected results.

----

[float](class_float.md) **omni_range** = `5.0` [🔗](class_omnilight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The light's radius. Note that the effectively lit area may appear to be smaller depending on the [omni_attenuation](class_omnilight3d.md) in use. No matter the [omni_attenuation](class_omnilight3d.md) in use, the light will never reach anything outside this radius.

**Note:** [omni_range](class_omnilight3d.md) is not affected by [Node3D.scale](class_node3d.md) (the light's scale or its parent's scale).

----

[ShadowMode](class_omnilight3d.md) **omni_shadow_mode** = `1` [🔗](class_omnilight3d.md)

- |void| **set_shadow_mode**(value\: [ShadowMode](class_omnilight3d.md))
- [ShadowMode](class_omnilight3d.md) **get_shadow_mode**()

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
