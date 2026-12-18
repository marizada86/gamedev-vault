---
title: "AvatarSettingsAccessoryLimitMethod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsAccessoryLimitMethod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsAccessoryLimitMethod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsAccessoryLimitMethod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 84a62aa01823612927289b4a65b5e003ef7072abb05148fd2900e98602ac6b9a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsAccessoryLimitMethod

What happens to a rigid accessory that extends outside
[`Class.AvatarAccessoryRules.LimitBounds`](../classes/AvatarAccessoryRules.md).

- **Kind:** enum

## Description

Used by [`Class.AvatarAccessoryRules.LimitMethod`](../classes/AvatarAccessoryRules.md) to determine what happens to
a rigid accessory that extends outside
[`Class.AvatarAccessoryRules.LimitBounds`](../classes/AvatarAccessoryRules.md). Only takes effect when
[`Class.AvatarAccessoryRules.AccessoryMode`](../classes/AvatarAccessoryRules.md) is
[`Enum.AvatarSettingsAccessoryMode.CustomLimit`](AvatarSettingsAccessoryMode.md).

## Items

- **Scale** (value 0) — The accessory is shrunk toward its attachment point until it fits. It's destroyed instead if its attachment point is outside the bounds, or if fitting would shrink it below 5% of its original size or below 0.01 studs on any axis.
- **Remove** (value 1) — The accessory is destroyed. This is the default value for [`Class.AvatarAccessoryRules.LimitMethod`](../classes/AvatarAccessoryRules.md).
- **PreviewScale** (value 2) — For internal use only. Not intended for creator use.
- **PreviewRemove** (value 3) — For internal use only. Not intended for creator use.
