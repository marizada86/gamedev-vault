---
title: "UIAspectRatioConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIAspectRatioConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIAspectRatioConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIAspectRatioConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f9da05c95d1c36e3a83afa238c0d8926e0941e3e0745a7982e14706c0231521a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIAspectRatioConstraint

Ensures the parent UI element maintains a particular aspect ratio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIConstraint

## Description

The [`Class.UIAspectRatioConstraint`](UIAspectRatioConstraint.md) enforces a **width‑to‑height** aspect
ratio on a [`Class.GuiObject`](GuiObject.md) regardless of its core size, even if that size is
set as a percentage of its parent. For example, inserting this constraint as a
child of a [`Class.Frame`](Frame.md) and setting the constraint's
[`AspectRatio`](UIAspectRatioConstraint.md) property to `2`
(`2:1`) keeps the frame's width at twice that of its height. Similarly,
setting this constraint's
[`AspectRatio`](UIAspectRatioConstraint.md) property to `0.5`
(`0.5:1`) keeps the frame's width at half that of its height.

Setting this constraint's
[`AspectRatio`](UIAspectRatioConstraint.md) to the default of `1`
(`1:1`) is a convenient way to prevent non‑proportional scaling/stretching of
an [`Class.ImageLabel`](ImageLabel.md) with a square image asset.

Note that when a UI object is under control of both a layout structure such as
[`Class.UIListLayout`](UIListLayout.md) and a [`Class.UIAspectRatioConstraint`](UIAspectRatioConstraint.md), the constraint
will **override** the layout and control the object's size.

## Properties

### UIAspectRatioConstraint.AspectRatio

Determines the width-to-height ratio to maintain.

This property determines the width‑to‑height ratio to maintain. To flip
the ratio to height‑to‑width, take the inverse (divide `1` by the number
or raise to the -1st power). This value must be greater than `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIAspectRatioConstraint.AspectType

Determines how the maximum size of the object is limited.

This property determines how the maximum size of the object is limited.

- When set to [`FitWithinMaxSize`](../enums/AspectType.md), the
  object will be the maximum size possible within its own
  [`AbsoluteSize`](GuiBase2d.md).

- When set to [`ScaleWithParentSize`](../enums/AspectType.md),
  the object's maximum size will be the size of the parent while still
  maintaining the aspect ratio.

- **Type:** `AspectType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIAspectRatioConstraint.DominantAxis

Determines the axis to use when setting the new size of the object.

This property determines which axis to use when setting the new size of
the object, assuming it would otherwise exceed the size of the parent.

- **Type:** `DominantAxis`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
