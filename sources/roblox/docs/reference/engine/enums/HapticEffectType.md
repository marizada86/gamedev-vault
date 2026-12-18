---
title: "HapticEffectType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HapticEffectType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HapticEffectType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HapticEffectType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5d113e78eea84f9c8bf7d3e727ed16ee678b49866e60369d5d6b886eb74b13a8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HapticEffectType

Enum used alongside [`Class.HapticEffect.Type`](../classes/HapticEffect.md).

- **Kind:** enum

## Description

Enum used alongside [`Class.HapticEffect.Type`](../classes/HapticEffect.md).

## Items

- **Custom** (value 0) — Allows for application of a custom haptic waveform through the [`Class.HapticEffect:SetWaveformKeys()`](../classes/HapticEffect.md) method.
- **UIHover** (value 1) — Useful for when a player browses over an object (often a UI object) without the intention of triggering its action; it can also alert the player that they have browsed over an interactable object. This effect type is subtle and does not disrupt the gameplay experience.
- **UIClick** (value 2) — Useful for when a player has selected an object (often a UI object) with the intention of triggering its action. This effect type is crisp and it provides immediate feedback without being overwhelming.
- **UINotification** (value 3) — Useful for when there is an inbound message that should draw the player's attention away from their current gameplay and prompt them that the notification requires immediate attention or action.
- **GameplayExplosion** (value 4) — Useful to signify a large-scale physics event that triggers impact across a large portion of a given scene. This effect is high intensity in order to represent the magnitude of the impact and it lingers for a longer period of time than `GameplayCollision`.
- **GameplayCollision** (value 5) — This effect is a large immediate rumble that dies down quickly, useful to signify a clear and purposeful impact between objects.
