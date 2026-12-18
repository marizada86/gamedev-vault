---
title: "ImageLabel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ImageLabel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ImageLabel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ImageLabel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c6d304503c990788624a92f8a2f389e2133a1b573748bbb8fa4a894aa43f33c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ImageLabel

A 2D user interface element that displays a single non-interactive image.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiLabel

## Description

An [`Class.ImageLabel`](ImageLabel.md) renders a rectangle, like a [`Class.Frame`](Frame.md) does, with an
image asset. The display of the image can be manipulated through the
[`ImageColor3`](ImageLabel.md) and
[`ImageTransparency`](ImageLabel.md) properties. To display
only the image and hide the rectangle, set
[`Class.GuiObject.BackgroundTransparency`](GuiObject.md) to `1`.

Advanced [`Class.ImageLabel`](ImageLabel.md) usage includes:

- Tiled images can be created by setting
  [`ScaleType`](ImageLabel.md) to [`Enum.ScaleType.Tile`](../enums/ScaleType.md), then
  [`TileSize`](ImageLabel.md) to the size of rendered tiles.

- 9-slice images can be created by setting
  [`ScaleType`](ImageLabel.md) to [`Enum.ScaleType.Slice`](../enums/ScaleType.md), then
  [`SliceCenter`](ImageLabel.md) to the center area of the 9‑slice
  image.

- Sprite sheets can be implemented through the use of
  [`ImageRectOffset`](ImageLabel.md) and
  [`ImageRectSize`](ImageLabel.md). Packing multiple images into
  one and using this property can make your experience's image assets load
  much quicker, especially if you use many small icons in your GUIs.

## Properties

### ImageLabel.Image

The image content displayed by the UI element. Reads and writes to
[`ImageContent`](ImageLabel.md).

This property is a content-type property that should hold the asset ID of
a decal or image uploaded to Roblox. It functions identically to
[`Class.Decal.Texture`](Decal.md) with regards to loading the image from Roblox. The
rendered image can be modified using
[`ImageColor3`](ImageLabel.md) and
[`ImageTransparency`](ImageLabel.md).

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.ImageColor3

Determines how a rendered image will be colorized.

This property determines how an image is colorized. When set to white, no
colorization occurs. This property is very useful for reusing image
assets; if the source image is completely white with transparency, you can
set the entire color of the image at once with this property.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.ImageContent

The image content displayed by the UI element. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris) and
[`Class.EditableImage`](EditableImage.md) objects.

This property should hold an
[asset URI](../../../projects/assets/index.md#asset-uris) or a reference
to an [`Class.EditableImage`](EditableImage.md) object.

The asset URI can reference a decal or image uploaded to Roblox. It
functions identically to [`Class.Decal.Texture`](Decal.md) with regards to loading the
image.

The rendered image will be colorized using
[`Class.ImageButton.ImageColor3`](ImageButton.md). It is possible to make the image render
as tiled, scaled to fit, or 9-sliced, by adjusting the
[`Class.ImageButton.ScaleType`](ImageButton.md) property.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.ImageRectOffset

The offset in pixels of the sub-area of an image to be displayed.

Allows the partial display of an image in conjunction with
[`ImageRectSize`](ImageLabel.md). This property determines
the pixel offset (from the top-left) of the image area to be displayed.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.ImageRectSize

Determines the size in pixels of the sub-area of an image to be displayed.

Allows the partial display of an image in conjunction with
[`ImageRectOffset`](ImageLabel.md). This property
determines the pixel size of the image area to be displayed. If either
dimension is set to `0`, the entire image is displayed instead.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.ImageTransparency

Determines the transparency of the rendered image.

This property determines the alpha of a UI element's rendered image. A
value of `0` is completely opaque and a value of `1` is completely
transparent (invisible).

- **Type:** `float`
- **Code samples:** Oscillate-ImageTransparency
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.IsLoaded

Indicates whether the image has finished loading from Roblox.

This property indicates if the [`Class.ImageLabel.Image`](ImageLabel.md) property has
finished loading from Roblox. Images declined by moderation will never
load.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Image-Load-Time
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### ImageLabel.ResampleMode

Selects the image resampling mode for the label.

Determines how the image looks when it is scaled. By default, the image
smooths out texturing when displayed on the screen larger or smaller than
its size in texture memory. When set to
[`Enum.ResamplerMode.Pixelated`](../enums/ResamplerMode.md), the image
preserves the sharp edges of pixels.

- **Type:** `ResamplerMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.ScaleType

Determines how an image will scale if displayed in a UI element whose size
differs from the source image.

This property determines in what way an [`Class.ImageLabel.Image`](ImageLabel.md) is
rendered when the UI element's absolute size differs from the source
image's size.

By default, this property is [`Enum.ScaleType.Stretch`](../enums/ScaleType.md) which will simply
stretch/compact the image dimensions so it fits the UI element's space
exactly. Since transparent pixels are set to black when uploading to
Roblox, transparent images should apply alpha blending to avoid a blackish
outline around scaled images.

For [`Enum.ScaleType.Slice`](../enums/ScaleType.md), the [`SliceCenter`](ImageLabel.md)
property will be revealed in the
[Properties](../../../studio/properties.md) window. This is for nine-slice
UI: when scaling up, the corners will remain the source image size. The
edges of the image will stretch to the width/height of the image. Finally,
the center of the image will stretch to fill the center area of the image.

Finally, for [`Enum.ScaleType.Tile`](../enums/ScaleType.md), the
[`TileSize`](ImageLabel.md) property will be revealed in the
[Properties](../../../studio/properties.md) window. This is for tiled
images, where the size of each image tile is determined by the
[`TileSize`](ImageLabel.md) property.

- **Type:** `ScaleType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.SliceCenter

Sets the slice boundaries of a 9-sliced image.

This property sets the slice boundaries of a 9-sliced image when
[`ScaleType`](ImageLabel.md) is set to
[`Enum.ScaleType.Slice`](../enums/ScaleType.md). Please note that this
property is only visible in the
[Properties](../../../studio/properties.md) window under this condition.

To learn more about 9-slice images, see
[UI 9 Slice Design](../../../ui/9-slice.md).

- **Type:** `Rect`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.SliceScale

Scales the 9-slice edges by the specified ratio.

Scales the 9-slice edges by the specified ratio. This means that the edges
around the 9-slice will grow as if you'd uploaded a new version of the
texture upscaled. Defaults to `1.0`.

See also [`ScaleType`](ImageLabel.md),
[`SliceCenter`](ImageLabel.md), and
[`SliceScale`](ImageLabel.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### ImageLabel.TileSize

Sets the tiling size of the [`Class.ImageLabel`](ImageLabel.md).

This property sets the tiling size of the [`Class.ImageLabel`](ImageLabel.md) with a
default of
<Typography noWrap>`Datatype.UDim2.new(1, 0, 1, 0)`</Typography>. Tiling
starts at the top-left corner of the image. This property is only active
if the [`ScaleType`](ImageLabel.md) for the [`Class.ImageLabel`](ImageLabel.md)
is set to [`Enum.ScaleType.Tile`](../enums/ScaleType.md).

- **Type:** `UDim2`
- **Code samples:** Image-ScaleType-Demo
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Image
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
