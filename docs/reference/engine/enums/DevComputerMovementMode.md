---
title: "DevComputerMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DevComputerMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DevComputerMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DevComputerMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5efeb8724964f8b7f25a31710beff5aabe96223dad81d13598dd41482bf09bc3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DevComputerMovementMode

Sets the movement mode of players who are playing on computers.

- **Kind:** enum

## Description

Sets the movement mode of players who are playing on computers.

## Items

- **UserChoice** (value 0) — Allows players to choose their desired control scheme from the in-experience menu. This is the default movement mode.
- **KeyboardMouse** (value 1) — The player's character will be controlled using the keyboard and mouse.
- **ClickToMove** (value 2) — Players can only move through the experience by clicking a target location. The player's character will automatically jump when reaching a surmountable obstacle/gap while moving to the click destination.
- **Scriptable** (value 3) — Disables all default controls and allows you to script your own control scheme.
