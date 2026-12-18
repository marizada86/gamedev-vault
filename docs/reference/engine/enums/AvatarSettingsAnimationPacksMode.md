---
title: "AvatarSettingsAnimationPacksMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarSettingsAnimationPacksMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarSettingsAnimationPacksMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarSettingsAnimationPacksMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99a68d2d71b73fc1e14423d3570b2850e5d01b9597370836a30e60bbe0e9fabd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarSettingsAnimationPacksMode

Whether characters play the player's own animation packs, the standard R15
animations, or R6-style animations.

- **Kind:** enum

## Description

Used by [`Class.AvatarAnimationRules.AnimationPacksMode`](../classes/AvatarAnimationRules.md) to determine which
animations a character's default `Animate` script plays. See that property for
how each mode is applied.

## Items

- **PlayerChoice** (value 0) — Characters play the player's equipped animation packs. This is the default value for [`Class.AvatarAnimationRules.AnimationPacksMode`](../classes/AvatarAnimationRules.md).
- **StandardR15** (value 1) — Characters play the standard R15 animations. See [`Class.AvatarAnimationRules.AnimationPacksMode`](../classes/AvatarAnimationRules.md) for how this affects other characters in the experience.
- **StandardR6** (value 2) — The character plays classic R6-style animations, including emote and tool animations, on its R15 rig.
