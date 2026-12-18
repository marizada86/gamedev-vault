---
title: "Decal"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Decal.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Decal.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Decal
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7622b61e31235ab39f34f36b04072ae0f313df872b51335d22cd9c82a2657946
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Decal

Applies an image texture to a face of a parent [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** GraphicsTexture
- **Inherits:** FaceInstance
- **Code samples:** Changing-Decal-Texture, Fading-Decal
- **Descendants:** Texture

## Description

The [`Class.Decal`](Decal.md) object applies an image texture to a face of a parent
[`Class.BasePart`](BasePart.md). The affected face is dependent on the
[`Face`](Decal.md) property, and the size of the decal is dependent on
the size of the face.

The applied image texture is determined by its
[`ColorMapContent`](Decal.md) property. For details on how to
upload images, see
[asset management](../../../projects/assets/index.md#asset-management).

For more information, review
[textures and decals](../../../parts/textures-decals.md). See also:

- [`Class.Texture`](Texture.md) for repeating surface images.
- [`Class.MeshPart.TextureContent`](MeshPart.md) to apply an image texture to a
  [`Class.MeshPart`](MeshPart.md).
- [`Class.SurfaceGui`](SurfaceGui.md) to apply an [`Class.ImageLabel`](ImageLabel.md) or [`Class.ImageButton`](ImageButton.md) to
  an in-experience 3D object.

## Properties

### Decal.AutoLocalize

When set to `true`, the decal's image asset is eligible for automatic
localization capture.

When set to `true`, the decal's image asset is eligible for automatic
localization through the Automatic Asset Capture system. The
[`Class.LocalizationService`](LocalizationService.md) uses this property to determine whether the
decal's [`ColorMapContent`](Decal.md) should be captured
and potentially replaced with a localized version.

This property only applies to non-PBR decals. If any PBR maps
([`NormalMapContent`](Decal.md),
[`RoughnessMapContent`](Decal.md),
[`MetalnessMapContent`](Decal.md), or
[`EmissiveMaskContent`](Decal.md)) are set, automatic
localization capture is suppressed to avoid inconsistent rendering.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Localization
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.Color3

The [`Datatype.Color3`](../datatypes/Color3.md) tint of the [`Class.Decal`](Decal.md).

The [`Datatype.Color3`](../datatypes/Color3.md) tint of the [`Class.Decal`](Decal.md). Note that this property
only sets the **tint** of the decal rather than the color; unless the
image associated with the [`Class.Decal`](Decal.md) was originally pure white, then
the color cannot be freely changed using this property.

- **Type:** `Color3`
- **Code samples:** Decal-Color3
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.ColorMap

Content ID that determines the color and opacity of the surface.

This property takes a content ID to determine the color and opacity of the
surface. This texture is sometimes called the **albedo** texture.

- **Type:** `ContentId`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Decal.ColorMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the color and opacity of the
surface.

This property takes a [`Datatype.Content`](../datatypes/Content.md) object to determine the color and
opacity of the surface. This texture is sometimes called the **albedo**
texture.

- **Type:** `Content`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Decal.EmissiveMaskContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the emissivity across the
surface.

This property takes a [`Datatype.Content`](../datatypes/Content.md) object that determines the
apparent emissivity across the surface. An emissive mask is a grayscale
image where black pixels correspond to no emissivity and white pixels
correspond to full emissivity. It defaults to an empty content, in which
case the decal doesn't glow.

The emissive contribution is added to the total lighting contribution
across the surface, and the sum is multiplied by the albedo texture from
[`ColorMapContent`](Decal.md), if provided. Use
[`EmissiveStrength`](Decal.md) and
[`EmissiveTint`](Decal.md) to control how bright the glow is
and what color it has.

Assigning an emissive mask makes the [`Class.Decal`](Decal.md) a physically based
rendering (PBR) surface.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.EmissiveStrength

Determines the strength of the emissive contribution.

This value is a multiplier that controls how strong the emissive
contribution from [`EmissiveMaskContent`](Decal.md) is
across the surface. Defaults to `1`. Negative values are treated as `0`,
and a value of `0` turns off the glow.

If the final emissive contribution goes beyond the supported dynamic
range, it's clamped, which can make the emissive areas appear fully white
at large strength values. Since this value is a multiplier, the maximum
value that avoids clamping depends on the other contributing values,
including [`EmissiveTint`](Decal.md),
[`ColorMapContent`](Decal.md), and the combined lighting
contribution.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.EmissiveTint

Determines the tinting color for the emissive contribution.

This value is a [`Datatype.Color3`](../datatypes/Color3.md) that tints the emissive contribution
from [`EmissiveMaskContent`](Decal.md). Defaults to
white, which leaves the emissive color unchanged. Each component is
clamped between `0` and `1`, and black turns off the glow.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.LocalTransparencyModifier

Acts as a multiplier for the decal's
[`Transparency`](Decal.md) property. The effects are only
visible to the local player.

Acts as a multiplier for the decal's
[`Transparency`](Decal.md) property. The effect is only
visible to the [`LocalPlayer`](Players.md) and will not
replicate to the server.

When this property is set to `1`, the [`Class.Decal`](Decal.md) will be completely
invisible regardless of its original transparency. When it is set to `0`,
the decal's rendered transparency will match the
[`Transparency`](Decal.md) value.

- **Type:** `float`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Decal.MetalnessMap

Content ID that determines the metalness map of the surface.

This property takes a content ID that determines the metalness map applied
to the surface. A metalness map controls how metallic the surface appears
at each point, blending between a dielectric (non-metal) and a metallic
response to light. It defaults to an empty content, in which case no
metalness map is applied.

Assigning a normal, roughness, metalness, or emissive map makes the
[`Class.Decal`](Decal.md) a physically based rendering (PBR) surface. To assign this
map from a [`Datatype.Content`](../datatypes/Content.md) object, use
[`MetalnessMapContent`](Decal.md).

- **Type:** `ContentId`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, PluginOrOpenCloud

### Decal.MetalnessMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the metalness map of the
surface.

This property takes a [`Datatype.Content`](../datatypes/Content.md) object that determines the
metalness map applied to the surface. A metalness map controls how
metallic the surface appears at each point, blending between a dielectric
(non-metal) and a metallic response to light. It defaults to an empty
content, in which case no metalness map is applied.

Assigning a normal, roughness, metalness, or emissive map makes the
[`Class.Decal`](Decal.md) a physically based rendering (PBR) surface.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.NormalMap

Content ID that determines the normal map of the surface.

This property takes a content ID that determines the normal map applied to
the surface. A normal map perturbs the surface normals used in lighting
calculations, adding the appearance of fine detail such as bumps and
grooves without changing the underlying geometry. It defaults to an empty
content, in which case no normal map is applied.

Assigning a normal, roughness, metalness, or emissive map makes the
[`Class.Decal`](Decal.md) a physically based rendering (PBR) surface. To assign this
map from a [`Datatype.Content`](../datatypes/Content.md) object, use
[`NormalMapContent`](Decal.md).

- **Type:** `ContentId`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, PluginOrOpenCloud

### Decal.NormalMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the normal map of the surface.

This property takes a [`Datatype.Content`](../datatypes/Content.md) object that determines the normal
map applied to the surface. A normal map perturbs the surface normals used
in lighting calculations, adding the appearance of fine detail such as
bumps and grooves without changing the underlying geometry. It defaults to
an empty content, in which case no normal map is applied.

Assigning a normal, roughness, metalness, or emissive map makes the
[`Class.Decal`](Decal.md) a physically based rendering (PBR) surface.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.ResampleMode

Selects the texture resampling mode used for the decal's texture maps.

Determines how the decal's texture maps are filtered when displayed larger
or smaller than their size in texture memory. The default
[`Enum.ResamplerMode.Default`](../enums/ResamplerMode.md) uses bilinear filtering to smooth the
textures. [`Pixelated`](../enums/ResamplerMode.md) uses nearest-neighbor
filtering to preserve the sharp edges of pixels, with anti-aliasing to
reduce shimmering.

For physically based rendering (PBR) decals, pixelated filtering applies
to all texture maps using the color map's pixel grid.

Pixelated mode uses uncompressed texture assets to avoid compression
artifacts. At the same resolution, these textures can use more memory than
compressed textures in the default mode. For pixel art, use the original
low-resolution images instead of uploading enlarged versions.

This property is also inherited by [`Class.Texture`](Texture.md) and controls filtering
for its repeating texture maps.

- **Type:** `ResamplerMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.Rotation

Rotates the decal texture.

This property controls the rotation angle of the decal texture in degrees.
Rotation is applied to the UV coordinates in the clockwise direction.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.RoughnessMap

Content ID that determines the roughness map of the surface.

This property takes a content ID that determines the roughness map applied
to the surface. A roughness map controls how rough or smooth the surface
appears at each point, which in turn determines how sharp or blurry its
reflections are. It defaults to an empty content, in which case no
roughness map is applied.

Assigning a normal, roughness, metalness, or emissive map makes the
[`Class.Decal`](Decal.md) a physically based rendering (PBR) surface. To assign this
map from a [`Datatype.Content`](../datatypes/Content.md) object, use
[`RoughnessMapContent`](Decal.md).

- **Type:** `ContentId`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, PluginOrOpenCloud

### Decal.RoughnessMapContent

[`Datatype.Content`](../datatypes/Content.md) object that determines the roughness map of the
surface.

This property takes a [`Datatype.Content`](../datatypes/Content.md) object that determines the
roughness map applied to the surface. A roughness map controls how rough
or smooth the surface appears at each point, which in turn determines how
sharp or blurry its reflections are. It defaults to an empty content, in
which case no roughness map is applied.

Assigning a normal, roughness, metalness, or emissive map makes the
[`Class.Decal`](Decal.md) a physically based rendering (PBR) surface.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.Shiny

Deprecated property that previously set the shininess of the decal.

This property dictates how shiny the decal is. It takes a value between
`0` and `1`, where `1` is "fully shiny."

- **Type:** `float`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This non-functional property is deprecated and should not be used in new
work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Decal.Specular

Deprecated property that previously set the specularity of the decal.

Sets the specularity, which is how the surface responds to light being
shined on it.

- **Type:** `float`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property no longer functions correctly and is deprecated. It should
not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

### Decal.Texture

The content ID of the image to be applied by the [`Class.Decal`](Decal.md).

The content ID of the image to be applied by the [`Class.Decal`](Decal.md).

- **Type:** `ContentId`
- **Deprecated:** This property has been deprecated. Use
[`ColorMapContent`](Decal.md) for future work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.TextureContent

The texture content displayed by the [`Class.Decal`](Decal.md).

The texture content displayed by the [`Class.Decal`](Decal.md). Supports
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableImage`](EditableImage.md) objects.

- **Type:** `Content`
- **Deprecated:** This property has been deprecated. Use
[`ColorMapContent`](Decal.md) for future work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.TexturePackContent

Engine-managed [`Datatype.Content`](../datatypes/Content.md) that stores the compressed runtime
texture-pack data for PBR decals.

Managed by the engine and not accessible from scripts. A
[`Datatype.Content`](../datatypes/Content.md) that holds the decal's compressed runtime texture data.
When the [`Class.Decal`](Decal.md) is a physically based rendering (PBR) surface, the
engine packs its color, normal, roughness, metalness, and emissive maps
into a single texture-pack asset and references it here. Defaults to an
empty content.

- **Type:** `Content`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.Transparency

Determines the transparency of the [`Class.Decal`](Decal.md).

Determines the transparency of the [`Class.Decal`](Decal.md) with `0` being completely
opaque and `1` completely transparent.

Note that
[`LocalTransparencyModifier`](Decal.md) acts as
a **multiplier** for this transparency level and should be used when the
transparency of the decal is likely to be changed by another script.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.UVOffset

Shifts the UV coordinates by adding an offset before texture mapping.

This property controls the UV coordinate translation. The
[`X`](../datatypes/Vector2.md) value (**U**&nbsp;offset) and
[`Y`](../datatypes/Vector2.md) value (**V**&nbsp;offset) are added to every
corresponding UV coordinate during texture mapping.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.UVScale

Stretches or compresses the UV coordinates by multiplying a scale factor.

This property controls the scale applied to the horizontal and vertical
coordinates. The [`X`](../datatypes/Vector2.md) value (**U**&nbsp;scale) and
[`Y`](../datatypes/Vector2.md) value (**V**&nbsp;scale) are multiplied by every
corresponding UV coordinate during texture mapping.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Decal.ZIndex

Determines the rendering order when multiple decals are assigned the same
face.

This property determines the order in which decals on the same
[`Face`](Decal.md) of a [`Class.BasePart`](BasePart.md) are rendered. Lower values
are rendered first, so a decal with a higher `ZIndex` renders on top of
those with a lower `ZIndex`.

If you're unsure whether you'll need to layer a decal between two
already-existing decals in the future, use larger separations between
`ZIndex` values such as `10` or `100` to ensure space for future decals
between.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
