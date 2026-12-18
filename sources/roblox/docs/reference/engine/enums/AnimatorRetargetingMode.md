---
title: "AnimatorRetargetingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnimatorRetargetingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnimatorRetargetingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnimatorRetargetingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f22cd1e21034b2c80225d1f727c47f366ff41f371597ed3aa0c21acdfcc12713
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimatorRetargetingMode

Animation Retargeting setting.

- **Kind:** enum

## Description

The AnimatorRetargetingMode Enum describes the setting for Animation
Retargeting. Retargeting adapts animations to various character rigs based on
their proportions.

## Items

- **Default** (value 0) — Retargeting in default state, opt-in initially but subject to change.
- **Disabled** (value 1) — Animation retargeting is off; animations play exactly as authored without adapting joint transforms to the character's body proportions.
- **Enabled** (value 2) — Animation retargeting is always active; the Animator adapts animations to the character's body proportions regardless of the platform default.
