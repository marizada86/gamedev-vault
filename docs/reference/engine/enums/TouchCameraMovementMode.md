---
title: "TouchCameraMovementMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TouchCameraMovementMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TouchCameraMovementMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TouchCameraMovementMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b015ec387bb6dc9e44cd4e730b64a2188cbbe0a3e01c75e1e8fd3d6e7b4e713e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TouchCameraMovementMode

Changes the touch camera movement mode currently in-use by the client using a
TouchEnabled device.

- **Kind:** enum

## Description

Changes the touch camera movement mode currently in-use by the client using a
TouchEnabled device.

## Items

- **Default** (value 0) — Default mode used by Roblox core scripts.
- **Classic** (value 1) — Default mode used by Roblox core scripts.
- **Follow** (value 2) — Camera moves with the subject and rotates to keep the subject in the center.
- **Orbital** (value 3) — The camera locks at a certain angle. Once it's set, players can rotate the camera, but it will always maintain a consistent angle to the ground.
