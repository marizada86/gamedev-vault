---
title: "BaseMaterial3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_basematerial3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_basematerial3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_basematerial3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 63db553c8b35bdd748fc4aac7301f24f97f574a06a1e8882b358d652c2b91c50
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BaseMaterial3D

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [ORMMaterial3D](class_ormmaterial3d.md), [StandardMaterial3D](class_standardmaterial3d.md)

Abstract base class for defining the 3D rendering properties of meshes.

## Description

This class serves as a default material with a wide variety of rendering features and properties without the need to write shader code. See the tutorial below for details.

## Tutorials

- [Standard Material 3D and ORM Material 3D](../tutorials/3d/standard_material_3d.md)

## Properties

| [Color](class_color.md) | [albedo_color](class_basematerial3d.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Texture2D](class_texture2d.md) | [albedo_texture](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [albedo_texture_force_srgb](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [albedo_texture_msdf](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [alpha_antialiasing_edge](class_basematerial3d.md) |  |
| [AlphaAntiAliasing](class_basematerial3d.md) | [alpha_antialiasing_mode](class_basematerial3d.md) |  |
| [float](class_float.md) | [alpha_hash_scale](class_basematerial3d.md) |  |
| [float](class_float.md) | [alpha_scissor_threshold](class_basematerial3d.md) |  |
| [float](class_float.md) | [anisotropy](class_basematerial3d.md) | `0.0` |
| [bool](class_bool.md) | [anisotropy_enabled](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [anisotropy_flowmap](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [ao_enabled](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [ao_light_affect](class_basematerial3d.md) | `0.0` |
| [bool](class_bool.md) | [ao_on_uv2](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [ao_texture](class_basematerial3d.md) |  |
| [TextureChannel](class_basematerial3d.md) | [ao_texture_channel](class_basematerial3d.md) | `0` |
| [Color](class_color.md) | [backlight](class_basematerial3d.md) | `Color(0, 0, 0, 1)` |
| [bool](class_bool.md) | [backlight_enabled](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [backlight_texture](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [bent_normal_enabled](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [bent_normal_texture](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [billboard_keep_scale](class_basematerial3d.md) | `false` |
| [BillboardMode](class_basematerial3d.md) | [billboard_mode](class_basematerial3d.md) | `0` |
| [BlendMode](class_basematerial3d.md) | [blend_mode](class_basematerial3d.md) | `0` |
| [float](class_float.md) | [clearcoat](class_basematerial3d.md) | `1.0` |
| [bool](class_bool.md) | [clearcoat_enabled](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [clearcoat_roughness](class_basematerial3d.md) | `0.5` |
| [Texture2D](class_texture2d.md) | [clearcoat_texture](class_basematerial3d.md) |  |
| [CullMode](class_basematerial3d.md) | [cull_mode](class_basematerial3d.md) | `0` |
| [DepthDrawMode](class_basematerial3d.md) | [depth_draw_mode](class_basematerial3d.md) | `0` |
| [DepthTest](class_basematerial3d.md) | [depth_test](class_basematerial3d.md) | `0` |
| [Texture2D](class_texture2d.md) | [detail_albedo](class_basematerial3d.md) |  |
| [BlendMode](class_basematerial3d.md) | [detail_blend_mode](class_basematerial3d.md) | `0` |
| [bool](class_bool.md) | [detail_enabled](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [detail_mask](class_basematerial3d.md) |  |
| [Texture2D](class_texture2d.md) | [detail_normal](class_basematerial3d.md) |  |
| [DetailUV](class_basematerial3d.md) | [detail_uv_layer](class_basematerial3d.md) | `0` |
| [DiffuseMode](class_basematerial3d.md) | [diffuse_mode](class_basematerial3d.md) | `0` |
| [bool](class_bool.md) | [disable_ambient_light](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [disable_fog](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [disable_receive_shadows](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [disable_specular_occlusion](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [distance_fade_max_distance](class_basematerial3d.md) | `10.0` |
| [float](class_float.md) | [distance_fade_min_distance](class_basematerial3d.md) | `0.0` |
| [DistanceFadeMode](class_basematerial3d.md) | [distance_fade_mode](class_basematerial3d.md) | `0` |
| [Color](class_color.md) | [emission](class_basematerial3d.md) | `Color(0, 0, 0, 1)` |
| [bool](class_bool.md) | [emission_enabled](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [emission_energy_multiplier](class_basematerial3d.md) | `1.0` |
| [float](class_float.md) | [emission_intensity](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [emission_on_uv2](class_basematerial3d.md) | `false` |
| [EmissionOperator](class_basematerial3d.md) | [emission_operator](class_basematerial3d.md) | `0` |
| [Texture2D](class_texture2d.md) | [emission_texture](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [fixed_size](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [fov_override](class_basematerial3d.md) | `75.0` |
| [bool](class_bool.md) | [grow](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [grow_amount](class_basematerial3d.md) | `0.0` |
| [bool](class_bool.md) | [heightmap_deep_parallax](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [heightmap_enabled](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [heightmap_flip_binormal](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [heightmap_flip_tangent](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [heightmap_flip_texture](class_basematerial3d.md) | `false` |
| [int](class_int.md) | [heightmap_max_layers](class_basematerial3d.md) |  |
| [int](class_int.md) | [heightmap_min_layers](class_basematerial3d.md) |  |
| [float](class_float.md) | [heightmap_scale](class_basematerial3d.md) | `5.0` |
| [Texture2D](class_texture2d.md) | [heightmap_texture](class_basematerial3d.md) |  |
| [float](class_float.md) | [metallic](class_basematerial3d.md) | `0.0` |
| [float](class_float.md) | [metallic_specular](class_basematerial3d.md) | `0.5` |
| [Texture2D](class_texture2d.md) | [metallic_texture](class_basematerial3d.md) |  |
| [TextureChannel](class_basematerial3d.md) | [metallic_texture_channel](class_basematerial3d.md) | `0` |
| [float](class_float.md) | [msdf_outline_size](class_basematerial3d.md) | `0.0` |
| [float](class_float.md) | [msdf_pixel_range](class_basematerial3d.md) | `4.0` |
| [bool](class_bool.md) | [no_depth_test](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [normal_enabled](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [normal_scale](class_basematerial3d.md) | `1.0` |
| [Texture2D](class_texture2d.md) | [normal_texture](class_basematerial3d.md) |  |
| [Texture2D](class_texture2d.md) | [orm_texture](class_basematerial3d.md) |  |
| [bool](class_bool.md) | [particles_anim_enabled](class_basematerial3d.md) | `false` |
| [int](class_int.md) | [particles_anim_h_frames](class_basematerial3d.md) | `1` |
| [bool](class_bool.md) | [particles_anim_loop](class_basematerial3d.md) | `false` |
| [int](class_int.md) | [particles_anim_v_frames](class_basematerial3d.md) | `1` |
| [float](class_float.md) | [point_size](class_basematerial3d.md) | `1.0` |
| [float](class_float.md) | [proximity_fade_distance](class_basematerial3d.md) | `1.0` |
| [bool](class_bool.md) | [proximity_fade_enabled](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [refraction_enabled](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [refraction_scale](class_basematerial3d.md) | `0.05` |
| [Texture2D](class_texture2d.md) | [refraction_texture](class_basematerial3d.md) |  |
| [TextureChannel](class_basematerial3d.md) | [refraction_texture_channel](class_basematerial3d.md) | `0` |
| [float](class_float.md) | [rim](class_basematerial3d.md) | `1.0` |
| [bool](class_bool.md) | [rim_enabled](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [rim_texture](class_basematerial3d.md) |  |
| [float](class_float.md) | [rim_tint](class_basematerial3d.md) | `0.5` |
| [float](class_float.md) | [roughness](class_basematerial3d.md) | `1.0` |
| [Texture2D](class_texture2d.md) | [roughness_texture](class_basematerial3d.md) |  |
| [TextureChannel](class_basematerial3d.md) | [roughness_texture_channel](class_basematerial3d.md) | `0` |
| [ShadingMode](class_basematerial3d.md) | [shading_mode](class_basematerial3d.md) | `1` |
| [bool](class_bool.md) | [shadow_to_opacity](class_basematerial3d.md) | `false` |
| [SpecularMode](class_basematerial3d.md) | [specular_mode](class_basematerial3d.md) | `0` |
| [Color](class_color.md) | [stencil_color](class_basematerial3d.md) | `Color(0, 0, 0, 1)` |
| [StencilCompare](class_basematerial3d.md) | [stencil_compare](class_basematerial3d.md) | `0` |
| [int](class_int.md) | [stencil_flags](class_basematerial3d.md) | `0` |
| [StencilMode](class_basematerial3d.md) | [stencil_mode](class_basematerial3d.md) | `0` |
| [float](class_float.md) | [stencil_outline_thickness](class_basematerial3d.md) | `0.01` |
| [int](class_int.md) | [stencil_reference](class_basematerial3d.md) | `1` |
| [bool](class_bool.md) | [subsurf_scatter_enabled](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [subsurf_scatter_skin_mode](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [subsurf_scatter_strength](class_basematerial3d.md) | `0.0` |
| [Texture2D](class_texture2d.md) | [subsurf_scatter_texture](class_basematerial3d.md) |  |
| [float](class_float.md) | [subsurf_scatter_transmittance_boost](class_basematerial3d.md) | `0.0` |
| [Color](class_color.md) | [subsurf_scatter_transmittance_color](class_basematerial3d.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [subsurf_scatter_transmittance_depth](class_basematerial3d.md) | `0.1` |
| [bool](class_bool.md) | [subsurf_scatter_transmittance_enabled](class_basematerial3d.md) | `false` |
| [Texture2D](class_texture2d.md) | [subsurf_scatter_transmittance_texture](class_basematerial3d.md) |  |
| [TextureFilter](class_basematerial3d.md) | [texture_filter](class_basematerial3d.md) | `3` |
| [bool](class_bool.md) | [texture_repeat](class_basematerial3d.md) | `true` |
| [Transparency](class_basematerial3d.md) | [transparency](class_basematerial3d.md) | `0` |
| [bool](class_bool.md) | [use_fov_override](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [use_particle_trails](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [use_point_size](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [use_z_clip_scale](class_basematerial3d.md) | `false` |
| [Vector3](class_vector3.md) | [uv1_offset](class_basematerial3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [uv1_scale](class_basematerial3d.md) | `Vector3(1, 1, 1)` |
| [bool](class_bool.md) | [uv1_triplanar](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [uv1_triplanar_sharpness](class_basematerial3d.md) | `1.0` |
| [bool](class_bool.md) | [uv1_world_triplanar](class_basematerial3d.md) | `false` |
| [Vector3](class_vector3.md) | [uv2_offset](class_basematerial3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [uv2_scale](class_basematerial3d.md) | `Vector3(1, 1, 1)` |
| [bool](class_bool.md) | [uv2_triplanar](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [uv2_triplanar_sharpness](class_basematerial3d.md) | `1.0` |
| [bool](class_bool.md) | [uv2_world_triplanar](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [vertex_color_is_srgb](class_basematerial3d.md) | `false` |
| [bool](class_bool.md) | [vertex_color_use_as_albedo](class_basematerial3d.md) | `false` |
| [float](class_float.md) | [z_clip_scale](class_basematerial3d.md) | `1.0` |

## Methods

| [bool](class_bool.md) | [get_feature](class_basematerial3d.md)(feature\: [Feature](class_basematerial3d.md)) \|const\| |
| --- | --- |
| [bool](class_bool.md) | [get_flag](class_basematerial3d.md)(flag\: [Flags](class_basematerial3d.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_texture](class_basematerial3d.md)(param\: [TextureParam](class_basematerial3d.md)) \|const\| |
| \|void\| | [set_feature](class_basematerial3d.md)(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_flag](class_basematerial3d.md)(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_texture](class_basematerial3d.md)(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md)) |

----

## Enumerations

enum **TextureParam**: [🔗](class_basematerial3d.md)

[TextureParam](class_basematerial3d.md) **TEXTURE_ALBEDO** = `0`

Texture specifying per-pixel color.

[TextureParam](class_basematerial3d.md) **TEXTURE_METALLIC** = `1`

Texture specifying per-pixel metallic value.

[TextureParam](class_basematerial3d.md) **TEXTURE_ROUGHNESS** = `2`

Texture specifying per-pixel roughness value.

[TextureParam](class_basematerial3d.md) **TEXTURE_EMISSION** = `3`

Texture specifying per-pixel emission color.

[TextureParam](class_basematerial3d.md) **TEXTURE_NORMAL** = `4`

Texture specifying per-pixel normal vector.

[TextureParam](class_basematerial3d.md) **TEXTURE_BENT_NORMAL** = `18`

Texture specifying per-pixel bent normal vector.

[TextureParam](class_basematerial3d.md) **TEXTURE_RIM** = `5`

Texture specifying per-pixel rim value.

[TextureParam](class_basematerial3d.md) **TEXTURE_CLEARCOAT** = `6`

Texture specifying per-pixel clearcoat value.

[TextureParam](class_basematerial3d.md) **TEXTURE_FLOWMAP** = `7`

Texture specifying per-pixel flowmap direction for use with [anisotropy](class_basematerial3d.md).

[TextureParam](class_basematerial3d.md) **TEXTURE_AMBIENT_OCCLUSION** = `8`

Texture specifying per-pixel ambient occlusion value.

[TextureParam](class_basematerial3d.md) **TEXTURE_HEIGHTMAP** = `9`

Texture specifying per-pixel height.

[TextureParam](class_basematerial3d.md) **TEXTURE_SUBSURFACE_SCATTERING** = `10`

Texture specifying per-pixel subsurface scattering.

[TextureParam](class_basematerial3d.md) **TEXTURE_SUBSURFACE_TRANSMITTANCE** = `11`

Texture specifying per-pixel transmittance for subsurface scattering.

[TextureParam](class_basematerial3d.md) **TEXTURE_BACKLIGHT** = `12`

Texture specifying per-pixel backlight color.

[TextureParam](class_basematerial3d.md) **TEXTURE_REFRACTION** = `13`

Texture specifying per-pixel refraction strength.

[TextureParam](class_basematerial3d.md) **TEXTURE_DETAIL_MASK** = `14`

Texture specifying per-pixel detail mask blending value.

[TextureParam](class_basematerial3d.md) **TEXTURE_DETAIL_ALBEDO** = `15`

Texture specifying per-pixel detail color.

[TextureParam](class_basematerial3d.md) **TEXTURE_DETAIL_NORMAL** = `16`

Texture specifying per-pixel detail normal.

[TextureParam](class_basematerial3d.md) **TEXTURE_ORM** = `17`

Texture holding ambient occlusion, roughness, and metallic.

[TextureParam](class_basematerial3d.md) **TEXTURE_MAX** = `19`

Represents the size of the [TextureParam](class_basematerial3d.md) enum.

----

enum **TextureFilter**: [🔗](class_basematerial3d.md)

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_NEAREST** = `0`

The texture filter reads from the nearest pixel only. This makes the texture look pixelated from up close, and grainy from a distance (due to mipmaps not being sampled).

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_LINEAR** = `1`

The texture filter blends between the nearest 4 pixels. This makes the texture look smooth from up close, and grainy from a distance (due to mipmaps not being sampled).

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_NEAREST_WITH_MIPMAPS** = `2`

The texture filter reads from the nearest pixel and blends between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look pixelated from up close, and smooth from a distance.

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_LINEAR_WITH_MIPMAPS** = `3`

The texture filter blends between the nearest 4 pixels and between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look smooth from up close, and smooth from a distance.

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_NEAREST_WITH_MIPMAPS_ANISOTROPIC** = `4`

The texture filter reads from the nearest pixel and blends between 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`) based on the angle between the surface and the camera view. This makes the texture look pixelated from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting [ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level](class_projectsettings.md).

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC** = `5`

The texture filter blends between the nearest 4 pixels and blends between 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`) based on the angle between the surface and the camera view. This makes the texture look smooth from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting [ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level](class_projectsettings.md).

[TextureFilter](class_basematerial3d.md) **TEXTURE_FILTER_MAX** = `6`

Represents the size of the [TextureFilter](class_basematerial3d.md) enum.

----

enum **DetailUV**: [🔗](class_basematerial3d.md)

[DetailUV](class_basematerial3d.md) **DETAIL_UV_1** = `0`

Use `UV` with the detail texture.

[DetailUV](class_basematerial3d.md) **DETAIL_UV_2** = `1`

Use `UV2` with the detail texture.

----

enum **Transparency**: [🔗](class_basematerial3d.md)

[Transparency](class_basematerial3d.md) **TRANSPARENCY_DISABLED** = `0`

The material will not use transparency. This is the fastest to render.

[Transparency](class_basematerial3d.md) **TRANSPARENCY_ALPHA** = `1`

The material will use the texture's alpha values for transparency. This is the slowest to render, and disables shadow casting.

[Transparency](class_basematerial3d.md) **TRANSPARENCY_ALPHA_SCISSOR** = `2`

The material will cut off all values below a threshold, the rest will remain opaque. The opaque portions will be rendered in the depth prepass. This is faster to render than alpha blending, but slower than opaque rendering. This also supports casting shadows. For textures using this mode see the `Preserve Alpha Test Coverage` option in the texture import settings to improve distant rendering and popping.

[Transparency](class_basematerial3d.md) **TRANSPARENCY_ALPHA_HASH** = `3`

The material will cut off all values below a spatially-deterministic threshold, the rest will remain opaque. This is faster to render than alpha blending, but slower than opaque rendering. This also supports casting shadows. Alpha hashing is suited for hair rendering.

[Transparency](class_basematerial3d.md) **TRANSPARENCY_ALPHA_DEPTH_PRE_PASS** = `4`

The material will use the texture's alpha value for transparency, but will discard fragments with an alpha of less than 0.99 during the depth prepass and fragments with an alpha less than 0.1 during the shadow pass. This also supports casting shadows.

[Transparency](class_basematerial3d.md) **TRANSPARENCY_MAX** = `5`

Represents the size of the [Transparency](class_basematerial3d.md) enum.

----

enum **ShadingMode**: [🔗](class_basematerial3d.md)

[ShadingMode](class_basematerial3d.md) **SHADING_MODE_UNSHADED** = `0`

The object will not receive shadows. This is the fastest to render, but it disables all interactions with lights.

[ShadingMode](class_basematerial3d.md) **SHADING_MODE_PER_PIXEL** = `1`

The object will be shaded per pixel. Useful for realistic shading effects.

[ShadingMode](class_basematerial3d.md) **SHADING_MODE_PER_VERTEX** = `2`

The object will be shaded per vertex. Useful when you want cheaper shaders and do not care about visual quality.

[ShadingMode](class_basematerial3d.md) **SHADING_MODE_MAX** = `3`

Represents the size of the [ShadingMode](class_basematerial3d.md) enum.

----

enum **Feature**: [🔗](class_basematerial3d.md)

[Feature](class_basematerial3d.md) **FEATURE_EMISSION** = `0`

Constant for setting [emission_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_NORMAL_MAPPING** = `1`

Constant for setting [normal_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_RIM** = `2`

Constant for setting [rim_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_CLEARCOAT** = `3`

Constant for setting [clearcoat_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_ANISOTROPY** = `4`

Constant for setting [anisotropy_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_AMBIENT_OCCLUSION** = `5`

Constant for setting [ao_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_HEIGHT_MAPPING** = `6`

Constant for setting [heightmap_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_SUBSURFACE_SCATTERING** = `7`

Constant for setting [subsurf_scatter_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_SUBSURFACE_TRANSMITTANCE** = `8`

Constant for setting [subsurf_scatter_transmittance_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_BACKLIGHT** = `9`

Constant for setting [backlight_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_REFRACTION** = `10`

Constant for setting [refraction_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_DETAIL** = `11`

Constant for setting [detail_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_BENT_NORMAL_MAPPING** = `12`

Constant for setting [bent_normal_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_PARTICLES_ANIMATION** = `13`

Constant for setting [particles_anim_enabled](class_basematerial3d.md).

[Feature](class_basematerial3d.md) **FEATURE_MAX** = `14`

Represents the size of the [Feature](class_basematerial3d.md) enum.

----

enum **BlendMode**: [🔗](class_basematerial3d.md)

[BlendMode](class_basematerial3d.md) **BLEND_MODE_MIX** = `0`

Default blend mode. The color of the object is blended over the background based on the object's alpha value.

[BlendMode](class_basematerial3d.md) **BLEND_MODE_ADD** = `1`

The color of the object is added to the background.

[BlendMode](class_basematerial3d.md) **BLEND_MODE_SUB** = `2`

The color of the object is subtracted from the background.

[BlendMode](class_basematerial3d.md) **BLEND_MODE_MUL** = `3`

The color of the object is multiplied by the background.

[BlendMode](class_basematerial3d.md) **BLEND_MODE_PREMULT_ALPHA** = `4`

The color of the object is added to the background and the alpha channel is used to mask out the background. This is effectively a hybrid of the blend mix and add modes, useful for effects like fire where you want the flame to add but the smoke to mix. By default, this works with unshaded materials using premultiplied textures. For shaded materials, use the `PREMUL_ALPHA_FACTOR` built-in so that lighting can be modulated as well.

----

enum **AlphaAntiAliasing**: [🔗](class_basematerial3d.md)

[AlphaAntiAliasing](class_basematerial3d.md) **ALPHA_ANTIALIASING_OFF** = `0`

Disables Alpha AntiAliasing for the material.

[AlphaAntiAliasing](class_basematerial3d.md) **ALPHA_ANTIALIASING_ALPHA_TO_COVERAGE** = `1`

Enables AlphaToCoverage. Alpha values in the material are passed to the AntiAliasing sample mask.

[AlphaAntiAliasing](class_basematerial3d.md) **ALPHA_ANTIALIASING_ALPHA_TO_COVERAGE_AND_TO_ONE** = `2`

Enables AlphaToCoverage and forces all non-zero alpha values to `1`. Alpha values in the material are passed to the AntiAliasing sample mask.

----

enum **DepthDrawMode**: [🔗](class_basematerial3d.md)

[DepthDrawMode](class_basematerial3d.md) **DEPTH_DRAW_OPAQUE_ONLY** = `0`

Default depth draw mode. Depth is drawn only for opaque objects during the opaque prepass (if any) and during the opaque pass.

[DepthDrawMode](class_basematerial3d.md) **DEPTH_DRAW_ALWAYS** = `1`

Objects will write to depth during the opaque and the transparent passes. Transparent objects that are close to the camera may obscure other transparent objects behind them.

**Note:** This does not influence whether transparent objects are included in the depth prepass or not. For that, see [Transparency](class_basematerial3d.md).

[DepthDrawMode](class_basematerial3d.md) **DEPTH_DRAW_DISABLED** = `2`

Objects will not write their depth to the depth buffer, even during the depth prepass (if enabled).

----

enum **DepthTest**: [🔗](class_basematerial3d.md)

[DepthTest](class_basematerial3d.md) **DEPTH_TEST_DEFAULT** = `0`

Depth test will discard the pixel if it is behind other pixels.

[DepthTest](class_basematerial3d.md) **DEPTH_TEST_INVERTED** = `1`

Depth test will discard the pixel if it is in front of other pixels. Useful for stencil effects.

----

enum **CullMode**: [🔗](class_basematerial3d.md)

[CullMode](class_basematerial3d.md) **CULL_BACK** = `0`

Default cull mode. The back of the object is culled when not visible. Back face triangles will be culled when facing the camera. This results in only the front side of triangles being drawn. For closed-surface meshes, this means that only the exterior of the mesh will be visible.

[CullMode](class_basematerial3d.md) **CULL_FRONT** = `1`

Front face triangles will be culled when facing the camera. This results in only the back side of triangles being drawn. For closed-surface meshes, this means that the interior of the mesh will be drawn instead of the exterior.

[CullMode](class_basematerial3d.md) **CULL_DISABLED** = `2`

No face culling is performed; both the front face and back face will be visible.

----

enum **Flags**: [🔗](class_basematerial3d.md)

[Flags](class_basematerial3d.md) **FLAG_DISABLE_DEPTH_TEST** = `0`

Disables the depth test, so this object is drawn on top of all others drawn before it. This puts the object in the transparent draw pass where it is sorted based on distance to camera. Objects drawn after it in the draw order may cover it. This also disables writing to depth.

[Flags](class_basematerial3d.md) **FLAG_ALBEDO_FROM_VERTEX_COLOR** = `1`

Set `ALBEDO` to the per-vertex color specified in the mesh.

[Flags](class_basematerial3d.md) **FLAG_SRGB_VERTEX_COLOR** = `2`

Vertex colors are considered to be stored in nonlinear sRGB encoding and are converted to linear encoding during rendering. See also [vertex_color_is_srgb](class_basematerial3d.md).

**Note:** Only effective when using the Forward+ and Mobile rendering methods.

[Flags](class_basematerial3d.md) **FLAG_USE_POINT_SIZE** = `3`

Uses point size to alter the size of primitive points. Also changes the albedo texture lookup to use `POINT_COORD` instead of `UV`.

[Flags](class_basematerial3d.md) **FLAG_FIXED_SIZE** = `4`

Object is scaled by depth so that it always appears the same size on screen.

[Flags](class_basematerial3d.md) **FLAG_BILLBOARD_KEEP_SCALE** = `5`

Shader will keep the scale set for the mesh. Otherwise the scale is lost when billboarding. Only applies when [billboard_mode](class_basematerial3d.md) is [BILLBOARD_ENABLED](class_basematerial3d.md).

[Flags](class_basematerial3d.md) **FLAG_UV1_USE_TRIPLANAR** = `6`

Use triplanar texture lookup for all texture lookups that would normally use `UV`.

[Flags](class_basematerial3d.md) **FLAG_UV2_USE_TRIPLANAR** = `7`

Use triplanar texture lookup for all texture lookups that would normally use `UV2`.

[Flags](class_basematerial3d.md) **FLAG_UV1_USE_WORLD_TRIPLANAR** = `8`

Use triplanar texture lookup for all texture lookups that would normally use `UV`.

[Flags](class_basematerial3d.md) **FLAG_UV2_USE_WORLD_TRIPLANAR** = `9`

Use triplanar texture lookup for all texture lookups that would normally use `UV2`.

[Flags](class_basematerial3d.md) **FLAG_AO_ON_UV2** = `10`

Use `UV2` coordinates to look up from the [ao_texture](class_basematerial3d.md).

[Flags](class_basematerial3d.md) **FLAG_EMISSION_ON_UV2** = `11`

Use `UV2` coordinates to look up from the [emission_texture](class_basematerial3d.md).

[Flags](class_basematerial3d.md) **FLAG_ALBEDO_TEXTURE_FORCE_SRGB** = `12`

Forces the shader to convert albedo from nonlinear sRGB encoding to linear encoding. See also [albedo_texture_force_srgb](class_basematerial3d.md).

[Flags](class_basematerial3d.md) **FLAG_DONT_RECEIVE_SHADOWS** = `13`

Disables receiving shadows from other objects.

[Flags](class_basematerial3d.md) **FLAG_DISABLE_AMBIENT_LIGHT** = `14`

Disables receiving ambient light.

[Flags](class_basematerial3d.md) **FLAG_USE_SHADOW_TO_OPACITY** = `15`

Enables the shadow to opacity feature.

[Flags](class_basematerial3d.md) **FLAG_USE_TEXTURE_REPEAT** = `16`

Enables the texture to repeat when UV coordinates are outside the 0-1 range. If using one of the linear filtering modes, this can result in artifacts at the edges of a texture when the sampler filters across the edges of the texture.

[Flags](class_basematerial3d.md) **FLAG_INVERT_HEIGHTMAP** = `17`

Invert values read from a depth texture to convert them to height values (heightmap).

[Flags](class_basematerial3d.md) **FLAG_SUBSURFACE_MODE_SKIN** = `18`

Enables the skin mode for subsurface scattering which is used to improve the look of subsurface scattering when used for human skin.

[Flags](class_basematerial3d.md) **FLAG_PARTICLE_TRAILS_MODE** = `19`

Enables parts of the shader required for [GPUParticles3D](class_gpuparticles3d.md) trails to function. This also requires using a mesh with appropriate skinning, such as [RibbonTrailMesh](class_ribbontrailmesh.md) or [TubeTrailMesh](class_tubetrailmesh.md). Enabling this feature outside of materials used in [GPUParticles3D](class_gpuparticles3d.md) meshes will break material rendering.

[Flags](class_basematerial3d.md) **FLAG_ALBEDO_TEXTURE_MSDF** = `20`

Enables multichannel signed distance field rendering shader.

[Flags](class_basematerial3d.md) **FLAG_DISABLE_FOG** = `21`

Disables receiving depth-based or volumetric fog.

[Flags](class_basematerial3d.md) **FLAG_DISABLE_SPECULAR_OCCLUSION** = `22`

Disables specular occlusion.

[Flags](class_basematerial3d.md) **FLAG_USE_Z_CLIP_SCALE** = `23`

Enables using [z_clip_scale](class_basematerial3d.md).

[Flags](class_basematerial3d.md) **FLAG_USE_FOV_OVERRIDE** = `24`

Enables using [fov_override](class_basematerial3d.md).

[Flags](class_basematerial3d.md) **FLAG_MAX** = `25`

Represents the size of the [Flags](class_basematerial3d.md) enum.

----

enum **DiffuseMode**: [🔗](class_basematerial3d.md)

[DiffuseMode](class_basematerial3d.md) **DIFFUSE_BURLEY** = `0`

Default diffuse scattering algorithm.

[DiffuseMode](class_basematerial3d.md) **DIFFUSE_LAMBERT** = `1`

Diffuse scattering ignores roughness.

[DiffuseMode](class_basematerial3d.md) **DIFFUSE_LAMBERT_WRAP** = `2`

Extends Lambert to cover more than 90 degrees when roughness increases.

[DiffuseMode](class_basematerial3d.md) **DIFFUSE_TOON** = `3`

Uses a hard cut for lighting, with smoothing affected by roughness.

----

enum **SpecularMode**: [🔗](class_basematerial3d.md)

[SpecularMode](class_basematerial3d.md) **SPECULAR_SCHLICK_GGX** = `0`

Default specular blob.

**Note:** Forward+ uses multiscattering for more accurate reflections, although the impact of multiscattering is more noticeable on rough metallic surfaces than on smooth, non-metallic surfaces.

**Note:** Mobile and Compatibility don't perform multiscattering for performance reasons. Instead, they perform single scattering, which means rough metallic surfaces may look slightly darker than intended.

[SpecularMode](class_basematerial3d.md) **SPECULAR_TOON** = `1`

Toon blob which changes size based on roughness.

[SpecularMode](class_basematerial3d.md) **SPECULAR_DISABLED** = `2`

No specular blob. This is slightly faster to render than other specular modes.

----

enum **BillboardMode**: [🔗](class_basematerial3d.md)

[BillboardMode](class_basematerial3d.md) **BILLBOARD_DISABLED** = `0`

Billboard mode is disabled.

[BillboardMode](class_basematerial3d.md) **BILLBOARD_ENABLED** = `1`

The object's Z axis will always face the camera.

[BillboardMode](class_basematerial3d.md) **BILLBOARD_FIXED_Y** = `2`

The object's X axis will always face the camera.

[BillboardMode](class_basematerial3d.md) **BILLBOARD_PARTICLES** = `3`

Used for particle systems when assigned to [GPUParticles3D](class_gpuparticles3d.md) and [CPUParticles3D](class_cpuparticles3d.md) nodes (flipbook animation). Enables `particles_anim_*` properties.

The [ParticleProcessMaterial.anim_speed_min](class_particleprocessmaterial.md) or [CPUParticles3D.anim_speed_min](class_cpuparticles3d.md) should also be set to a value bigger than zero for the animation to play.

For animations without bilboarding, see [particles_anim_enabled](class_basematerial3d.md).

----

enum **TextureChannel**: [🔗](class_basematerial3d.md)

[TextureChannel](class_basematerial3d.md) **TEXTURE_CHANNEL_RED** = `0`

Used to read from the red channel of a texture.

[TextureChannel](class_basematerial3d.md) **TEXTURE_CHANNEL_GREEN** = `1`

Used to read from the green channel of a texture.

[TextureChannel](class_basematerial3d.md) **TEXTURE_CHANNEL_BLUE** = `2`

Used to read from the blue channel of a texture.

[TextureChannel](class_basematerial3d.md) **TEXTURE_CHANNEL_ALPHA** = `3`

Used to read from the alpha channel of a texture.

[TextureChannel](class_basematerial3d.md) **TEXTURE_CHANNEL_GRAYSCALE** = `4`

Used to read from the linear (non-perceptual) average of the red, green and blue channels of a texture.

----

enum **EmissionOperator**: [🔗](class_basematerial3d.md)

[EmissionOperator](class_basematerial3d.md) **EMISSION_OP_ADD** = `0`

Adds the emission color to the color from the emission texture.

[EmissionOperator](class_basematerial3d.md) **EMISSION_OP_MULTIPLY** = `1`

Multiplies the emission color by the color from the emission texture.

----

enum **DistanceFadeMode**: [🔗](class_basematerial3d.md)

[DistanceFadeMode](class_basematerial3d.md) **DISTANCE_FADE_DISABLED** = `0`

Do not use distance fade.

[DistanceFadeMode](class_basematerial3d.md) **DISTANCE_FADE_PIXEL_ALPHA** = `1`

Smoothly fades the object out based on each pixel's distance from the camera using the alpha channel.

[DistanceFadeMode](class_basematerial3d.md) **DISTANCE_FADE_PIXEL_DITHER** = `2`

Smoothly fades the object out based on each pixel's distance from the camera using a dithering approach. Dithering discards pixels based on a set pattern to smoothly fade without enabling transparency. On certain hardware, this can be faster than [DISTANCE_FADE_PIXEL_ALPHA](class_basematerial3d.md).

[DistanceFadeMode](class_basematerial3d.md) **DISTANCE_FADE_OBJECT_DITHER** = `3`

Smoothly fades the object out based on the object's distance from the camera using a dithering approach. Dithering discards pixels based on a set pattern to smoothly fade without enabling transparency. On certain hardware, this can be faster than [DISTANCE_FADE_PIXEL_ALPHA](class_basematerial3d.md) and [DISTANCE_FADE_PIXEL_DITHER](class_basematerial3d.md).

----

enum **StencilMode**: [🔗](class_basematerial3d.md)

[StencilMode](class_basematerial3d.md) **STENCIL_MODE_DISABLED** = `0`

Disables stencil operations.

[StencilMode](class_basematerial3d.md) **STENCIL_MODE_OUTLINE** = `1`

Stencil preset which applies an outline to the object.

**Note:** Requires a [Material.next_pass](class_material.md) material which will be automatically applied. Any manual changes made to [Material.next_pass](class_material.md) will be lost when the stencil properties are modified or the scene is reloaded. To safely apply a [Material.next_pass](class_material.md) material on a material that uses stencil presets, use [GeometryInstance3D.material_overlay](class_geometryinstance3d.md) instead.

[StencilMode](class_basematerial3d.md) **STENCIL_MODE_XRAY** = `2`

Stencil preset which shows a silhouette of the object behind walls.

**Note:** Requires a [Material.next_pass](class_material.md) material which will be automatically applied. Any manual changes made to [Material.next_pass](class_material.md) will be lost when the stencil properties are modified or the scene is reloaded. To safely apply a [Material.next_pass](class_material.md) material on a material that uses stencil presets, use [GeometryInstance3D.material_overlay](class_geometryinstance3d.md) instead.

[StencilMode](class_basematerial3d.md) **STENCIL_MODE_CUSTOM** = `3`

Enables stencil operations without a preset.

----

enum **StencilFlags**: [🔗](class_basematerial3d.md)

[StencilFlags](class_basematerial3d.md) **STENCIL_FLAG_READ** = `1`

The material will only be rendered where it passes a stencil comparison with existing stencil buffer values.

[StencilFlags](class_basematerial3d.md) **STENCIL_FLAG_WRITE** = `2`

The material will write the reference value to the stencil buffer where it passes the depth test.

[StencilFlags](class_basematerial3d.md) **STENCIL_FLAG_WRITE_DEPTH_FAIL** = `4`

The material will write the reference value to the stencil buffer where it fails the depth test.

----

enum **StencilCompare**: [🔗](class_basematerial3d.md)

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_ALWAYS** = `0`

Always passes the stencil test.

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_LESS** = `1`

Passes the stencil test when the reference value is less than the existing stencil value.

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_EQUAL** = `2`

Passes the stencil test when the reference value is equal to the existing stencil value.

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_LESS_OR_EQUAL** = `3`

Passes the stencil test when the reference value is less than or equal to the existing stencil value.

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_GREATER** = `4`

Passes the stencil test when the reference value is greater than the existing stencil value.

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_NOT_EQUAL** = `5`

Passes the stencil test when the reference value is not equal to the existing stencil value.

[StencilCompare](class_basematerial3d.md) **STENCIL_COMPARE_GREATER_OR_EQUAL** = `6`

Passes the stencil test when the reference value is greater than or equal to the existing stencil value.

----

## Property Descriptions

[Color](class_color.md) **albedo_color** = `Color(1, 1, 1, 1)` [🔗](class_basematerial3d.md)

- |void| **set_albedo**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_albedo**()

The material's base color.

**Note:** If [detail_enabled](class_basematerial3d.md) is `true` and a [detail_albedo](class_basematerial3d.md) texture is specified, [albedo_color](class_basematerial3d.md) will *not* modulate the detail texture. This can be used to color partial areas of a material by not specifying an albedo texture and using a transparent [detail_albedo](class_basematerial3d.md) texture instead.

----

[Texture2D](class_texture2d.md) **albedo_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture to multiply by [albedo_color](class_basematerial3d.md). Used for basic texturing of objects.

If the texture appears unexpectedly too dark or too bright, check [albedo_texture_force_srgb](class_basematerial3d.md).

----

[bool](class_bool.md) **albedo_texture_force_srgb** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, forces a conversion of the [albedo_texture](class_basematerial3d.md) from nonlinear sRGB encoding to linear encoding. See also [vertex_color_is_srgb](class_basematerial3d.md).

This should only be enabled when needed (typically when using a [ViewportTexture](class_viewporttexture.md) as [albedo_texture](class_basematerial3d.md)). If [albedo_texture_force_srgb](class_basematerial3d.md) is `true` when it shouldn't be, the texture will appear to be too dark. If [albedo_texture_force_srgb](class_basematerial3d.md) is `false` when it shouldn't be, the texture will appear to be too bright.

----

[bool](class_bool.md) **albedo_texture_msdf** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

Enables multichannel signed distance field rendering shader. Use [msdf_pixel_range](class_basematerial3d.md) and [msdf_outline_size](class_basematerial3d.md) to configure MSDF parameters.

----

[float](class_float.md) **alpha_antialiasing_edge** [🔗](class_basematerial3d.md)

- |void| **set_alpha_antialiasing_edge**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_antialiasing_edge**()

Threshold at which antialiasing will be applied on the alpha channel.

----

[AlphaAntiAliasing](class_basematerial3d.md) **alpha_antialiasing_mode** [🔗](class_basematerial3d.md)

- |void| **set_alpha_antialiasing**(value\: [AlphaAntiAliasing](class_basematerial3d.md))
- [AlphaAntiAliasing](class_basematerial3d.md) **get_alpha_antialiasing**()

The type of alpha antialiasing to apply.

----

[float](class_float.md) **alpha_hash_scale** [🔗](class_basematerial3d.md)

- |void| **set_alpha_hash_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_hash_scale**()

The hashing scale for Alpha Hash. Recommended values between `0` and `2`.

----

[float](class_float.md) **alpha_scissor_threshold** [🔗](class_basematerial3d.md)

- |void| **set_alpha_scissor_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_scissor_threshold**()

Threshold at which the alpha scissor will discard values. Higher values will result in more pixels being discarded. If the material becomes too opaque at a distance, try increasing [alpha_scissor_threshold](class_basematerial3d.md). If the material disappears at a distance, try decreasing [alpha_scissor_threshold](class_basematerial3d.md).

----

[float](class_float.md) **anisotropy** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_anisotropy**(value\: [float](class_float.md))
- [float](class_float.md) **get_anisotropy**()

The strength of the anisotropy effect. This is multiplied by [anisotropy_flowmap](class_basematerial3d.md)'s alpha channel if a texture is defined there and the texture contains an alpha channel.

----

[bool](class_bool.md) **anisotropy_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, anisotropy is enabled. Anisotropy changes the shape of the specular blob and aligns it to tangent space. This is useful for brushed aluminum and hair reflections.

**Note:** Mesh tangents are needed for anisotropy to work. If the mesh does not contain tangents, the anisotropy effect will appear broken.

**Note:** Material anisotropy should not to be confused with anisotropic texture filtering, which can be enabled by setting [texture_filter](class_basematerial3d.md) to [TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **anisotropy_flowmap** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that offsets the tangent map for anisotropy calculations and optionally controls the anisotropy effect (if an alpha channel is present). The flowmap texture is expected to be a derivative map, with the red channel representing distortion on the X axis and green channel representing distortion on the Y axis. Values below 0.5 will result in negative distortion, whereas values above 0.5 will result in positive distortion.

If present, the texture's alpha channel will be used to multiply the strength of the [anisotropy](class_basematerial3d.md) effect. Fully opaque pixels will keep the anisotropy effect's original strength while fully transparent pixels will disable the anisotropy effect entirely. The flowmap texture's blue channel is ignored.

----

[bool](class_bool.md) **ao_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, ambient occlusion is enabled. Ambient occlusion darkens areas based on the [ao_texture](class_basematerial3d.md).

----

[float](class_float.md) **ao_light_affect** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_ao_light_affect**(value\: [float](class_float.md))
- [float](class_float.md) **get_ao_light_affect**()

Amount that ambient occlusion affects lighting from lights. If `0`, ambient occlusion only affects ambient light. If `1`, ambient occlusion affects lights just as much as it affects ambient light. This can be used to impact the strength of the ambient occlusion effect, but typically looks unrealistic.

----

[bool](class_bool.md) **ao_on_uv2** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, use `UV2` coordinates to look up from the [ao_texture](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **ao_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that defines the amount of ambient occlusion for a given point on the object.

----

[TextureChannel](class_basematerial3d.md) **ao_texture_channel** = `0` [🔗](class_basematerial3d.md)

- |void| **set_ao_texture_channel**(value\: [TextureChannel](class_basematerial3d.md))
- [TextureChannel](class_basematerial3d.md) **get_ao_texture_channel**()

Specifies the channel of the [ao_texture](class_basematerial3d.md) in which the ambient occlusion information is stored. This is useful when you store the information for multiple effects in a single texture. For example if you stored metallic in the red channel, roughness in the blue, and ambient occlusion in the green you could reduce the number of textures you use.

----

[Color](class_color.md) **backlight** = `Color(0, 0, 0, 1)` [🔗](class_basematerial3d.md)

- |void| **set_backlight**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_backlight**()

The color used by the backlight effect. Represents the light passing through an object.

----

[bool](class_bool.md) **backlight_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, the backlight effect is enabled. See also [subsurf_scatter_transmittance_enabled](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **backlight_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to control the backlight effect per-pixel. Added to [backlight](class_basematerial3d.md).

----

[bool](class_bool.md) **bent_normal_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, the bent normal map is enabled. This allows for more accurate indirect lighting and specular occlusion.

----

[Texture2D](class_texture2d.md) **bent_normal_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that specifies the average direction of incoming ambient light at a given pixel. The [bent_normal_texture](class_basematerial3d.md) only uses the red and green channels; the blue and alpha channels are ignored. The normal read from [bent_normal_texture](class_basematerial3d.md) is oriented around the surface normal provided by the [Mesh](class_mesh.md).

**Note:** A bent normal map is different from a regular normal map. When baking a bent normal map make sure to use **a cosine distribution** for the bent normal map to work correctly.

**Note:** The mesh must have both normals and tangents defined in its vertex data. Otherwise, the shading produced by the bent normal map will not look correct. If creating geometry with [SurfaceTool](class_surfacetool.md), you can use [SurfaceTool.generate_normals()](class_surfacetool.md) and [SurfaceTool.generate_tangents()](class_surfacetool.md) to automatically generate normals and tangents respectively.

**Note:** Godot expects the bent normal map to use X+, Y+, and Z+ coordinates. See [this page](http://wiki.polycount.com/wiki/Normal_Map_Technical_Details#Common_Swizzle_Coordinates) for a comparison of normal map coordinates expected by popular engines.

----

[bool](class_bool.md) **billboard_keep_scale** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the shader will keep the scale set for the mesh. Otherwise, the scale is lost when billboarding. Only applies when [billboard_mode](class_basematerial3d.md) is not [BILLBOARD_DISABLED](class_basematerial3d.md).

----

[BillboardMode](class_basematerial3d.md) **billboard_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_billboard_mode**(value\: [BillboardMode](class_basematerial3d.md))
- [BillboardMode](class_basematerial3d.md) **get_billboard_mode**()

Controls how the object faces the camera.

**Note:** Billboard mode is not suitable for VR because the left-right vector of the camera is not horizontal when the screen is attached to your head instead of on the table. See [GitHub issue #41567](https://github.com/godotengine/godot/issues/41567) for details.

----

[BlendMode](class_basematerial3d.md) **blend_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_blend_mode**(value\: [BlendMode](class_basematerial3d.md))
- [BlendMode](class_basematerial3d.md) **get_blend_mode**()

The material's blend mode.

**Note:** Values other than `Mix` force the object into the transparent pipeline.

----

[float](class_float.md) **clearcoat** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_clearcoat**(value\: [float](class_float.md))
- [float](class_float.md) **get_clearcoat**()

Sets the strength of the clearcoat effect. Setting to `0` looks the same as disabling the clearcoat effect.

----

[bool](class_bool.md) **clearcoat_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, clearcoat rendering is enabled. Adds a secondary transparent pass to the lighting calculation resulting in an added specular blob. This makes materials appear as if they have a clear layer on them that can be either glossy or rough.

**Note:** Clearcoat rendering is not visible if the material's [shading_mode](class_basematerial3d.md) is [SHADING_MODE_UNSHADED](class_basematerial3d.md).

----

[float](class_float.md) **clearcoat_roughness** = `0.5` [🔗](class_basematerial3d.md)

- |void| **set_clearcoat_roughness**(value\: [float](class_float.md))
- [float](class_float.md) **get_clearcoat_roughness**()

Sets the roughness of the clearcoat pass. A higher value results in a rougher clearcoat while a lower value results in a smoother clearcoat.

----

[Texture2D](class_texture2d.md) **clearcoat_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that defines the strength of the clearcoat effect and the glossiness of the clearcoat. Strength is specified in the red channel while glossiness is specified in the green channel.

----

[CullMode](class_basematerial3d.md) **cull_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_cull_mode**(value\: [CullMode](class_basematerial3d.md))
- [CullMode](class_basematerial3d.md) **get_cull_mode**()

Determines which side of the triangle to cull depending on whether the triangle faces towards or away from the camera.

----

[DepthDrawMode](class_basematerial3d.md) **depth_draw_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_depth_draw_mode**(value\: [DepthDrawMode](class_basematerial3d.md))
- [DepthDrawMode](class_basematerial3d.md) **get_depth_draw_mode**()

Determines when depth rendering takes place. See also [transparency](class_basematerial3d.md).

----

[DepthTest](class_basematerial3d.md) **depth_test** = `0` [🔗](class_basematerial3d.md)

- |void| **set_depth_test**(value\: [DepthTest](class_basematerial3d.md))
- [DepthTest](class_basematerial3d.md) **get_depth_test**()

**Experimental:** May be affected by future rendering pipeline changes.

Determines which comparison operator is used when testing depth.

**Note:** Changing [depth_test](class_basematerial3d.md) to a non-default value only has a visible effect when used on a transparent material, or a material that has [depth_draw_mode](class_basematerial3d.md) set to [DEPTH_DRAW_DISABLED](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **detail_albedo** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that specifies the color of the detail overlay. [detail_albedo](class_basematerial3d.md)'s alpha channel is used as a mask, even when the material is opaque. To use a dedicated texture as a mask, see [detail_mask](class_basematerial3d.md).

**Note:** [detail_albedo](class_basematerial3d.md) is *not* modulated by [albedo_color](class_basematerial3d.md).

----

[BlendMode](class_basematerial3d.md) **detail_blend_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_detail_blend_mode**(value\: [BlendMode](class_basematerial3d.md))
- [BlendMode](class_basematerial3d.md) **get_detail_blend_mode**()

Specifies how the [detail_albedo](class_basematerial3d.md) should blend with the current `ALBEDO`.

----

[bool](class_bool.md) **detail_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, enables the detail overlay. Detail is a second texture that gets mixed over the surface of the object based on [detail_mask](class_basematerial3d.md) and [detail_albedo](class_basematerial3d.md)'s alpha channel. This can be used to add variation to objects, or to blend between two different albedo/normal textures.

----

[Texture2D](class_texture2d.md) **detail_mask** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to specify how the detail textures get blended with the base textures. [detail_mask](class_basematerial3d.md) can be used together with [detail_albedo](class_basematerial3d.md)'s alpha channel (if any).

----

[Texture2D](class_texture2d.md) **detail_normal** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that specifies the per-pixel normal of the detail overlay. The [detail_normal](class_basematerial3d.md) texture only uses the red and green channels; the blue and alpha channels are ignored. The normal read from [detail_normal](class_basematerial3d.md) is oriented around the surface normal provided by the [Mesh](class_mesh.md).

**Note:** Godot expects the normal map to use X+, Y+, and Z+ coordinates. See [this page](http://wiki.polycount.com/wiki/Normal_Map_Technical_Details#Common_Swizzle_Coordinates) for a comparison of normal map coordinates expected by popular engines.

----

[DetailUV](class_basematerial3d.md) **detail_uv_layer** = `0` [🔗](class_basematerial3d.md)

- |void| **set_detail_uv**(value\: [DetailUV](class_basematerial3d.md))
- [DetailUV](class_basematerial3d.md) **get_detail_uv**()

Specifies whether to use `UV` or `UV2` for the detail layer.

----

[DiffuseMode](class_basematerial3d.md) **diffuse_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_diffuse_mode**(value\: [DiffuseMode](class_basematerial3d.md))
- [DiffuseMode](class_basematerial3d.md) **get_diffuse_mode**()

The algorithm used for diffuse light scattering.

----

[bool](class_bool.md) **disable_ambient_light** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the object receives no ambient light.

----

[bool](class_bool.md) **disable_fog** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the object will not be affected by fog (neither volumetric nor depth fog). This is useful for unshaded or transparent materials (e.g. particles), which without this setting will be affected even if fully transparent.

----

[bool](class_bool.md) **disable_receive_shadows** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the object receives no shadow that would otherwise be cast onto it.

----

[bool](class_bool.md) **disable_specular_occlusion** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, disables specular occlusion even if [ProjectSettings.rendering/reflections/specular_occlusion/enabled](class_projectsettings.md) is `false`.

----

[float](class_float.md) **distance_fade_max_distance** = `10.0` [🔗](class_basematerial3d.md)

- |void| **set_distance_fade_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_max_distance**()

Distance at which the object appears fully opaque.

**Note:** If [distance_fade_max_distance](class_basematerial3d.md) is less than [distance_fade_min_distance](class_basematerial3d.md), the behavior will be reversed. The object will start to fade away at [distance_fade_max_distance](class_basematerial3d.md) and will fully disappear once it reaches [distance_fade_min_distance](class_basematerial3d.md).

----

[float](class_float.md) **distance_fade_min_distance** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_distance_fade_min_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_min_distance**()

Distance at which the object starts to become visible. If the object is less than this distance away, it will be invisible.

**Note:** If [distance_fade_min_distance](class_basematerial3d.md) is greater than [distance_fade_max_distance](class_basematerial3d.md), the behavior will be reversed. The object will start to fade away at [distance_fade_max_distance](class_basematerial3d.md) and will fully disappear once it reaches [distance_fade_min_distance](class_basematerial3d.md).

----

[DistanceFadeMode](class_basematerial3d.md) **distance_fade_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_distance_fade**(value\: [DistanceFadeMode](class_basematerial3d.md))
- [DistanceFadeMode](class_basematerial3d.md) **get_distance_fade**()

Specifies which type of fade to use. Can be any of the [DistanceFadeMode](class_basematerial3d.md)s.

----

[Color](class_color.md) **emission** = `Color(0, 0, 0, 1)` [🔗](class_basematerial3d.md)

- |void| **set_emission**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_emission**()

The emitted light's color. See [emission_enabled](class_basematerial3d.md).

----

[bool](class_bool.md) **emission_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, the body emits light. Emitting light makes the object appear brighter. The object can also cast light on other objects if a [VoxelGI](class_voxelgi.md), SDFGI, or [LightmapGI](class_lightmapgi.md) is used and this object is used in baked lighting.

----

[float](class_float.md) **emission_energy_multiplier** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_emission_energy_multiplier**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_energy_multiplier**()

Multiplier for emitted light. See [emission_enabled](class_basematerial3d.md).

----

[float](class_float.md) **emission_intensity** [🔗](class_basematerial3d.md)

- |void| **set_emission_intensity**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_intensity**()

Luminance of emitted light, measured in nits (candela per square meter). Only available when [ProjectSettings.rendering/lights_and_shadows/use_physical_light_units](class_projectsettings.md) is enabled. The default is roughly equivalent to an indoor lightbulb.

----

[bool](class_bool.md) **emission_on_uv2** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

Use `UV2` to read from the [emission_texture](class_basematerial3d.md).

----

[EmissionOperator](class_basematerial3d.md) **emission_operator** = `0` [🔗](class_basematerial3d.md)

- |void| **set_emission_operator**(value\: [EmissionOperator](class_basematerial3d.md))
- [EmissionOperator](class_basematerial3d.md) **get_emission_operator**()

Sets how [emission](class_basematerial3d.md) interacts with [emission_texture](class_basematerial3d.md). Can either add or multiply.

----

[Texture2D](class_texture2d.md) **emission_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that specifies how much surface emits light at a given point.

----

[bool](class_bool.md) **fixed_size** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the object is rendered at the same size regardless of distance. The object's size on screen is the same as if the camera was `1.0` units away from the object's origin, regardless of the actual distance from the camera. The [Camera3D](class_camera3d.md)'s field of view (or [Camera3D.size](class_camera3d.md) when in orthogonal/frustum mode) still affects the size the object is drawn at.

----

[float](class_float.md) **fov_override** = `75.0` [🔗](class_basematerial3d.md)

- |void| **set_fov_override**(value\: [float](class_float.md))
- [float](class_float.md) **get_fov_override**()

Overrides the [Camera3D](class_camera3d.md)'s field of view angle (in degrees).

**Note:** This behaves as if the field of view is set on a [Camera3D](class_camera3d.md) with [Camera3D.keep_aspect](class_camera3d.md) set to [Camera3D.KEEP_HEIGHT](class_camera3d.md). Additionally, it may not look correct on a non-perspective camera where the field of view setting is ignored.

----

[bool](class_bool.md) **grow** = `false` [🔗](class_basematerial3d.md)

- |void| **set_grow_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_grow_enabled**()

If `true`, enables the vertex grow setting. This can be used to create mesh-based outlines using a second material pass and its [cull_mode](class_basematerial3d.md) set to [CULL_FRONT](class_basematerial3d.md). See also [grow_amount](class_basematerial3d.md).

**Note:** Vertex growth cannot create new vertices, which means that visible gaps may occur in sharp corners. This can be alleviated by designing the mesh to use smooth normals exclusively using [face weighted normals](http://wiki.polycount.com/wiki/Face_weighted_normals) in the 3D authoring software. In this case, grow will be able to join every outline together, just like in the original mesh.

----

[float](class_float.md) **grow_amount** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_grow**(value\: [float](class_float.md))
- [float](class_float.md) **get_grow**()

Grows object vertices in the direction of their normals. Only effective if [grow](class_basematerial3d.md) is `true`.

----

[bool](class_bool.md) **heightmap_deep_parallax** = `false` [🔗](class_basematerial3d.md)

- |void| **set_heightmap_deep_parallax**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_heightmap_deep_parallax_enabled**()

If `true`, uses parallax occlusion mapping to represent depth in the material instead of simple offset mapping (see [heightmap_enabled](class_basematerial3d.md)). This results in a more convincing depth effect, but is much more expensive on the GPU. Only enable this on materials where it makes a significant visual difference.

----

[bool](class_bool.md) **heightmap_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, height mapping is enabled (also called "parallax mapping" or "depth mapping"). See also [normal_enabled](class_basematerial3d.md). Height mapping is a demanding feature on the GPU, so it should only be used on materials where it makes a significant visual difference.

**Note:** Height mapping is not supported if triplanar mapping is used on the same material. The value of [heightmap_enabled](class_basematerial3d.md) will be ignored if [uv1_triplanar](class_basematerial3d.md) is enabled.

----

[bool](class_bool.md) **heightmap_flip_binormal** = `false` [🔗](class_basematerial3d.md)

- |void| **set_heightmap_deep_parallax_flip_binormal**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_heightmap_deep_parallax_flip_binormal**()

If `true`, flips the mesh's binormal vectors when interpreting the height map. If the heightmap effect looks strange when the camera moves (even with a reasonable [heightmap_scale](class_basematerial3d.md)), try setting this to `true`.

----

[bool](class_bool.md) **heightmap_flip_tangent** = `false` [🔗](class_basematerial3d.md)

- |void| **set_heightmap_deep_parallax_flip_tangent**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_heightmap_deep_parallax_flip_tangent**()

If `true`, flips the mesh's tangent vectors when interpreting the height map. If the heightmap effect looks strange when the camera moves (even with a reasonable [heightmap_scale](class_basematerial3d.md)), try setting this to `true`.

----

[bool](class_bool.md) **heightmap_flip_texture** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, interprets the height map texture as a depth map, with brighter values appearing to be "lower" in altitude compared to darker values.

This can be enabled for compatibility with some materials authored for Godot 3.x. This is not necessary if the Invert import option was used to invert the depth map in Godot 3.x, in which case [heightmap_flip_texture](class_basematerial3d.md) should remain `false`.

----

[int](class_int.md) **heightmap_max_layers** [🔗](class_basematerial3d.md)

- |void| **set_heightmap_deep_parallax_max_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_heightmap_deep_parallax_max_layers**()

The number of layers to use for parallax occlusion mapping when the camera is up close to the material. Higher values result in a more convincing depth effect, especially in materials that have steep height changes. Higher values have a significant cost on the GPU, so it should only be increased on materials where it makes a significant visual difference.

**Note:** Only effective if [heightmap_deep_parallax](class_basematerial3d.md) is `true`.

----

[int](class_int.md) **heightmap_min_layers** [🔗](class_basematerial3d.md)

- |void| **set_heightmap_deep_parallax_min_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_heightmap_deep_parallax_min_layers**()

The number of layers to use for parallax occlusion mapping when the camera is far away from the material. Higher values result in a more convincing depth effect, especially in materials that have steep height changes. Higher values have a significant cost on the GPU, so it should only be increased on materials where it makes a significant visual difference.

**Note:** Only effective if [heightmap_deep_parallax](class_basematerial3d.md) is `true`.

----

[float](class_float.md) **heightmap_scale** = `5.0` [🔗](class_basematerial3d.md)

- |void| **set_heightmap_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_heightmap_scale**()

The heightmap scale to use for the parallax effect (see [heightmap_enabled](class_basematerial3d.md)). The default value is tuned so that the highest point (value = 255) appears to be 5 cm higher than the lowest point (value = 0). Higher values result in a deeper appearance, but may result in artifacts appearing when looking at the material from oblique angles, especially when the camera moves. Negative values can be used to invert the parallax effect, but this is different from inverting the texture using [heightmap_flip_texture](class_basematerial3d.md) as the material will also appear to be "closer" to the camera. In most cases, [heightmap_scale](class_basematerial3d.md) should be kept to a positive value.

**Note:** If the height map effect looks strange regardless of this value, try adjusting [heightmap_flip_binormal](class_basematerial3d.md) and [heightmap_flip_tangent](class_basematerial3d.md). See also [heightmap_texture](class_basematerial3d.md) for recommendations on authoring heightmap textures, as the way the heightmap texture is authored affects how [heightmap_scale](class_basematerial3d.md) behaves.

----

[Texture2D](class_texture2d.md) **heightmap_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

The texture to use as a height map. See also [heightmap_enabled](class_basematerial3d.md).

For best results, the texture should be normalized (with [heightmap_scale](class_basematerial3d.md) reduced to compensate). In [GIMP](https://gimp.org), this can be done using **Colors > Auto > Equalize**. If the texture only uses a small part of its available range, the parallax effect may look strange, especially when the camera moves.

**Note:** To reduce memory usage and improve loading times, you may be able to use a lower-resolution heightmap texture as most heightmaps are only comprised of low-frequency data.

----

[float](class_float.md) **metallic** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_metallic**(value\: [float](class_float.md))
- [float](class_float.md) **get_metallic**()

A high value makes the material appear more like a metal. Non-metals use their albedo as the diffuse color and add diffuse to the specular reflection. With non-metals, the reflection appears on top of the albedo color. Metals use their albedo as a multiplier to the specular reflection and set the diffuse color to black resulting in a tinted reflection. Materials work better when fully metal or fully non-metal, values between `0` and `1` should only be used for blending between metal and non-metal sections. To alter the amount of reflection use [roughness](class_basematerial3d.md).

----

[float](class_float.md) **metallic_specular** = `0.5` [🔗](class_basematerial3d.md)

- |void| **set_specular**(value\: [float](class_float.md))
- [float](class_float.md) **get_specular**()

Adjusts the strength of specular reflections. Specular reflections are composed of scene reflections and the specular lobe which is the bright spot that is reflected from light sources. When set to `0.0`, no specular reflections will be visible. This differs from the [SPECULAR_DISABLED](class_basematerial3d.md) [SpecularMode](class_basematerial3d.md) as [SPECULAR_DISABLED](class_basematerial3d.md) only applies to the specular lobe from the light source.

**Note:** Unlike [metallic](class_basematerial3d.md), this is not energy-conserving, so it should be left at `0.5` in most cases. See also [roughness](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **metallic_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to specify metallic for an object. This is multiplied by [metallic](class_basematerial3d.md).

----

[TextureChannel](class_basematerial3d.md) **metallic_texture_channel** = `0` [🔗](class_basematerial3d.md)

- |void| **set_metallic_texture_channel**(value\: [TextureChannel](class_basematerial3d.md))
- [TextureChannel](class_basematerial3d.md) **get_metallic_texture_channel**()

Specifies the channel of the [metallic_texture](class_basematerial3d.md) in which the metallic information is stored. This is useful when you store the information for multiple effects in a single texture. For example if you stored metallic in the red channel, roughness in the blue, and ambient occlusion in the green you could reduce the number of textures you use.

----

[float](class_float.md) **msdf_outline_size** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_msdf_outline_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_msdf_outline_size**()

The width of the shape outline.

----

[float](class_float.md) **msdf_pixel_range** = `4.0` [🔗](class_basematerial3d.md)

- |void| **set_msdf_pixel_range**(value\: [float](class_float.md))
- [float](class_float.md) **get_msdf_pixel_range**()

The width of the range around the shape between the minimum and maximum representable signed distance.

----

[bool](class_bool.md) **no_depth_test** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, depth testing is disabled and the object will be drawn in render order.

----

[bool](class_bool.md) **normal_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, normal mapping is enabled. This has a slight performance cost, especially on mobile GPUs.

----

[float](class_float.md) **normal_scale** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_normal_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_normal_scale**()

The strength of the normal map's effect.

----

[Texture2D](class_texture2d.md) **normal_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to specify the normal at a given pixel. The [normal_texture](class_basematerial3d.md) only uses the red and green channels; the blue and alpha channels are ignored. The normal read from [normal_texture](class_basematerial3d.md) is oriented around the surface normal provided by the [Mesh](class_mesh.md).

**Note:** The mesh must have both normals and tangents defined in its vertex data. Otherwise, the normal map won't render correctly and will only appear to darken the whole surface. If creating geometry with [SurfaceTool](class_surfacetool.md), you can use [SurfaceTool.generate_normals()](class_surfacetool.md) and [SurfaceTool.generate_tangents()](class_surfacetool.md) to automatically generate normals and tangents respectively.

**Note:** Godot expects the normal map to use X+, Y+, and Z+ coordinates. See [this page](http://wiki.polycount.com/wiki/Normal_Map_Technical_Details#Common_Swizzle_Coordinates) for a comparison of normal map coordinates expected by popular engines.

**Note:** If [detail_enabled](class_basematerial3d.md) is `true`, the [detail_albedo](class_basematerial3d.md) texture is drawn *below* the [normal_texture](class_basematerial3d.md). To display a normal map *above* the [detail_albedo](class_basematerial3d.md) texture, use [detail_normal](class_basematerial3d.md) instead.

----

[Texture2D](class_texture2d.md) **orm_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

The Occlusion/Roughness/Metallic texture to use. This is a more efficient replacement of [ao_texture](class_basematerial3d.md), [roughness_texture](class_basematerial3d.md) and [metallic_texture](class_basematerial3d.md) in [ORMMaterial3D](class_ormmaterial3d.md). Ambient occlusion is stored in the red channel. Roughness map is stored in the green channel. Metallic map is stored in the blue channel. The alpha channel is ignored.

----

[bool](class_bool.md) **particles_anim_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, enables `particles_anim_*` properties. The [ParticleProcessMaterial.anim_speed_min](class_particleprocessmaterial.md) or [CPUParticles3D.anim_speed_min](class_cpuparticles3d.md) should also be set to a value bigger than zero for the animation to play.

**Note:** For compatibility reasons, this property is ignored and always enabled when [billboard_mode](class_basematerial3d.md) is set to [BILLBOARD_PARTICLES](class_basematerial3d.md).

----

[int](class_int.md) **particles_anim_h_frames** = `1` [🔗](class_basematerial3d.md)

- |void| **set_particles_anim_h_frames**(value\: [int](class_int.md))
- [int](class_int.md) **get_particles_anim_h_frames**()

The number of horizontal frames in the particle sprite sheet.

Only enabled when [particles_anim_enabled](class_basematerial3d.md) is `true` or [billboard_mode](class_basematerial3d.md) is set to [BILLBOARD_PARTICLES](class_basematerial3d.md).

----

[bool](class_bool.md) **particles_anim_loop** = `false` [🔗](class_basematerial3d.md)

- |void| **set_particles_anim_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_particles_anim_loop**()

If `true`, particle animations are looped.

Only enabled when [particles_anim_enabled](class_basematerial3d.md) is `true` or [billboard_mode](class_basematerial3d.md) is set to [BILLBOARD_PARTICLES](class_basematerial3d.md).

----

[int](class_int.md) **particles_anim_v_frames** = `1` [🔗](class_basematerial3d.md)

- |void| **set_particles_anim_v_frames**(value\: [int](class_int.md))
- [int](class_int.md) **get_particles_anim_v_frames**()

The number of vertical frames in the particle sprite sheet.

Only enabled when [particles_anim_enabled](class_basematerial3d.md) is `true` or [billboard_mode](class_basematerial3d.md) is set to [BILLBOARD_PARTICLES](class_basematerial3d.md).

----

[float](class_float.md) **point_size** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_point_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_point_size**()

The point size in pixels. See [use_point_size](class_basematerial3d.md).

----

[float](class_float.md) **proximity_fade_distance** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_proximity_fade_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_proximity_fade_distance**()

Distance over which the fade effect takes place. The larger the distance the longer it takes for an object to fade.

----

[bool](class_bool.md) **proximity_fade_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_proximity_fade_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_proximity_fade_enabled**()

If `true`, the proximity fade effect is enabled. The proximity fade effect fades out each pixel based on its distance to another object.

----

[bool](class_bool.md) **refraction_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, the refraction effect is enabled. Distorts transparency based on light from behind the object.

**Note:** Refraction is implemented using the screen texture. Only opaque materials will appear in the refraction, since transparent materials do not appear in the screen texture.

----

[float](class_float.md) **refraction_scale** = `0.05` [🔗](class_basematerial3d.md)

- |void| **set_refraction**(value\: [float](class_float.md))
- [float](class_float.md) **get_refraction**()

The strength of the refraction effect.

----

[Texture2D](class_texture2d.md) **refraction_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture that controls the strength of the refraction per-pixel. Multiplied by [refraction_scale](class_basematerial3d.md).

----

[TextureChannel](class_basematerial3d.md) **refraction_texture_channel** = `0` [🔗](class_basematerial3d.md)

- |void| **set_refraction_texture_channel**(value\: [TextureChannel](class_basematerial3d.md))
- [TextureChannel](class_basematerial3d.md) **get_refraction_texture_channel**()

Specifies the channel of the [refraction_texture](class_basematerial3d.md) in which the refraction information is stored. This is useful when you store the information for multiple effects in a single texture. For example if you stored refraction in the red channel, roughness in the blue, and ambient occlusion in the green you could reduce the number of textures you use.

----

[float](class_float.md) **rim** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_rim**(value\: [float](class_float.md))
- [float](class_float.md) **get_rim**()

Sets the strength of the rim lighting effect.

----

[bool](class_bool.md) **rim_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, rim effect is enabled. Rim lighting increases the brightness at glancing angles on an object.

**Note:** Rim lighting is not visible if the material's [shading_mode](class_basematerial3d.md) is [SHADING_MODE_UNSHADED](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **rim_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to set the strength of the rim lighting effect per-pixel. Multiplied by [rim](class_basematerial3d.md).

----

[float](class_float.md) **rim_tint** = `0.5` [🔗](class_basematerial3d.md)

- |void| **set_rim_tint**(value\: [float](class_float.md))
- [float](class_float.md) **get_rim_tint**()

The amount of to blend light and albedo color when rendering rim effect. If `0` the light color is used, while `1` means albedo color is used. An intermediate value generally works best.

----

[float](class_float.md) **roughness** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_roughness**(value\: [float](class_float.md))
- [float](class_float.md) **get_roughness**()

Surface reflection. A value of `0` represents a perfect mirror while a value of `1` completely blurs the reflection. See also [metallic](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **roughness_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to control the roughness per-pixel. Multiplied by [roughness](class_basematerial3d.md).

----

[TextureChannel](class_basematerial3d.md) **roughness_texture_channel** = `0` [🔗](class_basematerial3d.md)

- |void| **set_roughness_texture_channel**(value\: [TextureChannel](class_basematerial3d.md))
- [TextureChannel](class_basematerial3d.md) **get_roughness_texture_channel**()

Specifies the channel of the [roughness_texture](class_basematerial3d.md) in which the roughness information is stored. This is useful when you store the information for multiple effects in a single texture. For example if you stored metallic in the red channel, roughness in the blue, and ambient occlusion in the green you could reduce the number of textures you use.

----

[ShadingMode](class_basematerial3d.md) **shading_mode** = `1` [🔗](class_basematerial3d.md)

- |void| **set_shading_mode**(value\: [ShadingMode](class_basematerial3d.md))
- [ShadingMode](class_basematerial3d.md) **get_shading_mode**()

Sets whether the shading takes place, per-pixel, per-vertex or unshaded. Per-vertex lighting is faster, making it the best choice for mobile applications, however it looks considerably worse than per-pixel. Unshaded rendering is the fastest, but disables all interactions with lights.

----

[bool](class_bool.md) **shadow_to_opacity** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, enables the "shadow to opacity" render mode where lighting modifies the alpha so shadowed areas are opaque and non-shadowed areas are transparent. Useful for overlaying shadows onto a camera feed in AR.

----

[SpecularMode](class_basematerial3d.md) **specular_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_specular_mode**(value\: [SpecularMode](class_basematerial3d.md))
- [SpecularMode](class_basematerial3d.md) **get_specular_mode**()

The method for rendering the specular blob.

**Note:** [specular_mode](class_basematerial3d.md) only applies to the specular blob. It does not affect specular reflections from the sky, screen-space reflections, [VoxelGI](class_voxelgi.md), SDFGI or [ReflectionProbe](class_reflectionprobe.md)s. To disable reflections from these sources as well, set [metallic_specular](class_basematerial3d.md) to `0.0` instead.

----

[Color](class_color.md) **stencil_color** = `Color(0, 0, 0, 1)` [🔗](class_basematerial3d.md)

- |void| **set_stencil_effect_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_stencil_effect_color**()

**Experimental:** May be affected by future rendering pipeline changes.

The primary color of the stencil effect.

----

[StencilCompare](class_basematerial3d.md) **stencil_compare** = `0` [🔗](class_basematerial3d.md)

- |void| **set_stencil_compare**(value\: [StencilCompare](class_basematerial3d.md))
- [StencilCompare](class_basematerial3d.md) **get_stencil_compare**()

**Experimental:** May be affected by future rendering pipeline changes.

The comparison operator to use for stencil masking operations.

----

[int](class_int.md) **stencil_flags** = `0` [🔗](class_basematerial3d.md)

- |void| **set_stencil_flags**(value\: [int](class_int.md))
- [int](class_int.md) **get_stencil_flags**()

**Experimental:** May be affected by future rendering pipeline changes.

The flags dictating how the stencil operation behaves.

----

[StencilMode](class_basematerial3d.md) **stencil_mode** = `0` [🔗](class_basematerial3d.md)

- |void| **set_stencil_mode**(value\: [StencilMode](class_basematerial3d.md))
- [StencilMode](class_basematerial3d.md) **get_stencil_mode**()

**Experimental:** May be affected by future rendering pipeline changes.

The stencil effect mode.

----

[float](class_float.md) **stencil_outline_thickness** = `0.01` [🔗](class_basematerial3d.md)

- |void| **set_stencil_effect_outline_thickness**(value\: [float](class_float.md))
- [float](class_float.md) **get_stencil_effect_outline_thickness**()

**Experimental:** May be affected by future rendering pipeline changes.

The outline thickness for [STENCIL_MODE_OUTLINE](class_basematerial3d.md).

----

[int](class_int.md) **stencil_reference** = `1` [🔗](class_basematerial3d.md)

- |void| **set_stencil_reference**(value\: [int](class_int.md))
- [int](class_int.md) **get_stencil_reference**()

**Experimental:** May be affected by future rendering pipeline changes.

The stencil reference value (0-255). Typically a power of 2.

----

[bool](class_bool.md) **subsurf_scatter_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, subsurface scattering is enabled. Emulates light that penetrates an object's surface, is scattered, and then emerges. Subsurface scattering quality is controlled by [ProjectSettings.rendering/environment/subsurface_scattering/subsurface_scattering_quality](class_projectsettings.md).

**Note:** Subsurface scattering is not supported on viewports that have a transparent background (where [Viewport.transparent_bg](class_viewport.md) is `true`).

----

[bool](class_bool.md) **subsurf_scatter_skin_mode** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, subsurface scattering will use a special mode optimized for the color and density of human skin, such as boosting the intensity of the red channel in subsurface scattering.

----

[float](class_float.md) **subsurf_scatter_strength** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_subsurface_scattering_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_subsurface_scattering_strength**()

The strength of the subsurface scattering effect. The depth of the effect is also controlled by [ProjectSettings.rendering/environment/subsurface_scattering/subsurface_scattering_scale](class_projectsettings.md), which is set globally.

----

[Texture2D](class_texture2d.md) **subsurf_scatter_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

Texture used to control the subsurface scattering strength. Stored in the red texture channel. Multiplied by [subsurf_scatter_strength](class_basematerial3d.md).

----

[float](class_float.md) **subsurf_scatter_transmittance_boost** = `0.0` [🔗](class_basematerial3d.md)

- |void| **set_transmittance_boost**(value\: [float](class_float.md))
- [float](class_float.md) **get_transmittance_boost**()

The intensity of the subsurface scattering transmittance effect.

----

[Color](class_color.md) **subsurf_scatter_transmittance_color** = `Color(1, 1, 1, 1)` [🔗](class_basematerial3d.md)

- |void| **set_transmittance_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_transmittance_color**()

The color to multiply the subsurface scattering transmittance effect with. Ignored if [subsurf_scatter_skin_mode](class_basematerial3d.md) is `true`.

----

[float](class_float.md) **subsurf_scatter_transmittance_depth** = `0.1` [🔗](class_basematerial3d.md)

- |void| **set_transmittance_depth**(value\: [float](class_float.md))
- [float](class_float.md) **get_transmittance_depth**()

The depth of the subsurface scattering transmittance effect.

----

[bool](class_bool.md) **subsurf_scatter_transmittance_enabled** = `false` [🔗](class_basematerial3d.md)

- |void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const|

If `true`, enables subsurface scattering transmittance. Only effective if [subsurf_scatter_enabled](class_basematerial3d.md) is `true`. See also [backlight_enabled](class_basematerial3d.md).

----

[Texture2D](class_texture2d.md) **subsurf_scatter_transmittance_texture** [🔗](class_basematerial3d.md)

- |void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const|

The texture to use for multiplying the intensity of the subsurface scattering transmittance intensity. See also [subsurf_scatter_texture](class_basematerial3d.md). Ignored if [subsurf_scatter_skin_mode](class_basematerial3d.md) is `true`.

----

[TextureFilter](class_basematerial3d.md) **texture_filter** = `3` [🔗](class_basematerial3d.md)

- |void| **set_texture_filter**(value\: [TextureFilter](class_basematerial3d.md))
- [TextureFilter](class_basematerial3d.md) **get_texture_filter**()

Filter flags for the texture.

**Note:** [heightmap_texture](class_basematerial3d.md) is always sampled with linear filtering, even if nearest-neighbor filtering is selected here. This is to ensure the heightmap effect looks as intended. If you need sharper height transitions between pixels, resize the heightmap texture in an image editor with nearest-neighbor filtering.

----

[bool](class_bool.md) **texture_repeat** = `true` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the texture repeats when exceeding the texture's size. See [FLAG_USE_TEXTURE_REPEAT](class_basematerial3d.md).

----

[Transparency](class_basematerial3d.md) **transparency** = `0` [🔗](class_basematerial3d.md)

- |void| **set_transparency**(value\: [Transparency](class_basematerial3d.md))
- [Transparency](class_basematerial3d.md) **get_transparency**()

The material's transparency mode. Some transparency modes will disable shadow casting. Any transparency mode other than [TRANSPARENCY_DISABLED](class_basematerial3d.md) has a greater performance impact compared to opaque rendering. See also [blend_mode](class_basematerial3d.md).

----

[bool](class_bool.md) **use_fov_override** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true` use [fov_override](class_basematerial3d.md) to override the [Camera3D](class_camera3d.md)'s field of view angle.

----

[bool](class_bool.md) **use_particle_trails** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, enables parts of the shader required for [GPUParticles3D](class_gpuparticles3d.md) trails to function. This also requires using a mesh with appropriate skinning, such as [RibbonTrailMesh](class_ribbontrailmesh.md) or [TubeTrailMesh](class_tubetrailmesh.md). Enabling this feature outside of materials used in [GPUParticles3D](class_gpuparticles3d.md) meshes will break material rendering.

----

[bool](class_bool.md) **use_point_size** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, render point size can be changed.

**Note:** This is only effective for objects whose geometry is point-based rather than triangle-based. See also [point_size](class_basematerial3d.md).

----

[bool](class_bool.md) **use_z_clip_scale** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true` use [z_clip_scale](class_basematerial3d.md) to scale the object being rendered towards the camera to avoid clipping into things like walls.

----

[Vector3](class_vector3.md) **uv1_offset** = `Vector3(0, 0, 0)` [🔗](class_basematerial3d.md)

- |void| **set_uv1_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_uv1_offset**()

How much to offset the `UV` coordinates. This amount will be added to `UV` in the vertex function. This can be used to offset a texture. The Z component is used when [uv1_triplanar](class_basematerial3d.md) is enabled, but it is not used anywhere else.

----

[Vector3](class_vector3.md) **uv1_scale** = `Vector3(1, 1, 1)` [🔗](class_basematerial3d.md)

- |void| **set_uv1_scale**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_uv1_scale**()

How much to scale the `UV` coordinates. This is multiplied by `UV` in the vertex function. The Z component is used when [uv1_triplanar](class_basematerial3d.md) is enabled, but it is not used anywhere else.

----

[bool](class_bool.md) **uv1_triplanar** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, instead of using `UV` textures will use a triplanar texture lookup to determine how to apply textures. Triplanar uses the orientation of the object's surface to blend between texture coordinates. It reads from the source texture 3 times, once for each axis and then blends between the results based on how closely the pixel aligns with each axis. This is often used for natural features to get a realistic blend of materials. Because triplanar texturing requires many more texture reads per-pixel it is much slower than normal UV texturing. Additionally, because it is blending the texture between the three axes, it is unsuitable when you are trying to achieve crisp texturing.

----

[float](class_float.md) **uv1_triplanar_sharpness** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_uv1_triplanar_blend_sharpness**(value\: [float](class_float.md))
- [float](class_float.md) **get_uv1_triplanar_blend_sharpness**()

A lower number blends the texture more softly while a higher number blends the texture more sharply.

**Note:** [uv1_triplanar_sharpness](class_basematerial3d.md) is clamped between `0.0` and `150.0` (inclusive) as values outside that range can look broken depending on the mesh.

----

[bool](class_bool.md) **uv1_world_triplanar** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, triplanar mapping for `UV` is calculated in world space rather than object local space. See also [uv1_triplanar](class_basematerial3d.md).

----

[Vector3](class_vector3.md) **uv2_offset** = `Vector3(0, 0, 0)` [🔗](class_basematerial3d.md)

- |void| **set_uv2_offset**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_uv2_offset**()

How much to offset the `UV2` coordinates. This amount will be added to `UV2` in the vertex function. This can be used to offset a texture. The Z component is used when [uv2_triplanar](class_basematerial3d.md) is enabled, but it is not used anywhere else.

----

[Vector3](class_vector3.md) **uv2_scale** = `Vector3(1, 1, 1)` [🔗](class_basematerial3d.md)

- |void| **set_uv2_scale**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_uv2_scale**()

How much to scale the `UV2` coordinates. This is multiplied by `UV2` in the vertex function. The Z component is used when [uv2_triplanar](class_basematerial3d.md) is enabled, but it is not used anywhere else.

----

[bool](class_bool.md) **uv2_triplanar** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, instead of using `UV2` textures will use a triplanar texture lookup to determine how to apply textures. Triplanar uses the orientation of the object's surface to blend between texture coordinates. It reads from the source texture 3 times, once for each axis and then blends between the results based on how closely the pixel aligns with each axis. This is often used for natural features to get a realistic blend of materials. Because triplanar texturing requires many more texture reads per-pixel it is much slower than normal UV texturing. Additionally, because it is blending the texture between the three axes, it is unsuitable when you are trying to achieve crisp texturing.

----

[float](class_float.md) **uv2_triplanar_sharpness** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_uv2_triplanar_blend_sharpness**(value\: [float](class_float.md))
- [float](class_float.md) **get_uv2_triplanar_blend_sharpness**()

A lower number blends the texture more softly while a higher number blends the texture more sharply.

**Note:** [uv2_triplanar_sharpness](class_basematerial3d.md) is clamped between `0.0` and `150.0` (inclusive) as values outside that range can look broken depending on the mesh.

----

[bool](class_bool.md) **uv2_world_triplanar** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, triplanar mapping for `UV2` is calculated in world space rather than object local space. See also [uv2_triplanar](class_basematerial3d.md).

----

[bool](class_bool.md) **vertex_color_is_srgb** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, vertex colors are considered to be stored in nonlinear sRGB encoding and are converted to linear encoding during rendering. If `false`, vertex colors are considered to be stored in linear encoding and are rendered as-is. See also [albedo_texture_force_srgb](class_basematerial3d.md).

**Note:** Only effective when using the Forward+ and Mobile rendering methods, not Compatibility.

----

[bool](class_bool.md) **vertex_color_use_as_albedo** = `false` [🔗](class_basematerial3d.md)

- |void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md))
- [bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const|

If `true`, the vertex color is used as albedo color.

----

[float](class_float.md) **z_clip_scale** = `1.0` [🔗](class_basematerial3d.md)

- |void| **set_z_clip_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_z_clip_scale**()

Scales the object being rendered towards the camera to avoid clipping into things like walls. This is intended to be used for objects that are fixed with respect to the camera like player arms, tools, etc. Lighting and shadows will continue to work correctly when this setting is adjusted, but screen-space effects like SSAO and SSR may break with lower scales. Therefore, try to keep this setting as close to `1.0` as possible.

----

## Method Descriptions

[bool](class_bool.md) **get_feature**(feature\: [Feature](class_basematerial3d.md)) |const| [🔗](class_basematerial3d.md)

Returns `true` if the specified `feature` is enabled.

----

[bool](class_bool.md) **get_flag**(flag\: [Flags](class_basematerial3d.md)) |const| [🔗](class_basematerial3d.md)

Returns `true` if the specified `flag` is enabled.

----

[Texture2D](class_texture2d.md) **get_texture**(param\: [TextureParam](class_basematerial3d.md)) |const| [🔗](class_basematerial3d.md)

Returns the [Texture2D](class_texture2d.md) associated with the specified texture `param`.

----

|void| **set_feature**(feature\: [Feature](class_basematerial3d.md), enable\: [bool](class_bool.md)) [🔗](class_basematerial3d.md)

If `enable` is `true`, enables the specified `feature`. Many features that are available in **BaseMaterial3D** need to be enabled before use. This way, the cost for using the feature is only incurred when specified. Features can also be enabled by setting their corresponding property to `true`.

----

|void| **set_flag**(flag\: [Flags](class_basematerial3d.md), enable\: [bool](class_bool.md)) [🔗](class_basematerial3d.md)

If `enable` is `true`, enables the specified `flag`. Flags are optional behavior that can be turned on and off. Only one flag can be enabled at a time with this function, the flag enumerators cannot be bit-masked together to enable or disable multiple flags at once. Flags can also be enabled by setting their corresponding property to `true`.

----

|void| **set_texture**(param\: [TextureParam](class_basematerial3d.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_basematerial3d.md)

Sets the texture for the slot specified by `param`.
