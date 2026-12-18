---
title: "AvatarCollisionRules"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarCollisionRules.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarCollisionRules.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarCollisionRules
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4c3bd54ea95d6ccca847a1b55261e9df1e62c5a7d3c2ca0d4d3f91f8c2fbba15
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarCollisionRules

Avatar rules that control how a character collides with the world and detects
touches.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AvatarCollisionRules** holds the collision settings of an
[`Class.AvatarRules`](AvatarRules.md) tree, the scriptable counterpart of the collision settings
in [Avatar Settings](../../../studio/avatar-settings.md). It takes effect only
as a child of an [`Class.AvatarRules`](AvatarRules.md) that is applied to a character with an
R15 rig.

## Properties

### AvatarCollisionRules.BodyPartsCollidableOnDeath

Whether a character's body parts can collide with each other and the world
after the character dies.

When a character with
[`BreakJointsOnDeath`](Humanoid.md) enabled dies, its
body parts separate into individual physical parts. This property
determines whether those separated parts can then collide with each other
and the rest of the world, which affects how they come to rest. Defaults
to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarCollisionRules.CollisionMode

Whether the character collides through its body parts, through inner
boxes, or through a single box collider.

Determines the character's collision geometry:

- [`Enum.AvatarSettingsCollisionMode.Default`](../enums/AvatarSettingsCollisionMode.md), the default: each body part
  collides with its own geometry.
- [`Enum.AvatarSettingsCollisionMode.Legacy`](../enums/AvatarSettingsCollisionMode.md): each body part's collision
  geometry is replaced with a box inside the part.
- [`Enum.AvatarSettingsCollisionMode.SingleCollider`](../enums/AvatarSettingsCollisionMode.md): one invisible box,
  sized by
  [`SingleColliderSize`](AvatarCollisionRules.md),
  collides for the whole character.

With [`Enum.AvatarSettingsCollisionMode.SingleCollider`](../enums/AvatarSettingsCollisionMode.md), the engine adds an
invisible [`Class.Part`](Part.md) named `CollisionPart` to the character, welded to
the `HumanoidRootPart`, and the character's other parts, including
accessories and equipped [`Tools`](Tool.md), stop colliding. Which parts
detect touches and spatial queries is set by
[`TouchAndQueryDetectionMode`](AvatarCollisionRules.md).

- **Type:** `AvatarSettingsCollisionMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarCollisionRules.HitboxSize

The size, in studs, of the hitbox used when
[`TouchAndQueryDetectionMode`](AvatarCollisionRules.md)
is [`Enum.AvatarSettingsTouchAndQueryDetectionMode.UseHitbox`](../enums/AvatarSettingsTouchAndQueryDetectionMode.md).

The size, in studs, of the noncolliding, massless hitbox welded to the
character's `HumanoidRootPart` when
[`TouchAndQueryDetectionMode`](AvatarCollisionRules.md)
is [`Enum.AvatarSettingsTouchAndQueryDetectionMode.UseHitbox`](../enums/AvatarSettingsTouchAndQueryDetectionMode.md). This hitbox
is the only part that detects touches and spatial queries in that mode.
Defaults to `(2, 5.5, 1)`. Ignored in other `TouchAndQueryDetectionMode`
values.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarCollisionRules.SingleColliderSize

The size, in studs, of the box collider used when
[`CollisionMode`](AvatarCollisionRules.md) is
[`Enum.AvatarSettingsCollisionMode.SingleCollider`](../enums/AvatarSettingsCollisionMode.md).

The size, in studs, of the `CollisionPart` box used when
[`CollisionMode`](AvatarCollisionRules.md) is
[`Enum.AvatarSettingsCollisionMode.SingleCollider`](../enums/AvatarSettingsCollisionMode.md). Defaults to
`(2, 3, 1)`. The size doesn't change with the character's body scale.

The collider's top is level with the top of the body. A collider taller
than the body reaches down to the floor instead.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarCollisionRules.TouchAndQueryDetectionMode

Whether the body parts, the single collider, or a separate hitbox detect
touches and spatial queries when
[`CollisionMode`](AvatarCollisionRules.md) is
[`Enum.AvatarSettingsCollisionMode.SingleCollider`](../enums/AvatarSettingsCollisionMode.md).

Determines which parts of the character have
[`CanTouch`](BasePart.md) and [`CanQuery`](BasePart.md)
enabled when [`CollisionMode`](AvatarCollisionRules.md) is
[`Enum.AvatarSettingsCollisionMode.SingleCollider`](../enums/AvatarSettingsCollisionMode.md):

- [`Enum.AvatarSettingsTouchAndQueryDetectionMode.UseParts`](../enums/AvatarSettingsTouchAndQueryDetectionMode.md), the default:
  the character's parts detect touches and queries, and `CollisionPart`
  doesn't.
- [`Enum.AvatarSettingsTouchAndQueryDetectionMode.UseCollider`](../enums/AvatarSettingsTouchAndQueryDetectionMode.md): only
  `CollisionPart` detects touches and queries.
- [`Enum.AvatarSettingsTouchAndQueryDetectionMode.UseHitbox`](../enums/AvatarSettingsTouchAndQueryDetectionMode.md): only a
  separate hitbox named `HitboxPart`, sized by
  [`HitboxSize`](AvatarCollisionRules.md), detects touches and
  queries. The hitbox is removed when the character dies.

This property is ignored in other collision modes.

- **Type:** `AvatarSettingsTouchAndQueryDetectionMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance
