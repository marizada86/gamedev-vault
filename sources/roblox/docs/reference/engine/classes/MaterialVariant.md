---
title: "MaterialVariant"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MaterialVariant.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MaterialVariant.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MaterialVariant
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c266db2c2517353f91e8f130a450b36eb3373fba4010dddae3be63ce4b98aae8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MaterialVariant

Represent a variant of a Material.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Using MaterialVariant objects can expand the variety of materials in an
experience. MaterialVariant has properties that can define the appearance of a
material. Its name can be set in MaterialService to globally override a
built-in material, or set in the [`Class.BasePart.MaterialVariant`](BasePart.md) property to
change certain Parts. MaterialVariant objects only work as descendants of
MaterialService.

## Properties

### MaterialVariant.AlphaMode

Determines how the alpha channel of the [`Class.MaterialVariant.ColorMap`](MaterialVariant.md)
is used.

This property determines how the alpha channel of the
[`Class.MaterialVariant.ColorMap`](MaterialVariant.md) is used.

When set to [`Transparency`](../enums/AlphaMode.md) and the
[`Class.MeshPart.Transparency`](MeshPart.md) is set to `0`, opaque pixels in the
[`ColorMap`](MaterialVariant.md) renders as completely opaque in
the 3D scene. This combination works better with depth-based effects and
occlusion.

When set to [`Transparency`](../enums/AlphaMode.md) and the
[`Class.MeshPart.Transparency`](MeshPart.md) is set to at least `0.02`, a different
blending method is used that can better represent smooth transparency
gradients and soft edges. This combination does not support all effects
and occlusion may not be perfect.

For more information, see
[Alpha modes](../../../art/modeling/surface-appearance.md#alpha-modes).

- **Type:** `AlphaMode`
- **Tags:** NotBrowsable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.BaseMaterial

Category Material this variant belongs to.

Category Material this variant belongs to.

- **Type:** `Material`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.ColorMap

Determines the color of the surface.

This property determines the color of the surface. This texture is
sometimes called the albedo texture. The alpha channel is not used.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.ColorMapContent

Determines the color of the surface. Only supports asset URIs as textures.

This property determines the color of the surface. This texture is
sometimes called the albedo texture. The alpha channel is not used.

- **Type:** `Content`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.CustomPhysicalProperties

Determines the physical properties of parts whose material resolves to
this variant.

Determines the physical properties, such as density, friction, and
elasticity, of parts whose material resolves to this variant.

The assigned [`Datatype.PhysicalProperties`](../datatypes/PhysicalProperties.md) apply only when that value was
constructed with explicit values. Otherwise the physical properties are
inherited, falling back first to the base-material override configured on
the parent [`Class.MaterialService`](MaterialService.md), and if none is set, to the default
physical properties of the variant's
[`BaseMaterial`](MaterialVariant.md) category.

The default value is a [`Datatype.PhysicalProperties`](../datatypes/PhysicalProperties.md) constructed without
explicit values, so an unmodified variant inherits its base material's
physical properties.

- **Type:** `PhysicalProperties`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Material
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.EmissiveMaskContent

Determines the emissivity across the surface.

This property determines the apparent emissivity across the surface. An
emissive mask is a grayscale image where black pixels correspond to no
emissivity, and white pixels correspond to full emissivity.

The emissive contribution gets added to total lighting contribution across
the surface, and the sum gets multiplied by the albedo texture, which
would be sampled from [`ColorMap`](MaterialVariant.md) if
provided.

- **Type:** `Content`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.EmissiveStrength

Determines the strength of emissive contribution.

This value is a multiplier to control how strong the emissive contribution
is across the surface. If the final contribution of emissives goes beyond
supported dynamic range, it will get clamped; this could result in
emissive contribution appearing all white when using large emissive
strength values. Since this value is a multiplier, the maximum value to
prevent clamping depends on all of the other contributing values,
including [`EmissiveTint`](MaterialVariant.md),
[`ColorMap`](MaterialVariant.md) and combined lighting
contribution.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.EmissiveTint

Determines the tinting color for emissive contribution.

This value is an RGB color for tinting emissive contribution.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.MaterialPattern

Determines texture tiling method.

Determines texture tiling method.

- **Type:** `MaterialPattern`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.MetalnessMap

Determines which parts of the surface are metal and are non-metal.

This property determines which parts of the surface are metal and are
non-metal. A metalness map is a grayscale image where black pixels
correspond to non-metals and white pixels correspond to metals.

Metals only reflect light the same color as the metal, and they reflect
much more light than non-metals. Most materials in the real world can be
categorized either metals or non-metals. For this reason, most pixels in a
metalness map will be either pure black or pure white. Values in between
are typically used to simulate dirt or grunge on top of an underlying
metal area.

When [`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) is 0, metalness has no
effect. For the most realistic reflections, setting
EnvironmentSpecularScale and [`Class.Lighting.EnvironmentDiffuseScale`](Lighting.md) to
1, and [`Class.Lighting.Ambient`](Lighting.md) and [`Class.Lighting.OutdoorAmbient`](Lighting.md) to
(0,0,0) is recommended.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.MetalnessMapContent

Determines which parts of the surface are metal and are non-metal. Only
supports asset URIs as textures.

This property determines which parts of the surface are metal and are
non-metal. A metalness map is a grayscale image where black pixels
correspond to non-metals and white pixels correspond to metals.

Metals only reflect light the same color as the metal, and they reflect
much more light than non-metals. Most materials in the real world can be
categorized either metals or non-metals. For this reason, most pixels in a
metalness map will be either pure black or pure white. Values in between
are typically used to simulate dirt or grunge on top of an underlying
metal area.

When [`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) is 0, metalness has no
effect. For the most realistic reflections, setting
EnvironmentSpecularScale and [`Class.Lighting.EnvironmentDiffuseScale`](Lighting.md) to
1, and [`Class.Lighting.Ambient`](Lighting.md) and [`Class.Lighting.OutdoorAmbient`](Lighting.md) to
(0,0,0) is recommended.

- **Type:** `Content`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.NormalMap

Modifies the lighting of the surface by adding bumps, dents, cracks, and
curves without adding more polygons.

This property modifies the lighting of the surface by adding bumps, dents,
cracks, and curves without adding more polygons.

Normal maps are RGB images that modify the surface's normal vector used
for lighting calculations. The R, G, and B channels of the NormalMap
correspond to the X, Y, and Z components of the local surface vector
respectively, and byte values of 0 and 255 for each channel correspond
linearly to normal vector components of -1 and 1.016 respectively. This
range is stretched slightly from -1 to 1 so that a byte value of 127 maps
to exactly 0. The normal vector's Z axis is always defined as the
direction of the underlying mesh's normal. A uniform (127,127,255) image
translates to a completely flat normal map where the normal is everywhere
perpendicular to the mesh surface. This format is called "tangent space"
normal maps. Roblox does not support world space or object space normal
maps.

Incorrectly flipped normal components can make bumps appear like indents.
If you import a normal map and notice the lighting looks off, you may need
to invert the G channel of the image. The X and Y axes of the tangent
space frame correspond to the X and Y directions in the image after it's
transformed by the mesh UVs. If you view your normal map in an image
editor as if it were displayed on a surface, normals pointing towards the
right side of the screen should appear more red, and normals pointing
towards the top side of your screen should appear more green.

The terms "DirectX format" and "OpenGL format" are sometimes used to
describe whether the G channel of the normal map is inverted or not.
Roblox expects the OpenGL format.

Roblox expects imported meshes to include tangents. Modeling software may
also refer to this as "tangent space" information. If you apply a normal
map and it does not seem to make any visual difference, you may need to
re-export your mesh along with its tangent information from modeling
software.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.NormalMapContent

Modifies the lighting of the surface by adding bumps, dents, cracks, and
curves without adding more polygons. Only supports asset URIs as textures.

This property modifies the lighting of the surface by adding bumps, dents,
cracks, and curves without adding more polygons.

Normal maps are RGB images that modify the surface's normal vector used
for lighting calculations. The R, G, and B channels of the NormalMap
correspond to the X, Y, and Z components of the local surface vector
respectively, and byte values of 0 and 255 for each channel correspond
linearly to normal vector components of -1 and 1.016 respectively. This
range is stretched slightly from -1 to 1 so that a byte value of 127 maps
to exactly 0. The normal vector's Z axis is always defined as the
direction of the underlying mesh's normal. A uniform (127,127,255) image
translates to a completely flat normal map where the normal is everywhere
perpendicular to the mesh surface. This format is called "tangent space"
normal maps. Roblox does not support world space or object space normal
maps.

Incorrectly flipped normal components can make bumps appear like indents.
If you import a normal map and notice the lighting looks off, you may need
to invert the G channel of the image. The X and Y axes of the tangent
space frame correspond to the X and Y directions in the image after it's
transformed by the mesh UVs. If you view your normal map in an image
editor as if it were displayed on a surface, normals pointing towards the
right side of the screen should appear more red, and normals pointing
towards the top side of your screen should appear more green.

The terms "DirectX format" and "OpenGL format" are sometimes used to
describe whether the G channel of the normal map is inverted or not.
Roblox expects the OpenGL format.

Roblox expects imported meshes to include tangents. Modeling software may
also refer to this as "tangent space" information. If you apply a normal
map and it does not seem to make any visual difference, you may need to
re-export your mesh along with its tangent information from modeling
software.

- **Type:** `Content`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.RoughnessMap

Determines the apparent roughness across the surface.

This property determines the apparent roughness across the surface. A
roughness map is a grayscale image where black pixels correspond to a
maximally smooth surface, and white pixels correspond to a maximally rough
surface.

Roughness refers to how much variation the surface has on a very small
scale. Reflections on smooth surfaces are sharp and concentrated.
Reflections on rough surfaces are more blurry and dispersed.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.RoughnessMapContent

Determines the apparent roughness across the surface. Only supports asset
URIs as textures.

This property determines the apparent roughness across the surface. A
roughness map is a grayscale image where black pixels correspond to a
maximally smooth surface, and white pixels correspond to a maximally rough
surface.

Roughness refers to how much variation the surface has on a very small
scale. Reflections on smooth surfaces are sharp and concentrated.
Reflections on rough surfaces are more blurry and dispersed.

- **Type:** `Content`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material

### MaterialVariant.StudsPerTile

Determines the scale of textures.

Determines the scale of textures. Larger values for this property will
lead to the textures appearing larger, and repeating less frequently.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Material
