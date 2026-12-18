---
title: "UIFlexItem"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIFlexItem.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIFlexItem.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIFlexItem
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15e7e5dd97509e524b6bfded80d9d0777613b8e625756689eb956900483dcdd6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIFlexItem

Defines flex behavior for a [`Class.GuiObject`](GuiObject.md) within a [`Class.UIListLayout`](UIListLayout.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

The [`Class.UIFlexItem`](UIFlexItem.md) object defines flex behavior for its parent
[`Class.GuiObject`](GuiObject.md) under the control of a [`Class.UIListLayout`](UIListLayout.md). The defined
flex behavior overrides that of the controlling [`Class.UIListLayout`](UIListLayout.md), letting
you configure flex behavior on a per‑object basis where necessary.

*[image not included: Example of UIFlexItem applied to a specific GuiObject under control of a UIListLayout.]*

*[image not included: Example hierarchy of a UIFlexItem parented to a GuiObject under control of a UIListLayout.]*

## Properties

### UIFlexItem.FlexMode

How the parent [`Class.GuiObject`](GuiObject.md) grows or shrinks with available space in
the flex layout container.

[`Enum.UIFlexMode`](../enums/UIFlexMode.md) value which defines how the parent [`Class.GuiObject`](GuiObject.md)
grows or shrinks with available space in the
[flex layout](../../../ui/list-flex-layouts.md#flex-layouts) container.

When the container's size is **larger** than the flex line's combined
basis size, a value of [`Enum.UIFlexMode.Grow`](../enums/UIFlexMode.md) sets an effective `1:0`
grow‑shrink ratio on the parent [`Class.GuiObject`](GuiObject.md). Objects set to
[`Enum.UIFlexMode.Grow`](../enums/UIFlexMode.md) never shrink below their basis size, so overflow
may occur if the container becomes smaller than the line's combined basis
size.

*[image not included: Diagram showing two items in a line with FlexMode set to Grow.]*

When the container's size is **smaller** than the flex line's combined
basis size and the controlling [`Class.UIListLayout`](UIListLayout.md) is **not** set to wrap
(resulting in overflow), a value of [`Enum.UIFlexMode.Shrink`](../enums/UIFlexMode.md) sets an
effective `0:1` grow‑shrink ratio on the parent [`Class.GuiObject`](GuiObject.md). Objects
set to [`Enum.UIFlexMode.Shrink`](../enums/UIFlexMode.md) never grow above their basis size, so
underflow may occur if the container becomes larger than the line's
combined basis size.

*[image not included: Diagram showing two items in a line with FlexMode set to Shrink.]*

When the container's size is either larger or smaller than the flex line's
combined basis size, a value of [`Enum.UIFlexMode.Fill`](../enums/UIFlexMode.md) sets an effective
`1:1` grow‑shrink ratio on the parent [`Class.GuiObject`](GuiObject.md). This setting
ensures the flex line always fills the container, even if the container
size changes.

*[image not included: Diagram showing two items in a line with FlexMode set to Fill.]*

For fine-tuned layouts, a value of [`Enum.UIFlexMode.Custom`](../enums/UIFlexMode.md) enables the
[`GrowRatio`](UIFlexItem.md) and
[`ShrinkRatio`](UIFlexItem.md) properties, allowing for
relative growth or shrinking of the object in a ratio compared to other
flex objects also under control of a [`Class.UIFlexItem`](UIFlexItem.md).

- **Type:** `UIFlexMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIFlexItem.GrowRatio

Determines the amount the parent [`Class.GuiObject`](GuiObject.md) grows relative to other
items in the line. Applies only if [`FlexMode`](UIFlexItem.md) is
set to [`Enum.UIFlexMode.Custom`](../enums/UIFlexMode.md).

If there is free space in the flex line, this property determines the
amount the parent [`Class.GuiObject`](GuiObject.md) grows relative to other flex items in
the line. Applies only if [`FlexMode`](UIFlexItem.md) is set to
[`Enum.UIFlexMode.Custom`](../enums/UIFlexMode.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIFlexItem.ItemLineAlignment

Cross-axis alignment of the specific parent [`Class.GuiObject`](GuiObject.md) within the
flex line.

Cross-axis alignment of the specific parent [`Class.GuiObject`](GuiObject.md) within the
flex line. See [`Class.UIListLayout.ItemLineAlignment`](UIListLayout.md) for details.

- **Type:** `ItemLineAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIFlexItem.ShrinkRatio

Determines the amount the parent [`Class.GuiObject`](GuiObject.md) shrinks relative to
other items in the line. Applies only if
[`FlexMode`](UIFlexItem.md) is set to [`Enum.UIFlexMode.Custom`](../enums/UIFlexMode.md).

If there is overflow in the flex line, this property determines the amount
the parent [`Class.GuiObject`](GuiObject.md) shrinks relative to other flex items in the
line. Applies only if [`FlexMode`](UIFlexItem.md) is set to
[`Enum.UIFlexMode.Custom`](../enums/UIFlexMode.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
