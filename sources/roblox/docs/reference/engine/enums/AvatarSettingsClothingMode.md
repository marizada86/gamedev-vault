---
title: "AvatarSettingsClothingMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsClothingMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsClothingMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsClothingMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 33f227961b4d5fe9ab1632bffc97942f273414f96557e19bd749d7c939979cfe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsClothingMode

Whether layered clothing is limited to
[`Class.AvatarClothingRules.LimitBounds`](../classes/AvatarClothingRules.md).

- **Kind:** enum

## Description

Used by [`Class.AvatarClothingRules.ClothingMode`](../classes/AvatarClothingRules.md) to determine whether layered
clothing is limited to [`Class.AvatarClothingRules.LimitBounds`](../classes/AvatarClothingRules.md).

## Items

- **PlayerChoice** (value 0) — Layered clothing isn't limited. This is the default value for [`Class.AvatarClothingRules.ClothingMode`](../classes/AvatarClothingRules.md).
- **CustomLimit** (value 1) — A layered clothing item that extends outside [`Class.AvatarClothingRules.LimitBounds`](../classes/AvatarClothingRules.md) isn't shown.
