---
title: "Light3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_light3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_light3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_light3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8fee211808e6e2bf0bbd1205c98df060453dd3089df4203ce7fb782add72e8f7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Light3D

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AreaLight3D](class_arealight3d.md), [DirectionalLight3D](class_directionallight3d.md), [OmniLight3D](class_omnilight3d.md), [SpotLight3D](class_spotlight3d.md)

Provides a base class for different kinds of light nodes.

## Description

Light3D is the *abstract* base class for light nodes. As it can't be instantiated, it shouldn't be used directly. Other types of light nodes inherit from it. Light3D contains the common variables and parameters used for lighting.

## Tutorials

- [3D lights and shadows](../tutorials/3d/lights_and_shadows.md)

- [Faking global illumination](../tutorials/3d/global_illumination/faking_global_illumination.md)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [float](class_float.md) | [distance_fade_begin](class_light3d.md) | `40.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [distance_fade_enabled](class_light3d.md) | `false` |
| [float](class_float.md) | [distance_fade_length](class_light3d.md) | `10.0` |
| [float](class_float.md) | [distance_fade_shadow](class_light3d.md) | `50.0` |
| [bool](class_bool.md) | [editor_only](class_light3d.md) | `false` |
| [float](class_float.md) | [light_angular_distance](class_light3d.md) | `0.0` |
| [BakeMode](class_light3d.md) | [light_bake_mode](class_light3d.md) | `2` |
| [Color](class_color.md) | [light_color](class_light3d.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [light_cull_mask](class_light3d.md) | `4294967295` |
| [float](class_float.md) | [light_energy](class_light3d.md) | `1.0` |
| [float](class_float.md) | [light_indirect_energy](class_light3d.md) | `1.0` |
| [float](class_float.md) | [light_intensity_lumens](class_light3d.md) |  |
| [float](class_float.md) | [light_intensity_lux](class_light3d.md) |  |
| [bool](class_bool.md) | [light_negative](class_light3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [light_projector](class_light3d.md) |  |
| [float](class_float.md) | [light_size](class_light3d.md) | `0.0` |
| [float](class_float.md) | [light_specular](class_light3d.md) | `1.0` |
| [float](class_float.md) | [light_temperature](class_light3d.md) |  |
| [float](class_float.md) | [light_volumetric_fog_energy](class_light3d.md) | `1.0` |
| [float](class_float.md) | [shadow_bias](class_light3d.md) | `0.1` |
| [float](class_float.md) | [shadow_blur](class_light3d.md) | `1.0` |
| [int](class_int.md) | [shadow_caster_mask](class_light3d.md) | `4294967295` |
| [bool](class_bool.md) | [shadow_contact_shadows_allow](class_light3d.md) | `true` |
| [float](class_float.md) | [shadow_contact_shadows_blur](class_light3d.md) | `1.0` |
| [bool](class_bool.md) | [shadow_enabled](class_light3d.md) | `false` |
| [float](class_float.md) | [shadow_normal_bias](class_light3d.md) | `2.0` |
| [float](class_float.md) | [shadow_opacity](class_light3d.md) | `1.0` |
| [bool](class_bool.md) | [shadow_reverse_cull_face](class_light3d.md) | `false` |
| [float](class_float.md) | [shadow_transmittance_bias](class_light3d.md) | `0.05` |

## Methods

| [Color](class_color.md) | [get_correlated_color](class_light3d.md)() \|const\| |
| --- | --- |
| [float](class_float.md) | [get_param](class_light3d.md)(param\: [Param](class_light3d.md)) \|const\| |
| \|void\| | [set_param](class_light3d.md)(param\: [Param](class_light3d.md), value\: [float](class_float.md)) |

----

## Enumerations

enum **Param**: [🔗](class_light3d.md)

[Param](class_light3d.md) **PARAM_ENERGY** = `0`

Constant for accessing [light_energy](class_light3d.md).

[Param](class_light3d.md) **PARAM_INDIRECT_ENERGY** = `1`

Constant for accessing [light_indirect_energy](class_light3d.md).

[Param](class_light3d.md) **PARAM_VOLUMETRIC_FOG_ENERGY** = `2`

Constant for accessing [light_volumetric_fog_energy](class_light3d.md).

[Param](class_light3d.md) **PARAM_SPECULAR** = `3`

Constant for accessing [light_specular](class_light3d.md).

[Param](class_light3d.md) **PARAM_RANGE** = `4`

Constant for accessing [OmniLight3D.omni_range](class_omnilight3d.md) or [SpotLight3D.spot_range](class_spotlight3d.md).

[Param](class_light3d.md) **PARAM_SIZE** = `5`

Constant for accessing [light_size](class_light3d.md).

[Param](class_light3d.md) **PARAM_ATTENUATION** = `6`

Constant for accessing [OmniLight3D.omni_attenuation](class_omnilight3d.md) or [SpotLight3D.spot_attenuation](class_spotlight3d.md).

[Param](class_light3d.md) **PARAM_SPOT_ANGLE** = `7`

Constant for accessing [SpotLight3D.spot_angle](class_spotlight3d.md).

[Param](class_light3d.md) **PARAM_SPOT_ATTENUATION** = `8`

Constant for accessing [SpotLight3D.spot_angle_attenuation](class_spotlight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_MAX_DISTANCE** = `9`

Constant for accessing [DirectionalLight3D.directional_shadow_max_distance](class_directionallight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_SPLIT_1_OFFSET** = `10`

Constant for accessing [DirectionalLight3D.directional_shadow_split_1](class_directionallight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_SPLIT_2_OFFSET** = `11`

Constant for accessing [DirectionalLight3D.directional_shadow_split_2](class_directionallight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_SPLIT_3_OFFSET** = `12`

Constant for accessing [DirectionalLight3D.directional_shadow_split_3](class_directionallight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_FADE_START** = `13`

Constant for accessing [DirectionalLight3D.directional_shadow_fade_start](class_directionallight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_NORMAL_BIAS** = `14`

Constant for accessing [shadow_normal_bias](class_light3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_BIAS** = `15`

Constant for accessing [shadow_bias](class_light3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_PANCAKE_SIZE** = `16`

Constant for accessing [DirectionalLight3D.directional_shadow_pancake_size](class_directionallight3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_OPACITY** = `17`

Constant for accessing [shadow_opacity](class_light3d.md).

[Param](class_light3d.md) **PARAM_SHADOW_BLUR** = `18`

Constant for accessing [shadow_blur](class_light3d.md).

[Param](class_light3d.md) **PARAM_TRANSMITTANCE_BIAS** = `19`

Constant for accessing [shadow_transmittance_bias](class_light3d.md).

[Param](class_light3d.md) **PARAM_INTENSITY** = `20`

Constant for accessing [light_intensity_lumens](class_light3d.md) and [light_intensity_lux](class_light3d.md). Only used when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is `true`.

[Param](class_light3d.md) **PARAM_CONTACT_SHADOW_BLUR** = `21`

Constant for accessing [shadow_contact_shadows_blur](class_light3d.md).

[Param](class_light3d.md) **PARAM_MAX** = `22`

Represents the size of the [Param](class_light3d.md) enum.

----

enum **BakeMode**: [🔗](class_light3d.md)

[BakeMode](class_light3d.md) **BAKE_DISABLED** = `0`

Light is ignored when baking. This is the fastest mode, but the light will not be taken into account when baking global illumination. This mode should generally be used for dynamic lights that change quickly, as the effect of global illumination is less noticeable on those lights.

**Note:** Hiding a light does *not* affect baking [LightmapGI](class_lightmapgi.md). Hiding a light will still affect baking [VoxelGI](class_voxelgi.md) and SDFGI (see [Environment.sdfgi_enabled](class_environment.md)).

[BakeMode](class_light3d.md) **BAKE_STATIC** = `1`

Light is taken into account in static baking ([VoxelGI](class_voxelgi.md), [LightmapGI](class_lightmapgi.md), SDFGI ([Environment.sdfgi_enabled](class_environment.md))). The light can be moved around or modified, but its global illumination will not update in real-time.

**Note:** The light is not baked in [LightmapGI](class_lightmapgi.md) if [editor_only](class_light3d.md) is `true`.

**Note:** When using [LightmapGI](class_lightmapgi.md), both the direct and indirect light are baked. Since direct light is baked, the light doesn't display a specular lobe by default on static lightmapped meshes ([LightmapGI.specular_intensity](class_lightmapgi.md) can be enabled to get an approximation). The light will also not be able to cast shadows for dynamic objects onto static objects, although dynamic objects can still receive real-time shadows from other static or dynamic objects. Since real-time light computations are skipped on static lightmapped meshes, this bake mode improves runtime performance compared to [BAKE_DYNAMIC](class_light3d.md) and [BAKE_DISABLED](class_light3d.md).

[BakeMode](class_light3d.md) **BAKE_DYNAMIC** = `2`

Light is taken into account in dynamic baking ([VoxelGI](class_voxelgi.md) and SDFGI ([Environment.sdfgi_enabled](class_environment.md))). The light can be moved around or modified with global illumination updating in real-time. The light's global illumination appearance will be slightly different compared to [BAKE_STATIC](class_light3d.md). This has a greater performance cost compared to [BAKE_STATIC](class_light3d.md). When using SDFGI, the update speed of dynamic lights is affected by [ProjectSettings.rendering/global_illumination/sdfgi/frames_to_update_lights](class_projectsettings.md).

**Note:** When using [LightmapGI](class_lightmapgi.md), the light's indirect light is baked, but direct light and shadows remain real-time. This mode allows performing *subtle* changes to a light's color, energy, and position while still looking fairly correct. For example, you can use this to create flickering static torches that have their indirect light baked.

----

## Property Descriptions

[float](class_float.md) **distance_fade_begin** = `40.0` [🔗](class_light3d.md)

- |void| **set_distance_fade_begin**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_begin**()

The distance from the camera at which the light begins to fade away (in 3D units).

**Note:** Only effective for [OmniLight3D](class_omnilight3d.md) and [SpotLight3D](class_spotlight3d.md).

----

[bool](class_bool.md) **distance_fade_enabled** = `false` [🔗](class_light3d.md)

- |void| **set_enable_distance_fade**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_distance_fade_enabled**()

If `true`, the light will smoothly fade away when far from the active [Camera3D](class_camera3d.md) starting at [distance_fade_begin](class_light3d.md). This acts as a form of level of detail (LOD). The light will fade out over [distance_fade_begin](class_light3d.md) + [distance_fade_length](class_light3d.md), after which it will be culled and not sent to the shader at all. Use this to reduce the number of active lights in a scene and thus improve performance.

**Note:** Only effective for [OmniLight3D](class_omnilight3d.md) and [SpotLight3D](class_spotlight3d.md).

----

[float](class_float.md) **distance_fade_length** = `10.0` [🔗](class_light3d.md)

- |void| **set_distance_fade_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_length**()

Distance over which the light and its shadow fades. The light's energy and shadow's opacity is progressively reduced over this distance and is completely invisible at the end.

**Note:** Only effective for [OmniLight3D](class_omnilight3d.md) and [SpotLight3D](class_spotlight3d.md).

----

[float](class_float.md) **distance_fade_shadow** = `50.0` [🔗](class_light3d.md)

- |void| **set_distance_fade_shadow**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_shadow**()

The distance from the camera at which the light's shadow cuts off (in 3D units). Set this to a value lower than [distance_fade_begin](class_light3d.md) + [distance_fade_length](class_light3d.md) to further improve performance, as shadow rendering is often more expensive than light rendering itself.

**Note:** Only effective for [OmniLight3D](class_omnilight3d.md) and [SpotLight3D](class_spotlight3d.md), and only when [shadow_enabled](class_light3d.md) is `true`.

----

[bool](class_bool.md) **editor_only** = `false` [🔗](class_light3d.md)

- |void| **set_editor_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editor_only**()

If `true`, the light only appears in the editor and will not be visible at runtime. If `true`, the light will never be baked in [LightmapGI](class_lightmapgi.md) regardless of its [light_bake_mode](class_light3d.md).

----

[float](class_float.md) **light_angular_distance** = `0.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

The light's angular size in degrees. Increasing this will make shadows softer at greater distances (also called percentage-closer soft shadows, or PCSS). Only available for [DirectionalLight3D](class_directionallight3d.md)s. For reference, the Sun from the Earth is approximately `0.5`. Increasing this value above `0.0` for lights with shadows enabled will have a noticeable performance cost due to PCSS.

**Note:** [light_angular_distance](class_light3d.md) is not affected by [Node3D.scale](class_node3d.md) (the light's scale or its parent's scale).

**Note:** PCSS for directional lights is only supported in the Forward+ rendering method, not Mobile or Compatibility.

----

[BakeMode](class_light3d.md) **light_bake_mode** = `2` [🔗](class_light3d.md)

- |void| **set_bake_mode**(value\: [BakeMode](class_light3d.md))
- [BakeMode](class_light3d.md) **get_bake_mode**()

The light's bake mode. This will affect the global illumination techniques that have an effect on the light's rendering.

**Note:** Meshes' global illumination mode will also affect the global illumination rendering. See [GeometryInstance3D.gi_mode](class_geometryinstance3d.md).

----

[Color](class_color.md) **light_color** = `Color(1, 1, 1, 1)` [🔗](class_light3d.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The light's color in nonlinear sRGB encoding. An *overbright* color can be used to achieve a result equivalent to increasing the light's [light_energy](class_light3d.md).

----

[int](class_int.md) **light_cull_mask** = `4294967295` [🔗](class_light3d.md)

- |void| **set_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_cull_mask**()

The light will affect objects in the selected layers.

**Note:** The light cull mask is ignored by [VoxelGI](class_voxelgi.md), SDFGI, [LightmapGI](class_lightmapgi.md), and volumetric fog. These will always render lights in a way that ignores the cull mask. See also [VisualInstance3D.layers](class_visualinstance3d.md).

----

[float](class_float.md) **light_energy** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

The light's strength multiplier (this is not a physical unit). For [OmniLight3D](class_omnilight3d.md) and [SpotLight3D](class_spotlight3d.md), changing this value will only change the light color's intensity, not the light's radius.

----

[float](class_float.md) **light_indirect_energy** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Secondary multiplier used with indirect light (light bounces). Used with [VoxelGI](class_voxelgi.md) and SDFGI (see [Environment.sdfgi_enabled](class_environment.md)).

**Note:** This property is ignored if [light_energy](class_light3d.md) is equal to `0.0`, as the light won't be present at all in the GI shader.

----

[float](class_float.md) **light_intensity_lumens** [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Used by positional lights ([OmniLight3D](class_omnilight3d.md) and [SpotLight3D](class_spotlight3d.md)) when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is `true`. Sets the intensity of the light source measured in Lumens. Lumens are a measure of luminous flux, which is the total amount of visible light emitted by a light source per unit of time.

For [SpotLight3D](class_spotlight3d.md)s, we assume that the area outside the visible cone is surrounded by a perfect light absorbing material. Accordingly, the apparent brightness of the cone area does not change as the cone increases and decreases in size.

A typical household lightbulb can range from around 600 lumens to 1,200 lumens, a candle is about 13 lumens, while a streetlight can be approximately 60,000 lumens.

----

[float](class_float.md) **light_intensity_lux** [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Used by [DirectionalLight3D](class_directionallight3d.md)s when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is `true`. Sets the intensity of the light source measured in Lux. Lux is a measure of luminous flux per unit area, it is equal to one lumen per square meter. Lux is the measure of how much light hits a surface at a given time.

On a clear sunny day a surface in direct sunlight may be approximately 100,000 lux, a typical room in a home may be approximately 50 lux, while the moonlit ground may be approximately 0.1 lux.

----

[bool](class_bool.md) **light_negative** = `false` [🔗](class_light3d.md)

- |void| **set_negative**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_negative**()

If `true`, the light's effect is reversed, darkening areas and casting bright shadows.

----

[Texture2D](class_texture2d.md) **light_projector** [🔗](class_light3d.md)

- |void| **set_projector**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_projector**()

[Texture2D](class_texture2d.md) projected by light. [shadow_enabled](class_light3d.md) must be on for the projector to work. Light projectors make the light appear as if it is shining through a colored but transparent object, almost like light shining through stained-glass.

**Note:** Unlike [BaseMaterial3D](class_basematerial3d.md) whose filter mode can be adjusted on a per-material basis, the filter mode for light projector textures is set globally with [ProjectSettings.rendering/textures/light_projectors/filter](class_projectsettings.md).

**Note:** Light projector textures are only supported in the Forward+ and Mobile rendering methods, not Compatibility.

----

[float](class_float.md) **light_size** = `0.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

The simulated size of the light in Godot units, affecting shading and shadows. For [OmniLight3D](class_omnilight3d.md)s and [SpotLight3D](class_spotlight3d.md)s, increasing this value simulates a spherical area light, expanding the size of specular highlights. If shadows are enabled, a penumbra is rendered, making shadows appear blurrier. For [AreaLight3D](class_arealight3d.md)s, only the shadows are affected. Penumbras are simulated with percentage-closer soft shadows, or PCSS, which has a noticeable performance cost for values above `0.0`.

**Note:** [light_size](class_light3d.md) is not affected by [Node3D.scale](class_node3d.md) (the light's scale or its parent's scale).

**Note:** PCSS for positional lights is only supported in the Forward+ and Mobile rendering methods, not Compatibility.

----

[float](class_float.md) **light_specular** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

The intensity of the specular blob in objects affected by the light. At `0`, the light becomes a pure diffuse light. When not baking emission, this can be used to avoid unrealistic reflections when placing lights above an emissive surface.

----

[float](class_float.md) **light_temperature** [🔗](class_light3d.md)

- |void| **set_temperature**(value\: [float](class_float.md))
- [float](class_float.md) **get_temperature**()

Sets the color temperature of the light source, measured in Kelvin. This is used to calculate a correlated color temperature which tints the [light_color](class_light3d.md).

The sun on a cloudy day is approximately 6500 Kelvin, on a clear day it is between 5500 to 6000 Kelvin, and on a clear day at sunrise or sunset it ranges to around 1850 Kelvin.

----

[float](class_float.md) **light_volumetric_fog_energy** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Secondary multiplier multiplied with [light_energy](class_light3d.md) then used with the [Environment](class_environment.md)'s volumetric fog (if enabled). If set to `0.0`, computing volumetric fog will be skipped for this light, which can improve performance for large amounts of lights when volumetric fog is enabled.

**Note:** To prevent short-lived dynamic light effects from poorly interacting with volumetric fog, lights used in those effects should have [light_volumetric_fog_energy](class_light3d.md) set to `0.0` unless [Environment.volumetric_fog_temporal_reprojection_enabled](class_environment.md) is disabled (or unless the reprojection amount is significantly lowered).

----

[float](class_float.md) **shadow_bias** = `0.1` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Used to adjust shadow appearance. Too small a value results in self-shadowing ("shadow acne"), while too large a value causes shadows to separate from casters ("peter-panning"). Adjust as needed.

----

[float](class_float.md) **shadow_blur** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Blurs the edges of the shadow. Can be used to hide pixel artifacts in low-resolution shadow maps. A high value can impact performance, make shadows appear grainy and can cause other unwanted artifacts. Try to keep as near default as possible.

----

[int](class_int.md) **shadow_caster_mask** = `4294967295` [🔗](class_light3d.md)

- |void| **set_shadow_caster_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_shadow_caster_mask**()

The light will only cast shadows using objects in the selected layers.

----

[bool](class_bool.md) **shadow_contact_shadows_allow** = `true` [🔗](class_light3d.md)

- |void| **set_allow_contact_shadows**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_contact_shadows**()

Enables screen-space contact shadows for this light. Only used when [ProjectSettings.rendering/lights_and_shadows/contact_shadow/enabled](class_projectsettings.md) is enabled.

----

[float](class_float.md) **shadow_contact_shadows_blur** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Blurs the edges of the contact shadow. `0.0` produces sharp shadows; higher values increase the noise magnitude. Only used when [shadow_contact_shadows_allow](class_light3d.md) is enabled.

----

[bool](class_bool.md) **shadow_enabled** = `false` [🔗](class_light3d.md)

- |void| **set_shadow**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_shadow**()

If `true`, the light will cast real-time shadows. This has a significant performance cost. Only enable shadow rendering when it makes a noticeable difference in the scene's appearance, and consider using [distance_fade_enabled](class_light3d.md) to hide the light when far away from the [Camera3D](class_camera3d.md).

----

[float](class_float.md) **shadow_normal_bias** = `2.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

Offsets the lookup into the shadow map by the object's normal. This can be used to reduce self-shadowing artifacts without using [shadow_bias](class_light3d.md). In practice, this value should be tweaked along with [shadow_bias](class_light3d.md) to reduce artifacts as much as possible.

----

[float](class_float.md) **shadow_opacity** = `1.0` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

The opacity to use when rendering the light's shadow map. Values lower than `1.0` make the light appear through shadows. This can be used to fake global illumination at a low performance cost.

----

[bool](class_bool.md) **shadow_reverse_cull_face** = `false` [🔗](class_light3d.md)

- |void| **set_shadow_reverse_cull_face**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_shadow_reverse_cull_face**()

If `true`, reverses the backface culling of the mesh. This can be useful when you have a flat mesh that has a light behind it. If you need to cast a shadow on both sides of the mesh, set the mesh to use double-sided shadows with [GeometryInstance3D.SHADOW_CASTING_SETTING_DOUBLE_SIDED](class_geometryinstance3d.md).

----

[float](class_float.md) **shadow_transmittance_bias** = `0.05` [🔗](class_light3d.md)

- |void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md))
- [float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const|

contribute

There is currently no description for this property. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

[Color](class_color.md) **get_correlated_color**() |const| [🔗](class_light3d.md)

Returns the [Color](class_color.md) of an idealized blackbody at the given [light_temperature](class_light3d.md). This value is calculated internally based on the [light_temperature](class_light3d.md). This [Color](class_color.md) is multiplied by [light_color](class_light3d.md) before being sent to the [RenderingServer](class_renderingserver.md).

----

[float](class_float.md) **get_param**(param\: [Param](class_light3d.md)) |const| [🔗](class_light3d.md)

Returns the value of the specified [Param](class_light3d.md) parameter.

----

|void| **set_param**(param\: [Param](class_light3d.md), value\: [float](class_float.md)) [🔗](class_light3d.md)

Sets the value of the specified [Param](class_light3d.md) parameter.
