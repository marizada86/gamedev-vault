---
title: "UIGradient"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIGradient.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIGradient.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIGradient
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4a17b875a64ba21596661c17b0abd12d46866ebb58a2393f65f17d1b3f77d1a1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIGradient

Applies a color and transparency gradient to the parent [`Class.GuiObject`](GuiObject.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

`UIGradient` applies a color and transparency gradient to the parent
[`Class.GuiObject`](GuiObject.md). The appearance of the gradient is configurable through its
[`Color`](UIGradient.md), [`Transparency`](UIGradient.md),
[`Offset`](UIGradient.md), [`Rotation`](UIGradient.md),
[`Scale`](UIGradient.md), [`TileMode`](UIGradient.md), and
[`Type`](UIGradient.md).

`UIGradient` will not apply to child or descendant
[`GuiObjects`](GuiObject.md). In order to apply the same gradient to multiple
objects, you will need multiple gradient instances.

See also [appearance modifiers](../../../ui/appearance-modifiers.md#gradient)
for more information on the `UIGradient` modifier and how it works.

###### Supported Objects

You can apply `UIGradient` modifiers to [`Class.Frame`](Frame.md), [`Class.TextLabel`](TextLabel.md),
[`Class.TextButton`](TextButton.md), [`Class.ImageLabel`](ImageLabel.md), [`Class.ImageButton`](ImageButton.md), [`Class.Path2D`](Path2D.md),
and [`Class.ViewportFrame`](ViewportFrame.md). However, [`Class.ScrollingFrame`](ScrollingFrame.md) and [`Class.TextBox`](TextBox.md)
are not currently supported.

###### Performance Considerations

In order to efficiently use a `UIGradient`, follow these principles:

- Avoid using more than 6 color stops on the [`Color`](UIGradient.md)
  sequence.

- Avoid using a `UIGradient` on any object that applies a text stroke
  ([`TextStrokeColor3`](TextLabel.md)), as the gradient will
  try to blend with strokes and borders, and may cause performance issues.

- Avoid setting [`Color`](UIGradient.md) and
  [`Transparency`](UIGradient.md) frequently: this causes the
  sequence of colors to rebuild often, which is expensive. If possible, set
  these properties only once and try to animate the
  [`Offset`](UIGradient.md) or [`Rotation`](UIGradient.md)
  properties to achieve a similar effect. Alternatively, you can change the
  color of the parent [`Class.GuiObject`](GuiObject.md) using such properties as
  [`BackgroundColor3`](GuiObject.md),
  [`ImageColor3`](ImageLabel.md), or
  [`TextColor3`](TextLabel.md).

- When applying an unchanging gradient on a UI element whose state changes a
  lot, there is a tradeoff between using a `UIGradient` (processing time) and
  a static gradient image (memory).

## Properties

### UIGradient.Color

Determines the color blended with the parent [`Class.GuiObject`](GuiObject.md) along the
length of the gradient.

This property describes the color to blend with the parent
[`Class.GuiObject`](GuiObject.md) along the provided [`Datatype.ColorSequence`](../datatypes/ColorSequence.md). This
property works in a similar manner to [`Class.Beam.Color`](Beam.md) or
[`Class.Trail.Color`](Trail.md), except that it applies over a distance determined by
the [`Offset`](UIGradient.md) and
[`Rotation`](UIGradient.md).

- **Type:** `ColorSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.Enabled

Whether the gradient is enabled or not.

Whether the gradient is enabled or not.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.Offset

Determines the scalar translation of the gradient from the center of the
parent [`Class.GuiObject`](GuiObject.md).

This property determines the scalar translation of the gradient from the
center of the parent [`Class.GuiObject`](GuiObject.md). It is a scalar translation,
meaning that the actual pixel offset is determined by the
[`AbsoluteSize`](GuiBase2d.md) of the parent
[`Class.GuiObject`](GuiObject.md). For example, a value of `(1, 0)` shifts the gradient
horizontally to the right by a distance equal to the parent object's size.
Depending on the [`Rotation`](UIGradient.md), this may cause the
gradient to be partially visible or not visible at all.

Also see [`Rotation`](UIGradient.md) which also affects the
geometry of the applied gradient.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.Rotation

Determines the clockwise rotation in degrees of the gradient starting from
left to right.

This property determines the **clockwise** rotation in degrees of the
`UIGradient` starting from left to right. The beginning and end control
points snap to the edges of the parent [`Class.GuiObject`](GuiObject.md), but maintain the
provided rotation.

Also see [`Offset`](UIGradient.md) which also affects the geometry
of the applied gradient.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.Scale

Multiplies the extent of the gradient, controlling how much of the
color/transparency sequence is visible within the element.

This property multiplies the extent of the gradient, controlling how much
of the color/transparency sequence is visible within the parent
[`Class.GuiObject`](GuiObject.md).

- A value of `1` (default) means the full sequence spans the element
  exactly once.

- Values **less** than `1` compress the gradient so that the full sequence
  fits in a smaller region. The remaining area is determined by
  [`TileMode`](UIGradient.md). Note that `Scale` is clamped to a
  minimum of `0.001` to avoid degenerate gradients.

- Values **greater** than `1` stretch the gradient beyond the element
  bounds so that only a portion of the sequence is visible.

The effect of `Scale` also depends on the gradient's
[`Type`](UIGradient.md):

- [`Enum.GradientType.Linear`](../enums/GradientType.md) — `Scale` affects the distance between the
  start and end control points.

- [`Enum.GradientType.Radial`](../enums/GradientType.md) — `Scale` affects the radius of the radial
  gradient.

- [`Enum.GradientType.Elliptical`](../enums/GradientType.md) — `Scale` affects both radii of the
  elliptical gradient.

- [`Enum.GradientType.Conical`](../enums/GradientType.md) — `Scale` affects the angular sweep, clamped
  so that the sweep does not exceed a full revolution.

See also [`TileMode`](UIGradient.md) which determines how the
gradient repeats when `Scale` causes it to not fill the entire element.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.TileMode

Determines how the gradient repeats.

This property determines what happens when the gradient
[`Scale`](UIGradient.md) is less than `1` or when
[`Offset`](UIGradient.md) shifts the gradient so that it does not
fully cover the element. See [`Enum.GradientTileMode`](../enums/GradientTileMode.md) for possible values
and their effect.

See also [`Scale`](UIGradient.md) which controls how much of the
color/transparency sequence is visible.

- **Type:** `GradientTileMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.Transparency

Determines how much the parent [`Class.GuiObject`](GuiObject.md) can be seen through along
the length of the gradient.

This property describes how opaque the parent UI element will be along the
provided [`Datatype.NumberSequence`](../datatypes/NumberSequence.md). This property works in a similar
manner to [`Class.Beam.Transparency`](Beam.md) or [`Class.Trail.Transparency`](Trail.md), except
that it applies over a distance determined by the
[`Offset`](UIGradient.md) and [`Rotation`](UIGradient.md).

Note that the envelope values of the
[`NumberSequenceKeypoints`](../datatypes/NumberSequenceKeypoint.md) are ignored.

- **Type:** `NumberSequence`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGradient.Type

Determines the shape of the gradient as linear, radial, elliptical, or
conical.

This property determines how the gradient varies across the parent
[`Class.GuiObject`](GuiObject.md). See [`Enum.GradientType`](../enums/GradientType.md) for possible values and their
effect.

See also [`Scale`](UIGradient.md) which controls how much of the
color/transparency sequence is visible, and
[`TileMode`](UIGradient.md) which determines repetition behavior.

- **Type:** `GradientType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
