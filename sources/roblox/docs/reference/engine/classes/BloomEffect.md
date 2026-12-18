---
title: "BloomEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BloomEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BloomEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BloomEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bfe23d9f049240edfffc94329b3951f921377efc554da38381b6eaf6fe499270
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BloomEffect

Simulates the camera viewing a very bright light.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PostEffect

## Description

The **BloomEffect** simulates the camera viewing a very bright light. It
causes brighter colors to glow, similar to applying the neon
[`Material`](BasePart.md) to everything, including the [`Class.Sky`](Sky.md).
Multiple **BloomEffect** objects can be applied at once and they will compose
their effects together.

Like other post-processing effects, **BloomEffect** will only work while
[`Enabled`](PostEffect.md) and when parented to [`Class.Lighting`](Lighting.md) or
[`Class.Workspace.CurrentCamera`](Workspace.md). Also, it may render differently depending on
your Studio settings (see the **Quality Level** settings in **Rendering**
&rarr; **Performance**).

For more details on this effect and others, see
[Post-Processing Effects](../../../environment/post-processing-effects.md).

## Properties

### BloomEffect.Intensity

Determines the additive blending intensity.

Intensity determines how intensely the colors that bloom (determined by
the [`Threshold`](BloomEffect.md)) will additively blend with
themselves. Higher values will produce brighter colors.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### BloomEffect.Size

Determines the radius of the bloom in pixels.

Size determines the radius of the bloom effect in pixels in a similar
manner to [`Class.BlurEffect.Size`](BlurEffect.md). Larger values create a wider bloom
effect, and a value of 0 will disable the bleed (but not the color
adjustment).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment

### BloomEffect.Threshold

Determines how bright a color must be before it blooms.

Threshold determines how bright a color can be before it blooms. If set to
1, only pure white colors will bloom. If set to 0, all colors will bloom.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
