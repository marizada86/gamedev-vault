---
title: "ControlMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ControlMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ControlMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ControlMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 43ca99769ff0cca508c61bc844f395587b0d264f15522cbdaeca4f0772eeb44c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ControlMode

The ControlMode Enum sets how the player is controlled.

- **Kind:** enum

## Description

The ControlMode Enum sets how the player is controlled.

Note that shift-lock related APIs are in the process of being deprecated, so
it's recommended to use [`Class.UserInputService.MouseBehavior`](../classes/UserInputService.md) instead to lock
the mouse.

## Items

- **Classic** (value 0) — Allows the camera to be moved by clicking and dragging with the right mouse button.
- **MouseLockSwitch** (value 1) — Similar to classic, but allows the player to toggle mouse locking, causing the camera to rotate as the player moves the mouse (without holding down a button).
