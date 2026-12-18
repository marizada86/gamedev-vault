---
title: "UIBlur"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIBlur.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIBlur.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIBlur
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 113c64a729c185a34267679bbda27aada9a025569b0ac3ed4d99d79108b6b186
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIBlur

Applies a background blur effect to the parent [`Class.GuiObject`](GuiObject.md).

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** UIComponent
- **Tags:** NotBrowsable

## Description

`UIBlur` is a modifier that applies a background blur effect to the parent
[`Class.GuiObject`](GuiObject.md). The intensity, tint color, and tint transparency of the
effect are configurable through its [`Strength`](UIBlur.md),
[`Color`](UIBlur.md), and [`Transparency`](UIBlur.md)
properties, and the effect can be toggled off without removing the instance
using [`Enabled`](UIBlur.md).

`UIBlur` applies to objects behind the parent [`Class.GuiObject`](GuiObject.md) and not to its
child objects.

## Properties

### UIBlur.Color

Determines the color that multiplies with the blur texture to produce a
tint effect behind the parent [`Class.GuiObject`](GuiObject.md).

Determines the color that multiplies with the blur texture behind the
parent [`Class.GuiObject`](GuiObject.md), producing a tint-like effect. Defaults to
`Color3.new(1, 1, 1)` (white).

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIBlur.Enabled

Whether the blur effect is applied to the parent [`Class.GuiObject`](GuiObject.md).

Whether the blur effect is applied to the parent [`Class.GuiObject`](GuiObject.md). Set to
`false` to disable the effect without removing the `UIBlur` instance.
Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIBlur.Strength

Determines the intensity of the blur effect.

Determines the intensity of the blur effect applied to the parent
[`Class.GuiObject`](GuiObject.md). See [`Enum.UIBlurStrength`](../enums/UIBlurStrength.md) for possible values and their
effect. Defaults to [`Enum.UIBlurStrength.Heavy`](../enums/UIBlurStrength.md).

- **Type:** `UIBlurStrength`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIBlur.Transparency

Determines the transparency of the tint gradient blended behind the parent
[`Class.GuiObject`](GuiObject.md).

Determines the transparency of the tint gradient behind the parent
[`Class.GuiObject`](GuiObject.md), from `0` (opaque) to `1` (fully transparent). Values
outside this range are clamped. This transparency is combined with
[`Color`](UIBlur.md) and multiplied into the blur texture. Defaults
to `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
