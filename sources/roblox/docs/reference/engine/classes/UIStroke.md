---
title: "UIStroke"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIStroke.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIStroke.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIStroke
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d005a1fe415e053d991d27e1034f4a31f9fe0f703434ba1c6bab775019c2856f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIStroke

Applies an outline to text or a UI border.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

[`Class.UIStroke`](UIStroke.md) applies an outline to text or a UI border. Some properties
may require enabling the
[Improved UIStrokes beta](https://devforum.roblox.com/t/studio-beta-uistroke-improvements-scaling-offsets-and-more/3958036).

Key features include:

- Adjust the [`Color`](UIStroke.md) and
  [`Thickness`](UIStroke.md) of the stroke outline.
- Change the stroke [`Transparency`](UIStroke.md) independently
  from the text or UI object.
- Choose the [`LineJoinMode`](UIStroke.md) of the stroke (round,
  bevel, or miter).
- Specify the [`BorderStrokePosition`](UIStroke.md) on
  its parent's border and/or an additional
  [`BorderOffset`](UIStroke.md) to the stroke's position.
- Add a gradient to the stroke via the [`Class.UIGradient`](UIGradient.md) instance.
- Use [rich text](../../../ui/rich-text.md) tags to add stroke to inline text
  segments.

For more details on the [`Class.UIStroke`](UIStroke.md) object, see
[Appearance Modifiers](../../../ui/appearance-modifiers.md).

## Properties

### UIStroke.ApplyStrokeMode

Determines whether to apply the stroke to the object's border instead of
the text itself.

When a [`Class.UIStroke`](UIStroke.md) instance is applied to a text object, this
property determines whether to apply the stroke to the object's border
instead of the text itself.

<figure>
*[image not included]*
<figcaption><code>ApplyStrokeMode</code> = <code>Enum.ApplyStrokeMode.Contextual|Contextual</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>ApplyStrokeMode</code> = <code>Enum.ApplyStrokeMode.Border|Border</code></figcaption>
</figure>

- **Type:** `ApplyStrokeMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.BorderOffset

Specifies an additional offset to the stroke's position, relative to the
parent's minimum height or width.

This property specifies an additional offset ([`Datatype.UDim`](../datatypes/UDim.md)) to the
stroke's position, relative to the parent's minimum height or width.

<figure>
*[image not included]*
<figcaption><code>BorderOffset</code> = <code>(0.15, 0)</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>BorderOffset</code> = <code>(0, -16)</code></figcaption>
</figure>

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.BorderStrokePosition

Determines the stroke's position on its parent's border.

This property determines the stroke's position on its parent's border as
an [`Enum.BorderStrokePosition`](../enums/BorderStrokePosition.md) value.

<figure>
*[image not included]*
<figcaption><code>BorderStrokePosition</code> = <code>Enum.BorderStrokePosition.Center|Center</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>BorderStrokePosition</code> = <code>Enum.BorderStrokePosition.Inner|Inner</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>BorderStrokePosition</code> = <code>Enum.BorderStrokePosition.Outer|Outer</code></figcaption>
</figure>

- **Type:** `BorderStrokePosition`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.Color

Determines the stroke color.

Determines the [`Class.UIStroke`](UIStroke.md) color. You can also insert a
[`Class.UIGradient`](UIGradient.md) instance as a child to create gradient strokes.

<figure>
*[image not included]*
<figcaption><code>Color</code> = <code>(0, 95, 225)</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>UIStroke</code> with <code>Class.UIGradient</code> child</figcaption>
</figure>

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.Enabled

Determines whether the stroke in visible.

This property determines whether the [`Class.UIStroke`](UIStroke.md) is visible. When set
to `false`, the stroke will not be rendered. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.LineJoinMode

Determines how corners are interpreted.

This property determines how corners are interpreted. It accepts an
[`Enum.LineJoinMode`](../enums/LineJoinMode.md) value of either [`Round`](../enums/LineJoinMode.md)
(default), [`Bevel`](../enums/LineJoinMode.md), or
[`Miter`](../enums/LineJoinMode.md).

<figure>
*[image not included]*
<figcaption><code>LineJoinMode</code> = <code>Enum.LineJoinMode.Round|Round</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>LineJoinMode</code> = <code>Enum.LineJoinMode.Bevel|Bevel</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>LineJoinMode</code> = <code>Enum.LineJoinMode.Miter|Miter</code></figcaption>
</figure>

- **Type:** `LineJoinMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.StrokeSizingMode

Determines whether the stroke's [`Thickness`](UIStroke.md) will
be measured in pixels or be relative to the parent.

This property determines whether the stroke's
[`Thickness`](UIStroke.md) will be measured in pixels or be
scaled relative to the parent. See [`Enum.StrokeSizingMode`](../enums/StrokeSizingMode.md) for further
details.

- **Type:** `StrokeSizingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.Thickness

Determines the stroke's thickness.

This property determines the stroke's thickness, measured in pixels
(default) or scaled relative to the parent, depending on
[`StrokeSizingMode`](UIStroke.md).

<figure>
*[image not included]*
<figcaption><code>Thickness</code> = <code>4</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>Thickness</code> = <code>12</code></figcaption>
</figure>

Be mindful of [tweening](../../../ui/animation.md) this [`Class.UIStroke`](UIStroke.md)
property when applied to text objects. This renders and stores many glyph
sizes each frame, potentially causing performance issues or text
flickering.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.Transparency

Sets the stroke opacity independently of the parent object's
[`BackgroundTransparency`](GuiObject.md) or
[`TextTransparency`](TextLabel.md).

This property sets the stroke opacity independently of the parent object's
[`BackgroundTransparency`](GuiObject.md) or
[`TextTransparency`](TextLabel.md). This allows you to
render text and borders that are "hollow" (consisting of only an outline).

<figure>
*[image not included]*
<figcaption><code>Transparency</code> = <code>0.5</code> &nbsp;&middot;&nbsp; <code>Class.TextLabel.TextTransparency</code> = <code>0</code></figcaption>
</figure>
<figure>
*[image not included]*
<figcaption><code>Transparency</code> = <code>0</code> &nbsp;&middot;&nbsp; <code>Class.TextLabel.TextTransparency</code> = <code>1</code></figcaption>
</figure>

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIStroke.ZIndex

Determines the order in which the stroke renders relative to sibling
[`Class.UIStroke`](UIStroke.md) instances.

This property determines the order in which the stroke renders relative to
sibling [`Class.UIStroke`](UIStroke.md) instances. Those with a lower `ZIndex` render
under (behind) those with a higher `ZIndex`.

Note that the rendering order for [`Class.UIStroke`](UIStroke.md) instances with the same
`ZIndex` is undefined. Do not apply multiple [`Class.UIStroke`](UIStroke.md) instances
with the same `ZIndex` if their rendering order matters.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
