---
title: "LightmapGI"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lightmapgi.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lightmapgi.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lightmapgi.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fdc53b6bdbcbaa40002c55f1db6bafeb2810f46f1226ef5eb3bde799c997e5d6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LightmapGI

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Computes and stores baked lightmaps for fast global illumination.

## Description

The **LightmapGI** node is used to compute and store baked lightmaps. Lightmaps are used to provide high-quality indirect lighting with very little light leaking. **LightmapGI** can also provide rough reflections using spherical harmonics if [directional](class_lightmapgi.md) is enabled. Dynamic objects can receive indirect lighting thanks to *light probes*, which can be automatically placed by setting [generate_probes_subdiv](class_lightmapgi.md) to a value other than [GENERATE_PROBES_DISABLED](class_lightmapgi.md). Additional lightmap probes can also be added by creating [LightmapProbe](class_lightmapprobe.md) nodes. The downside is that lightmaps are fully static and cannot be baked in an exported project. Baking a **LightmapGI** node is also slower compared to [VoxelGI](class_voxelgi.md).

**Procedural generation:** Lightmap baking functionality is only available in the editor. This means **LightmapGI** is not suited to procedurally generated or user-built levels. For procedurally generated or user-built levels, use [VoxelGI](class_voxelgi.md) or SDFGI instead (see [Environment.sdfgi_enabled](class_environment.md)).

**Performance:** **LightmapGI** provides the best possible run-time performance for global illumination. It is suitable for low-end hardware including integrated graphics and mobile devices.

**Note:** Due to how lightmaps work, most properties only have a visible effect once lightmaps are baked again.

**Note:** Lightmap baking on [CSGShape3D](class_csgshape3d.md)s and [PrimitiveMesh](class_primitivemesh.md)es is not supported, as these cannot store UV2 data required for baking.

**Note:** If no custom lightmappers are installed, **LightmapGI** can only be baked from devices that support the Forward+ or Mobile renderers.

**Note:** The **LightmapGI** node only bakes light data for child nodes of its parent. Nodes further up the hierarchy of the scene will not be baked.

## Tutorials

- [Using Lightmap global illumination](../tutorials/3d/global_illumination/using_lightmap_gi.md)

## Properties

| [float](class_float.md) | [bias](class_lightmapgi.md) | `0.0005` |
| --- | --- | --- |
| [float](class_float.md) | [bounce_indirect_energy](class_lightmapgi.md) | `1.0` |
| [int](class_int.md) | [bounces](class_lightmapgi.md) | `3` |
| [CameraAttributes](class_cameraattributes.md) | [camera_attributes](class_lightmapgi.md) |  |
| [int](class_int.md) | [denoiser_range](class_lightmapgi.md) | `10` |
| [float](class_float.md) | [denoiser_strength](class_lightmapgi.md) | `0.1` |
| [bool](class_bool.md) | [directional](class_lightmapgi.md) | `false` |
| [Color](class_color.md) | [environment_custom_color](class_lightmapgi.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [environment_custom_energy](class_lightmapgi.md) | `1.0` |
| [Sky](class_sky.md) | [environment_custom_sky](class_lightmapgi.md) |  |
| [EnvironmentMode](class_lightmapgi.md) | [environment_mode](class_lightmapgi.md) | `1` |
| [GenerateProbes](class_lightmapgi.md) | [generate_probes_subdiv](class_lightmapgi.md) | `2` |
| [bool](class_bool.md) | [interior](class_lightmapgi.md) | `false` |
| [LightmapGIData](class_lightmapgidata.md) | [light_data](class_lightmapgi.md) |  |
| [int](class_int.md) | [max_texture_size](class_lightmapgi.md) | `16384` |
| [BakeQuality](class_lightmapgi.md) | [quality](class_lightmapgi.md) | `1` |
| [ShadowmaskMode](class_lightmapgidata.md) | [shadowmask_mode](class_lightmapgi.md) | `0` |
| [float](class_float.md) | [specular_intensity](class_lightmapgi.md) | `0.0` |
| [bool](class_bool.md) | [supersampling](class_lightmapgi.md) | `false` |
| [float](class_float.md) | [supersampling_factor](class_lightmapgi.md) | `2.0` |
| [float](class_float.md) | [texel_scale](class_lightmapgi.md) | `1.0` |
| [bool](class_bool.md) | [use_denoiser](class_lightmapgi.md) | `true` |
| [bool](class_bool.md) | [use_texture_for_bounces](class_lightmapgi.md) | `true` |

----

## Enumerations

enum **BakeQuality**: [🔗](class_lightmapgi.md)

[BakeQuality](class_lightmapgi.md) **BAKE_QUALITY_LOW** = `0`

Low bake quality (fastest bake times). The quality of this preset can be adjusted by changing [ProjectSettings.rendering/lightmapping/bake_quality/low_quality_ray_count](class_projectsettings.md) and [ProjectSettings.rendering/lightmapping/bake_quality/low_quality_probe_ray_count](class_projectsettings.md).

[BakeQuality](class_lightmapgi.md) **BAKE_QUALITY_MEDIUM** = `1`

Medium bake quality (fast bake times). The quality of this preset can be adjusted by changing [ProjectSettings.rendering/lightmapping/bake_quality/medium_quality_ray_count](class_projectsettings.md) and [ProjectSettings.rendering/lightmapping/bake_quality/medium_quality_probe_ray_count](class_projectsettings.md).

[BakeQuality](class_lightmapgi.md) **BAKE_QUALITY_HIGH** = `2`

High bake quality (slow bake times). The quality of this preset can be adjusted by changing [ProjectSettings.rendering/lightmapping/bake_quality/high_quality_ray_count](class_projectsettings.md) and [ProjectSettings.rendering/lightmapping/bake_quality/high_quality_probe_ray_count](class_projectsettings.md).

[BakeQuality](class_lightmapgi.md) **BAKE_QUALITY_ULTRA** = `3`

Highest bake quality (slowest bake times). The quality of this preset can be adjusted by changing [ProjectSettings.rendering/lightmapping/bake_quality/ultra_quality_ray_count](class_projectsettings.md) and [ProjectSettings.rendering/lightmapping/bake_quality/ultra_quality_probe_ray_count](class_projectsettings.md).

----

enum **GenerateProbes**: [🔗](class_lightmapgi.md)

[GenerateProbes](class_lightmapgi.md) **GENERATE_PROBES_DISABLED** = `0`

Don't generate additional lightmap probes for lighting dynamic objects. Probes will still be generated on each corner of the LightmapGI's bounds (8 probes total), so that interpolation works correctly when using additional [LightmapProbe](class_lightmapprobe.md) nodes.

[GenerateProbes](class_lightmapgi.md) **GENERATE_PROBES_SUBDIV_4** = `1`

Lowest level of subdivision (fastest bake times, smallest file sizes).

[GenerateProbes](class_lightmapgi.md) **GENERATE_PROBES_SUBDIV_8** = `2`

Low level of subdivision (fast bake times, small file sizes).

[GenerateProbes](class_lightmapgi.md) **GENERATE_PROBES_SUBDIV_16** = `3`

High level of subdivision (slow bake times, large file sizes).

[GenerateProbes](class_lightmapgi.md) **GENERATE_PROBES_SUBDIV_32** = `4`

Highest level of subdivision (slowest bake times, largest file sizes).

----

enum **BakeError**: [🔗](class_lightmapgi.md)

[BakeError](class_lightmapgi.md) **BAKE_ERROR_OK** = `0`

Lightmap baking was successful.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_NO_SCENE_ROOT** = `1`

Lightmap baking failed because the root node for the edited scene could not be accessed.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_FOREIGN_DATA** = `2`

Lightmap baking failed as the lightmap data resource is embedded in a foreign resource.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_NO_LIGHTMAPPER** = `3`

Lightmap baking failed as there is no lightmapper available in this Godot build.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_NO_SAVE_PATH** = `4`

Lightmap baking failed as the [LightmapGIData](class_lightmapgidata.md) save path isn't configured in the resource.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_NO_MESHES** = `5`

Lightmap baking failed as there are no meshes whose [GeometryInstance3D.gi_mode](class_geometryinstance3d.md) is [GeometryInstance3D.GI_MODE_STATIC](class_geometryinstance3d.md) and with valid UV2 mapping in the current scene. You may need to select 3D scenes in the Import dock and change their global illumination mode accordingly.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_MESHES_INVALID** = `6`

Lightmap baking failed as the lightmapper failed to analyze some of the meshes marked as static for baking.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_CANT_CREATE_IMAGE** = `7`

Lightmap baking failed as the resulting image couldn't be saved or imported by Godot after it was saved.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_USER_ABORTED** = `8`

The user aborted the lightmap baking operation (typically by clicking the **Cancel** button in the progress dialog).

[BakeError](class_lightmapgi.md) **BAKE_ERROR_TEXTURE_SIZE_TOO_SMALL** = `9`

Lightmap baking failed as the maximum texture size is too small to fit some of the meshes marked for baking.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_LIGHTMAP_TOO_SMALL** = `10`

Lightmap baking failed as the lightmap is too small.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_ATLAS_TOO_SMALL** = `11`

Lightmap baking failed as the lightmap was unable to fit into an atlas.

[BakeError](class_lightmapgi.md) **BAKE_ERROR_TEXTURE_EXCEEDS_DEVICE_LIMIT** = `12`

Lightmap baking failed as the baking process requires a texture larger than the maximum texture size supported by the rendering device. This can happen when [supersampling](class_lightmapgi.md) is enabled with a high [supersampling_factor](class_lightmapgi.md).

----

enum **EnvironmentMode**: [🔗](class_lightmapgi.md)

[EnvironmentMode](class_lightmapgi.md) **ENVIRONMENT_MODE_DISABLED** = `0`

Ignore environment lighting when baking lightmaps.

[EnvironmentMode](class_lightmapgi.md) **ENVIRONMENT_MODE_SCENE** = `1`

Use the scene's environment lighting when baking lightmaps.

**Note:** If baking lightmaps in a scene with no [WorldEnvironment](class_worldenvironment.md) node, this will act like [ENVIRONMENT_MODE_DISABLED](class_lightmapgi.md). The editor's preview sky and sun is *not* taken into account by **LightmapGI** when baking lightmaps.

[EnvironmentMode](class_lightmapgi.md) **ENVIRONMENT_MODE_CUSTOM_SKY** = `2`

Use [environment_custom_sky](class_lightmapgi.md) as a source of environment lighting when baking lightmaps.

[EnvironmentMode](class_lightmapgi.md) **ENVIRONMENT_MODE_CUSTOM_COLOR** = `3`

Use [environment_custom_color](class_lightmapgi.md) multiplied by [environment_custom_energy](class_lightmapgi.md) as a constant source of environment lighting when baking lightmaps.

----

## Property Descriptions

[float](class_float.md) **bias** = `0.0005` [🔗](class_lightmapgi.md)

- |void| **set_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_bias**()

The bias to use when computing shadows. Increasing [bias](class_lightmapgi.md) can fix shadow acne on the resulting baked lightmap, but can introduce peter-panning (shadows not connecting to their casters). Real-time [Light3D](class_light3d.md) shadows are not affected by this [bias](class_lightmapgi.md) property.

----

[float](class_float.md) **bounce_indirect_energy** = `1.0` [🔗](class_lightmapgi.md)

- |void| **set_bounce_indirect_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_bounce_indirect_energy**()

The energy multiplier for each bounce. Higher values will make indirect lighting brighter. A value of `1.0` represents physically accurate behavior, but higher values can be used to make indirect lighting propagate more visibly when using a low number of bounces. This can be used to speed up bake times by lowering the number of [bounces](class_lightmapgi.md) then increasing [bounce_indirect_energy](class_lightmapgi.md).

**Note:** [bounce_indirect_energy](class_lightmapgi.md) only has an effect if [bounces](class_lightmapgi.md) is set to a value greater than or equal to `1`.

----

[int](class_int.md) **bounces** = `3` [🔗](class_lightmapgi.md)

- |void| **set_bounces**(value\: [int](class_int.md))
- [int](class_int.md) **get_bounces**()

Number of light bounces that are taken into account during baking. Higher values result in brighter, more realistic lighting, at the cost of longer bake times. If set to `0`, only environment lighting, direct light and emissive lighting is baked.

----

[CameraAttributes](class_cameraattributes.md) **camera_attributes** [🔗](class_lightmapgi.md)

- |void| **set_camera_attributes**(value\: [CameraAttributes](class_cameraattributes.md))
- [CameraAttributes](class_cameraattributes.md) **get_camera_attributes**()

The [CameraAttributes](class_cameraattributes.md) resource that specifies exposure levels to bake at. Auto-exposure and non exposure properties will be ignored. Exposure settings should be used to reduce the dynamic range present when baking. If exposure is too high, the **LightmapGI** will have banding artifacts or may have over-exposure artifacts.

----

[int](class_int.md) **denoiser_range** = `10` [🔗](class_lightmapgi.md)

- |void| **set_denoiser_range**(value\: [int](class_int.md))
- [int](class_int.md) **get_denoiser_range**()

The distance in pixels from which the denoiser samples. Lower values preserve more details, but may give blotchy results if the lightmap quality is not high enough. Only effective if [use_denoiser](class_lightmapgi.md) is `true` and [ProjectSettings.rendering/lightmapping/denoising/denoiser](class_projectsettings.md) is set to JNLM.

----

[float](class_float.md) **denoiser_strength** = `0.1` [🔗](class_lightmapgi.md)

- |void| **set_denoiser_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_denoiser_strength**()

The strength of denoising step applied to the generated lightmaps. Only effective if [use_denoiser](class_lightmapgi.md) is `true` and [ProjectSettings.rendering/lightmapping/denoising/denoiser](class_projectsettings.md) is set to JNLM.

----

[bool](class_bool.md) **directional** = `false` [🔗](class_lightmapgi.md)

- |void| **set_directional**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_directional**()

If `true`, bakes lightmaps to contain directional information as spherical harmonics. This results in more realistic lighting appearance, especially with normal mapped materials and for lights that have their direct light baked ([Light3D.light_bake_mode](class_light3d.md) set to [Light3D.BAKE_STATIC](class_light3d.md) and with [Light3D.editor_only](class_light3d.md) set to `false`). The directional information is also used to provide rough reflections for static and dynamic objects. This has a small run-time performance cost as the shader has to perform more work to interpret the direction information from the lightmap. Directional lightmaps also take longer to bake and result in larger file sizes.

**Note:** The property's name has no relationship with [DirectionalLight3D](class_directionallight3d.md). [directional](class_lightmapgi.md) works with all light types.

----

[Color](class_color.md) **environment_custom_color** = `Color(1, 1, 1, 1)` [🔗](class_lightmapgi.md)

- |void| **set_environment_custom_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_environment_custom_color**()

The color to use for environment lighting. Only effective if [environment_mode](class_lightmapgi.md) is [ENVIRONMENT_MODE_CUSTOM_COLOR](class_lightmapgi.md).

----

[float](class_float.md) **environment_custom_energy** = `1.0` [🔗](class_lightmapgi.md)

- |void| **set_environment_custom_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_environment_custom_energy**()

The color multiplier to use for environment lighting. Only effective if [environment_mode](class_lightmapgi.md) is [ENVIRONMENT_MODE_CUSTOM_COLOR](class_lightmapgi.md).

----

[Sky](class_sky.md) **environment_custom_sky** [🔗](class_lightmapgi.md)

- |void| **set_environment_custom_sky**(value\: [Sky](class_sky.md))
- [Sky](class_sky.md) **get_environment_custom_sky**()

The sky to use as a source of environment lighting. Only effective if [environment_mode](class_lightmapgi.md) is [ENVIRONMENT_MODE_CUSTOM_SKY](class_lightmapgi.md).

----

[EnvironmentMode](class_lightmapgi.md) **environment_mode** = `1` [🔗](class_lightmapgi.md)

- |void| **set_environment_mode**(value\: [EnvironmentMode](class_lightmapgi.md))
- [EnvironmentMode](class_lightmapgi.md) **get_environment_mode**()

The environment mode to use when baking lightmaps.

----

[GenerateProbes](class_lightmapgi.md) **generate_probes_subdiv** = `2` [🔗](class_lightmapgi.md)

- |void| **set_generate_probes**(value\: [GenerateProbes](class_lightmapgi.md))
- [GenerateProbes](class_lightmapgi.md) **get_generate_probes**()

The level of subdivision to use when automatically generating [LightmapProbe](class_lightmapprobe.md)s for dynamic object lighting. Higher values result in more accurate indirect lighting on dynamic objects, at the cost of longer bake times and larger file sizes.

**Note:** Automatically generated [LightmapProbe](class_lightmapprobe.md)s are not visible as nodes in the Scene tree dock, and cannot be modified this way after they are generated.

**Note:** Regardless of [generate_probes_subdiv](class_lightmapgi.md), direct lighting on dynamic objects is always applied using [Light3D](class_light3d.md) nodes in real-time.

----

[bool](class_bool.md) **interior** = `false` [🔗](class_lightmapgi.md)

- |void| **set_interior**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_interior**()

If `true`, ignore environment lighting when baking lightmaps.

----

[LightmapGIData](class_lightmapgidata.md) **light_data** [🔗](class_lightmapgi.md)

- |void| **set_light_data**(value\: [LightmapGIData](class_lightmapgidata.md))
- [LightmapGIData](class_lightmapgidata.md) **get_light_data**()

The [LightmapGIData](class_lightmapgidata.md) associated to this **LightmapGI** node. This resource is automatically created after baking, and is not meant to be created manually.

----

[int](class_int.md) **max_texture_size** = `16384` [🔗](class_lightmapgi.md)

- |void| **set_max_texture_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_texture_size**()

The maximum texture size for the generated texture atlas. Higher values will result in fewer slices being generated, but may not work on all hardware as a result of hardware limitations on texture sizes. Leave [max_texture_size](class_lightmapgi.md) at its default value of `16384` if unsure.

**Note:** If [supersampling](class_lightmapgi.md) is enabled, the texture atlas used while baking may be up to [supersampling_factor](class_lightmapgi.md) times larger than [max_texture_size](class_lightmapgi.md), since it's downsampled before saving.

----

[BakeQuality](class_lightmapgi.md) **quality** = `1` [🔗](class_lightmapgi.md)

- |void| **set_bake_quality**(value\: [BakeQuality](class_lightmapgi.md))
- [BakeQuality](class_lightmapgi.md) **get_bake_quality**()

The quality preset to use when baking lightmaps. This affects bake times, but output file sizes remain mostly identical across quality levels.

To further speed up bake times, decrease [bounces](class_lightmapgi.md), disable [use_denoiser](class_lightmapgi.md) and/or decrease [texel_scale](class_lightmapgi.md).

To further increase quality, enable [supersampling](class_lightmapgi.md) and/or increase [texel_scale](class_lightmapgi.md).

----

[ShadowmaskMode](class_lightmapgidata.md) **shadowmask_mode** = `0` [🔗](class_lightmapgi.md)

- |void| **set_shadowmask_mode**(value\: [ShadowmaskMode](class_lightmapgidata.md))
- [ShadowmaskMode](class_lightmapgidata.md) **get_shadowmask_mode**()

**Experimental:** This property may be changed or removed in future versions.

The shadowmasking policy to use for directional shadows on static objects that are baked with this **LightmapGI** instance.

Shadowmasking allows [DirectionalLight3D](class_directionallight3d.md) nodes to cast shadows even outside the range defined by their [DirectionalLight3D.directional_shadow_max_distance](class_directionallight3d.md) property. This is done by baking a texture that contains a shadowmap for the directional light, then using this texture according to the current shadowmask mode.

**Note:** The shadowmask texture is only created if [shadowmask_mode](class_lightmapgi.md) is not [LightmapGIData.SHADOWMASK_MODE_NONE](class_lightmapgidata.md). To see a difference, you need to bake lightmaps again after switching from [LightmapGIData.SHADOWMASK_MODE_NONE](class_lightmapgidata.md) to any other mode.

----

[float](class_float.md) **specular_intensity** = `0.0` [🔗](class_lightmapgi.md)

- |void| **set_specular_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_specular_intensity**()

The strength of the lightmap's approximated specular lobe. This helps make lightmapped scenes look closer to real-time lighting, which is particularly noticeable for lights that use the [Light3D.BAKE_STATIC](class_light3d.md) bake mode. Only effective if [directional](class_lightmapgi.md) is `true`.

**Note:** The lightmap is only able to represent one light direction per texel, which means that the specular direction may appear to be incorrect in certain cases. This can manifest as specular lobes appearing to warp around as the camera moves.

----

[bool](class_bool.md) **supersampling** = `false` [🔗](class_lightmapgi.md)

- |void| **set_supersampling_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_supersampling_enabled**()

If `true`, lightmaps are baked with the texel scale multiplied with [supersampling_factor](class_lightmapgi.md) and downsampled before saving the lightmap (so the effective texel density is identical to having supersampling disabled).

Supersampling provides increased lightmap quality with less noise, smoother shadows and better shadowing of small-scale features in objects. However, it may result in significantly increased bake times and memory usage while baking lightmaps. Padding is automatically adjusted to avoid increasing light leaking.

----

[float](class_float.md) **supersampling_factor** = `2.0` [🔗](class_lightmapgi.md)

- |void| **set_supersampling_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_supersampling_factor**()

The factor by which the texel density is multiplied for supersampling. For best results, use an integer value. While fractional values are allowed, they can result in increased light leaking and a blurry lightmap.

Higher values may result in better quality, but also increase bake times and memory usage while baking.

See [supersampling](class_lightmapgi.md) for more information.

----

[float](class_float.md) **texel_scale** = `1.0` [🔗](class_lightmapgi.md)

- |void| **set_texel_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_texel_scale**()

Scales the lightmap texel density of all meshes for the current bake. This is a multiplier that builds upon the existing lightmap texel size defined in each imported 3D scene, along with the per-mesh density multiplier (which is designed to be used when the same mesh is used at different scales). Lower values will result in faster bake times.

For example, doubling [texel_scale](class_lightmapgi.md) doubles the lightmap texture resolution for all objects *on each axis*, so it will *quadruple* the texel count.

----

[bool](class_bool.md) **use_denoiser** = `true` [🔗](class_lightmapgi.md)

- |void| **set_use_denoiser**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_denoiser**()

If `true`, uses a GPU-based denoising algorithm on the generated lightmap. This eliminates most noise within the generated lightmap at the cost of longer bake times. File sizes are generally not impacted significantly by the use of a denoiser, although lossless compression may do a better job at compressing a denoised image.

----

[bool](class_bool.md) **use_texture_for_bounces** = `true` [🔗](class_lightmapgi.md)

- |void| **set_use_texture_for_bounces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_texture_for_bounces**()

If `true`, a texture with the lighting information will be generated to speed up the generation of indirect lighting at the cost of some accuracy. The geometry might exhibit extra light leak artifacts when using low resolution lightmaps or UVs that stretch the lightmap significantly across surfaces. Leave [use_texture_for_bounces](class_lightmapgi.md) at its default value of `true` if unsure.

**Note:** [use_texture_for_bounces](class_lightmapgi.md) only has an effect if [bounces](class_lightmapgi.md) is set to a value greater than or equal to `1`.
