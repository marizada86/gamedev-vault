---
title: "SurfaceAppearance"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SurfaceAppearance.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SurfaceAppearance.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SurfaceAppearance
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 053467db3143e34239a1d8bca8c6dd2755eefc875d58685ffefa4bce9a796837
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceAppearance

An object that allows developers to override the appearance of a MeshPart with
advanced graphics options.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**SurfaceAppearance** objects let you override the appearance of a
[`Class.MeshPart`](MeshPart.md) with advanced graphics options. Most notably, it can apply a
set of **Physically‑Based Rendering** (PBR) texture images, or maps, on a
single object. Combining multiple texture maps can more accurately simulate
color, roughness, and reflectivity in any lighting environment and can enhance
the visual elements of your assets and environment; see
[PBR Textures](../../../art/modeling/surface-appearance.md) for more details.

<figure>
*[image not included: A realistic leafy bush]*
*[image not included: A realistic mossy rock]*
</figure>

Appearance of this object on a [`Class.MeshPart`](MeshPart.md) depends on the user's device
and graphics quality level. For best results, you may want to preview your
content with different quality level settings.

Note that most [`Class.SurfaceAppearance`](SurfaceAppearance.md) properties cannot be modified by
scripts, as the necessary pre-processing is usually too expensive during
runtime.

## Properties

### SurfaceAppearance.AlphaMode

Determines how the alpha channel of the [`Class.SurfaceAppearance.ColorMap`](SurfaceAppearance.md)
is used.

This property determines how the alpha channel of the
[`Class.SurfaceAppearance.ColorMap`](SurfaceAppearance.md) is used.

When set to [`Transparency`](../enums/AlphaMode.md) and the
[`Class.MeshPart.Transparency`](MeshPart.md) is set to `0`, opaque pixels in the
[`ColorMap`](SurfaceAppearance.md) will render as completely
opaque in the 3D scene. This combination works better with depth-based
effects and occlusion.

When set to [`Transparency`](../enums/AlphaMode.md) and the
[`Class.MeshPart.Transparency`](MeshPart.md) is set to at least `0.02`, a different
blending method is used that can better represent smooth transparency
gradients and soft edges. This combination does not support all effects
and occlusion may not be perfect.

See [here](../../../art/modeling/surface-appearance.md#alpha-modes) for
more information.

- **Type:** `AlphaMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.Color

Applies a tint to your existing colormap. Set directly with color picker
or programmatically with [`Datatype.Color3`](../datatypes/Color3.md).

Applies a tint to your existing colormap. Set directly with color picker
or programmatically with [`Datatype.Color3`](../datatypes/Color3.md).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.ColorMap

Determines the color and opacity of the surface.

This property determines the color and opacity of the surface. This
texture is sometimes called the **albedo** texture. The alpha channel of
this texture controls its opacity, which behaves differently based on the
[`Class.SurfaceAppearance.AlphaMode`](SurfaceAppearance.md) setting.

See [here](../../../art/modeling/surface-appearance.md#color-albedo) for
more information.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.ColorMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the color and opacity of the
surface.

A [`Datatype.Content`](../datatypes/Content.md) that determines the color and opacity of the surface
(sometimes called the **albedo** texture). The content can hold an
[asset URI](../../../projects/assets/index.md#asset-uris) or a reference
to an [`Class.EditableImage`](EditableImage.md) object.

The alpha channel of the texture controls its opacity, which behaves
differently based on the [`Class.SurfaceAppearance.AlphaMode`](SurfaceAppearance.md) setting. It
defaults to an empty content, in which case no color map is applied.
Assigning an [`Class.EditableImage`](EditableImage.md) is useful for dynamically generating or
modifying textures at runtime, such as in avatar customization and other
in-experience content creation workflows.

- **Type:** `Content`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.EmissiveMaskContent

Determines the emissivity across the surface.

This property determines the apparent emissivity across the surface. An
emissive mask is a grayscale image where black pixels correspond to no
emissivity, and white pixels correspond to full emissivity.

The emissive contribution gets added to total lighting contribution across
the surface, and the sum gets multiplied by the albedo texture, which
would be sampled from [`ColorMap`](SurfaceAppearance.md) if
provided.

- **Type:** `Content`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.EmissiveStrength

Determines the strength of emissive contribution.

This value is a multiplier to control how strong the emissive contribution
is across the surface. If the final contribution of emissives goes beyond
supported dynamic range, it will get clamped; this could result in
emissive contribution appearing all white when using large emissive
strength values. Since this value is a multiplier, the maximum value to
prevent clamping depends on all of the other contributing values,
including [`EmissiveTint`](SurfaceAppearance.md),
[`ColorMap`](SurfaceAppearance.md) and combined lighting
contribution.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.EmissiveTint

Determines the tinting color for emissive contribution.

This value is an RGB color for tinting emissive contribution.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.MetalnessMap

Determines which parts of the surface are metal or non-metal.

This property determines which parts of the surface are metal or
non-metal. The metalness map is a grayscale image where black pixels
correspond to non-metals and white pixels correspond to metals.

Metals only reflect light the same color as the metal, and they reflect
much more light than non-metals. Most pixels in a metalness map will be
either pure black or pure white, while values in between can be used to
simulate dirt or grunge on top of an underlying metal area.

When [`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) is 0, metalness has no
effect. For the most realistic reflections, it's recommended to set
[`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) and
[`Class.Lighting.EnvironmentDiffuseScale`](Lighting.md) to 1, as well as
[`Class.Lighting.Ambient`](Lighting.md) and [`Class.Lighting.OutdoorAmbient`](Lighting.md) to
`(0, 0, 0)`.

See [here](../../../art/modeling/surface-appearance.md#metalness) for more
information.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.MetalnessMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines which parts of the surface are
metal or non-metal.

A [`Datatype.Content`](../datatypes/Content.md) that determines which parts of the surface are metal
or non-metal. The metalness map is a grayscale image where black pixels
correspond to non-metals and white pixels correspond to metals. The
content can hold an
[asset URI](../../../projects/assets/index.md#asset-uris) or a reference
to an [`Class.EditableImage`](EditableImage.md) object.

Metals only reflect light the same color as the metal, and they reflect
much more light than non-metals. Most pixels in a metalness map will be
either pure black or pure white, while values in between can be used to
simulate dirt or grunge on top of an underlying metal area.

When [`Class.Lighting.EnvironmentSpecularScale`](Lighting.md) is 0, metalness has no
effect. Defaults to an empty content, in which case no metalness map is
applied.

- **Type:** `Content`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.NormalMap

Modifies the lighting of the surface by adding bumps, dents, cracks, and
curves.

This property modifies the lighting of the surface by adding bumps, dents,
cracks, and curves, without adding more polygons. The normal map is an RGB
image that modifies the surface's normal vector used for lighting
calculations. Its **R**, **G**, and **B** channels correspond to the
**X**, **Y**, and **Z** components of the local surface vector
respectively, and byte values of 0 and 255 for each channel correspond
linearly to normal vector components of -1 and 1.016 respectively. This
range is stretched slightly from -1 to 1 so that a byte value of 127 maps
to exactly 0.

The normal vector's **Z** axis is always defined as the direction of the
underlying mesh's normal. A uniform `(127, 127, 255)` image translates to
a completely flat normal map where the normal is everywhere perpendicular
to the mesh surface; this format is referred to as a "tangent space"
normal map. Note that Roblox does not support world space or object space
normal maps.

Incorrectly flipped normal components can make bumps appear like indents.
If you import a normal map and notice the lighting looks off, you may need
to invert the **G** channel of the image. The **X** and **Y** axes of the
tangent space frame correspond to the **X** and **Y** directions in the
image after it's transformed by the mesh UVs. If you view your normal map
in an image editor as if it were displayed on a surface, normals pointing
towards the right side of the screen should appear more red, and normals
pointing towards the top side of your screen should appear more green. The
terms "DirectX format" and "OpenGL format" are sometimes used to describe
whether the **G** channel of the normal map is inverted or not (Roblox
expects the OpenGL format).

Roblox also expects imported meshes to include tangents. Modeling software
may also refer to this as "tangent space" information. If you apply a
normal map and it does not seem to make any visual difference, you may
need to re-export your mesh along with its tangent information from the
modeling software.

See [here](../../../art/modeling/surface-appearance.md#normal) for more
information.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.NormalMapContent

[`Datatype.Content`](../datatypes/Content.md) object that modifies the lighting of the surface by
adding bumps, dents, cracks, and curves.

A [`Datatype.Content`](../datatypes/Content.md) that modifies the lighting of the surface by adding
bumps, dents, cracks, and curves, without adding more polygons. The normal
map is an RGB image that modifies the surface's normal vector used for
lighting calculations, where the **R**, **G**, and **B** channels
correspond to the **X**, **Y**, and **Z** components of the local surface
vector respectively. The content can hold an
[asset URI](../../../projects/assets/index.md#asset-uris) or a reference
to an [`Class.EditableImage`](EditableImage.md) object.

Roblox expects tangent-space normal maps in the "OpenGL format" (the **G**
channel is not inverted), and imported meshes must include tangent
information. Defaults to an empty content, in which case no normal map is
applied.

- **Type:** `Content`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.ResampleMode

Selects the texture resampling mode used for the surface's texture maps.

Determines how the surface's texture maps look when they are scaled. When
set to the default [`Enum.ResamplerMode.Default`](../enums/ResamplerMode.md), the textures smooth out
using bilinear filtering when displayed larger or smaller than their size
in texture memory. When set to [`Pixelated`](../enums/ResamplerMode.md),
the textures preserve the sharp edges of pixels using nearest-neighbor
filtering. Defaults to [`Enum.ResamplerMode.Default`](../enums/ResamplerMode.md).

- **Type:** `ResamplerMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.RoughnessMap

Determines the apparent roughness across the surface.

This property determines the apparent roughness across the surface. The
roughness map is a grayscale image where black pixels correspond to a
maximally smooth surface, and white pixels correspond to a maximally rough
surface.

Note that surface roughness works on a very small scale. Reflections on
smooth surfaces are sharp and concentrated, while reflections on rough
surfaces are more blurry and dispersed.

See [here](../../../art/modeling/surface-appearance.md#roughness) for more
information.

- **Type:** `ContentId`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.RoughnessMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the apparent roughness across
the surface.

A [`Datatype.Content`](../datatypes/Content.md) that determines the apparent roughness across the
surface. The roughness map is a grayscale image where black pixels
correspond to a maximally smooth surface, and white pixels correspond to a
maximally rough surface. The content can hold an
[asset URI](../../../projects/assets/index.md#asset-uris) or a reference
to an [`Class.EditableImage`](EditableImage.md) object.

Surface roughness works on a very small scale. Reflections on smooth
surfaces are sharp and concentrated, while reflections on rough surfaces
are more blurry and dispersed. Defaults to an empty content, in which case
no roughness map is applied.

- **Type:** `Content`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### SurfaceAppearance.TexturePackContent

Engine-managed [`Datatype.Content`](../datatypes/Content.md) that stores the compressed runtime
texture data for the surface appearance.

Managed by the engine and not intended to be set directly. A
[`Datatype.Content`](../datatypes/Content.md) that holds the compressed runtime texture data for the
surface appearance. It is the backing storage for
[`Class.SurfaceAppearance.TexturePack`](SurfaceAppearance.md): when the object is published, the
engine bakes its individual texture maps into a single texture pack asset
and stores the resulting reference here.

Requires elevated permissions to read (`RobloxScript` security) and is
writable only by the engine (`RobloxEngine` security). Defaults to an
empty content.

- **Type:** `Content`
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
