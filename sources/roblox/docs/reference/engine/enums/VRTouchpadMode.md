---
title: "VRTouchpadMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VRTouchpadMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VRTouchpadMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VRTouchpadMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc1cb8a7a937c6f1dd3deeff077d5d4ed01dc07ce140369dd7e677aa5228cbda
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRTouchpadMode

Used to identify the behavior of a specified VR touchpad.

- **Kind:** enum

## Description

Used to identify the behavior of a specified VR touchpad.

## Items

- **Touch** (value 0) — The touchpad is treated as ButtonB if it is the left touchpad, or ButtonA if it is the right touchpad.
- **VirtualThumbstick** (value 1) — The touchpad will function as a gamepad joystick.
- **ABXY** (value 2) — The touchpad will function as a means of inputting the standard ABXY gamepad input, dividing it up into 4 diagonal pie slices.
