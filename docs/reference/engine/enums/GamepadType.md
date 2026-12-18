---
title: "GamepadType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GamepadType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GamepadType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GamepadType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15e08af73a472b220bf305b867d289ed38e5b42280d6f978a756a8db7fbdf5bf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GamepadType

Identifies the hardware type of a connected gamepad controller.

- **Kind:** enum

## Description

Identifies the hardware type of a connected gamepad (for example PlayStation
or Xbox). Detected when a gamepad connects. On console platforms the value is
fixed to the platform's native controller type; elsewhere it reflects the most
recently connected gamepad, defaulting to [`Enum.GamepadType.Unknown`](GamepadType.md) when none
has connected or the type cannot be determined.

Use [`Class.UserInputService:GetImageForKeyCode()`](../classes/UserInputService.md) to get an image
representation of a KeyCode for a given gamepad.

## Items

- **Unknown** (value 0) — A gamepad whose hardware type could not be determined, or no gamepad has connected yet.
- **PS4** (value 1) — A Sony PlayStation 4 DualShock controller.
- **PS5** (value 2) — A Sony PlayStation 5 DualSense controller.
- **XboxOne** (value 3) — A Microsoft Xbox One controller.
