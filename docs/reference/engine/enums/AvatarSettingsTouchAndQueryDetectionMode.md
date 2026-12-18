---
title: "AvatarSettingsTouchAndQueryDetectionMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsTouchAndQueryDetectionMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsTouchAndQueryDetectionMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsTouchAndQueryDetectionMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c84fe16fd2eb079fc226da05c1640175a2bd8e2fc5127fa81ee1885a4bacd10d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsTouchAndQueryDetectionMode

Whether a character's parts, its single collider, or a separate hitbox detect
touches and spatial queries.

- **Kind:** enum

## Description

Used by [`Class.AvatarCollisionRules.TouchAndQueryDetectionMode`](../classes/AvatarCollisionRules.md) to determine
which parts of a character have [`Class.BasePart.CanTouch`](../classes/BasePart.md) and
[`Class.BasePart.CanQuery`](../classes/BasePart.md) enabled. Only takes effect when
[`Class.AvatarCollisionRules.CollisionMode`](../classes/AvatarCollisionRules.md) is
[`Enum.AvatarSettingsCollisionMode.SingleCollider`](AvatarSettingsCollisionMode.md).

## Items

- **UseParts** (value 0) — The character's parts detect touches and spatial queries, and the single collider doesn't. This is the default value for [`Class.AvatarCollisionRules.TouchAndQueryDetectionMode`](../classes/AvatarCollisionRules.md).
- **UseCollider** (value 1) — Only the single collider detects touches and spatial queries.
- **UseHitbox** (value 2) — Only a separate, noncolliding, massless hitbox sized by [`Class.AvatarCollisionRules.HitboxSize`](../classes/AvatarCollisionRules.md) detects touches and spatial queries.
