---
title: "DevTouchMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DevTouchMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DevTouchMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DevTouchMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: accd23a71be4110d3309595654442b2cc8450f32ebdd5bc6eb70d77db634e39d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DevTouchMovementMode

Overrides the movement mode of players who are playing on touch-enabled
devices.

- **Kind:** enum

## Description

Overrides the movement mode of players who are playing on touch-enabled
devices.

## Items

### UserChoice

Allows players to choose their desired control scheme from the
in-experience menu. This is the default movement mode.

- **Value:** 0

### Thumbstick

- **Value:** 1
- **Deprecated:** Use `DynamicThumbstick` instead.

### DPad

- **Value:** 2
- **Deprecated:** Use `DynamicThumbstick` instead.

### Thumbpad

- **Value:** 3
- **Deprecated:** Use `DynamicThumbstick` instead.

### ClickToMove

The player's character will attempt to move to a location in the world
when the player taps a location.

- **Value:** 4

### Scriptable

The player's character will not respond to default controls; any character
movement must be defined in custom scripts.

- **Value:** 5

### DynamicThumbstick

The player's character is controlled with a virtual thumbstick that
appears when they touch the lower portion of the screen. Jumping is
controlled with a separate button.

- **Value:** 6
