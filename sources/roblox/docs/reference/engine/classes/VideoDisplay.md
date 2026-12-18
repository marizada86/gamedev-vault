---
title: "VideoDisplay"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoDisplay.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoDisplay.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoDisplay
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aacca65c4e412b5ddf3b0a2343db520012dfbd928723d8ae15695dc158edc605
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoDisplay

A GUI object that displays video content from a connected [`Class.VideoPlayer`](VideoPlayer.md).

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject
- **Tags:** NotBrowsable

## Description

A [`Class.VideoDisplay`](VideoDisplay.md) is a GUI object that displays video content from a
[`Class.VideoPlayer`](VideoPlayer.md) connected via a [`Class.Wire`](Wire.md). It functions similarly to a
[`Class.ImageLabel`](ImageLabel.md) but is designed for video playback.

## Properties

### VideoDisplay.ResampleMode

Selects the texture resampling mode for the [`Class.VideoDisplay`](VideoDisplay.md).

Determines how the video looks when it is scaled. By default, the video
smooths out texturing when displayed on the screen larger or smaller than
its size in texture memory. When set to
[`Enum.ResamplerMode.Pixelated`](../enums/ResamplerMode.md), the video
preserves the sharp edges of pixels.

- **Type:** `ResamplerMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### VideoDisplay.ScaleType

Determines how a video will scale if displayed in a UI element whose
aspect ratio differs from the source video.

Determines how a video texture is rendered when the UI element's aspect
ratio differs from the source video's aspect ratio.

By default, this property is [`Enum.ScaleType.Stretch`](../enums/ScaleType.md) which will simply
stretch/compact the video texture dimensions so it fits the UI element's
space exactly.

- **Type:** `ScaleType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### VideoDisplay.TileSize

Sets the tiling size of the [`Class.VideoDisplay`](VideoDisplay.md).

This property sets the tiling size of the [`Class.VideoDisplay`](VideoDisplay.md) with a
default of
<Typography noWrap>`Datatype.UDim2.new(1, 0, 1, 0)`</Typography>. Tiling
starts at the top-left corner of the video. This property is only active
if the [`ScaleType`](VideoDisplay.md) for the
[`Class.VideoDisplay`](VideoDisplay.md) is set to [`Enum.ScaleType.Tile`](../enums/ScaleType.md).

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### VideoDisplay.VideoColor3

Determines how a rendered video will be colorized.

Determines how a video is colorized. When set to white, no colorization
occurs. This property is useful for reusing video assets.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### VideoDisplay.VideoRectOffset

The offset in pixels of the sub-area of a video to be displayed.

Allows the partial display of a video in conjunction with
[`VideoRectSize`](VideoDisplay.md). This property determines
the pixel offset (from the top-left) of the video area to be displayed.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### VideoDisplay.VideoRectSize

Determines the size in pixels of the sub-area of a video to be displayed.

Allows the partial display of a video in conjunction with
[`VideoRectOffset`](VideoDisplay.md). This property
determines the pixel size of the video area to be displayed. If either
dimension is set to `0`, the entire video is displayed instead.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### VideoDisplay.VideoTransparency

Determines the transparency of the rendered video.

Determines the alpha of a UI element's rendered video texture. A value of
`0` is completely opaque, and a value of `1` is completely transparent
(invisible).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Video
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### VideoDisplay:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.VideoDisplay`](VideoDisplay.md) has one "Input" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### VideoDisplay:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.VideoDisplay`](VideoDisplay.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### VideoDisplay:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.VideoDisplay`](VideoDisplay.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### VideoDisplay.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.VideoDisplay`](VideoDisplay.md) via a [`Class.Wire`](Wire.md).

Fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected, and that
[`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.VideoDisplay`](VideoDisplay.md) and to some other wirable instance.

- **security:** None
- **capabilities:** UI

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.VideoDisplay`](VideoDisplay.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.VideoDisplay`](VideoDisplay.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
