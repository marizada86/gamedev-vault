---
title: "TonemapperPreset"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TonemapperPreset.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TonemapperPreset.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TonemapperPreset
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9ff271c1bdcacddf4e7669359553c5a2ecb1d79d626cb2848f75d331fdfdee5c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TonemapperPreset

Controls which tone-mapping algorithm [`Class.ColorGradingEffect`](../classes/ColorGradingEffect.md) applies to
the rendered scene.

- **Kind:** enum

## Description

Controls which tone-mapping algorithm [`Class.ColorGradingEffect`](../classes/ColorGradingEffect.md) applies to
the rendered scene. Assign one of these values to
[`Class.ColorGradingEffect.TonemapperPreset`](../classes/ColorGradingEffect.md) to choose between the current
Roblox visual style and the legacy pre-2019 appearance.

## Items

- **Default** (value 0) — Sets the tone mapper to use the post‑2019 Roblox appearance which provides vivid colors and high contrasts.
- **Retro** (value 1) — Sets the tone mapper to imitate the pre‑2019 Roblox appearance. Colors look less saturated and there is less contrast between them.
