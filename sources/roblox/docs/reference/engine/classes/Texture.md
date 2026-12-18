---
title: "Texture"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Texture.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Texture.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Texture
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a7fc421828c1e7f2a6379ab31d66ad4d0309fd01ca1da09991ca005ef363d29a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Texture

Applies a repeating image texture to the face of a parent [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** GraphicsTexture
- **Inherits:** Decal

## Description

A [`Class.Texture`](Texture.md) object applies a repeating image texture to the face of a
parent [`Class.BasePart`](BasePart.md). The affected face is dependent on the
[`Face`](Texture.md) property. Unlike [`Decals`](Decal.md), the texture
applied by a [`Class.Texture`](Texture.md) will repeat when the parent [`Class.BasePart`](BasePart.md) is
resized, with the size of the repeating textures determined by the
[`StudsPerTileU`](Texture.md) and
[`StudsPerTileV`](Texture.md) properties.

The applied image texture is determined by its
[`ColorMapContent`](Texture.md) property. For details on how
to upload images, see
[asset management](../../../projects/assets/index.md#asset-management).

Use the inherited [`ResampleMode`](Decal.md) property to choose
between smooth and pixelated filtering for the repeating texture maps.

For more information, review
[textures and decals](../../../parts/textures-decals.md). See also:

- [`Class.Decal`](Decal.md) for non-repeating surface images.
- [`Class.MeshPart.TextureContent`](MeshPart.md) to apply an image texture to a
  [`Class.MeshPart`](MeshPart.md).
- [`Class.SurfaceGui`](SurfaceGui.md) to apply an [`Class.ImageLabel`](ImageLabel.md) or [`Class.ImageButton`](ImageButton.md) to
  an in-experience 3D object.

## Properties

### Texture.OffsetStudsU

Determines the offset in studs of the rendered texture's horizontal
coordinate.

This property determines how far the rendered texture is offset on the
horizontal axis, in studs, as visualized
[here](../../../parts/textures-decals.md#offset-textures).

See also [`OffsetStudsV`](Texture.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Texture.OffsetStudsV

Determines the offset in studs of the rendered texture's vertical
coordinate.

This property determines how far the rendered texture is offset on the
vertical axis, in studs, as visualized
[here](../../../parts/textures-decals.md#offset-textures).

See also [`OffsetStudsU`](Texture.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Texture.StudsPerTileU

Sets the horizontal size, in studs, of the tiled image applied by the
[`Class.Texture`](Texture.md).

Sets the horizontal size, in studs, of the tiled image applied by the
[`Class.Texture`](Texture.md).

Larger values for this property will lead to the [`Class.Texture`](Texture.md) appearing
larger, and repeating less frequently. Unlike with [`Decals`](Decal.md),
the size of the repeated image is unaffected by the dimensions of the
[`Class.BasePart`](BasePart.md). Instead, resizing the [`Class.BasePart`](BasePart.md) only increases
the number of times the texture repeats.

Note that this property can be set to very low values, but not zero. Also
note that the horizontal/vertical distinction is relative to the parent
[`Class.BasePart`](BasePart.md) axis; therefore the [`Class.Texture`](Texture.md) will rotate along
with the [`Class.BasePart`](BasePart.md).

See also [`StudsPerTileV`](Texture.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Texture.StudsPerTileV

Sets the vertical size, in studs, of the tiled image applied by the
[`Class.Texture`](Texture.md).

Sets the vertical size, in studs, of the tiled image applied by the
[`Class.Texture`](Texture.md).

Larger values for this property will lead to the [`Class.Texture`](Texture.md) appearing
larger, and repeating less frequently. Unlike with [`Decals`](Decal.md),
the size of the repeated image is unaffected by the dimensions of the
[`Class.BasePart`](BasePart.md). Instead, resizing the [`Class.BasePart`](BasePart.md) only increases
the number of times the texture repeats.

Note that this property can be set to very low values, but not zero. Also
note that the horizontal/vertical distinction is relative to the parent
[`Class.BasePart`](BasePart.md) axis; therefore the [`Class.Texture`](Texture.md) will rotate along
with the [`Class.BasePart`](BasePart.md).

See also [`StudsPerTileU`](Texture.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
