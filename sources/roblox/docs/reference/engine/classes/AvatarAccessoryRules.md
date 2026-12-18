---
title: "AvatarAccessoryRules"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarAccessoryRules.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarAccessoryRules.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarAccessoryRules
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 86454961a1852cf3eba5c58c3f2776740f99cd3d7f936038f4377ae5b8ab650d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarAccessoryRules

Avatar rules that turn off accessory effects and limit the size of rigid
accessories.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AvatarAccessoryRules** holds the accessory settings of an
[`Class.AvatarRules`](AvatarRules.md) tree, the scriptable counterpart of the **Accessories**
section of [Avatar Settings](../../../studio/avatar-settings.md#accessories).
It takes effect only as a child of an [`Class.AvatarRules`](AvatarRules.md) that is applied to a
character with an R15 rig.

The rules act on the [`Accessories`](Accessory.md) that are children of the
character when the rules are applied. Accessories added afterward aren't
affected until rules are applied again.

## Properties

### AvatarAccessoryRules.AccessoryMode

Whether rigid accessories are limited to
[`LimitBounds`](AvatarAccessoryRules.md).

When [`Enum.AvatarSettingsAccessoryMode.CustomLimit`](../enums/AvatarSettingsAccessoryMode.md), each rigid accessory
whose `Handle` extends outside
[`LimitBounds`](AvatarAccessoryRules.md) is handled as
[`LimitMethod`](AvatarAccessoryRules.md) specifies. Layered
clothing isn't checked; use [`Class.AvatarClothingRules`](AvatarClothingRules.md) to limit it. When
[`Enum.AvatarSettingsAccessoryMode.PlayerChoice`](../enums/AvatarSettingsAccessoryMode.md), the default, accessory
size isn't limited.

- **Type:** `AvatarSettingsAccessoryMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.BackAccessoryOverride

The asset ID override applied to the character's back accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's back accessory slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.EnableEmissives

Whether [`Class.SurfaceAppearance`](SurfaceAppearance.md) emissive textures on the character glow.

When `false`, [`EmissiveStrength`](SurfaceAppearance.md)
is set to `0` on every [`Class.SurfaceAppearance`](SurfaceAppearance.md) in the character,
including those on body parts and held tools, not only accessories.
Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.EnableSound

Whether accessories keep their sounds and scripts.

When `false`, every [`Class.Sound`](Sound.md), [`Class.Script`](Script.md), and [`Class.LocalScript`](LocalScript.md)
inside the character's accessories is destroyed.
[`ModuleScripts`](ModuleScript.md) are kept. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.EnableSpawnEffects

Whether [`Enum.AssetType.SpawnEffect`](../enums/AssetType.md) accessories play when the character
spawns.

When `false`, [`Enum.AssetType.SpawnEffect`](../enums/AssetType.md) accessories attached to the
character don't play when it spawns. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.EnableVFX

Whether accessories keep their particle, light, and other visual effects.

When `false`, every [`Class.ParticleEmitter`](ParticleEmitter.md), [`Class.Sparkles`](Sparkles.md),
[`Class.Light`](Light.md), [`Class.Smoke`](Smoke.md), [`Class.Trail`](Trail.md), and [`Class.Fire`](Fire.md) inside the
character's accessories is destroyed. [`Beams`](Beam.md) are kept.
Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.FaceAccessoryOverride

The asset ID override applied to the character's face accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's face accessory slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.FrontAccessoryOverride

The asset ID override applied to the character's front accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's front accessory slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.HairAccessoryOverride

The asset ID override applied to the character's hair accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's hair accessory slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.HeadAccessoryOverride

The asset ID override applied to the character's head accessory (hat)
slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's head accessory (hat)
slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.LimitBounds

How far, as a percentage of the body's size, rigid accessories can extend
beyond the body on each axis.

The bounds that rigid accessories must fit within when
[`AccessoryMode`](AvatarAccessoryRules.md) is
[`Enum.AvatarSettingsAccessoryMode.CustomLimit`](../enums/AvatarSettingsAccessoryMode.md). The bounds start as the
box around the character's body, aligned with its `HumanoidRootPart`. Each
component is a percentage of the body's size on that axis, added to both
sides of the box. For example, `Vector3.new(50, 0, 0)` widens the box by
half the body's width on the left and on the right.

Defaults to `(0, 0, 0)`, the body's own box, which most hats and other
accessories that stick out from the body exceed. An accessory is measured
by the box around its `Handle`.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.LimitMethod

What happens to a rigid accessory that extends outside
[`LimitBounds`](AvatarAccessoryRules.md).

Determines what happens to a rigid accessory that extends outside
[`LimitBounds`](AvatarAccessoryRules.md) when
[`AccessoryMode`](AvatarAccessoryRules.md) is
[`Enum.AvatarSettingsAccessoryMode.CustomLimit`](../enums/AvatarSettingsAccessoryMode.md):

- [`Enum.AvatarSettingsAccessoryLimitMethod.Remove`](../enums/AvatarSettingsAccessoryLimitMethod.md), the default: the
  accessory is destroyed.
- [`Enum.AvatarSettingsAccessoryLimitMethod.Scale`](../enums/AvatarSettingsAccessoryLimitMethod.md): the accessory is shrunk
  toward its attachment point until it fits. It's destroyed instead if its
  attachment point is outside the bounds, or if fitting would shrink it
  below 5% of its original size or below 0.01 studs on any axis.

- **Type:** `AvatarSettingsAccessoryLimitMethod`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.NeckAccessoryOverride

The asset ID override applied to the character's neck accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's neck accessory slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.ShoulderAccessoryOverride

The asset ID override applied to the character's shoulder accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's shoulder accessory
slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAccessoryRules.WaistAccessoryOverride

The asset ID override applied to the character's waist accessory slot.

Overrides the [`Class.Accessory`](Accessory.md) in the character's waist accessory slot:

- `-1`, the default: not overridden. The slot keeps whatever accessory the
  player already has equipped.
- `0`: overridden with nothing. The player's own accessory in this slot is
  removed.
- A positive asset ID: overridden with that accessory.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance
