---
title: "GeometryInstance3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_geometryinstance3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_geometryinstance3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_geometryinstance3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fd73fcda7a85ef511bb372370803b266560847b1fdc023d9e6564c32c3582fea
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GeometryInstance3D

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CPUParticles3D](class_cpuparticles3d.md), [CSGShape3D](class_csgshape3d.md), [GPUParticles3D](class_gpuparticles3d.md), [Label3D](class_label3d.md), [LineBase3D](class_linebase3d.md), [MeshInstance3D](class_meshinstance3d.md), [MultiMeshInstance3D](class_multimeshinstance3d.md), [SpriteBase3D](class_spritebase3d.md)

Base node for geometry-based visual instances.

## Description

Base node for geometry-based visual instances. Shares some common functionality like visibility and custom materials.

## Tutorials

- [Visibility ranges (HLOD)](../tutorials/3d/visibility_ranges.md)

## Properties

| [ShadowCastingSetting](class_geometryinstance3d.md) | [cast_shadow](class_geometryinstance3d.md) | `1` |
| --- | --- | --- |
| [AABB](class_aabb.md) | [custom_aabb](class_geometryinstance3d.md) | `AABB(0, 0, 0, 0, 0, 0)` |
| [float](class_float.md) | [extra_cull_margin](class_geometryinstance3d.md) | `0.0` |
| [LightmapScale](class_geometryinstance3d.md) | [gi_lightmap_scale](class_geometryinstance3d.md) | `0` |
| [float](class_float.md) | [gi_lightmap_texel_scale](class_geometryinstance3d.md) | `1.0` |
| [GIMode](class_geometryinstance3d.md) | [gi_mode](class_geometryinstance3d.md) | `1` |
| [bool](class_bool.md) | [ignore_occlusion_culling](class_geometryinstance3d.md) | `false` |
| [float](class_float.md) | [lod_bias](class_geometryinstance3d.md) | `1.0` |
| [Material](class_material.md) | [material_overlay](class_geometryinstance3d.md) |  |
| [Material](class_material.md) | [material_override](class_geometryinstance3d.md) |  |
| [float](class_float.md) | [transparency](class_geometryinstance3d.md) | `0.0` |
| [float](class_float.md) | [visibility_range_begin](class_geometryinstance3d.md) | `0.0` |
| [float](class_float.md) | [visibility_range_begin_margin](class_geometryinstance3d.md) | `0.0` |
| [float](class_float.md) | [visibility_range_end](class_geometryinstance3d.md) | `0.0` |
| [float](class_float.md) | [visibility_range_end_margin](class_geometryinstance3d.md) | `0.0` |
| [VisibilityRangeFadeMode](class_geometryinstance3d.md) | [visibility_range_fade_mode](class_geometryinstance3d.md) | `0` |

## Methods

| [Variant](class_variant.md) | [get_instance_shader_parameter](class_geometryinstance3d.md)(name\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| \|void\| | [set_instance_shader_parameter](class_geometryinstance3d.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |

----

## Enumerations

enum **ShadowCastingSetting**: [🔗](class_geometryinstance3d.md)

[ShadowCastingSetting](class_geometryinstance3d.md) **SHADOW_CASTING_SETTING_OFF** = `0`

Will not cast any shadows. Use this to improve performance for small geometry that is unlikely to cast noticeable shadows (such as debris).

[ShadowCastingSetting](class_geometryinstance3d.md) **SHADOW_CASTING_SETTING_ON** = `1`

Will cast shadows from all visible faces in the GeometryInstance3D.

Will take culling into account, so faces not being rendered will not be taken into account when shadow casting.

[ShadowCastingSetting](class_geometryinstance3d.md) **SHADOW_CASTING_SETTING_DOUBLE_SIDED** = `2`

Will cast shadows from all visible faces in the GeometryInstance3D.

Will not take culling into account, so all faces will be taken into account when shadow casting.

[ShadowCastingSetting](class_geometryinstance3d.md) **SHADOW_CASTING_SETTING_SHADOWS_ONLY** = `3`

Will only show the shadows casted from this object.

In other words, the actual mesh will not be visible, only the shadows casted from the mesh will be.

----

enum **GIMode**: [🔗](class_geometryinstance3d.md)

[GIMode](class_geometryinstance3d.md) **GI_MODE_DISABLED** = `0`

Disabled global illumination mode. Use for dynamic objects that do not contribute to global illumination (such as characters). When using [VoxelGI](class_voxelgi.md) and SDFGI, the geometry will *receive* indirect lighting and reflections but the geometry will not be considered in GI baking.

[GIMode](class_geometryinstance3d.md) **GI_MODE_STATIC** = `1`

Baked global illumination mode. Use for static objects that contribute to global illumination (such as level geometry). This GI mode is effective when using [VoxelGI](class_voxelgi.md), SDFGI and [LightmapGI](class_lightmapgi.md).

[GIMode](class_geometryinstance3d.md) **GI_MODE_DYNAMIC** = `2`

Dynamic global illumination mode. Use for dynamic objects that contribute to global illumination. This GI mode is only effective when using [VoxelGI](class_voxelgi.md), but it has a higher performance impact than [GI_MODE_STATIC](class_geometryinstance3d.md). When using other GI methods, this will act the same as [GI_MODE_DISABLED](class_geometryinstance3d.md). When using [LightmapGI](class_lightmapgi.md), the object will receive indirect lighting using lightmap probes instead of using the baked lightmap texture.

----

enum **LightmapScale**: [🔗](class_geometryinstance3d.md)

[LightmapScale](class_geometryinstance3d.md) **LIGHTMAP_SCALE_1X** = `0`

**Deprecated:** Use [gi_lightmap_texel_scale](class_geometryinstance3d.md) instead.

The standard texel density for lightmapping with [LightmapGI](class_lightmapgi.md).

[LightmapScale](class_geometryinstance3d.md) **LIGHTMAP_SCALE_2X** = `1`

**Deprecated:** Use [gi_lightmap_texel_scale](class_geometryinstance3d.md) instead.

Multiplies texel density by 2× for lightmapping with [LightmapGI](class_lightmapgi.md). To ensure consistency in texel density, use this when scaling a mesh by a factor between 1.5 and 3.0.

[LightmapScale](class_geometryinstance3d.md) **LIGHTMAP_SCALE_4X** = `2`

**Deprecated:** Use [gi_lightmap_texel_scale](class_geometryinstance3d.md) instead.

Multiplies texel density by 4× for lightmapping with [LightmapGI](class_lightmapgi.md). To ensure consistency in texel density, use this when scaling a mesh by a factor between 3.0 and 6.0.

[LightmapScale](class_geometryinstance3d.md) **LIGHTMAP_SCALE_8X** = `3`

**Deprecated:** Use [gi_lightmap_texel_scale](class_geometryinstance3d.md) instead.

Multiplies texel density by 8× for lightmapping with [LightmapGI](class_lightmapgi.md). To ensure consistency in texel density, use this when scaling a mesh by a factor greater than 6.0.

[LightmapScale](class_geometryinstance3d.md) **LIGHTMAP_SCALE_MAX** = `4`

**Deprecated:** Use [gi_lightmap_texel_scale](class_geometryinstance3d.md) instead.

Represents the size of the [LightmapScale](class_geometryinstance3d.md) enum.

----

enum **VisibilityRangeFadeMode**: [🔗](class_geometryinstance3d.md)

[VisibilityRangeFadeMode](class_geometryinstance3d.md) **VISIBILITY_RANGE_FADE_DISABLED** = `0`

Will not fade itself nor its visibility dependencies, hysteresis will be used instead. This is the fastest approach to manual LOD, but it can result in noticeable LOD transitions depending on how the LOD meshes are authored. See [visibility_range_begin](class_geometryinstance3d.md) and [Node3D.visibility_parent](class_node3d.md) for more information.

[VisibilityRangeFadeMode](class_geometryinstance3d.md) **VISIBILITY_RANGE_FADE_SELF** = `1`

Will fade-out itself when reaching the limits of its own visibility range. This is slower than [VISIBILITY_RANGE_FADE_DISABLED](class_geometryinstance3d.md), but it can provide smoother transitions. The fading range is determined by [visibility_range_begin_margin](class_geometryinstance3d.md) and [visibility_range_end_margin](class_geometryinstance3d.md).

**Note:** Only supported when using the Forward+ rendering method. When using the Mobile or Compatibility rendering method, this mode acts like [VISIBILITY_RANGE_FADE_DISABLED](class_geometryinstance3d.md) but with hysteresis disabled.

[VisibilityRangeFadeMode](class_geometryinstance3d.md) **VISIBILITY_RANGE_FADE_DEPENDENCIES** = `2`

Will fade-in its visibility dependencies (see [Node3D.visibility_parent](class_node3d.md)) when reaching the limits of its own visibility range. This is slower than [VISIBILITY_RANGE_FADE_DISABLED](class_geometryinstance3d.md), but it can provide smoother transitions. The fading range is determined by [visibility_range_begin_margin](class_geometryinstance3d.md) and [visibility_range_end_margin](class_geometryinstance3d.md).

**Note:** Only supported when using the Forward+ rendering method. When using the Mobile or Compatibility rendering method, this mode acts like [VISIBILITY_RANGE_FADE_DISABLED](class_geometryinstance3d.md) but with hysteresis disabled.

----

## Property Descriptions

[ShadowCastingSetting](class_geometryinstance3d.md) **cast_shadow** = `1` [🔗](class_geometryinstance3d.md)

- |void| **set_cast_shadows_setting**(value\: [ShadowCastingSetting](class_geometryinstance3d.md))
- [ShadowCastingSetting](class_geometryinstance3d.md) **get_cast_shadows_setting**()

The mode used to cast shadows from this instance.

----

[AABB](class_aabb.md) **custom_aabb** = `AABB(0, 0, 0, 0, 0, 0)` [🔗](class_geometryinstance3d.md)

- |void| **set_custom_aabb**(value\: [AABB](class_aabb.md))
- [AABB](class_aabb.md) **get_custom_aabb**()

Overrides the bounding box of this node with a custom one. This can be used to avoid the expensive [AABB](class_aabb.md) recalculation that happens when a skeleton is used with a [MeshInstance3D](class_meshinstance3d.md) or to have precise control over the [MeshInstance3D](class_meshinstance3d.md)'s bounding box. To use the default AABB, set value to an [AABB](class_aabb.md) with all fields set to `0.0`. To avoid frustum culling, set [custom_aabb](class_geometryinstance3d.md) to a very large AABB that covers your entire game world such as `AABB(-10000, -10000, -10000, 20000, 20000, 20000)`. To disable all forms of culling (including occlusion and layer culling), call [RenderingServer.instance_set_ignore_culling()](class_renderingserver.md) on the **GeometryInstance3D**'s [RID](class_rid.md).

----

[float](class_float.md) **extra_cull_margin** = `0.0` [🔗](class_geometryinstance3d.md)

- |void| **set_extra_cull_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_extra_cull_margin**()

The extra distance added to the GeometryInstance3D's bounding box ([AABB](class_aabb.md)) to increase its cull box.

----

[LightmapScale](class_geometryinstance3d.md) **gi_lightmap_scale** = `0` [🔗](class_geometryinstance3d.md)

- |void| **set_lightmap_scale**(value\: [LightmapScale](class_geometryinstance3d.md))
- [LightmapScale](class_geometryinstance3d.md) **get_lightmap_scale**()

**Deprecated:** Use [gi_lightmap_texel_scale](class_geometryinstance3d.md) instead.

The texel density to use for lightmapping in [LightmapGI](class_lightmapgi.md).

----

[float](class_float.md) **gi_lightmap_texel_scale** = `1.0` [🔗](class_geometryinstance3d.md)

- |void| **set_lightmap_texel_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_lightmap_texel_scale**()

The texel density to use for lightmapping in [LightmapGI](class_lightmapgi.md). Greater scale values provide higher resolution in the lightmap, which can result in sharper shadows for lights that have both direct and indirect light baked. However, greater scale values will also increase the space taken by the mesh in the lightmap texture, which increases the memory, storage, and bake time requirements. When using a single mesh at different scales, consider adjusting this value to keep the lightmap texel density consistent across meshes.

For example, doubling [gi_lightmap_texel_scale](class_geometryinstance3d.md) doubles the lightmap texture resolution for this object *on each axis*, so it will *quadruple* the texel count.

----

[GIMode](class_geometryinstance3d.md) **gi_mode** = `1` [🔗](class_geometryinstance3d.md)

- |void| **set_gi_mode**(value\: [GIMode](class_geometryinstance3d.md))
- [GIMode](class_geometryinstance3d.md) **get_gi_mode**()

The global illumination mode to use for the whole geometry. To avoid inconsistent results, use a mode that matches the purpose of the mesh during gameplay (static/dynamic).

**Note:** Lights' bake mode will also affect the global illumination rendering. See [Light3D.light_bake_mode](class_light3d.md).

----

[bool](class_bool.md) **ignore_occlusion_culling** = `false` [🔗](class_geometryinstance3d.md)

- |void| **set_ignore_occlusion_culling**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ignoring_occlusion_culling**()

If `true`, disables occlusion culling for this instance. Useful for gizmos that must be rendered even when occlusion culling is in use.

**Note:** [ignore_occlusion_culling](class_geometryinstance3d.md) does not affect frustum culling (which is what happens when an object is not visible given the camera's angle). To avoid frustum culling, set [custom_aabb](class_geometryinstance3d.md) to a very large AABB that covers your entire game world such as `AABB(-10000, -10000, -10000, 20000, 20000, 20000)`.

----

[float](class_float.md) **lod_bias** = `1.0` [🔗](class_geometryinstance3d.md)

- |void| **set_lod_bias**(value\: [float](class_float.md))
- [float](class_float.md) **get_lod_bias**()

Changes how quickly the mesh transitions to a lower level of detail. A value of 0 will force the mesh to its lowest level of detail, a value of 1 will use the default settings, and larger values will keep the mesh in a higher level of detail at farther distances.

Useful for testing level of detail transitions in the editor.

----

[Material](class_material.md) **material_overlay** [🔗](class_geometryinstance3d.md)

- |void| **set_material_overlay**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material_overlay**()

The material overlay for the whole geometry.

If a material is assigned to this property, it will be rendered on top of any other active material for all the surfaces.

----

[Material](class_material.md) **material_override** [🔗](class_geometryinstance3d.md)

- |void| **set_material_override**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material_override**()

The material override for the whole geometry.

If a material is assigned to this property, it will be used instead of any material set in any material slot of the mesh.

----

[float](class_float.md) **transparency** = `0.0` [🔗](class_geometryinstance3d.md)

- |void| **set_transparency**(value\: [float](class_float.md))
- [float](class_float.md) **get_transparency**()

The transparency applied to the whole geometry (as a multiplier of the materials' existing transparency). `0.0` is fully opaque, while `1.0` is fully transparent. Values greater than `0.0` (exclusive) will force the geometry's materials to go through the transparent pipeline, which is slower to render and can exhibit rendering issues due to incorrect transparency sorting. However, unlike using a transparent material, setting [transparency](class_geometryinstance3d.md) to a value greater than `0.0` (exclusive) will *not* disable shadow rendering.

In spatial shaders, `1.0 - transparency` is set as the default value of the `ALPHA` built-in.

**Note:** [transparency](class_geometryinstance3d.md) is clamped between `0.0` and `1.0`, so this property cannot be used to make transparent materials more opaque than they originally are.

**Note:** Only supported when using the Forward+ rendering method. When using the Mobile or Compatibility rendering method, [transparency](class_geometryinstance3d.md) is ignored and is considered as always being `0.0`.

----

[float](class_float.md) **visibility_range_begin** = `0.0` [🔗](class_geometryinstance3d.md)

- |void| **set_visibility_range_begin**(value\: [float](class_float.md))
- [float](class_float.md) **get_visibility_range_begin**()

Starting distance from which the GeometryInstance3D will be visible, taking [visibility_range_begin_margin](class_geometryinstance3d.md) into account as well. The default value of 0 is used to disable the range check.

----

[float](class_float.md) **visibility_range_begin_margin** = `0.0` [🔗](class_geometryinstance3d.md)

- |void| **set_visibility_range_begin_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_visibility_range_begin_margin**()

Margin for the [visibility_range_begin](class_geometryinstance3d.md) threshold. The GeometryInstance3D will only change its visibility state when it goes over or under the [visibility_range_begin](class_geometryinstance3d.md) threshold by this amount.

If [visibility_range_fade_mode](class_geometryinstance3d.md) is [VISIBILITY_RANGE_FADE_DISABLED](class_geometryinstance3d.md), this acts as a hysteresis distance. If [visibility_range_fade_mode](class_geometryinstance3d.md) is [VISIBILITY_RANGE_FADE_SELF](class_geometryinstance3d.md) or [VISIBILITY_RANGE_FADE_DEPENDENCIES](class_geometryinstance3d.md), this acts as a fade transition distance and must be set to a value greater than `0.0` for the effect to be noticeable.

----

[float](class_float.md) **visibility_range_end** = `0.0` [🔗](class_geometryinstance3d.md)

- |void| **set_visibility_range_end**(value\: [float](class_float.md))
- [float](class_float.md) **get_visibility_range_end**()

Distance from which the GeometryInstance3D will be hidden, taking [visibility_range_end_margin](class_geometryinstance3d.md) into account as well. The default value of 0 is used to disable the range check.

----

[float](class_float.md) **visibility_range_end_margin** = `0.0` [🔗](class_geometryinstance3d.md)

- |void| **set_visibility_range_end_margin**(value\: [float](class_float.md))
- [float](class_float.md) **get_visibility_range_end_margin**()

Margin for the [visibility_range_end](class_geometryinstance3d.md) threshold. The GeometryInstance3D will only change its visibility state when it goes over or under the [visibility_range_end](class_geometryinstance3d.md) threshold by this amount.

If [visibility_range_fade_mode](class_geometryinstance3d.md) is [VISIBILITY_RANGE_FADE_DISABLED](class_geometryinstance3d.md), this acts as a hysteresis distance. If [visibility_range_fade_mode](class_geometryinstance3d.md) is [VISIBILITY_RANGE_FADE_SELF](class_geometryinstance3d.md) or [VISIBILITY_RANGE_FADE_DEPENDENCIES](class_geometryinstance3d.md), this acts as a fade transition distance and must be set to a value greater than `0.0` for the effect to be noticeable.

----

[VisibilityRangeFadeMode](class_geometryinstance3d.md) **visibility_range_fade_mode** = `0` [🔗](class_geometryinstance3d.md)

- |void| **set_visibility_range_fade_mode**(value\: [VisibilityRangeFadeMode](class_geometryinstance3d.md))
- [VisibilityRangeFadeMode](class_geometryinstance3d.md) **get_visibility_range_fade_mode**()

Controls which instances will be faded when approaching the limits of the visibility range.

----

## Method Descriptions

[Variant](class_variant.md) **get_instance_shader_parameter**(name\: [StringName](class_stringname.md)) |const| [🔗](class_geometryinstance3d.md)

Get the value of a shader parameter as set on this instance.

----

|void| **set_instance_shader_parameter**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_geometryinstance3d.md)

Set the value of a shader uniform for this instance only ([per-instance uniform](../tutorials/shaders/shader_reference/shading_language.html#per-instance-uniforms)). See also [ShaderMaterial.set_shader_parameter()](class_shadermaterial.md) to assign a uniform on all instances using the same [ShaderMaterial](class_shadermaterial.md).

**Note:** For a shader uniform to be assignable on a per-instance basis, it *must* be defined with `instance uniform ...` rather than `uniform ...` in the shader code.

**Note:** `name` is case-sensitive and must match the name of the uniform in the code exactly (not the capitalized name in the inspector).

**Note:** Per-instance shader uniforms are only available in Spatial and CanvasItem shaders, but not for Fog, Sky, or Particles shaders.
