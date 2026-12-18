---
title: "AvatarSettingsAccessoryMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsAccessoryMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsAccessoryMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsAccessoryMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9db9eb7ebc9de1e5e5f14d9359a536794102d0d84f803f8ef4f78d6df43ce700
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsAccessoryMode

Whether rigid accessories are limited to
[`Class.AvatarAccessoryRules.LimitBounds`](../classes/AvatarAccessoryRules.md).

- **Kind:** enum

## Description

Used by [`Class.AvatarAccessoryRules.AccessoryMode`](../classes/AvatarAccessoryRules.md) to determine whether rigid
accessories are limited to [`Class.AvatarAccessoryRules.LimitBounds`](../classes/AvatarAccessoryRules.md). Layered
clothing isn't affected; see [`Enum.AvatarSettingsClothingMode`](AvatarSettingsClothingMode.md).

## Items

- **PlayerChoice** (value 0) — Accessory size isn't limited. This is the default value for [`Class.AvatarAccessoryRules.AccessoryMode`](../classes/AvatarAccessoryRules.md).
- **CustomLimit** (value 1) — Each rigid accessory that extends outside [`Class.AvatarAccessoryRules.LimitBounds`](../classes/AvatarAccessoryRules.md) is handled as [`Class.AvatarAccessoryRules.LimitMethod`](../classes/AvatarAccessoryRules.md) specifies.
