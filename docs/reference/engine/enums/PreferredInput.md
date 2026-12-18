---
title: "PreferredInput"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PreferredInput.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PreferredInput.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PreferredInput
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a996eceaa89772bf3219f7d203c0274e7e6e553b0d2cd2a3de1fdd2fede6d1f7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PreferredInput

This enum is used with [`Class.UserInputService.PreferredInput`](../classes/UserInputService.md) to indicate the
primary input type a player is likely using.

- **Kind:** enum

## Description

This enum is used with [`Class.UserInputService.PreferredInput`](../classes/UserInputService.md) to indicate the
primary input type a player is likely using.

## Items

- **KeyboardAndMouse** (value 0) — The player has connected or most recently interacted with a keyboard or mouse.
- **Gamepad** (value 1) — The player has connected or most recently interacted with a gamepad.
- **Touch** (value 2) — The player's device has touch capability and no other input method is available or was recently interacted with.
- **MicroGamepad** (value 3) — The player has connected or most recently interacted with a gamepad without a thumbstick (for example, a TV remote or another limited-input gamepad), and no standard gamepad is currently connected.
