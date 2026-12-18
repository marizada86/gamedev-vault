---
title: "DevComputerCameraMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DevComputerCameraMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DevComputerCameraMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DevComputerCameraMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5caff3148b1823d647014ef8f61ffa57d6c016b79b03dbd1a932ab1fde3da69e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DevComputerCameraMovementMode

Overwrites the player's camera movement mode setting on a computer.

- **Kind:** enum

## Description

Overwrites the player's camera movement mode setting on a computer.

## Items

- **UserChoice** (value 0) — The camera will move based on the player's settings.
- **Classic** (value 1) — Camera tracks the player but will not automatically rotate if the player walks left or right.
- **Follow** (value 2) — Camera tracks the player and automatically rotates if the player walks left or right.
- **Orbital** (value 3) — The camera has a fixed Y position, but can be rotated around the player.
- **CameraToggle** (value 4) — The camera toggles between locked and free rotation with the right mouse button.
