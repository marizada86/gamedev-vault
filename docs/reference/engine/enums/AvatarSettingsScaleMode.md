---
title: "AvatarSettingsScaleMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsScaleMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsScaleMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsScaleMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 416a8f798bb851e8825552a43a3de0ecaa4e4f7b678830f05109200da3d42ec4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsScaleMode

Whether a character is scaled to fit
[`Class.AvatarBodyRules.CustomWorldHeight`](../classes/AvatarBodyRules.md).

- **Kind:** enum

## Description

Used by [`Class.AvatarBodyRules.ScaleMode`](../classes/AvatarBodyRules.md) to determine whether a character is
scaled so its height, in studs, falls within
[`Class.AvatarBodyRules.CustomWorldHeight`](../classes/AvatarBodyRules.md).

## Items

- **PlayerChoice** (value 0) — The character keeps the height the player chose. This is the default value for [`Class.AvatarBodyRules.ScaleMode`](../classes/AvatarBodyRules.md).
- **CustomScale** (value 1) — The character is scaled uniformly to the nearest height within [`Class.AvatarBodyRules.CustomWorldHeight`](../classes/AvatarBodyRules.md).
