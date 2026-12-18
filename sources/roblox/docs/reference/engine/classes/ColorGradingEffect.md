---
title: "ColorGradingEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ColorGradingEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ColorGradingEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ColorGradingEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1bf55f6398ce0f9ee227fe2b0a0479084781888a49d746dc78af2bccd92cae34
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ColorGradingEffect

Modifies how color values calculated by the renderer should be converted to
the screen's color range.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PostEffect

## Description

The **ColorGradingEffect** effect modifies how color values calculated by the
renderer should be converted to the screen's color range, impacting the mood
and appearance of your place.

**ColorGradingEffect** is expected to be parented to [`Class.Lighting`](Lighting.md) and will
be ignored if parented elsewhere. Multiple instances cannot be combined and
only the most recently parented instance to [`Class.Lighting`](Lighting.md) will be applied.

For more details on this effect and others, see
[Post-Processing Effects](../../../environment/post-processing-effects.md).

## Properties

### ColorGradingEffect.TonemapperPreset

Specifies which tone mapper preset to use.

Specifies which [`Enum.TonemapperPreset`](../enums/TonemapperPreset.md) to use.
[`Enum.TonemapperPreset.Retro`](../enums/TonemapperPreset.md) is meant to imitate the look of the pre‑2019
Roblox lighting system.

- **Type:** `TonemapperPreset`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Environment
