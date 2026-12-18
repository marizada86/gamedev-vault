---
title: "ComputerCameraMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ComputerCameraMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ComputerCameraMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ComputerCameraMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 01413742d990bddb944b37fd560e850736d17c4329f48e1a182bdacf47ee1ac0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ComputerCameraMovementMode

The camera movement mode currently in-use by the client.

- **Kind:** enum

## Description

The camera movement mode currently in-use by the client.

## Items

- **Default** (value 0) — The default camera movement mode is classic.
- **Classic** (value 1) — Camera tracks the player but will not automatically rotate if the player walks left or right.
- **Follow** (value 2) — Camera tracks the player and automatically rotates if the player walks left or right.
- **Orbital** (value 3) — The camera has a fixed Y position, but can be rotated around the player.
- **CameraToggle** (value 4) — The camera toggles between locked and free rotation with the right mouse button.
