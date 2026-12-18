---
title: "AvatarBodyRules"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarBodyRules.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarBodyRules.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarBodyRules
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc8b34c4d7415aeb94f44288856f0f71032a0e6719fedd778f8012e0e61696fe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarBodyRules

Avatar rules that limit a character's height and body scales.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AvatarBodyRules** holds the body settings of an [`Class.AvatarRules`](AvatarRules.md) tree,
the scriptable counterpart of the **Body** section of
[Avatar Settings](../../../studio/avatar-settings.md#body). It takes effect
only as a child of an [`Class.AvatarRules`](AvatarRules.md) that is applied to a character.
Apart from [`AvatarType`](AvatarBodyRules.md), which picks the rig
a character spawns with, only the body part overrides, such as
[`HeadOverride`](AvatarBodyRules.md), take effect on an R6 rig.

Body rules apply in two steps:

1. When [`BuildMode`](AvatarBodyRules.md) is
   [`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md), each body scale is clamped into
   its `CustomBuild` range.
2. When [`ScaleMode`](AvatarBodyRules.md) is
   [`Enum.AvatarSettingsScaleMode.CustomScale`](../enums/AvatarSettingsScaleMode.md), the character is then scaled to
   fit [`CustomWorldHeight`](AvatarBodyRules.md).

## Properties

### AvatarBodyRules.AvatarType

The rig type a new character spawns with under these rules.

When this [`Class.AvatarBodyRules`](AvatarBodyRules.md) is used as the experience's Avatar
Settings, determines the rig type a new character spawns with:
[`Enum.GameAvatarType.R15`](../enums/GameAvatarType.md), [`Enum.GameAvatarType.R6`](../enums/GameAvatarType.md), or
[`Enum.GameAvatarType.PlayerChoice`](../enums/GameAvatarType.md), which keeps the player's own choice.
Defaults to [`Enum.GameAvatarType.R15`](../enums/GameAvatarType.md).

[`LoadCharacterWithAvatarRulesAsync()`](Player.md)
also spawns the character with this rig type. Applying the tree to an
existing character with
[`ApplyAvatarRulesAsync()`](Humanoid.md) can't
change its rig type. If this property doesn't match the character's
existing rig, it's ignored and the engine logs a warning.

- **Type:** `GameAvatarType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.BuildMode

Whether the character's body scales are clamped into the `CustomBuild`
ranges.

When [`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md), each of the character's
body scales is clamped into its range:

| Property                                       | Clamped scale                               |
| ---------------------------------------------- | ------------------------------------------- |
| [`Class.AvatarBodyRules.CustomBuildHeight`](AvatarBodyRules.md)      | [`Class.HumanoidDescription.HeightScale`](HumanoidDescription.md)     |
| [`Class.AvatarBodyRules.CustomBuildWidth`](AvatarBodyRules.md)       | [`Class.HumanoidDescription.WidthScale`](HumanoidDescription.md)      |
| [`Class.AvatarBodyRules.CustomBuildHead`](AvatarBodyRules.md)        | [`Class.HumanoidDescription.HeadScale`](HumanoidDescription.md)       |
| [`Class.AvatarBodyRules.CustomBuildBodyType`](AvatarBodyRules.md)    | [`Class.HumanoidDescription.BodyTypeScale`](HumanoidDescription.md)   |
| [`Class.AvatarBodyRules.CustomBuildProportions`](AvatarBodyRules.md) | [`Class.HumanoidDescription.ProportionScale`](HumanoidDescription.md) |

When [`Enum.AvatarSettingsBuildMode.PlayerChoice`](../enums/AvatarSettingsBuildMode.md), the default, scales are
left as the player chose them.

- **Type:** `AvatarSettingsBuildMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.CustomBuildBodyType

The allowed range of the body type scale when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md).

The allowed range of
[`BodyTypeScale`](HumanoidDescription.md) when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md). Defaults to `0` to `1`.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.CustomBuildHead

The allowed range of the head scale when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md).

The allowed range of [`HeadScale`](HumanoidDescription.md) when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md). Defaults to `0.95` to `1`.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.CustomBuildHeight

The allowed range of the height scale when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md).

The allowed range of [`HeightScale`](HumanoidDescription.md)
when [`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md). Defaults to `0.9` to `1.05`.

This range limits a scale factor, not the character's height in studs. To
set the height in studs, use
[`CustomWorldHeight`](AvatarBodyRules.md).

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.CustomBuildProportions

The allowed range of the body proportion scale when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md).

The allowed range of
[`ProportionScale`](HumanoidDescription.md) when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md). Defaults to `0` to `1`.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.CustomBuildWidth

The allowed range of the width scale when
[`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md).

The allowed range of [`WidthScale`](HumanoidDescription.md)
when [`BuildMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsBuildMode.CustomBuild`](../enums/AvatarSettingsBuildMode.md). Defaults to `0.7` to `1`.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.CustomWorldHeight

The allowed range of the character's height, in studs, when
[`ScaleMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsScaleMode.CustomScale`](../enums/AvatarSettingsScaleMode.md).

The allowed range of the character's height, in studs, when
[`ScaleMode`](AvatarBodyRules.md) is
[`Enum.AvatarSettingsScaleMode.CustomScale`](../enums/AvatarSettingsScaleMode.md). Defaults to `5.5` to `5.5`,
which makes every character 5.5 studs tall.

A character shorter than the minimum is scaled up to the minimum, and one
taller than the maximum is scaled down to the maximum. A character already
within the range isn't changed, so setting the minimum and maximum to the
same value gives every character the same height.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.HeadOverride

The asset ID override applied to the character's
[`Head`](HumanoidDescription.md).

Overrides the character's [`Head`](HumanoidDescription.md) asset:

- `-1`, the default: not overridden. The character keeps whatever head
  asset it already has.
- `0`: overridden with nothing. The character loses its own head asset and
  uses the standard body part instead.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.LeftArmOverride

The asset ID override applied to the character's
[`LeftArm`](HumanoidDescription.md).

Overrides the character's [`LeftArm`](HumanoidDescription.md)
asset:

- `-1`, the default: not overridden. The character keeps whatever left arm
  asset it already has.
- `0`: overridden with nothing. The character loses its own left arm asset
  and uses the standard body part instead.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.LeftLegOverride

The asset ID override applied to the character's
[`LeftLeg`](HumanoidDescription.md).

Overrides the character's [`LeftLeg`](HumanoidDescription.md)
asset:

- `-1`, the default: not overridden. The character keeps whatever left leg
  asset it already has.
- `0`: overridden with nothing. The character loses its own left leg asset
  and uses the standard body part instead.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.RightArmOverride

The asset ID override applied to the character's
[`RightArm`](HumanoidDescription.md).

Overrides the character's [`RightArm`](HumanoidDescription.md)
asset:

- `-1`, the default: not overridden. The character keeps whatever right
  arm asset it already has.
- `0`: overridden with nothing. The character loses its own right arm
  asset and uses the standard body part instead.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.RightLegOverride

The asset ID override applied to the character's
[`RightLeg`](HumanoidDescription.md).

Overrides the character's [`RightLeg`](HumanoidDescription.md)
asset:

- `-1`, the default: not overridden. The character keeps whatever right
  leg asset it already has.
- `0`: overridden with nothing. The character loses its own right leg
  asset and uses the standard body part instead.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.ScaleMode

Whether the character is scaled to fit
[`CustomWorldHeight`](AvatarBodyRules.md).

When [`Enum.AvatarSettingsScaleMode.CustomScale`](../enums/AvatarSettingsScaleMode.md), every character is scaled
to fit within [`CustomWorldHeight`](AvatarBodyRules.md):
characters shorter than the range grow to its minimum, and characters
taller than the range shrink to its maximum. The scaling is uniform, so
each body keeps its proportions.

When [`Enum.AvatarSettingsScaleMode.PlayerChoice`](../enums/AvatarSettingsScaleMode.md), the default, the
character keeps the height the player chose.

- **Type:** `AvatarSettingsScaleMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarBodyRules.TorsoOverride

The asset ID override applied to the character's
[`Torso`](HumanoidDescription.md).

Overrides the character's [`Torso`](HumanoidDescription.md) asset:

- `-1`, the default: not overridden. The character keeps whatever torso
  asset it already has.
- `0`: overridden with nothing. The character loses its own torso asset
  and uses the standard body part instead.
- A positive asset ID: overridden with that asset.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance
