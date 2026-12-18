---
title: "Beam"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Beam.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Beam.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Beam
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 03ce2fcd3a4333a6cc0163551f9cfed3b4a4b51d66721d88c79e3416ce066296
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Beam

Connects two [`Attachments`](Attachment.md) by drawing a texture between them.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Creating-a-Beam-From-Scratch

## Description

A **Beam** object connects two [`Attachments`](Attachment.md) by drawing a
texture between them.

To display, a beam must be a descendant of the [`Class.Workspace`](Workspace.md) with its
[`Attachment0`](Beam.md) and [`Attachment1`](Beam.md)
properties set to [`Attachments`](Attachment.md) also descending from the
[`Class.Workspace`](Workspace.md).

The beam's appearance can be customized using the range of properties outlined
below. Also see the [Beams](../../../effects/beams.md) guide for visual
examples.

###### Beam Curvature

Beams are configured to use a cubic Bézier curve formed by four control
points. This means they are not constrained to straight lines and the curve of
the beam can be modified by changing [`CurveSize0`](Beam.md),
[`CurveSize1`](Beam.md), and the orientation of the beam's
[`Attachments`](Attachment.md).

- **P0** — The start of the beam; position of
  [`Attachment0`](Beam.md).
- **P1** — [`CurveSize0`](Beam.md) studs away from
  [`Attachment0`](Beam.md), in the positive **X** direction of
  [`Attachment0`](Beam.md).
- **P2** — [`CurveSize1`](Beam.md) studs away from
  [`Attachment1`](Beam.md), in the negative **X** direction of
  [`Attachment1`](Beam.md).
- **P3** — The end of the beam; position of
  [`Attachment1`](Beam.md)

*[image not included: Beam curvature diagram]*

## Properties

### Beam.Attachment0

The [`Class.Attachment`](Attachment.md) the beam originates from.

The [`Class.Attachment`](Attachment.md) the beam originates from. This attachment is the
first control point on the beam's cubic Bézier curve; its orientation,
alongside the [`CurveSize0`](Beam.md) property, determines the
position of the second control point. See
[Beams](../../../effects/beams.md#curve) for more details.

For the [`Class.Attachment`](Attachment.md) where the beam ends, see
[`Attachment1`](Beam.md).

- **Type:** `Attachment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Attachment1

The [`Class.Attachment`](Attachment.md) the beam ends at.

The [`Class.Attachment`](Attachment.md) the beam ends at. This attachment is the fourth and
final control point on the beam's cubic Bézier curve; its orientation,
alongside the [`CurveSize1`](Beam.md) property, determines the
position of the third control point. See
[Beams](../../../effects/beams.md#curve) for more details.

For the [`Class.Attachment`](Attachment.md) where the beam originates from, see
[`Attachment0`](Beam.md).

- **Type:** `Attachment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Brightness

Scales the light emitted from the beam when
[`LightInfluence`](Beam.md) is less than 1.

Scales the light emitted from the beam when
[`LightInfluence`](Beam.md) is less than 1. This property
is 1 by default and can set to any number within the range of 0 to 10000.
Increasing the value of [`LightInfluence`](Beam.md)
decreases the effect of this property's value.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Color

Determines the color of the beam across its
[`Segments`](Beam.md).

Determines the color of the beam across its
[`Segments`](Beam.md). If [`Texture`](Beam.md) is set,
this color will be applied to the beam's texture. If no
[`Texture`](Beam.md) is set, the [`Class.Beam`](Beam.md) will appear as a
solid line colored in accordance with this property.

This property is a [`Datatype.ColorSequence`](../datatypes/ColorSequence.md), allowing the color to be
configured to vary across the length of the beam. Consider the following
[`Datatype.ColorSequence`](../datatypes/ColorSequence.md) which, when applied to a beam, would yield the
pictured result.

```lua
local colorSequence = ColorSequence.new({
		ColorSequenceKeypoint.new(0, Color3.fromRGB(255, 0, 0)), -- Red
		ColorSequenceKeypoint.new(0.5, Color3.fromRGB(0, 188, 203)), -- Cyan
		ColorSequenceKeypoint.new(1, Color3.fromRGB(196, 0, 255)), -- Purple
	}
)
```

*[image not included]*

Note the beam's coloration also depends on the number of
[`Segments`](Beam.md) the [`Class.Beam`](Beam.md) has. Each segment of the
beam can only show a transition between two colors. Therefore a
[`Class.Beam`](Beam.md) will need to have at least `n-1` segments in order for the
color to display correctly, where `n` is the number of
[`ColorSequenceKeypoints`](../datatypes/ColorSequenceKeypoint.md) in the
[`Datatype.ColorSequence`](../datatypes/ColorSequence.md).

- **Type:** `ColorSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.CurveSize0

Determines, along with [`Attachment0`](Beam.md), the position
of the second control point in the beam's Bézier curve.

Determines, along with [`Attachment0`](Beam.md), the position
of the second control point in the beam's Bézier curve. See
[Beams](../../../effects/beams.md#curve) for more details.

The position of this point can be determined by the following equation:

- **Type:** `float`
- **Code samples:** Beam-CurveSize0
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.CurveSize1

Determines, along with [`Attachment1`](Beam.md), the position
of the third control point in the beam's Bézier curve.

Determines, along with [`Attachment1`](Beam.md), the position
of the third control point in the beam's Bézier curve. See
[Beams](../../../effects/beams.md#curve) for more details.

The position of this point can be determined by the following equation:

- **Type:** `float`
- **Code samples:** Beam-CurveSize1
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Enabled

Determines whether the beam is visible or not.

Determines whether the beam is visible or not.

When this property is set to false, the beam's
[`Segments`](Beam.md) will not be displayed.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.FaceCamera

Determines whether the [`Segments`](Beam.md) of the beam will
always face the camera, regardless of its orientation.

A [`Class.Beam`](Beam.md) is a 2D projection existing in 3D space, meaning that it
may not be visible from every angle. The **FaceCamera** property, when set
to `true`, ensures that the beam always faces the
[`CurrentCamera`](Workspace.md), regardless of its
orientation.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.LightEmission

Determines to what degree the colors of the beam are blended with the
colors behind it.

Determines to what degree the colors of the beam are blended with the
colors behind it. It should be set in the range of 0 to 1. A value of 0
uses normal blending modes and a value of 1 uses additive blending.

This property should not be confused with
[`LightInfluence`](Beam.md) which determines how the beam
is affected by environmental light.

This property does **not** cause the beam to light the environment.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.LightInfluence

Determines the degree to which the beam is influenced by the environment's
lighting.

Determines the degree to which the beam is influenced by the environment's
lighting, clamped between 0 and 1. When 0, the beam will be unaffected by
the environment's lighting. When 1, it will be fully affected by lighting
as a [`Class.BasePart`](BasePart.md) would be.

See also [`LightEmission`](Beam.md) which specifies to what
degree the colors of the beam are blended with the colors behind it.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.LocalTransparencyModifier

Determines a multiplier for [`Class.Beam.Transparency`](Beam.md) that is only visible
to the local client.

The `LocalTransparencyModifier` property is a multiplier applied to the
beam's [`Transparency`](Beam.md) that is only visible to the
local client. It does not replicate from client to server and is useful
for when a beam should not render for a specific client.

Uses the same formula as [`Class.BasePart.LocalTransparencyModifier`](BasePart.md).

A value of `0` (default) has no effect on the beam's transparency. A value
of `1` makes the beam completely invisible to the local client regardless
of its [`Transparency`](Beam.md) value.

- **Type:** `float`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic

### Beam.Segments

Sets how many straight segments the beam is made up of.

Rather than being a perfect curve, a beam is made up of straight segments.
The more segments, the higher the resolution of the curve. The
**Segments** property sets how many straight segments the beam is made up
of, with a default value of 10.

Note that the [`Color`](Beam.md) and
[`Transparency`](Beam.md) properties require a certain number
of segments to display correctly. This is because each segment can only
show a transition between two colors or transparencies. Therefore a
[`Class.Beam`](Beam.md) requires at least `n-1` segments to display correctly, where
`n` is the number of keypoint associated with the beam's
[`Color`](Beam.md) and [`Transparency`](Beam.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Texture

The content ID of the texture to be displayed on the beam.

The content ID of the texture to be displayed on the beam. If this
property is not set, the beam will be displayed as a solid line; this also
occurs when the texture is set to an invalid content ID or the image
associated with the texture has not yet loaded.

The appearance of the texture can be further modified by other beam
properties including [`Color`](Beam.md) and
[`Transparency`](Beam.md).

Scaling of the texture is determined by the
[`TextureMode`](Beam.md),
[`TextureLength`](Beam.md), [`Width0`](Beam.md), and
[`Width1`](Beam.md) properties.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.TextureContent

The texture displayed on the beam. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris).

The texture displayed on the beam. Supports
[asset URIs](../../../projects/assets/index.md#asset-uris).

If this property is set to [`Datatype.Content.none`](../datatypes/Content.md), the beam displays as a
solid line colored by its [`Color`](Beam.md) property. The
appearance of the texture can be further modified by
[`Color`](Beam.md), [`Transparency`](Beam.md), and
scaling is determined by [`TextureMode`](Beam.md),
[`TextureLength`](Beam.md), [`Width0`](Beam.md), and
[`Width1`](Beam.md).

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.TextureLength

Sets the length of the beam's texture, dependent on
[`TextureMode`](Beam.md).

Sets the length of the beam's texture, dependent on
[`TextureMode`](Beam.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.TextureMode

Determines the manner in which the [`Texture`](Beam.md) scales and
repeats.

This property, alongside [`TextureLength`](Beam.md),
determines how a beam's [`Texture`](Beam.md) repeats.

When set to [`Enum.TextureMode.Wrap`](../enums/TextureMode.md) or [`Enum.TextureMode.Static`](../enums/TextureMode.md), the
texture repetitions will equal the beam's overall length (in&nbsp;studs)
divided by its [`TextureLength`](Beam.md).

*[image not included: TextureMode diagram with Wrap mode]*

When set to [`Enum.TextureMode.Stretch`](../enums/TextureMode.md), the texture will repeat
[`TextureLength`](Beam.md) times across the beam's overall
length.

*[image not included: TextureMode diagram with Stretch mode]*

- **Type:** `TextureMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.TextureSpeed

Determines the speed at which the [`Texture`](Beam.md) image moves
along the beam.

Sets the number of texture cycles per second at which the
[`Texture`](Beam.md) image moves along the beam, where one cycle
is a full traversal of the texture's UV range. When this property is a
positive value, the beam's texture will move from
[`Attachment0`](Beam.md) to
[`Attachment1`](Beam.md). This direction can be inverted by
setting this property to a negative number. The default value is `1`.

How far one cycle travels along the beam in studs depends on
[`TextureMode`](Beam.md) and
[`TextureLength`](Beam.md).

###### Examples

- `-2` — Texture scrolls from [`Attachment1`](Beam.md) toward
  [`Attachment0`](Beam.md), completing two cycles per second.
- `0` — Texture is static.
- `1` — Texture scrolls from [`Attachment0`](Beam.md) toward
  [`Attachment1`](Beam.md), completing one cycle per second
  (default).
- `2` — Texture scrolls from [`Attachment0`](Beam.md) toward
  [`Attachment1`](Beam.md), completing two cycles per second.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Transparency

Determines the transparency of the beam across its segments.

Determines the transparency of the beam across its segments. This property
is a [`Datatype.NumberSequence`](../datatypes/NumberSequence.md), allowing the transparency to be configured
to vary across the length of the beam.

Consider the following [`Datatype.NumberSequence`](../datatypes/NumberSequence.md) which, when applied to a
beam, would yield the pictured result.

```lua
local numberSequence = NumberSequence.new({
		NumberSequenceKeypoint.new(0, 0), -- Opaque
		NumberSequenceKeypoint.new(0.5, 1), -- Transparent
		NumberSequenceKeypoint.new(1, 0), -- Opaque
	}
)
```

*[image not included]*

Note that the beam's transparency also depends on the number of
[`Segments`](Beam.md). Each segment of the beam can only show a
transition between two transparencies. Therefore a beam will need to have
at least `n-1` segments in order to display correctly, where `n` is the
number of [`NumberSequenceKeypoints`](../datatypes/NumberSequenceKeypoint.md) in the
[`Datatype.NumberSequence`](../datatypes/NumberSequence.md).

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Width0

The width of the beam at its origin
([`Attachment0`](Beam.md)), in studs.

The width of the beam at its origin
([`Attachment0`](Beam.md)), in studs. The beam's width will
change linearly to [`Width1`](Beam.md) studs at its end
([`Attachment1`](Beam.md)).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.Width1

The width of the beam at its end ([`Attachment1`](Beam.md)),
in studs.

The width of the beam at its end ([`Attachment1`](Beam.md)),
in studs. The beam's width will change linearly from
[`Width0`](Beam.md) studs at its origin
([`Attachment0`](Beam.md)).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Shape
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Beam.ZOffset

The distance, in studs, the beam display is offset relative to the
[`CurrentCamera`](Workspace.md).

The distance, in studs, the beam display is offset relative to the
[`CurrentCamera`](Workspace.md). When 0, the beam will be
displayed in its standard position between
[`Attachment0`](Beam.md) and
[`Attachment1`](Beam.md). **ZOffset** can be either positive
or negative.

This property is particularly useful to avoid "Z‑fighting" when using
multiple [`Beams`](Beam.md) between the same
[`Attachments`](Attachment.md).

- **Type:** `float`
- **Code samples:** Beam-ZOffset
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### Beam:SetTextureOffset

Sets the current offset of the beam's texture cycle.

The offset of a beam's texture cycle represents the progress of its
texture animation. This method sets the current offset of the beam's
texture cycle; hence, it can be used to reset the cycle by passing `0` as
the `offset` parameter.

###### Notes

- The given `offset` parameter is expected to be a value between 0 and 1,
  but greater values can be used.
- The texture cycle wraps at 0 and 1, meaning the texture is in the same
  position when the offset is at 0 or 1.
- If the [`Texture`](Beam.md) property is not set, this method
  does nothing.
- Increasing the offset will act in the inverse direction to the
  [`TextureSpeed`](Beam.md) property, meaning it will move
  the texture in the opposite direction to the direction the texture
  animates when [`TextureSpeed`](Beam.md) is greater than 0.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `offset` (`float`, default `0`) — The desired offset of the texture cycle.

**Returns**

- `()`
