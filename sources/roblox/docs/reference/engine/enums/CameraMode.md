---
title: "CameraMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CameraMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CameraMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CameraMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a59d41d176fc8273d4e9ff0b892ba04388c5dc2faf65295b953751aff7072067
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CameraMode

Used to set [`Class.Player.CameraMode`](../classes/Player.md) to determine when first person and third
person cameras should be used.

- **Kind:** enum

## Description

The **CameraMode** enum is used to set [`Class.Player.CameraMode`](../classes/Player.md) to determine
when first person and third person cameras should be used.

###### Third Person

In the default third person mode ([`Classic`](CameraMode.md)), the character
can be seen in the camera. While in this mode, the default behavior is:

- Players can right-click and drag (mouse), tap and drag (mobile), use the
  secondary thumbstick (gamepad), or press the left/right arrows (keyboard) to
  rotate the camera around their character.
- When a player moves their character, it faces in the corresponding movement
  direction.
- Players can zoom in and out freely, even to first person on full zoom in.

###### First Person

In first person mode ([`LockFirstPerson`](CameraMode.md)), the player's camera
is zoomed all the way in. Unless there is a visible GUI present with the
[`Class.GuiButton.Modal`](../classes/GuiButton.md) property set to `true`, moving the mouse, tap-dragging
on mobile, or using the secondary thumbstick on a gamepad will rotate the
camera around the character.

## Items

- **Classic** (value 0) — Third person camera which can be zoomed into first person.
- **LockFirstPerson** (value 1) — Exclusively first person camera.
