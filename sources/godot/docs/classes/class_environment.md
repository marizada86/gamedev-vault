---
title: "Environment"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_environment.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_environment.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_environment.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8091e4b1fad8d0803f1cfdc310e421f40238774bfadb7223ed744ebdd21854d8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Environment

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Resource for environment nodes (like [WorldEnvironment](class_worldenvironment.md)) that define multiple rendering options.

## Description

Resource for environment nodes (like [WorldEnvironment](class_worldenvironment.md)) that define multiple environment operations (such as background [Sky](class_sky.md) or [Color](class_color.md), ambient light, fog, depth-of-field...). These parameters affect the final render of the scene. The order of these operations is:

- Depth of Field Blur

- Auto Exposure

- Glow

- Tonemap

- Adjustments

## Tutorials

- [Environment and post-processing](../tutorials/3d/environment_and_post_processing.md)

- [High dynamic range lighting](../tutorials/3d/high_dynamic_range.md)

- [3D Material Testers Demo](https://store.godotengine.org/asset/godot-foundation/material-testers-demo/)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

## Properties

| [float](class_float.md) | [adjustment_brightness](class_environment.md) | `1.0` |
| --- | --- | --- |
| [Texture](class_texture.md) | [adjustment_color_correction](class_environment.md) |  |
| [float](class_float.md) | [adjustment_contrast](class_environment.md) | `1.0` |
| [bool](class_bool.md) | [adjustment_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [adjustment_saturation](class_environment.md) | `1.0` |
| [Color](class_color.md) | [ambient_light_color](class_environment.md) | `Color(0, 0, 0, 1)` |
| [float](class_float.md) | [ambient_light_energy](class_environment.md) | `1.0` |
| [float](class_float.md) | [ambient_light_sky_contribution](class_environment.md) | `1.0` |
| [AmbientSource](class_environment.md) | [ambient_light_source](class_environment.md) | `0` |
| [int](class_int.md) | [background_camera_feed_id](class_environment.md) | `1` |
| [int](class_int.md) | [background_canvas_max_layer](class_environment.md) | `0` |
| [Color](class_color.md) | [background_color](class_environment.md) | `Color(0, 0, 0, 1)` |
| [float](class_float.md) | [background_energy_multiplier](class_environment.md) | `1.0` |
| [float](class_float.md) | [background_intensity](class_environment.md) | `30000.0` |
| [BGMode](class_environment.md) | [background_mode](class_environment.md) | `0` |
| [float](class_float.md) | [fog_aerial_perspective](class_environment.md) | `0.0` |
| [float](class_float.md) | [fog_density](class_environment.md) | `0.01` |
| [float](class_float.md) | [fog_depth_begin](class_environment.md) | `10.0` |
| [float](class_float.md) | [fog_depth_curve](class_environment.md) | `1.0` |
| [float](class_float.md) | [fog_depth_end](class_environment.md) | `100.0` |
| [bool](class_bool.md) | [fog_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [fog_height](class_environment.md) | `0.0` |
| [float](class_float.md) | [fog_height_density](class_environment.md) | `0.0` |
| [Color](class_color.md) | [fog_light_color](class_environment.md) | `Color(0.518, 0.553, 0.608, 1)` |
| [float](class_float.md) | [fog_light_energy](class_environment.md) | `1.0` |
| [FogMode](class_environment.md) | [fog_mode](class_environment.md) | `0` |
| [float](class_float.md) | [fog_sky_affect](class_environment.md) | `1.0` |
| [float](class_float.md) | [fog_sun_scatter](class_environment.md) | `0.0` |
| [GlowBlendMode](class_environment.md) | [glow_blend_mode](class_environment.md) | `1` |
| [float](class_float.md) | [glow_bloom](class_environment.md) | `0.0` |
| [bool](class_bool.md) | [glow_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [glow_hdr_luminance_cap](class_environment.md) | `12.0` |
| [float](class_float.md) | [glow_hdr_scale](class_environment.md) | `2.0` |
| [float](class_float.md) | [glow_hdr_threshold](class_environment.md) | `1.0` |
| [float](class_float.md) | [glow_intensity](class_environment.md) | `0.3` |
| [float](class_float.md) | [glow_levels/1](class_environment.md) | `0.0` |
| [float](class_float.md) | [glow_levels/2](class_environment.md) | `0.8` |
| [float](class_float.md) | [glow_levels/3](class_environment.md) | `0.4` |
| [float](class_float.md) | [glow_levels/4](class_environment.md) | `0.1` |
| [float](class_float.md) | [glow_levels/5](class_environment.md) | `0.0` |
| [float](class_float.md) | [glow_levels/6](class_environment.md) | `0.0` |
| [float](class_float.md) | [glow_levels/7](class_environment.md) | `0.0` |
| [Texture](class_texture.md) | [glow_map](class_environment.md) |  |
| [float](class_float.md) | [glow_map_strength](class_environment.md) | `0.8` |
| [float](class_float.md) | [glow_mix](class_environment.md) | `0.05` |
| [bool](class_bool.md) | [glow_normalized](class_environment.md) | `false` |
| [float](class_float.md) | [glow_strength](class_environment.md) | `1.0` |
| [ReflectionSource](class_environment.md) | [reflected_light_source](class_environment.md) | `0` |
| [float](class_float.md) | [sdfgi_bounce_feedback](class_environment.md) | `0.5` |
| [float](class_float.md) | [sdfgi_cascade0_distance](class_environment.md) | `12.8` |
| [int](class_int.md) | [sdfgi_cascades](class_environment.md) | `4` |
| [bool](class_bool.md) | [sdfgi_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [sdfgi_energy](class_environment.md) | `1.0` |
| [float](class_float.md) | [sdfgi_max_distance](class_environment.md) | `204.8` |
| [float](class_float.md) | [sdfgi_min_cell_size](class_environment.md) | `0.2` |
| [float](class_float.md) | [sdfgi_normal_bias](class_environment.md) | `1.1` |
| [float](class_float.md) | [sdfgi_probe_bias](class_environment.md) | `1.1` |
| [bool](class_bool.md) | [sdfgi_read_sky_light](class_environment.md) | `true` |
| [bool](class_bool.md) | [sdfgi_use_occlusion](class_environment.md) | `false` |
| [SDFGIYScale](class_environment.md) | [sdfgi_y_scale](class_environment.md) | `1` |
| [Sky](class_sky.md) | [sky](class_environment.md) |  |
| [float](class_float.md) | [sky_custom_fov](class_environment.md) | `0.0` |
| [Vector3](class_vector3.md) | [sky_rotation](class_environment.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [ssao_ao_channel_affect](class_environment.md) | `0.0` |
| [float](class_float.md) | [ssao_detail](class_environment.md) | `0.5` |
| [bool](class_bool.md) | [ssao_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [ssao_horizon](class_environment.md) | `0.06` |
| [float](class_float.md) | [ssao_intensity](class_environment.md) | `2.0` |
| [float](class_float.md) | [ssao_light_affect](class_environment.md) | `0.0` |
| [float](class_float.md) | [ssao_power](class_environment.md) | `1.5` |
| [float](class_float.md) | [ssao_radius](class_environment.md) | `1.0` |
| [float](class_float.md) | [ssao_sharpness](class_environment.md) | `0.98` |
| [bool](class_bool.md) | [ssil_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [ssil_intensity](class_environment.md) | `1.0` |
| [float](class_float.md) | [ssil_normal_rejection](class_environment.md) | `1.0` |
| [float](class_float.md) | [ssil_radius](class_environment.md) | `5.0` |
| [float](class_float.md) | [ssil_sharpness](class_environment.md) | `0.98` |
| [float](class_float.md) | [ssr_depth_tolerance](class_environment.md) | `0.5` |
| [bool](class_bool.md) | [ssr_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [ssr_fade_in](class_environment.md) | `0.15` |
| [float](class_float.md) | [ssr_fade_out](class_environment.md) | `2.0` |
| [int](class_int.md) | [ssr_max_steps](class_environment.md) | `64` |
| [float](class_float.md) | [tonemap_agx_contrast](class_environment.md) | `1.25` |
| [float](class_float.md) | [tonemap_agx_white](class_environment.md) | `16.29` |
| [float](class_float.md) | [tonemap_exposure](class_environment.md) | `1.0` |
| [ToneMapper](class_environment.md) | [tonemap_mode](class_environment.md) | `0` |
| [float](class_float.md) | [tonemap_white](class_environment.md) | `1.0` |
| [Color](class_color.md) | [volumetric_fog_albedo](class_environment.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [volumetric_fog_ambient_inject](class_environment.md) | `0.0` |
| [float](class_float.md) | [volumetric_fog_anisotropy](class_environment.md) | `0.2` |
| [float](class_float.md) | [volumetric_fog_density](class_environment.md) | `0.05` |
| [float](class_float.md) | [volumetric_fog_detail_spread](class_environment.md) | `2.0` |
| [Color](class_color.md) | [volumetric_fog_emission](class_environment.md) | `Color(0, 0, 0, 1)` |
| [float](class_float.md) | [volumetric_fog_emission_energy](class_environment.md) | `1.0` |
| [bool](class_bool.md) | [volumetric_fog_enabled](class_environment.md) | `false` |
| [float](class_float.md) | [volumetric_fog_gi_inject](class_environment.md) | `1.0` |
| [float](class_float.md) | [volumetric_fog_length](class_environment.md) | `64.0` |
| [float](class_float.md) | [volumetric_fog_sky_affect](class_environment.md) | `1.0` |
| [float](class_float.md) | [volumetric_fog_temporal_reprojection_amount](class_environment.md) | `0.9` |
| [bool](class_bool.md) | [volumetric_fog_temporal_reprojection_enabled](class_environment.md) | `true` |

## Methods

| [float](class_float.md) | [get_glow_level](class_environment.md)(idx\: [int](class_int.md)) \|const\| |
| --- | --- |
| \|void\| | [set_glow_level](class_environment.md)(idx\: [int](class_int.md), intensity\: [float](class_float.md)) |

----

## Enumerations

enum **BGMode**: [🔗](class_environment.md)

[BGMode](class_environment.md) **BG_CLEAR_COLOR** = `0`

Clears the background using the clear color defined in [ProjectSettings.rendering/environment/defaults/default_clear_color](class_projectsettings.md).

[BGMode](class_environment.md) **BG_COLOR** = `1`

Clears the background using a custom clear color.

[BGMode](class_environment.md) **BG_SKY** = `2`

Displays a user-defined sky in the background.

[BGMode](class_environment.md) **BG_CANVAS** = `3`

Displays a [CanvasLayer](class_canvaslayer.md) in the background.

[BGMode](class_environment.md) **BG_KEEP** = `4`

Keeps on screen every pixel drawn in the background. This is the fastest background mode, but it can only be safely used in fully-interior scenes (no visible sky or sky reflections). If enabled in a scene where the background is visible, "ghost trail" artifacts will be visible when moving the camera.

[BGMode](class_environment.md) **BG_CAMERA_FEED** = `5`

Displays a camera feed in the background.

[BGMode](class_environment.md) **BG_MAX** = `6`

Represents the size of the [BGMode](class_environment.md) enum.

----

enum **AmbientSource**: [🔗](class_environment.md)

[AmbientSource](class_environment.md) **AMBIENT_SOURCE_BG** = `0`

Gather ambient light from whichever source is specified as the background.

[AmbientSource](class_environment.md) **AMBIENT_SOURCE_DISABLED** = `1`

Disable ambient light. This provides a slight performance boost over [AMBIENT_SOURCE_SKY](class_environment.md).

[AmbientSource](class_environment.md) **AMBIENT_SOURCE_COLOR** = `2`

Specify a specific [Color](class_color.md) for ambient light. This provides a slight performance boost over [AMBIENT_SOURCE_SKY](class_environment.md).

[AmbientSource](class_environment.md) **AMBIENT_SOURCE_SKY** = `3`

Gather ambient light from the [Sky](class_sky.md) regardless of what the background is.

----

enum **ReflectionSource**: [🔗](class_environment.md)

[ReflectionSource](class_environment.md) **REFLECTION_SOURCE_BG** = `0`

Use the background for reflections.

[ReflectionSource](class_environment.md) **REFLECTION_SOURCE_DISABLED** = `1`

Disable reflections. This provides a slight performance boost over other options.

[ReflectionSource](class_environment.md) **REFLECTION_SOURCE_SKY** = `2`

Use the [Sky](class_sky.md) for reflections regardless of what the background is.

----

enum **ToneMapper**: [🔗](class_environment.md)

[ToneMapper](class_environment.md) **TONE_MAPPER_LINEAR** = `0`

Does not modify color data, resulting in a linear tonemapping curve which unnaturally clips bright values, causing bright lighting to look blown out. The simplest and fastest tonemapper.

[ToneMapper](class_environment.md) **TONE_MAPPER_REINHARDT** = `1`

A simple tonemapping curve that rolls off bright values to prevent clipping. This results in an image that can appear dull and low contrast. Slower than [TONE_MAPPER_LINEAR](class_environment.md).

**Note:** When [tonemap_white](class_environment.md) is left at the default value of `1.0`, [TONE_MAPPER_REINHARDT](class_environment.md) produces an identical image to [TONE_MAPPER_LINEAR](class_environment.md).

[ToneMapper](class_environment.md) **TONE_MAPPER_FILMIC** = `2`

Uses a film-like tonemapping curve to prevent clipping of bright values and provide better contrast than [TONE_MAPPER_REINHARDT](class_environment.md). Slightly slower than [TONE_MAPPER_REINHARDT](class_environment.md).

**Note:** This tonemapper does not support HDR output because it produces output in the SDR range. It is recommended to use a different tonemapper when rendering to an HDR screen.

[ToneMapper](class_environment.md) **TONE_MAPPER_ACES** = `3`

Uses a high-contrast film-like tonemapping curve and desaturates bright values for a more realistic appearance. Slightly slower than [TONE_MAPPER_FILMIC](class_environment.md).

**Note:** This tonemapping operator is called "ACES Fitted" in Godot 3.x.

**Note:** This tonemapper does not support HDR output because it produces output in the SDR range. It is recommended to use a different tonemapper when rendering to an HDR screen.

[ToneMapper](class_environment.md) **TONE_MAPPER_AGX** = `4`

Uses an adjustable film-like tonemapping curve and desaturates bright values for a more realistic appearance. Better than other tonemappers at maintaining the hue of colors as they become brighter. The slowest tonemapping option.

----

enum **GlowBlendMode**: [🔗](class_environment.md)

[GlowBlendMode](class_environment.md) **GLOW_BLEND_MODE_ADDITIVE** = `0`

Adds the glow effect to the scene.

[GlowBlendMode](class_environment.md) **GLOW_BLEND_MODE_SCREEN** = `1`

Adds the glow effect to the scene after modifying the glow influence based on the scene value; dark values will be highly influenced by glow and bright values will not be influenced by glow. This approach avoids bright values becoming overly bright from the glow effect. [tonemap_white](class_environment.md) is used to determine the maximum scene value where the glow should have no influence. When [tonemap_mode](class_environment.md) is set to [TONE_MAPPER_LINEAR](class_environment.md) and [Viewport.use_hdr_2d](class_viewport.md) is `true`, the parent window's [Window.get_output_max_linear_value()](class_window.md) will be used as the maximum scene value.

[GlowBlendMode](class_environment.md) **GLOW_BLEND_MODE_SOFTLIGHT** = `2`

Adds the glow effect to the tonemapped image after modifying the glow influence based on the image value; dark values and bright values will not be influenced by glow and mid-range values will be highly influenced by glow. This approach avoids bright values becoming overly bright from the glow effect. The glow will have the largest influence on image values of `0.25` and will have no influence when applied to image values greater than `1.0`.

**Note:** This blend mode does not support HDR output because expects a maximum output value of `1.0`. It is recommended to use a different blend mode when rendering to an HDR screen.

[GlowBlendMode](class_environment.md) **GLOW_BLEND_MODE_REPLACE** = `3`

Replaces all pixels' color by the glow effect. This can be used to simulate a full-screen blur effect by tweaking the glow parameters to match the original image's brightness or to preview glow configuration in the editor.

[GlowBlendMode](class_environment.md) **GLOW_BLEND_MODE_MIX** = `4`

Mixes the glow image with the scene image. Best used with [glow_bloom](class_environment.md) to avoid darkening the scene.

----

enum **FogMode**: [🔗](class_environment.md)

[FogMode](class_environment.md) **FOG_MODE_EXPONENTIAL** = `0`

Use a physically-based fog model defined primarily by fog density.

[FogMode](class_environment.md) **FOG_MODE_DEPTH** = `1`

Use a simple fog model defined by start and end positions and a custom curve. While not physically accurate, this model can be useful when you need more artistic control.

----

enum **SDFGIYScale**: [🔗](class_environment.md)

[SDFGIYScale](class_environment.md) **SDFGI_Y_SCALE_50_PERCENT** = `0`

Use 50% scale for SDFGI on the Y (vertical) axis. SDFGI cells will be twice as short as they are wide. This allows providing increased GI detail and reduced light leaking with thin floors and ceilings. This is usually the best choice for scenes that don't feature much verticality.

[SDFGIYScale](class_environment.md) **SDFGI_Y_SCALE_75_PERCENT** = `1`

Use 75% scale for SDFGI on the Y (vertical) axis. This is a balance between the 50% and 100% SDFGI Y scales.

[SDFGIYScale](class_environment.md) **SDFGI_Y_SCALE_100_PERCENT** = `2`

Use 100% scale for SDFGI on the Y (vertical) axis. SDFGI cells will be as tall as they are wide. This is usually the best choice for highly vertical scenes. The downside is that light leaking may become more noticeable with thin floors and ceilings.

----

## Property Descriptions

[float](class_float.md) **adjustment_brightness** = `1.0` [🔗](class_environment.md)

- |void| **set_adjustment_brightness**(value\: [float](class_float.md))
- [float](class_float.md) **get_adjustment_brightness**()

Applies a simple brightness adjustment to the rendered image after tonemaping. To adjust scene brightness use [tonemap_exposure](class_environment.md) instead, which is applied before tonemapping and thus less prone to issues with bright colors. Effective only if [adjustment_enabled](class_environment.md) is `true`.

----

[Texture](class_texture.md) **adjustment_color_correction** [🔗](class_environment.md)

- |void| **set_adjustment_color_correction**(value\: [Texture](class_texture.md))
- [Texture](class_texture.md) **get_adjustment_color_correction**()

The [Texture2D](class_texture2d.md) or [Texture3D](class_texture3d.md) lookup table (LUT) to use for the built-in post-process color grading. Can use a [GradientTexture1D](class_gradienttexture1d.md) for a 1-dimensional LUT, or a [Texture3D](class_texture3d.md) for a more complex LUT. Effective only if [adjustment_enabled](class_environment.md) is `true`.

**Note:** Color correction does not currently support HDR output due to only supporting values in the SDR (0.0 to 1.0) range.

----

[float](class_float.md) **adjustment_contrast** = `1.0` [🔗](class_environment.md)

- |void| **set_adjustment_contrast**(value\: [float](class_float.md))
- [float](class_float.md) **get_adjustment_contrast**()

Increasing [adjustment_contrast](class_environment.md) will make dark values darker and bright values brighter. This simple adjustment is applied to the rendered image after tonemaping. When set to a value greater than `1.0`, [adjustment_contrast](class_environment.md) is prone to clipping colors that become too bright or too dark. Effective only if [adjustment_enabled](class_environment.md) is `true`.

----

[bool](class_bool.md) **adjustment_enabled** = `false` [🔗](class_environment.md)

- |void| **set_adjustment_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_adjustment_enabled**()

If `true`, enables the `adjustment_*` properties provided by this resource. If `false`, modifications to the `adjustment_*` properties will have no effect on the rendered scene.

----

[float](class_float.md) **adjustment_saturation** = `1.0` [🔗](class_environment.md)

- |void| **set_adjustment_saturation**(value\: [float](class_float.md))
- [float](class_float.md) **get_adjustment_saturation**()

Applies a simple saturation adjustment to the rendered image after tonemaping. When [adjustment_saturation](class_environment.md) is set to `0.0`, the rendered image will be fully converted to a grayscale image. Effective only if [adjustment_enabled](class_environment.md) is `true`.

----

[Color](class_color.md) **ambient_light_color** = `Color(0, 0, 0, 1)` [🔗](class_environment.md)

- |void| **set_ambient_light_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_ambient_light_color**()

The ambient light's [Color](class_color.md). Only effective if [ambient_light_sky_contribution](class_environment.md) is lower than `1.0` (exclusive).

----

[float](class_float.md) **ambient_light_energy** = `1.0` [🔗](class_environment.md)

- |void| **set_ambient_light_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_ambient_light_energy**()

The ambient light's energy. The higher the value, the stronger the light. Only effective if [ambient_light_sky_contribution](class_environment.md) is lower than `1.0` (exclusive).

----

[float](class_float.md) **ambient_light_sky_contribution** = `1.0` [🔗](class_environment.md)

- |void| **set_ambient_light_sky_contribution**(value\: [float](class_float.md))
- [float](class_float.md) **get_ambient_light_sky_contribution**()

Defines the amount of light that the sky brings on the scene. A value of `0.0` means that the sky's light emission has no effect on the scene illumination, thus all ambient illumination is provided by the ambient light. On the contrary, a value of `1.0` means that *all* the light that affects the scene is provided by the sky, thus the ambient light parameter has no effect on the scene.

**Note:** [ambient_light_sky_contribution](class_environment.md) is internally clamped between `0.0` and `1.0` (inclusive).

----

[AmbientSource](class_environment.md) **ambient_light_source** = `0` [🔗](class_environment.md)

- |void| **set_ambient_source**(value\: [AmbientSource](class_environment.md))
- [AmbientSource](class_environment.md) **get_ambient_source**()

The ambient light source to use for rendering materials and global illumination.

----

[int](class_int.md) **background_camera_feed_id** = `1` [🔗](class_environment.md)

- |void| **set_camera_feed_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_camera_feed_id**()

The ID of the camera feed to show in the background.

----

[int](class_int.md) **background_canvas_max_layer** = `0` [🔗](class_environment.md)

- |void| **set_canvas_max_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_canvas_max_layer**()

The maximum layer ID to display. Only effective when using the [BG_CANVAS](class_environment.md) background mode.

----

[Color](class_color.md) **background_color** = `Color(0, 0, 0, 1)` [🔗](class_environment.md)

- |void| **set_bg_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_bg_color**()

The [Color](class_color.md) displayed for clear areas of the scene. Only effective when using the [BG_COLOR](class_environment.md) background mode.

----

[float](class_float.md) **background_energy_multiplier** = `1.0` [🔗](class_environment.md)

- |void| **set_bg_energy_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_bg_energy_multiplier**()

Multiplier for background energy. Increase to make background brighter, decrease to make background dimmer.

----

[float](class_float.md) **background_intensity** = `30000.0` [🔗](class_environment.md)

- |void| **set_bg_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_bg_intensity**()

Luminance of background measured in nits (candela per square meter). Only used when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is enabled. The default value is roughly equivalent to the sky at midday.

----

[BGMode](class_environment.md) **background_mode** = `0` [🔗](class_environment.md)

- |void| **set_background**(value\: [BGMode](class_environment.md))
- [BGMode](class_environment.md) **get_background**()

The background mode.

----

[float](class_float.md) **fog_aerial_perspective** = `0.0` [🔗](class_environment.md)

- |void| **set_fog_aerial_perspective**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_aerial_perspective**()

If set above `0.0` (exclusive), blends between the fog's color and the color of the background [Sky](class_sky.md), as read from the radiance cubemap. This has a small performance cost when set above `0.0`. Must have [background_mode](class_environment.md) set to [BG_SKY](class_environment.md).

This is useful to simulate [aerial perspective](https://en.wikipedia.org/wiki/Aerial_perspective) in large scenes with low density fog. However, it is not very useful for high-density fog, as the sky will shine through. When set to `1.0`, the fog color comes completely from the [Sky](class_sky.md). If set to `0.0`, aerial perspective is disabled.

Notice that this does not sample the [Sky](class_sky.md) directly, but rather the radiance cubemap. The cubemap is sampled at a mipmap level depending on the depth of the rendered pixel; the farther away, the higher the resolution of the sampled mipmap. This results in the actual color being a blurred version of the sky, with more blur closer to the camera. The highest mipmap resolution is used at a depth of [Camera3D.far](class_camera3d.md).

----

[float](class_float.md) **fog_density** = `0.01` [🔗](class_environment.md)

- |void| **set_fog_density**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_density**()

The fog density to be used. This is demonstrated in different ways depending on the [fog_mode](class_environment.md) mode chosen:

**Exponential Fog Mode:** Higher values result in denser fog. The fog rendering is exponential like in real life.

**Depth Fog mode:** The maximum intensity of the deep fog, effect will appear in the distance (relative to the camera). At `1.0` the fog will fully obscure the scene, at `0.0` the fog will not be visible.

----

[float](class_float.md) **fog_depth_begin** = `10.0` [🔗](class_environment.md)

- |void| **set_fog_depth_begin**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_depth_begin**()

The fog's depth starting distance from the camera. Only available when [fog_mode](class_environment.md) is set to [FOG_MODE_DEPTH](class_environment.md).

----

[float](class_float.md) **fog_depth_curve** = `1.0` [🔗](class_environment.md)

- |void| **set_fog_depth_curve**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_depth_curve**()

The fog depth's intensity curve. A number of presets are available in the Inspector by right-clicking the curve. Only available when [fog_mode](class_environment.md) is set to [FOG_MODE_DEPTH](class_environment.md).

----

[float](class_float.md) **fog_depth_end** = `100.0` [🔗](class_environment.md)

- |void| **set_fog_depth_end**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_depth_end**()

The fog's depth end distance from the camera. If this value is set to `0`, it will be equal to the current camera's [Camera3D.far](class_camera3d.md) value. Only available when [fog_mode](class_environment.md) is set to [FOG_MODE_DEPTH](class_environment.md).

----

[bool](class_bool.md) **fog_enabled** = `false` [🔗](class_environment.md)

- |void| **set_fog_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_fog_enabled**()

If `true`, fog effects are enabled.

----

[float](class_float.md) **fog_height** = `0.0` [🔗](class_environment.md)

- |void| **set_fog_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_height**()

The height at which the height fog effect begins.

----

[float](class_float.md) **fog_height_density** = `0.0` [🔗](class_environment.md)

- |void| **set_fog_height_density**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_height_density**()

The density used to increase fog as height decreases. To make fog increase as height increases, use a negative value.

----

[Color](class_color.md) **fog_light_color** = `Color(0.518, 0.553, 0.608, 1)` [🔗](class_environment.md)

- |void| **set_fog_light_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_fog_light_color**()

The fog's color.

----

[float](class_float.md) **fog_light_energy** = `1.0` [🔗](class_environment.md)

- |void| **set_fog_light_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_light_energy**()

The fog's brightness. Higher values result in brighter fog.

----

[FogMode](class_environment.md) **fog_mode** = `0` [🔗](class_environment.md)

- |void| **set_fog_mode**(value\: [FogMode](class_environment.md))
- [FogMode](class_environment.md) **get_fog_mode**()

The fog mode.

----

[float](class_float.md) **fog_sky_affect** = `1.0` [🔗](class_environment.md)

- |void| **set_fog_sky_affect**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_sky_affect**()

The factor to use when affecting the sky with non-volumetric fog. `1.0` means that fog can fully obscure the sky. Lower values reduce the impact of fog on sky rendering, with `0.0` not affecting sky rendering at all.

**Note:** [fog_sky_affect](class_environment.md) has no visual effect if [fog_aerial_perspective](class_environment.md) is `1.0`.

----

[float](class_float.md) **fog_sun_scatter** = `0.0` [🔗](class_environment.md)

- |void| **set_fog_sun_scatter**(value\: [float](class_float.md))
- [float](class_float.md) **get_fog_sun_scatter**()

If set above `0.0`, renders the scene's directional light(s) in the fog color depending on the view angle. This can be used to give the impression that the sun is "piercing" through the fog.

----

[GlowBlendMode](class_environment.md) **glow_blend_mode** = `1` [🔗](class_environment.md)

- |void| **set_glow_blend_mode**(value\: [GlowBlendMode](class_environment.md))
- [GlowBlendMode](class_environment.md) **get_glow_blend_mode**()

The glow blending mode.

**Note:** The Compatibility renderer always uses [GLOW_BLEND_MODE_SCREEN](class_environment.md) and [glow_blend_mode](class_environment.md) will have no effect.

----

[float](class_float.md) **glow_bloom** = `0.0` [🔗](class_environment.md)

- |void| **set_glow_bloom**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_bloom**()

The bloom's intensity. If set to a value higher than `0`, this will make glow visible in areas darker than the [glow_hdr_threshold](class_environment.md).

----

[bool](class_bool.md) **glow_enabled** = `false` [🔗](class_environment.md)

- |void| **set_glow_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_glow_enabled**()

If `true`, the glow effect is enabled. This simulates real world atmosphere and eye/camera behavior by causing bright pixels to bleed onto surrounding pixels.

**Note:** When using the Mobile rendering method, glow looks different due to the lower dynamic range available in the Mobile rendering method.

**Note:** When using the Compatibility rendering method, glow uses a different implementation with some properties being unavailable and hidden from the inspector: `glow_levels/*`, [glow_normalized](class_environment.md), [glow_strength](class_environment.md), [glow_blend_mode](class_environment.md), [glow_mix](class_environment.md), [glow_map](class_environment.md), and [glow_map_strength](class_environment.md). This implementation is optimized to run on low-end devices and is less flexible as a result.

----

[float](class_float.md) **glow_hdr_luminance_cap** = `12.0` [🔗](class_environment.md)

- |void| **set_glow_hdr_luminance_cap**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_hdr_luminance_cap**()

The higher threshold of the HDR glow. Areas brighter than this threshold will be clamped for the purposes of the glow effect.

----

[float](class_float.md) **glow_hdr_scale** = `2.0` [🔗](class_environment.md)

- |void| **set_glow_hdr_bleed_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_hdr_bleed_scale**()

Smooths the transition between values that are below and above [glow_hdr_threshold](class_environment.md) by reducing the amount of glow generated by values that are close to [glow_hdr_threshold](class_environment.md). Values above `glow_hdr_threshold + glow_hdr_scale` will not have glow reduced in this way.

----

[float](class_float.md) **glow_hdr_threshold** = `1.0` [🔗](class_environment.md)

- |void| **set_glow_hdr_bleed_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_hdr_bleed_threshold**()

The lower threshold of the HDR glow. When using the Mobile rendering method (which only supports a lower dynamic range up to `2.0`), this may need to be below `1.0` for glow to be visible. A value of `0.9` works well in this case. This value also needs to be decreased below `1.0` when using glow in 2D, as 2D rendering is performed in SDR.

----

[float](class_float.md) **glow_intensity** = `0.3` [🔗](class_environment.md)

- |void| **set_glow_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_intensity**()

The overall brightness multiplier that is applied to the glow effect just before it is blended with the scene. When using the Mobile rendering method (which only supports a lower dynamic range up to `2.0`), this should be increased to `1.5` to compensate.

----

[float](class_float.md) **glow_levels/1** = `0.0` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 1st level of glow. This is the most "local" level (least blurry).

**Note:** [glow_levels/1](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_levels/2** = `0.8` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 2nd level of glow.

**Note:** [glow_levels/2](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_levels/3** = `0.4` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 3rd level of glow.

**Note:** [glow_levels/3](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_levels/4** = `0.1` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 4th level of glow.

**Note:** [glow_levels/4](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_levels/5** = `0.0` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 5th level of glow.

**Note:** [glow_levels/5](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_levels/6** = `0.0` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 6th level of glow.

**Note:** [glow_levels/6](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_levels/7** = `0.0` [🔗](class_environment.md)

- |void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md))
- [float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const|

The intensity of the 7th level of glow. This is the most "global" level (blurriest).

**Note:** [glow_levels/7](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[Texture](class_texture.md) **glow_map** [🔗](class_environment.md)

- |void| **set_glow_map**(value\: [Texture](class_texture.md))
- [Texture](class_texture.md) **get_glow_map**()

The texture that should be used as a glow map to *multiply* the resulting glow color according to [glow_map_strength](class_environment.md). This can be used to create a "lens dirt" effect. The texture's RGB color channels are used for modulation, but the alpha channel is ignored.

**Note:** The texture will be stretched to fit the screen. Therefore, it's recommended to use a texture with an aspect ratio that matches your project's base aspect ratio (typically 16:9).

**Note:** [glow_map](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_map_strength** = `0.8` [🔗](class_environment.md)

- |void| **set_glow_map_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_map_strength**()

How strong of an influence the [glow_map](class_environment.md) should have on the overall glow effect. A strength of `0.0` means the glow map has no influence, while a strength of `1.0` means the glow map has full influence.

**Note:** If the glow map has black areas, a value of `1.0` can also turn off the glow effect entirely in specific areas of the screen.

**Note:** [glow_map_strength](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_mix** = `0.05` [🔗](class_environment.md)

- |void| **set_glow_mix**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_mix**()

When using the [GLOW_BLEND_MODE_MIX](class_environment.md) [glow_blend_mode](class_environment.md), this controls how much the source image is blended with the glow layer. A value of `0.0` makes the glow rendering invisible, while a value of `1.0` is equivalent to [GLOW_BLEND_MODE_REPLACE](class_environment.md).

**Note:** [glow_mix](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[bool](class_bool.md) **glow_normalized** = `false` [🔗](class_environment.md)

- |void| **set_glow_normalized**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_glow_normalized**()

If `true`, glow levels will be normalized so that summed together their intensities equal `1.0`.

**Note:** [glow_normalized](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[float](class_float.md) **glow_strength** = `1.0` [🔗](class_environment.md)

- |void| **set_glow_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_glow_strength**()

The strength that is used when blurring across the screen to generate the glow effect. This affects the distance and intensity of the blur. When using the Mobile rendering method, this should be increased to compensate for the lower dynamic range.

**Note:** [glow_strength](class_environment.md) has no effect when using the Compatibility rendering method, due to this rendering method using a simpler glow implementation optimized for low-end devices.

----

[ReflectionSource](class_environment.md) **reflected_light_source** = `0` [🔗](class_environment.md)

- |void| **set_reflection_source**(value\: [ReflectionSource](class_environment.md))
- [ReflectionSource](class_environment.md) **get_reflection_source**()

The reflected (specular) light source.

----

[float](class_float.md) **sdfgi_bounce_feedback** = `0.5` [🔗](class_environment.md)

- |void| **set_sdfgi_bounce_feedback**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_bounce_feedback**()

The energy multiplier applied to light every time it bounces from a surface when using SDFGI. Values greater than `0.0` will simulate multiple bounces, resulting in a more realistic appearance. Increasing [sdfgi_bounce_feedback](class_environment.md) generally has no performance impact. See also [sdfgi_energy](class_environment.md).

**Note:** Values greater than `0.5` can cause infinite feedback loops and should be avoided in scenes with bright materials.

**Note:** If [sdfgi_bounce_feedback](class_environment.md) is `0.0`, indirect lighting will not be represented in reflections as light will only bounce one time.

----

[float](class_float.md) **sdfgi_cascade0_distance** = `12.8` [🔗](class_environment.md)

- |void| **set_sdfgi_cascade0_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_cascade0_distance**()

**Note:** This property is linked to [sdfgi_min_cell_size](class_environment.md) and [sdfgi_max_distance](class_environment.md). Changing its value will automatically change those properties as well.

----

[int](class_int.md) **sdfgi_cascades** = `4` [🔗](class_environment.md)

- |void| **set_sdfgi_cascades**(value\: [int](class_int.md))
- [int](class_int.md) **get_sdfgi_cascades**()

The number of cascades to use for SDFGI (between 1 and 8). A higher number of cascades allows displaying SDFGI further away while preserving detail up close, at the cost of performance. When using SDFGI on small-scale levels, [sdfgi_cascades](class_environment.md) can often be decreased between `1` and `4` to improve performance.

----

[bool](class_bool.md) **sdfgi_enabled** = `false` [🔗](class_environment.md)

- |void| **set_sdfgi_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sdfgi_enabled**()

If `true`, enables signed distance field global illumination for meshes that have their [GeometryInstance3D.gi_mode](class_geometryinstance3d.md) set to [GeometryInstance3D.GI_MODE_STATIC](class_geometryinstance3d.md). SDFGI is a real-time global illumination technique that works well with procedurally generated and user-built levels, including in situations where geometry is created during gameplay. The signed distance field is automatically generated around the camera as it moves. Dynamic lights are supported, but dynamic occluders and emissive surfaces are not.

**Note:** SDFGI is only supported in the Forward+ rendering method, not Mobile or Compatibility.

**Performance:** SDFGI is relatively demanding on the GPU and is not suited to low-end hardware such as integrated graphics (consider [LightmapGI](class_lightmapgi.md) instead). To improve SDFGI performance, enable [ProjectSettings.rendering/global_illumination/gi/use_half_resolution](class_projectsettings.md) in the Project Settings.

**Note:** Meshes should have sufficiently thick walls to avoid light leaks (avoid one-sided walls). For interior levels, enclose your level geometry in a sufficiently large box and bridge the loops to close the mesh.

----

[float](class_float.md) **sdfgi_energy** = `1.0` [🔗](class_environment.md)

- |void| **set_sdfgi_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_energy**()

The energy multiplier to use for SDFGI. Higher values will result in brighter indirect lighting and reflections. See also [sdfgi_bounce_feedback](class_environment.md).

----

[float](class_float.md) **sdfgi_max_distance** = `204.8` [🔗](class_environment.md)

- |void| **set_sdfgi_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_max_distance**()

The maximum distance at which SDFGI is visible. Beyond this distance, environment lighting or other sources of GI such as [ReflectionProbe](class_reflectionprobe.md) will be used as a fallback.

**Note:** This property is linked to [sdfgi_min_cell_size](class_environment.md) and [sdfgi_cascade0_distance](class_environment.md). Changing its value will automatically change those properties as well.

----

[float](class_float.md) **sdfgi_min_cell_size** = `0.2` [🔗](class_environment.md)

- |void| **set_sdfgi_min_cell_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_min_cell_size**()

The cell size to use for the closest SDFGI cascade (in 3D units). Lower values allow SDFGI to be more precise up close, at the cost of making SDFGI updates more demanding. This can cause stuttering when the camera moves fast. Higher values allow SDFGI to cover more ground, while also reducing the performance impact of SDFGI updates.

**Note:** This property is linked to [sdfgi_max_distance](class_environment.md) and [sdfgi_cascade0_distance](class_environment.md). Changing its value will automatically change those properties as well.

----

[float](class_float.md) **sdfgi_normal_bias** = `1.1` [🔗](class_environment.md)

- |void| **set_sdfgi_normal_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_normal_bias**()

The normal bias to use for SDFGI probes. Increasing this value can reduce visible streaking artifacts on sloped surfaces, at the cost of increased light leaking.

----

[float](class_float.md) **sdfgi_probe_bias** = `1.1` [🔗](class_environment.md)

- |void| **set_sdfgi_probe_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_sdfgi_probe_bias**()

The constant bias to use for SDFGI probes. Increasing this value can reduce visible streaking artifacts on sloped surfaces, at the cost of increased light leaking.

----

[bool](class_bool.md) **sdfgi_read_sky_light** = `true` [🔗](class_environment.md)

- |void| **set_sdfgi_read_sky_light**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sdfgi_reading_sky_light**()

If `true`, SDFGI takes the environment lighting into account. This should be set to `false` for interior scenes.

----

[bool](class_bool.md) **sdfgi_use_occlusion** = `false` [🔗](class_environment.md)

- |void| **set_sdfgi_use_occlusion**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sdfgi_using_occlusion**()

If `true`, SDFGI uses an occlusion detection approach to reduce light leaking. Occlusion may however introduce dark blotches in certain spots, which may be undesired in mostly outdoor scenes. [sdfgi_use_occlusion](class_environment.md) has a performance impact and should only be enabled when needed.

----

[SDFGIYScale](class_environment.md) **sdfgi_y_scale** = `1` [🔗](class_environment.md)

- |void| **set_sdfgi_y_scale**(value\: [SDFGIYScale](class_environment.md))
- [SDFGIYScale](class_environment.md) **get_sdfgi_y_scale**()

The Y scale to use for SDFGI cells. Lower values will result in SDFGI cells being packed together more closely on the Y axis. This is used to balance between quality and covering a lot of vertical ground. [sdfgi_y_scale](class_environment.md) should be set depending on how vertical your scene is (and how fast your camera may move on the Y axis).

----

[Sky](class_sky.md) **sky** [🔗](class_environment.md)

- |void| **set_sky**(value\: [Sky](class_sky.md))
- [Sky](class_sky.md) **get_sky**()

The [Sky](class_sky.md) resource used for this **Environment**.

----

[float](class_float.md) **sky_custom_fov** = `0.0` [🔗](class_environment.md)

- |void| **set_sky_custom_fov**(value\: [float](class_float.md))
- [float](class_float.md) **get_sky_custom_fov**()

If set to a value greater than `0.0`, overrides the field of view to use for sky rendering. If set to `0.0`, the same FOV as the current [Camera3D](class_camera3d.md) is used for sky rendering.

----

[Vector3](class_vector3.md) **sky_rotation** = `Vector3(0, 0, 0)` [🔗](class_environment.md)

- |void| **set_sky_rotation**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_sky_rotation**()

The rotation to use for sky rendering.

----

[float](class_float.md) **ssao_ao_channel_affect** = `0.0` [🔗](class_environment.md)

- |void| **set_ssao_ao_channel_affect**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_ao_channel_affect**()

The screen-space ambient occlusion intensity on materials that have an AO texture defined. Values higher than `0` will make the SSAO effect visible in areas darkened by AO textures.

----

[float](class_float.md) **ssao_detail** = `0.5` [🔗](class_environment.md)

- |void| **set_ssao_detail**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_detail**()

Sets the strength of the additional level of detail for the screen-space ambient occlusion effect. A high value makes the detail pass more prominent, but it may contribute to aliasing in your final image.

----

[bool](class_bool.md) **ssao_enabled** = `false` [🔗](class_environment.md)

- |void| **set_ssao_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ssao_enabled**()

If `true`, the screen-space ambient occlusion effect is enabled. This darkens objects' corners and cavities to simulate ambient light not reaching the entire object as in real life. This works well for small, dynamic objects, but baked lighting or ambient occlusion textures will do a better job at displaying ambient occlusion on large static objects. Godot uses a form of SSAO called Adaptive Screen Space Ambient Occlusion which is itself a form of Horizon Based Ambient Occlusion.

**Note:** SSAO is only supported in the Forward+ and Compatibility rendering methods, not Mobile.

----

[float](class_float.md) **ssao_horizon** = `0.06` [🔗](class_environment.md)

- |void| **set_ssao_horizon**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_horizon**()

The threshold for considering whether a given point on a surface is occluded or not represented as an angle from the horizon mapped into the `0.0-1.0` range. A value of `1.0` results in no occlusion.

----

[float](class_float.md) **ssao_intensity** = `2.0` [🔗](class_environment.md)

- |void| **set_ssao_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_intensity**()

The primary screen-space ambient occlusion intensity. Acts as a multiplier for the screen-space ambient occlusion effect. A higher value results in darker occlusion.

----

[float](class_float.md) **ssao_light_affect** = `0.0` [🔗](class_environment.md)

- |void| **set_ssao_direct_light_affect**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_direct_light_affect**()

The screen-space ambient occlusion intensity in direct light. In real life, ambient occlusion only applies to indirect light, which means its effects can't be seen in direct light. Values higher than `0` will make the SSAO effect visible in direct light.

----

[float](class_float.md) **ssao_power** = `1.5` [🔗](class_environment.md)

- |void| **set_ssao_power**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_power**()

The distribution of occlusion. A higher value results in darker occlusion, similar to [ssao_intensity](class_environment.md), but with a sharper falloff.

----

[float](class_float.md) **ssao_radius** = `1.0` [🔗](class_environment.md)

- |void| **set_ssao_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_radius**()

The distance at which objects can occlude each other when calculating screen-space ambient occlusion. Higher values will result in occlusion over a greater distance at the cost of performance and quality.

----

[float](class_float.md) **ssao_sharpness** = `0.98` [🔗](class_environment.md)

- |void| **set_ssao_sharpness**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssao_sharpness**()

The amount that the screen-space ambient occlusion effect is allowed to blur over the edges of objects. Setting too high will result in aliasing around the edges of objects. Setting too low will make object edges appear blurry.

----

[bool](class_bool.md) **ssil_enabled** = `false` [🔗](class_environment.md)

- |void| **set_ssil_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ssil_enabled**()

If `true`, the screen-space indirect lighting effect is enabled. Screen space indirect lighting is a form of indirect lighting that allows diffuse light to bounce between nearby objects. Screen-space indirect lighting works very similarly to screen-space ambient occlusion, in that it only affects a limited range. It is intended to be used along with a form of proper global illumination like SDFGI or [VoxelGI](class_voxelgi.md). Screen-space indirect lighting is not affected by individual light's [Light3D.light_indirect_energy](class_light3d.md).

**Note:** SSIL is only supported in the Forward+ rendering method, not Mobile or Compatibility.

----

[float](class_float.md) **ssil_intensity** = `1.0` [🔗](class_environment.md)

- |void| **set_ssil_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssil_intensity**()

The brightness multiplier for the screen-space indirect lighting effect. A higher value will result in brighter light.

----

[float](class_float.md) **ssil_normal_rejection** = `1.0` [🔗](class_environment.md)

- |void| **set_ssil_normal_rejection**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssil_normal_rejection**()

Amount of normal rejection used when calculating screen-space indirect lighting. Normal rejection uses the normal of a given sample point to reject samples that are facing away from the current pixel. Normal rejection is necessary to avoid light leaking when only one side of an object is illuminated. However, normal rejection can be disabled if light leaking is desirable, such as when the scene mostly contains emissive objects that emit light from faces that cannot be seen from the camera.

----

[float](class_float.md) **ssil_radius** = `5.0` [🔗](class_environment.md)

- |void| **set_ssil_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssil_radius**()

The distance that bounced lighting can travel when using the screen space indirect lighting effect. A larger value will result in light bouncing further in a scene, but may result in under-sampling artifacts which look like long spikes surrounding light sources.

----

[float](class_float.md) **ssil_sharpness** = `0.98` [🔗](class_environment.md)

- |void| **set_ssil_sharpness**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssil_sharpness**()

The amount that the screen-space indirect lighting effect is allowed to blur over the edges of objects. Setting too high will result in aliasing around the edges of objects. Setting too low will make object edges appear blurry.

----

[float](class_float.md) **ssr_depth_tolerance** = `0.5` [🔗](class_environment.md)

- |void| **set_ssr_depth_tolerance**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssr_depth_tolerance**()

The depth tolerance for screen-space reflections.

----

[bool](class_bool.md) **ssr_enabled** = `false` [🔗](class_environment.md)

- |void| **set_ssr_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ssr_enabled**()

If `true`, screen-space reflections are enabled. Screen-space reflections are more accurate than reflections from [VoxelGI](class_voxelgi.md)s or [ReflectionProbe](class_reflectionprobe.md)s, but are slower and can't reflect surfaces occluded by others.

**Note:** SSR is only supported in the Forward+ rendering method, not Mobile or Compatibility.

**Note:** SSR is not supported on viewports that have a transparent background (where [Viewport.transparent_bg](class_viewport.md) is `true`).

----

[float](class_float.md) **ssr_fade_in** = `0.15` [🔗](class_environment.md)

- |void| **set_ssr_fade_in**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssr_fade_in**()

The fade-in distance for screen-space reflections. Affects the area from the reflected material to the screen-space reflection. Only positive values are valid (negative values will be clamped to `0.0`).

----

[float](class_float.md) **ssr_fade_out** = `2.0` [🔗](class_environment.md)

- |void| **set_ssr_fade_out**(value\: [float](class_float.md))
- [float](class_float.md) **get_ssr_fade_out**()

The fade-out distance for screen-space reflections. Affects the area from the screen-space reflection to the "global" reflection. Only positive values are valid (negative values will be clamped to `0.0`).

----

[int](class_int.md) **ssr_max_steps** = `64` [🔗](class_environment.md)

- |void| **set_ssr_max_steps**(value\: [int](class_int.md))
- [int](class_int.md) **get_ssr_max_steps**()

The maximum number of steps for screen-space reflections. Higher values are slower.

----

[float](class_float.md) **tonemap_agx_contrast** = `1.25` [🔗](class_environment.md)

- |void| **set_tonemap_agx_contrast**(value\: [float](class_float.md))
- [float](class_float.md) **get_tonemap_agx_contrast**()

Increasing [tonemap_agx_contrast](class_environment.md) will make dark values darker and bright values brighter. Produces a higher quality result than [adjustment_contrast](class_environment.md) without any additional performance cost, but is only available when using the [TONE_MAPPER_AGX](class_environment.md) tonemapper.

----

[float](class_float.md) **tonemap_agx_white** = `16.29` [🔗](class_environment.md)

- |void| **set_tonemap_agx_white**(value\: [float](class_float.md))
- [float](class_float.md) **get_tonemap_agx_white**()

The white reference value for tonemapping, which indicates where bright white is located in the scale of values provided to the tonemapper. For photorealistic lighting, it is recommended to set [tonemap_agx_white](class_environment.md) to at least `6.0`. Higher values result in less blown out highlights, but may make the scene appear lower contrast. [tonemap_agx_white](class_environment.md) is the same as [tonemap_white](class_environment.md), but is only effective with the [TONE_MAPPER_AGX](class_environment.md) tonemapper. See also [tonemap_exposure](class_environment.md).

**Note:** When using the Mobile renderer with [Viewport.use_hdr_2d](class_viewport.md) disabled, [tonemap_agx_white](class_environment.md) is ignored and a white value of `2.0` will always be used instead. Otherwise, [tonemap_agx_white](class_environment.md) will be dynamically adjusted at runtime by multiplying it by the parent window's [Window.get_output_max_linear_value()](class_window.md) when using [Viewport.use_hdr_2d](class_viewport.md) to ensure good behavior with both SDR and HDR output.

----

[float](class_float.md) **tonemap_exposure** = `1.0` [🔗](class_environment.md)

- |void| **set_tonemap_exposure**(value\: [float](class_float.md))
- [float](class_float.md) **get_tonemap_exposure**()

Adjusts the brightness of values before they are provided to the tonemapper. Higher [tonemap_exposure](class_environment.md) values result in a brighter image. See also [tonemap_white](class_environment.md).

**Note:** Values provided to the tonemapper will also be multiplied by `2.0` and `1.8` for [TONE_MAPPER_FILMIC](class_environment.md) and [TONE_MAPPER_ACES](class_environment.md) respectively to produce a similar apparent brightness as [TONE_MAPPER_LINEAR](class_environment.md).

----

[ToneMapper](class_environment.md) **tonemap_mode** = `0` [🔗](class_environment.md)

- |void| **set_tonemapper**(value\: [ToneMapper](class_environment.md))
- [ToneMapper](class_environment.md) **get_tonemapper**()

The tonemapping mode to use. Tonemapping is the process that "converts" HDR values to be suitable for rendering on an LDR display. (Godot doesn't support rendering on HDR displays yet.)

----

[float](class_float.md) **tonemap_white** = `1.0` [🔗](class_environment.md)

- |void| **set_tonemap_white**(value\: [float](class_float.md))
- [float](class_float.md) **get_tonemap_white**()

The white reference value for tonemapping, which indicates where bright white is located in the scale of values provided to the tonemapper. For photorealistic lighting, it is recommended to set [tonemap_white](class_environment.md) to at least `6.0`. Higher values result in less blown out highlights, but may make the scene appear lower contrast. [tonemap_agx_white](class_environment.md) will be used instead when using the [TONE_MAPPER_AGX](class_environment.md) tonemapper. See also [tonemap_exposure](class_environment.md).

**Note:** [tonemap_white](class_environment.md) must be set to `2.0` or lower on the Mobile renderer to produce bright images.

**Note:** [tonemap_white](class_environment.md) is ignored when using [TONE_MAPPER_LINEAR](class_environment.md) and will be dynamically adjusted at runtime to never be less than the parent window's [Window.get_output_max_linear_value()](class_window.md) when using [TONE_MAPPER_REINHARDT](class_environment.md) with [Viewport.use_hdr_2d](class_viewport.md).

----

[Color](class_color.md) **volumetric_fog_albedo** = `Color(1, 1, 1, 1)` [🔗](class_environment.md)

- |void| **set_volumetric_fog_albedo**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_volumetric_fog_albedo**()

The [Color](class_color.md) of the volumetric fog when interacting with lights. Mist and fog have an albedo close to `Color(1, 1, 1, 1)` while smoke has a darker albedo.

----

[float](class_float.md) **volumetric_fog_ambient_inject** = `0.0` [🔗](class_environment.md)

- |void| **set_volumetric_fog_ambient_inject**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_ambient_inject**()

Scales the strength of ambient light used in the volumetric fog. A value of `0.0` means that ambient light will not impact the volumetric fog. [volumetric_fog_ambient_inject](class_environment.md) has a small performance cost when set above `0.0`.

**Note:** This has no visible effect if [volumetric_fog_density](class_environment.md) is `0.0` or if [volumetric_fog_albedo](class_environment.md) is a fully black color.

----

[float](class_float.md) **volumetric_fog_anisotropy** = `0.2` [🔗](class_environment.md)

- |void| **set_volumetric_fog_anisotropy**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_anisotropy**()

The direction of scattered light as it goes through the volumetric fog. A value close to `1.0` means almost all light is scattered forward. A value close to `0.0` means light is scattered equally in all directions. A value close to `-1.0` means light is scattered mostly backward. Fog and mist scatter light slightly forward, while smoke scatters light equally in all directions.

----

[float](class_float.md) **volumetric_fog_density** = `0.05` [🔗](class_environment.md)

- |void| **set_volumetric_fog_density**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_density**()

The base *exponential* density of the volumetric fog. Set this to the lowest density you want to have globally. [FogVolume](class_fogvolume.md)s can be used to add to or subtract from this density in specific areas. Fog rendering is exponential as in real life.

A value of `0.0` disables global volumetric fog while allowing [FogVolume](class_fogvolume.md)s to display volumetric fog in specific areas.

To make volumetric fog work as a volumetric *lighting* solution, set [volumetric_fog_density](class_environment.md) to the lowest non-zero value (`0.0001`) then increase lights' [Light3D.light_volumetric_fog_energy](class_light3d.md) to values between `10000` and `100000` to compensate for the very low density.

----

[float](class_float.md) **volumetric_fog_detail_spread** = `2.0` [🔗](class_environment.md)

- |void| **set_volumetric_fog_detail_spread**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_detail_spread**()

The distribution of size down the length of the froxel buffer. A higher value compresses the froxels closer to the camera and places more detail closer to the camera.

----

[Color](class_color.md) **volumetric_fog_emission** = `Color(0, 0, 0, 1)` [🔗](class_environment.md)

- |void| **set_volumetric_fog_emission**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_volumetric_fog_emission**()

The emitted light from the volumetric fog. Even with emission, volumetric fog will not cast light onto other surfaces. Emission is useful to establish an ambient color. As the volumetric fog effect uses single-scattering only, fog tends to need a little bit of emission to soften the harsh shadows.

----

[float](class_float.md) **volumetric_fog_emission_energy** = `1.0` [🔗](class_environment.md)

- |void| **set_volumetric_fog_emission_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_emission_energy**()

The brightness of the emitted light from the volumetric fog.

----

[bool](class_bool.md) **volumetric_fog_enabled** = `false` [🔗](class_environment.md)

- |void| **set_volumetric_fog_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_volumetric_fog_enabled**()

Enables the volumetric fog effect. Volumetric fog uses a screen-aligned froxel buffer to calculate accurate volumetric scattering in the short to medium range. Volumetric fog interacts with [FogVolume](class_fogvolume.md)s and lights to calculate localized and global fog. Volumetric fog uses a PBR single-scattering model based on extinction, scattering, and emission which it exposes to users as density, albedo, and emission.

**Note:** Volumetric fog is only supported in the Forward+ rendering method, not Mobile or Compatibility.

----

[float](class_float.md) **volumetric_fog_gi_inject** = `1.0` [🔗](class_environment.md)

- |void| **set_volumetric_fog_gi_inject**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_gi_inject**()

Scales the strength of Global Illumination used in the volumetric fog's albedo color. A value of `0.0` means that Global Illumination will not impact the volumetric fog. [volumetric_fog_gi_inject](class_environment.md) has a small performance cost when set above `0.0`.

**Note:** This has no visible effect if [volumetric_fog_density](class_environment.md) is `0.0` or if [volumetric_fog_albedo](class_environment.md) is a fully black color.

**Note:** Only [VoxelGI](class_voxelgi.md) and SDFGI ([sdfgi_enabled](class_environment.md)) are taken into account when using [volumetric_fog_gi_inject](class_environment.md). Global illumination from [LightmapGI](class_lightmapgi.md), [ReflectionProbe](class_reflectionprobe.md) and SSIL (see [ssil_enabled](class_environment.md)) will be ignored by volumetric fog.

----

[float](class_float.md) **volumetric_fog_length** = `64.0` [🔗](class_environment.md)

- |void| **set_volumetric_fog_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_length**()

The distance over which the volumetric fog is computed. Increase to compute fog over a greater range, decrease to add more detail when a long range is not needed. For best quality fog, keep this as low as possible. See also [ProjectSettings.rendering/environment/volumetric_fog/volume_depth](class_projectsettings.md).

----

[float](class_float.md) **volumetric_fog_sky_affect** = `1.0` [🔗](class_environment.md)

- |void| **set_volumetric_fog_sky_affect**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_sky_affect**()

The factor to use when affecting the sky with volumetric fog. `1.0` means that volumetric fog can fully obscure the sky. Lower values reduce the impact of volumetric fog on sky rendering, with `0.0` not affecting sky rendering at all.

**Note:** [volumetric_fog_sky_affect](class_environment.md) also affects [FogVolume](class_fogvolume.md)s, even if [volumetric_fog_density](class_environment.md) is `0.0`. If you notice [FogVolume](class_fogvolume.md)s are disappearing when looking towards the sky, set [volumetric_fog_sky_affect](class_environment.md) to `1.0`.

----

[float](class_float.md) **volumetric_fog_temporal_reprojection_amount** = `0.9` [🔗](class_environment.md)

- |void| **set_volumetric_fog_temporal_reprojection_amount**(value\: [float](class_float.md))
- [float](class_float.md) **get_volumetric_fog_temporal_reprojection_amount**()

The amount by which to blend the last frame with the current frame. A higher number results in smoother volumetric fog, but makes "ghosting" much worse. A lower value reduces ghosting but can result in the per-frame temporal jitter becoming visible.

----

[bool](class_bool.md) **volumetric_fog_temporal_reprojection_enabled** = `true` [🔗](class_environment.md)

- |void| **set_volumetric_fog_temporal_reprojection_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_volumetric_fog_temporal_reprojection_enabled**()

Enables temporal reprojection in the volumetric fog. Temporal reprojection blends the current frame's volumetric fog with the last frame's volumetric fog to smooth out jagged edges. The performance cost is minimal; however, it leads to moving [FogVolume](class_fogvolume.md)s and [Light3D](class_light3d.md)s "ghosting" and leaving a trail behind them. When temporal reprojection is enabled, try to avoid moving [FogVolume](class_fogvolume.md)s or [Light3D](class_light3d.md)s too fast. Short-lived dynamic lighting effects should have [Light3D.light_volumetric_fog_energy](class_light3d.md) set to `0.0` to avoid ghosting.

----

## Method Descriptions

[float](class_float.md) **get_glow_level**(idx\: [int](class_int.md)) |const| [🔗](class_environment.md)

Returns the intensity of the glow level `idx`.

----

|void| **set_glow_level**(idx\: [int](class_int.md), intensity\: [float](class_float.md)) [🔗](class_environment.md)

Sets the intensity of the glow level `idx`. A value above `0.0` enables the level. Each level relies on the previous level. This means that enabling higher glow levels will slow down the glow effect rendering, even if previous levels aren't enabled.
