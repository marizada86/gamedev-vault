---
title: "ComputerMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ComputerMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ComputerMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ComputerMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4e31da3b4ca2aba0cb005e033ed5bcf2cc6a1896ec706daa1d62b888ae6e1957
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ComputerMovementMode

The computer movement type in-use by the client.

- **Kind:** enum

## Description

Describes the movement control scheme currently active for the local player on
a computer. This value is read from
[`Class.UserGameSettings.ComputerMovementMode`](../classes/UserGameSettings.md) and reflects the scheme in use
at runtime, whether chosen by the player or enforced by the developer via
[`Class.StarterPlayer.DevComputerMovementMode`](../classes/StarterPlayer.md).

## Items

- **Default** (value 0) — The movement mode has not been explicitly set and behaves identically to `KeyboardMouse`.
- **KeyboardMouse** (value 1) — The player moves their character using keyboard keys and steers the camera with the mouse.
- **ClickToMove** (value 2) — The player moves their character by clicking a destination in the game world; the character automatically navigates there and jumps over surmountable obstacles.
