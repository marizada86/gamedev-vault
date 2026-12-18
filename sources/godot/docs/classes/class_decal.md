---
title: "Decal"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_decal.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_decal.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_decal.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4698bf1d6c5d7d3846bcb5ae8c30ff1aad95d04a4111d13fdcb9e75dd830e485
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Decal

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Node that projects a texture onto a [MeshInstance3D](class_meshinstance3d.md).

## Description

**Decal**s are used to project a texture onto a [Mesh](class_mesh.md) in the scene. Use Decals to add detail to a scene without affecting the underlying [Mesh](class_mesh.md). They are often used to add weathering to building, add dirt or mud to the ground, or add variety to props. Decals can be moved at any time, making them suitable for things like blob shadows or laser sight dots.

They are made of an [AABB](class_aabb.md) and a group of [Texture2D](class_texture2d.md)s specifying [Color](class_color.md), normal, ORM (ambient occlusion, roughness, metallic), and emission. Decals are projected within their [AABB](class_aabb.md) so altering the orientation of the Decal affects the direction in which they are projected. By default, Decals are projected down (i.e. from positive Y to negative Y).

The [Texture2D](class_texture2d.md)s associated with the Decal are automatically stored in a texture atlas which is used for drawing the decals so all decals can be drawn at once. Godot uses clustered decals, meaning they are stored in cluster data and drawn when the mesh is drawn, they are not drawn as a post-processing effect after.

**Note:** Decals cannot affect an underlying material's transparency, regardless of its transparency mode (alpha blend, alpha scissor, alpha hash, opaque pre-pass). This means translucent or transparent areas of a material will remain translucent or transparent even if an opaque decal is applied on them.

**Note:** Decals are only supported in the Forward+ and Mobile rendering methods, not Compatibility. When using the Mobile rendering method, only 8 decals can be displayed on each mesh resource. Attempting to display more than 8 decals on a single mesh resource will result in decals flickering in and out as the camera moves.

**Note:** When using the Mobile rendering method, decals will only correctly affect meshes whose visibility AABB intersects with the decal's AABB. If using a shader to deform the mesh in a way that makes it go outside its AABB, [GeometryInstance3D.extra_cull_margin](class_geometryinstance3d.md) must be increased on the mesh. Otherwise, the decal may not be visible on the mesh.

## Properties

| [float](class_float.md) | [albedo_mix](class_decal.md) | `1.0` |
| --- | --- | --- |
| [int](class_int.md) | [cull_mask](class_decal.md) | `1048575` |
| [float](class_float.md) | [distance_fade_begin](class_decal.md) | `40.0` |
| [bool](class_bool.md) | [distance_fade_enabled](class_decal.md) | `false` |
| [float](class_float.md) | [distance_fade_length](class_decal.md) | `10.0` |
| [float](class_float.md) | [emission_energy](class_decal.md) | `1.0` |
| [float](class_float.md) | [lower_fade](class_decal.md) | `0.3` |
| [Color](class_color.md) | [modulate](class_decal.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [normal_fade](class_decal.md) | `0.0` |
| [Vector3](class_vector3.md) | [size](class_decal.md) | `Vector3(2, 2, 2)` |
| [Texture2D](class_texture2d.md) | [texture_albedo](class_decal.md) |  |
| [Texture2D](class_texture2d.md) | [texture_emission](class_decal.md) |  |
| [Texture2D](class_texture2d.md) | [texture_normal](class_decal.md) |  |
| [Texture2D](class_texture2d.md) | [texture_orm](class_decal.md) |  |
| [float](class_float.md) | [upper_fade](class_decal.md) | `0.3` |

## Methods

| [Texture2D](class_texture2d.md) | [get_texture](class_decal.md)(type\: [DecalTexture](class_decal.md)) \|const\| |
| --- | --- |
| \|void\| | [set_texture](class_decal.md)(type\: [DecalTexture](class_decal.md), texture\: [Texture2D](class_texture2d.md)) |

----

## Enumerations

enum **DecalTexture**: [🔗](class_decal.md)

[DecalTexture](class_decal.md) **TEXTURE_ALBEDO** = `0`

[Texture2D](class_texture2d.md) corresponding to [texture_albedo](class_decal.md).

[DecalTexture](class_decal.md) **TEXTURE_NORMAL** = `1`

[Texture2D](class_texture2d.md) corresponding to [texture_normal](class_decal.md).

[DecalTexture](class_decal.md) **TEXTURE_ORM** = `2`

[Texture2D](class_texture2d.md) corresponding to [texture_orm](class_decal.md).

[DecalTexture](class_decal.md) **TEXTURE_EMISSION** = `3`

[Texture2D](class_texture2d.md) corresponding to [texture_emission](class_decal.md).

[DecalTexture](class_decal.md) **TEXTURE_MAX** = `4`

Max size of [DecalTexture](class_decal.md) enum.

----

## Property Descriptions

[float](class_float.md) **albedo_mix** = `1.0` [🔗](class_decal.md)

- |void| **set_albedo_mix**(value\: [float](class_float.md))
- [float](class_float.md) **get_albedo_mix**()

Blends the albedo [Color](class_color.md) of the decal with albedo [Color](class_color.md) of the underlying mesh. This can be set to `0.0` to create a decal that only affects normal or ORM. In this case, an albedo texture is still required as its alpha channel will determine where the normal and ORM will be overridden. See also [modulate](class_decal.md).

----

[int](class_int.md) **cull_mask** = `1048575` [🔗](class_decal.md)

- |void| **set_cull_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_cull_mask**()

Specifies which [VisualInstance3D.layers](class_visualinstance3d.md) this decal will project on. By default, Decals affect all layers. This is used so you can specify which types of objects receive the Decal and which do not. This is especially useful so you can ensure that dynamic objects don't accidentally receive a Decal intended for the terrain under them.

----

[float](class_float.md) **distance_fade_begin** = `40.0` [🔗](class_decal.md)

- |void| **set_distance_fade_begin**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_begin**()

The distance from the camera at which the Decal begins to fade away (in 3D units).

----

[bool](class_bool.md) **distance_fade_enabled** = `false` [🔗](class_decal.md)

- |void| **set_enable_distance_fade**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_distance_fade_enabled**()

If `true`, decals will smoothly fade away when far from the active [Camera3D](class_camera3d.md) starting at [distance_fade_begin](class_decal.md). The Decal will fade out over [distance_fade_begin](class_decal.md) + [distance_fade_length](class_decal.md), after which it will be culled and not sent to the shader at all. Use this to reduce the number of active Decals in a scene and thus improve performance.

----

[float](class_float.md) **distance_fade_length** = `10.0` [🔗](class_decal.md)

- |void| **set_distance_fade_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_distance_fade_length**()

The distance over which the Decal fades (in 3D units). The Decal becomes slowly more transparent over this distance and is completely invisible at the end. Higher values result in a smoother fade-out transition, which is more suited when the camera moves fast.

----

[float](class_float.md) **emission_energy** = `1.0` [🔗](class_decal.md)

- |void| **set_emission_energy**(value\: [float](class_float.md))
- [float](class_float.md) **get_emission_energy**()

Energy multiplier for the emission texture. This will make the decal emit light at a higher or lower intensity, independently of the albedo color. See also [modulate](class_decal.md).

----

[float](class_float.md) **lower_fade** = `0.3` [🔗](class_decal.md)

- |void| **set_lower_fade**(value\: [float](class_float.md))
- [float](class_float.md) **get_lower_fade**()

Sets the curve over which the decal will fade as the surface gets further from the center of the [AABB](class_aabb.md). Only positive values are valid (negative values will be clamped to `0.0`). See also [upper_fade](class_decal.md).

----

[Color](class_color.md) **modulate** = `Color(1, 1, 1, 1)` [🔗](class_decal.md)

- |void| **set_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_modulate**()

Changes the [Color](class_color.md) of the Decal by multiplying the albedo and emission colors with this value. The alpha component is only taken into account when multiplying the albedo color, not the emission color. See also [emission_energy](class_decal.md) and [albedo_mix](class_decal.md) to change the emission and albedo intensity independently of each other.

----

[float](class_float.md) **normal_fade** = `0.0` [🔗](class_decal.md)

- |void| **set_normal_fade**(value\: [float](class_float.md))
- [float](class_float.md) **get_normal_fade**()

Fades the Decal if the angle between the Decal's [AABB](class_aabb.md) and the target surface becomes too large. A value of `0` projects the Decal regardless of angle, a value of `1` limits the Decal to surfaces that are nearly perpendicular.

**Note:** Setting [normal_fade](class_decal.md) to a value greater than `0.0` has a small performance cost due to the added normal angle computations.

----

[Vector3](class_vector3.md) **size** = `Vector3(2, 2, 2)` [🔗](class_decal.md)

- |void| **set_size**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_size**()

Sets the size of the [AABB](class_aabb.md) used by the decal. All dimensions must be set to a value greater than zero (they will be clamped to `0.001` if this is not the case). The AABB goes from `-size/2` to `size/2`.

**Note:** To improve culling efficiency of "hard surface" decals, set their [upper_fade](class_decal.md) and [lower_fade](class_decal.md) to `0.0` and set the Y component of the [size](class_decal.md) as low as possible. This will reduce the decals' AABB size without affecting their appearance.

----

[Texture2D](class_texture2d.md) **texture_albedo** [🔗](class_decal.md)

- |void| **set_texture**(type\: [DecalTexture](class_decal.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(type\: [DecalTexture](class_decal.md)) |const|

[Texture2D](class_texture2d.md) with the base [Color](class_color.md) of the Decal. Either this or the [texture_emission](class_decal.md) must be set for the Decal to be visible. Use the alpha channel like a mask to smoothly blend the edges of the decal with the underlying object.

**Note:** Unlike [BaseMaterial3D](class_basematerial3d.md) whose filter mode can be adjusted on a per-material basis, the filter mode for **Decal** textures is set globally with [ProjectSettings.rendering/textures/decals/filter](class_projectsettings.md).

----

[Texture2D](class_texture2d.md) **texture_emission** [🔗](class_decal.md)

- |void| **set_texture**(type\: [DecalTexture](class_decal.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(type\: [DecalTexture](class_decal.md)) |const|

[Texture2D](class_texture2d.md) with the emission [Color](class_color.md) of the Decal. Either this or the [texture_albedo](class_decal.md) must be set for the Decal to be visible. Use the alpha channel like a mask to smoothly blend the edges of the decal with the underlying object.

**Note:** Unlike [BaseMaterial3D](class_basematerial3d.md) whose filter mode can be adjusted on a per-material basis, the filter mode for **Decal** textures is set globally with [ProjectSettings.rendering/textures/decals/filter](class_projectsettings.md).

----

[Texture2D](class_texture2d.md) **texture_normal** [🔗](class_decal.md)

- |void| **set_texture**(type\: [DecalTexture](class_decal.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(type\: [DecalTexture](class_decal.md)) |const|

[Texture2D](class_texture2d.md) with the per-pixel normal map for the decal. Use this to add extra detail to decals.

**Note:** Unlike [BaseMaterial3D](class_basematerial3d.md) whose filter mode can be adjusted on a per-material basis, the filter mode for **Decal** textures is set globally with [ProjectSettings.rendering/textures/decals/filter](class_projectsettings.md).

**Note:** Setting this texture alone will not result in a visible decal, as [texture_albedo](class_decal.md) must also be set. To create a normal-only decal, load an albedo texture into [texture_albedo](class_decal.md) and set [albedo_mix](class_decal.md) to `0.0`. The albedo texture's alpha channel will be used to determine where the underlying surface's normal map should be overridden (and its intensity).

----

[Texture2D](class_texture2d.md) **texture_orm** [🔗](class_decal.md)

- |void| **set_texture**(type\: [DecalTexture](class_decal.md), texture\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**(type\: [DecalTexture](class_decal.md)) |const|

[Texture2D](class_texture2d.md) storing ambient occlusion, roughness, and metallic for the decal. Use this to add extra detail to decals.

**Note:** Unlike [BaseMaterial3D](class_basematerial3d.md) whose filter mode can be adjusted on a per-material basis, the filter mode for **Decal** textures is set globally with [ProjectSettings.rendering/textures/decals/filter](class_projectsettings.md).

**Note:** Setting this texture alone will not result in a visible decal, as [texture_albedo](class_decal.md) must also be set. To create an ORM-only decal, load an albedo texture into [texture_albedo](class_decal.md) and set [albedo_mix](class_decal.md) to `0.0`. The albedo texture's alpha channel will be used to determine where the underlying surface's ORM map should be overridden (and its intensity).

**Note:** Due to technical limitations, modifying the underlying surface's roughness using [texture_orm](class_decal.md) does *not* affect screen-space reflections ([Environment.ssr_enabled](class_environment.md)), reflections from [VoxelGI](class_voxelgi.md), and reflections from SDFGI ([Environment.sdfgi_enabled](class_environment.md)). Only reflections from [ReflectionProbe](class_reflectionprobe.md)s are affected.

----

[float](class_float.md) **upper_fade** = `0.3` [🔗](class_decal.md)

- |void| **set_upper_fade**(value\: [float](class_float.md))
- [float](class_float.md) **get_upper_fade**()

Sets the curve over which the decal will fade as the surface gets further from the center of the [AABB](class_aabb.md). Only positive values are valid (negative values will be clamped to `0.0`). See also [lower_fade](class_decal.md).

----

## Method Descriptions

[Texture2D](class_texture2d.md) **get_texture**(type\: [DecalTexture](class_decal.md)) |const| [🔗](class_decal.md)

Returns the [Texture2D](class_texture2d.md) associated with the specified [DecalTexture](class_decal.md). This is a convenience method, in most cases you should access the texture directly.

For example, instead of `albedo_tex = $Decal.get_texture(Decal.TEXTURE_ALBEDO)`, use `albedo_tex = $Decal.texture_albedo`.

One case where this is better than accessing the texture directly is when you want to copy one Decal's textures to another. For example:

```gdscript
for i in Decal.TEXTURE_MAX:
    $NewDecal.set_texture(i, $OldDecal.get_texture(i))
```

```csharp
for (int i = 0; i < (int)Decal.DecalTexture.Max; i++)
{
    GetNode<Decal>("NewDecal").SetTexture(i, GetNode<Decal>("OldDecal").GetTexture(i));
}
```

----

|void| **set_texture**(type\: [DecalTexture](class_decal.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_decal.md)

Sets the [Texture2D](class_texture2d.md) associated with the specified [DecalTexture](class_decal.md). This is a convenience method, in most cases you should access the texture directly.

For example, instead of `$Decal.set_texture(Decal.TEXTURE_ALBEDO, albedo_tex)`, use `$Decal.texture_albedo = albedo_tex`.

One case where this is better than accessing the texture directly is when you want to copy one Decal's textures to another. For example:

```gdscript
for i in Decal.TEXTURE_MAX:
    $NewDecal.set_texture(i, $OldDecal.get_texture(i))
```

```csharp
for (int i = 0; i < (int)Decal.DecalTexture.Max; i++)
{
    GetNode<Decal>("NewDecal").SetTexture(i, GetNode<Decal>("OldDecal").GetTexture(i));
}
```
