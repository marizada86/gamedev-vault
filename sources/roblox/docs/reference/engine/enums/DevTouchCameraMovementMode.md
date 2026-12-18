---
title: "DevTouchCameraMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DevTouchCameraMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DevTouchCameraMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DevTouchCameraMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 331bcfccfdaaa77a80d8831749e62837709b76c41d3e0a5385c42387af102cc1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DevTouchCameraMovementMode

Overwrites the camera mode if the player is on a touch device.

- **Kind:** enum

## Description

Overwrites the camera mode if the player is on a touch device.

## Items

- **UserChoice** (value 0) — The camera will move based on the player's settings.
- **Classic** (value 1) — Camera tracks the player but will not automatically rotate if the player walks left or right.
- **Follow** (value 2) — Camera tracks the player and automatically rotates if the player walks left or right.
- **Orbital** (value 3) — The camera has a fixed Y position, but can be rotated around the player.
