---
title: "UIShadow"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIShadow.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIShadow.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIShadow
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a4cd4bf4785f3c2a78f9420a644ecb4f3d66f83aa84b6fba78386b8f100df581
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIShadow

Renders configurable shape or text shadows for the parent UI instance.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

`UIShadow` renders a shadow for its parent UI instance. Key features include:

- Adjust the shadow's blurriness with [`BlurRadius`](UIShadow.md).
- Adjust the shadow's color and transparency with [`Color`](UIShadow.md)
  and [`Transparency`](UIShadow.md).
- Adjust the shadow's position and size relative to the parent with
  [`Offset`](UIShadow.md) and [`Spread`](UIShadow.md).
- Add multiple shadows under the same parent and adjust their render order
  with [`ZIndex`](UIShadow.md).
- Add a shadow to the text in [`Class.TextLabel`](TextLabel.md), [`Class.TextButton`](TextButton.md), or
  [`Class.TextBox`](TextBox.md) with [`Mode`](UIShadow.md).
- Add an inset shadow with [`Inset`](UIShadow.md).
- Hide the part of the shadow directly behind the parent with
  [`ShowBehindParent`](UIShadow.md).
- Apply a gradient to a shadow's color with a child [`Class.UIGradient`](UIGradient.md).
- If the parent is rotated with [`Class.GuiObject.Rotation`](GuiObject.md), the shadow will
  also be rotated.
- If the parent has round corners with [`Class.UICorner`](UICorner.md), the shadow will also
  have round corners.

###### Limitations

- `UIShadow` does not support [`Class.Path2D`](Path2D.md).
- You cannot apply textures to a `UIShadow`.

## Properties

### UIShadow.BlurRadius

Determines the shadow's blurriness.

This property determines the shadow's blurriness. A larger value makes the
shadow's edges appear softer.

Note that the scale factor of this [`Datatype.UDim`](../datatypes/UDim.md) property is relative to
the parent's width or height, whichever is shorter. This property must
also be non-negative; a negative value will be treated as `0`.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Color

Determines the shadow's color.

This property determines the shadow's color.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Enabled

Determines whether the `UIShadow` is visible.

This property determines whether the `UIShadow` is visible. Default is
`true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Inset

Determines whether the `UIShadow` is an inset shadow.

When `true`, the shadow appears on top of and inside the parent. When
`false`, the shadow appears behind the parent.

Defaults to `false`. This property has no effect when
[`Mode`](UIShadow.md) is [`Enum.ApplyShadowMode.Text`](../enums/ApplyShadowMode.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Mode

Determines whether the `UIShadow` applies to the parent's shape or text.

Determines whether the shadow applies to the parent's shape or text.
Defaults to [`Enum.ApplyShadowMode.Shape`](../enums/ApplyShadowMode.md), which renders a shadow for the
parent's rectangular area.

[`Enum.ApplyShadowMode.Text`](../enums/ApplyShadowMode.md) renders a shadow for text in a
[`Class.TextLabel`](TextLabel.md), [`Class.TextButton`](TextButton.md), or [`Class.TextBox`](TextBox.md). On other
classes, text mode renders no shadow.

[`Shape`](../enums/ApplyShadowMode.md) mode and
[`Text`](../enums/ApplyShadowMode.md) mode shadows can coexist under the same
parent.

The following properties have no effect in text mode:

- [`Spread`](UIShadow.md)
- [`Inset`](UIShadow.md)
- [`ShowBehindParent`](UIShadow.md)

- **Type:** `ApplyShadowMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Offset

Moves the shadow relative to the parent's position.

This property moves the shadow relative to the parent's position. The X
scale factor is relative to the parent's width, and the Y scale factor is
relative to the parent's height.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.ShowBehindParent

Determines whether the shadow renders directly behind the parent.

When `true`, the entire shadow is rendered. When `false`, the parent's
shape masks the portion of the shadow directly behind it. Disabling this
property prevents a shadow from obscuring content behind a transparent
parent.

Defaults to `true`. This property has no effect when
[`Mode`](UIShadow.md) is [`Enum.ApplyShadowMode.Text`](../enums/ApplyShadowMode.md) or
[`Inset`](UIShadow.md) is `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Spread

Expands or shrinks the shadow relative to the parent's size.

This property expands or shrinks the shadow relative to the parent's size.
The X scale factor is relative to the parent's width, and the Y scale
factor is relative to the parent's height. Properties that are relative to
the parent's size, such as the scale factors of
[`BlurRadius`](UIShadow.md) and [`Offset`](UIShadow.md),
are not affected by `Spread`.

This property has no effect when [`Mode`](UIShadow.md) is
[`Enum.ApplyShadowMode.Text`](../enums/ApplyShadowMode.md).

When [`Inset`](UIShadow.md) is `true`, positive `Spread` values
expand the shadow toward the center of the parent instead of outward.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.Transparency

Sets the shadow's transparency.

This property sets the shadow's transparency, with `0` being fully opaque
and `1` being fully transparent.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIShadow.ZIndex

Determines the shadow's render order relative to sibling `UIShadow`
instances.

If a UI instance has multiple shadows, they are rendered in order of
increasing `ZIndex`. Since all shadows are rendered below the parent
instance, `ZIndex` can only be negative.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
