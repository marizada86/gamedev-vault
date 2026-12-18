---
title: "AvatarSettingsCollisionMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsCollisionMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsCollisionMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsCollisionMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc01c7388470529ec2972351c7faac64754c5542aaa721cdc02c0b0f633b7e5f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsCollisionMode

Whether a character collides through its body parts, through inner boxes, or
through a single box collider.

- **Kind:** enum

## Description

Used by [`Class.AvatarCollisionRules.CollisionMode`](../classes/AvatarCollisionRules.md) to determine a character's
collision geometry. Which body parts collide in each [`Enum.HumanoidStateType`](HumanoidStateType.md)
is still decided by the [`Class.Humanoid`](../classes/Humanoid.md).

## Items

- **Default** (value 0) — Each body part collides with its own geometry. This is the default value for [`Class.AvatarCollisionRules.CollisionMode`](../classes/AvatarCollisionRules.md).
- **SingleCollider** (value 1) — One invisible box, sized by [`Class.AvatarCollisionRules.SingleColliderSize`](../classes/AvatarCollisionRules.md) and welded to the `HumanoidRootPart`, collides for the whole character. Every other part in the character stops colliding.
- **Legacy** (value 2) — Each body part's collision geometry is replaced with a box inside the part.
