---
title: "RotationType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RotationType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RotationType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RotationType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c399a45c57cd2019a46e737579eac955e4ec65a4d2da97c738423783fdd3c15d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RotationType

Controls how a player character's body rotation is determined — relative to
the camera direction or relative to the movement direction.

- **Kind:** enum

## Description

`RotationType` is used by [`Class.UserGameSettings.RotationType`](../classes/UserGameSettings.md) to specify how
the local player's character orients its body. With
[`Enum.RotationType.MovementRelative`](RotationType.md) (the default), the character turns to
face whichever direction it is moving. With
[`Enum.RotationType.CameraRelative`](RotationType.md), the character's body continuously aligns
with the camera's look direction, enabling first-person-style aiming where the
character faces wherever the player is looking regardless of movement
direction.

## Items

- **MovementRelative** (value 0) — The character's body rotation follows the direction of movement.
- **CameraRelative** (value 1) — The character's body rotation continuously follows the camera's look direction.
