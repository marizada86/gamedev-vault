---
title: "GraphicsOptimizationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GraphicsOptimizationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GraphicsOptimizationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GraphicsOptimizationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 28592d583580cd91088eccbd1fa8cc063ff030575c7010bbea96b91de462795c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GraphicsOptimizationMode

Specifies the player's preferred trade-off between rendering quality and frame
rate when using manual graphics quality.

- **Kind:** enum

## Description

Preferred trade-off between visual quality and performance for
[`Class.UserGameSettings.GraphicsOptimizationMode`](../classes/UserGameSettings.md) when the player uses
**manual** graphics quality. This setting has no effect when graphics quality
is automatic. Defaults to [`Enum.GraphicsOptimizationMode.Balanced`](GraphicsOptimizationMode.md).

## Items

- **Performance** (value 0) — Prefers frame rate over visual fidelity, corresponding to manual render quality levels 1–3.
- **Balanced** (value 1) — Middle-ground preference, corresponding to manual render quality levels 4–7. This is the default of [`Class.UserGameSettings.GraphicsOptimizationMode`](../classes/UserGameSettings.md).
- **Quality** (value 2) — Prefers visual fidelity over frame rate, corresponding to manual render quality levels 8–10.
