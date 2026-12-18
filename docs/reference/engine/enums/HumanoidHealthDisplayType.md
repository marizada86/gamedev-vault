---
title: "HumanoidHealthDisplayType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HumanoidHealthDisplayType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HumanoidHealthDisplayType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HumanoidHealthDisplayType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 420cce7c927fe35f898832011ac0f03c2d101bd9c223dedb5557de91eb92f70d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HumanoidHealthDisplayType

Controls under what circumstances the [`Class.Humanoid`](../classes/Humanoid.md) health bar is
displayed.

- **Kind:** enum

## Description

Controls when the [`Class.Humanoid`](../classes/Humanoid.md) health bar is displayed. This works in
conjunction with the [`Class.Humanoid.MaxHealth`](../classes/Humanoid.md) property which must have a
value higher than zero or the health bar doesn't display.

## Items

- **DisplayWhenDamaged** (value 0) — The humanoid's health bar is only visible when the humanoid is not at full health (assuming `MaxHealth` is greater than zero).
- **AlwaysOn** (value 1) — The humanoid's health bar is always visible (assuming `MaxHealth` is greater than zero).
- **AlwaysOff** (value 2) — The humanoid's health bar is never visible.
