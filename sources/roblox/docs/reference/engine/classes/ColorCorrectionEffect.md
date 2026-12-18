---
title: "ColorCorrectionEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ColorCorrectionEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ColorCorrectionEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ColorCorrectionEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2f10ff99c7cde52a4d329d0f011be963a317710ff0ca2afd1d27e43ece9f77c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ColorCorrectionEffect

Adjusts color-related properties of the rendered world like saturation, tint,
brightness, and contrast.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PostEffect

## Description

[`Class.ColorCorrectionEffect`](ColorCorrectionEffect.md) can be used to adjust several color-related
properties at once, including
[`Saturation`](ColorCorrectionEffect.md),
[`TintColor`](ColorCorrectionEffect.md),
[`Brightness`](ColorCorrectionEffect.md) and
[`Contrast`](ColorCorrectionEffect.md). It's useful for fine-tuning
the visual aesthetic of a world or communicating status effects to the player.
Multiple [`Class.ColorCorrectionEffect`](ColorCorrectionEffect.md) objects can be applied at the same time
and they will compose their effects together.

Like other
[post-processing effects](../../../environment/post-processing-effects.md),
[`Class.ColorCorrectionEffect`](ColorCorrectionEffect.md) will only work while
[`Enabled`](PostEffect.md) and when parented to [`Class.Lighting`](Lighting.md) or
[`Class.Workspace.CurrentCamera`](Workspace.md). Also, it may render differently depending on
your Studio settings (see **Editor&nbsp;Quality&nbsp;Level** in
**Rendering**).

## Properties

### ColorCorrectionEffect.Brightness

Determines by how much the brightness of pixel colors will be shifted.

This property determines by how much the colors of pixels will be shifted.
A value of `-1` will cause all pixels to be completely black while a value
of `1` will cause them to be white.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### ColorCorrectionEffect.Contrast

Determines the change in separation between the dark and light colors.

This property determines the separation between the dark and light colors.
Values less than `0` have reduced contrast while values greater than `0`
have increased contrast.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### ColorCorrectionEffect.Saturation

Determines the change in intensity of colors.

This property determines the change in intensity of pixel colors. Values
above `1` will cause colors to be more vivid while values below `0` will
make colors more dull, eventually reaching full desaturation at `-1`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### ColorCorrectionEffect.TintColor

Determines by how much the RGB channels of pixels are scaled.

This property determines by what factors the RGB channels of pixel colors
are scaled. The effect is multiplicative, so changing this to <Typography
noWrap>`[255, 0, 0]`</Typography> (red) would cause the green and blue
channels to be multiplied by `0`.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
