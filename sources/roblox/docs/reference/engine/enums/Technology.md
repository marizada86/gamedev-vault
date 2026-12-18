---
title: "Technology"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/Technology.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/Technology.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/Technology
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 25e6d055327c96f2e3b4a47e746a198a477e73ce23942ecc4d6eb26b409d87e8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Technology

Enum used by [`Class.Lighting.Technology`](../classes/Lighting.md) to represent the different lighting
systems available for rendering the 3D world.

- **Kind:** enum

## Description

This enum represents the different lighting systems available for rendering
the 3D world. It is used by the [`Class.Lighting.Technology`](../classes/Lighting.md) property.

Note that [`Class.Lighting.Technology`](../classes/Lighting.md) has been superseded by
[`LightingStyle`](../classes/Lighting.md) which determines the artistic
intent behind lighting, and
[`PrioritizeLightingQuality`](../classes/Lighting.md) which
indicates whether you prefer lighting/shading quality or view distance to
scale down first.

## Items

### Legacy

- **Value:** 0
- **Tags:** Deprecated
- **Deprecated:** This option is deprecated and cannot be selected in Studio.

### Voxel

Uses a 4&times;4&times;4 voxel map for light and shadow calculation.

- **Value:** 1

### Compatibility

Simulates the removed legacy technology and is now deprecated. To achieve
a similar look, use `Voxel` Lighting and add a [`Class.ColorGradingEffect`](../classes/ColorGradingEffect.md)
post‑processing effect set to the [`Retro`](TonemapperPreset.md) preset.

- **Value:** 2
- **Deprecated:** This option is deprecated and cannot be selected in Studio.

### ShadowMap

Features shadow mapping that produces more realistic and crisp shadows
from sunlight or directional light sources.

- **Value:** 3

### Future

Features the most advanced technology for high-fidelity lighting and
shadows.

- **Value:** 4

### Unified

- **Value:** 5
- **Tags:** Deprecated
- **Deprecated:** This option is deprecated and cannot be selected in Studio.
