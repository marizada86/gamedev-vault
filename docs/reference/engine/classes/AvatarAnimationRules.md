---
title: "AvatarAnimationRules"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarAnimationRules.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarAnimationRules.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarAnimationRules
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4b65f6cd5f2502d7a1fa7444413c4dae9caec4f6de6947f87d411689256b2828
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarAnimationRules

Avatar rules that choose which animation pack characters use.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

**AvatarAnimationRules** holds the animation settings of an
[`Class.AvatarRules`](AvatarRules.md) tree, the scriptable counterpart of the animation settings
in [Avatar Settings](../../../studio/avatar-settings.md). It takes effect only
as a child of an [`Class.AvatarRules`](AvatarRules.md) that is applied to a character with an
R15 rig.

## Properties

### AvatarAnimationRules.AnimationPacksMode

Whether characters play the player's own animation packs, the standard R15
animations, or R6-style animations.

Determines which animations the character's default `Animate` script
plays:

- [`Enum.AvatarSettingsAnimationPacksMode.PlayerChoice`](../enums/AvatarSettingsAnimationPacksMode.md), the default: the
  player's equipped animation packs.
- [`Enum.AvatarSettingsAnimationPacksMode.StandardR15`](../enums/AvatarSettingsAnimationPacksMode.md): the standard R15
  animations.
- [`Enum.AvatarSettingsAnimationPacksMode.StandardR6`](../enums/AvatarSettingsAnimationPacksMode.md): classic R6-style
  animations, played on the character's R15 rig.

[`Enum.AvatarSettingsAnimationPacksMode.PlayerChoice`](../enums/AvatarSettingsAnimationPacksMode.md) and
[`Enum.AvatarSettingsAnimationPacksMode.StandardR15`](../enums/AvatarSettingsAnimationPacksMode.md) work through
[`Class.StarterPlayer.AllowCustomAnimations`](StarterPlayer.md). Each time rules are applied
to a character with an R15 rig, that property is set to `false` for
[`Enum.AvatarSettingsAnimationPacksMode.StandardR15`](../enums/AvatarSettingsAnimationPacksMode.md) and to `true`
otherwise. When the experience's own Avatar Settings are applied and set
[`Enum.AvatarSettingsAnimationPacksMode.StandardR15`](../enums/AvatarSettingsAnimationPacksMode.md) together with custom
animation clips, it's set to `true` instead.

Every spawn of an R15 rig that uses the experience's Avatar Settings
counts as an application. Because the property is shared by the whole
experience, the most recent application decides it for every character
whose `Animate` script reads it. A
[`Enum.AvatarSettingsAnimationPacksMode.StandardR15`](../enums/AvatarSettingsAnimationPacksMode.md) tree applied to one
character therefore switches every such character to the standard
animations, until the next spawn under different rules switches them back.

For a consistent result, set
[`Enum.AvatarSettingsAnimationPacksMode.StandardR15`](../enums/AvatarSettingsAnimationPacksMode.md) in the experience's
Avatar Settings instead.

[`Enum.AvatarSettingsAnimationPacksMode.StandardR6`](../enums/AvatarSettingsAnimationPacksMode.md) writes the R6-style
animation IDs into the `Animation` objects of this character's `Animate`
script only.

- **Type:** `AvatarSettingsAnimationPacksMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.ClimbAnimationOverride

The asset ID override applied to the character's climbing animation.

Overrides the animation clip the character's `Animate` script plays while
climbing:

- `-1`, the default: not overridden. The character plays whatever climbing
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 climbing animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.FallAnimationOverride

The asset ID override applied to the character's falling animation.

Overrides the animation clip the character's `Animate` script plays while
falling:

- `-1`, the default: not overridden. The character plays whatever falling
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 falling animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.IdleAltAnimationOverride

The asset ID override applied to the character's alternate idle animation.

Overrides the animation clip the character's `Animate` script plays for
its alternate idle animation:

- `-1`, the default: not overridden. The character plays whatever
  alternate idle animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 alternate idle animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.IdleAnimationOverride

The asset ID override applied to the character's idle animation.

Overrides the animation clip the character's `Animate` script plays while
idle:

- `-1`, the default: not overridden. The character plays whatever idle
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 idle animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.JumpAnimationOverride

The asset ID override applied to the character's jumping animation.

Overrides the animation clip the character's `Animate` script plays while
jumping:

- `-1`, the default: not overridden. The character plays whatever jumping
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 jumping animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.MoodAnimationOverride

The asset ID override applied to the character's mood animation.

Overrides the character's mood animation, an overlay the `Animate` script
layers on top of its other movement animations:

- `-1`, the default: not overridden. The character plays whatever mood
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 mood animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.RunAnimationOverride

The asset ID override applied to the character's running animation.

Overrides the animation clip the character's `Animate` script plays while
running:

- `-1`, the default: not overridden. The character plays whatever running
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 running animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.SwimAnimationOverride

The asset ID override applied to the character's swimming animation.

Overrides the animation clip the character's `Animate` script plays while
swimming:

- `-1`, the default: not overridden. The character plays whatever swimming
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 swimming animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.SwimIdleAnimationOverride

The asset ID override applied to the character's idle-while-swimming
animation.

Overrides the animation clip the character's `Animate` script plays while
idle in the water:

- `-1`, the default: not overridden. The character plays whatever
  idle-while-swimming animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 idle-while-swimming animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance

### AvatarAnimationRules.WalkAnimationOverride

The asset ID override applied to the character's walking animation.

Overrides the animation clip the character's `Animate` script plays while
walking:

- `-1`, the default: not overridden. The character plays whatever walking
  animation
  [`AnimationPacksMode`](AvatarAnimationRules.md)
  selects.
- `0`: overridden with nothing. The character falls back to the standard
  R15 walking animation.
- A positive animation asset ID: overridden with that clip.

- **Type:** `int64`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AvatarAppearance
