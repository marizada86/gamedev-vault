---
title: "DirectionalLight3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_directionallight3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_directionallight3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_directionallight3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7210fb8f9b36dc9a8c7e4d7e172f22c83372f0fd8f7e1c3a9117e1018e421955
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# DirectionalLight3D

**Inherits:** [Light3D](class_light3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Directional light from a distance, as from the Sun.

## Description

A directional light is a type of [Light3D](class_light3d.md) node that models an infinite number of parallel rays covering the entire scene. It is used for lights with strong intensity that are located far away from the scene to model sunlight or moonlight.

Light is emitted in the -Z direction of the node's global basis. For an unrotated light, this means that the light is emitted forwards, illuminating the front side of a 3D model (see [Vector3.FORWARD](class_vector3.md) and [Vector3.MODEL_FRONT](class_vector3.md)). The position of the node is ignored; only the basis is used to determine light direction.

## Tutorials

- [3D lights and shadows](../tutorials/3d/lights_and_shadows.html#directional-light)

- [Faking global illumination](../tutorials/3d/global_illumination/faking_global_illumination.md)

## Properties

| [bool](class_bool.md) | [directional_shadow_blend_splits](class_directionallight3d.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [directional_shadow_fade_start](class_directionallight3d.md) | `0.8` |
| [float](class_float.md) | [directional_shadow_max_distance](class_directionallight3d.md) | `100.0` |
| [ShadowMode](class_directionallight3d.md) | [directional_shadow_mode](class_directionallight3d.md) | `2` |
| [float](class_float.md) | [directional_shadow_pancake_size](class_directionallight3d.md) | `20.0` |
| [float](class_float.md) | [directional_shadow_split_1](class_directionallight3d.md) | `0.1` |
| [float](class_float.md) | [directional_shadow_split_2](class_directionallight3d.md) | `0.2` |
| [float](class_float.md) | [directional_shadow_split_3](class_directionallight3d.md) | `0.5` |
| [SkyMode](class_directionallight3d.md) | [sky_mode](class_directionallight3d.md) | `0` |

----

## Enumerations

enum **ShadowMode**: [🔗](class_directionallight3d.md)

[ShadowMode](class_directionallight3d.md) **SHADOW_ORTHOGONAL** = `0`

Renders the entire scene's shadow map from an orthogonal point of view. This is the fastest directional shadow mode. May result in blurrier shadows on close objects.

[ShadowMode](class_directionallight3d.md) **SHADOW_PARALLEL_2_SPLITS** = `1`

Splits the view frustum in 2 areas, each with its own shadow map. This shadow mode is a compromise between [SHADOW_ORTHOGONAL](class_directionallight3d.md) and [SHADOW_PARALLEL_4_SPLITS](class_directionallight3d.md) in terms of performance.

[ShadowMode](class_directionallight3d.md) **SHADOW_PARALLEL_4_SPLITS** = `2`

Splits the view frustum in 4 areas, each with its own shadow map. This is the slowest directional shadow mode.

----

enum **SkyMode**: [🔗](class_directionallight3d.md)

[SkyMode](class_directionallight3d.md) **SKY_MODE_LIGHT_AND_SKY** = `0`

Makes the light visible in both scene lighting and sky rendering.

[SkyMode](class_directionallight3d.md) **SKY_MODE_LIGHT_ONLY** = `1`

Makes the light visible in scene lighting only (including direct lighting and global illumination). When using this mode, the light will not be visible from sky shaders.

[SkyMode](class_directionallight3d.md) **SKY_MODE_SKY_ONLY** = `2`

Makes the light visible to sky shaders only. When using this mode the light will not cast light into the scene (either through direct lighting or through global illumination), but can be accessed through sky shaders. This can be useful, for example, when you want to control sky effects without illuminating the scene (during a night cycle, for example).

----

## Property Descriptions

[bool](class_bool.md) **directional_shadow_blend_splits** = `false` [🔗](class_directionallight3d.md)

- |void| **set_blend_splits**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_blend_splits_enabled**()

If `true`, shadow detail is sacrificed in exchange for smoother transitions between splits. Enabling shadow blend splitting also has a moderate performance cost. This is ignored when [directional_shadow_mode](class_directionallight3d.md) is [SHADOW_ORTHOGONAL](class_directionallight3d.md).

----

[float](class_float.md) **directional_shadow_fade_start** = `0.8` [🔗](class_directionallight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

Proportion of [directional_shadow_max_distance](class_directionallight3d.md) at which point the shadow starts to fade. At [directional_shadow_max_distance](class_directionallight3d.md), the shadow will disappear. The default value is a balance between smooth fading and distant shadow visibility. If the camera moves fast and the [directional_shadow_max_distance](class_directionallight3d.md) is low, consider lowering [directional_shadow_fade_start](class_directionallight3d.md) below `0.8` to make shadow transitions less noticeable. On the other hand, if you tuned [directional_shadow_max_distance](class_directionallight3d.md) to cover the entire scene, you can set [directional_shadow_fade_start](class_directionallight3d.md) to `1.0` to prevent the shadow from fading in the distance (it will suddenly cut off instead).

----

[float](class_float.md) **directional_shadow_max_distance** = `100.0` [🔗](class_directionallight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The maximum distance for shadow splits. Increasing this value will make directional shadows visible from further away, at the cost of lower overall shadow detail and performance (since more objects need to be included in the directional shadow rendering).

----

[ShadowMode](class_directionallight3d.md) **directional_shadow_mode** = `2` [🔗](class_directionallight3d.md)

- |void| **set_shadow_mode**(value\: [ShadowMode](class_directionallight3d.md))
- [ShadowMode](class_directionallight3d.md) **get_shadow_mode**()

The light's shadow rendering algorithm.

----

[float](class_float.md) **directional_shadow_pancake_size** = `20.0` [🔗](class_directionallight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

Sets the size of the directional shadow pancake. The pancake offsets the start of the shadow's camera frustum to provide a higher effective depth resolution for the shadow. However, a high pancake size can cause artifacts in the shadows of large objects that are close to the edge of the frustum. Reducing the pancake size can help. Setting the size to `0` turns off the pancaking effect.

----

[float](class_float.md) **directional_shadow_split_1** = `0.1` [🔗](class_directionallight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The distance from camera to shadow split 1. Relative to [directional_shadow_max_distance](class_directionallight3d.md). Only used when [directional_shadow_mode](class_directionallight3d.md) is [SHADOW_PARALLEL_2_SPLITS](class_directionallight3d.md) or [SHADOW_PARALLEL_4_SPLITS](class_directionallight3d.md).

----

[float](class_float.md) **directional_shadow_split_2** = `0.2` [🔗](class_directionallight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The distance from shadow split 1 to split 2. Relative to [directional_shadow_max_distance](class_directionallight3d.md). Only used when [directional_shadow_mode](class_directionallight3d.md) is [SHADOW_PARALLEL_4_SPLITS](class_directionallight3d.md).

----

[float](class_float.md) **directional_shadow_split_3** = `0.5` [🔗](class_directionallight3d.md)

- |void| **set_param**(value\: [float](class_float.md))
- [float](class_float.md) **get_param**()

The distance from shadow split 2 to split 3. Relative to [directional_shadow_max_distance](class_directionallight3d.md). Only used when [directional_shadow_mode](class_directionallight3d.md) is [SHADOW_PARALLEL_4_SPLITS](class_directionallight3d.md).

----

[SkyMode](class_directionallight3d.md) **sky_mode** = `0` [🔗](class_directionallight3d.md)

- |void| **set_sky_mode**(value\: [SkyMode](class_directionallight3d.md))
- [SkyMode](class_directionallight3d.md) **get_sky_mode**()

Whether this **DirectionalLight3D** is visible in the sky, in the scene, or both in the sky and in the scene.
