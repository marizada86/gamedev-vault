---
title: "CameraType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CameraType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CameraType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CameraType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c6479b6815704be3dca1307c32ff6c07e9368596e384aa00109c30ea164dbc8e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CameraType

Describes the camera behavior mode if using the default PlayerScripts.

- **Kind:** enum

## Description

The CameraType Enum is used in [`Class.Camera.CameraType`](../classes/Camera.md) to set the behavior
of the Camera object.

Attach, Watch, Track, and Follow all require a valid
[`Class.Camera.CameraSubject`](../classes/Camera.md) to work properly.

## Items

- **Fixed** (value 0) — Camera is stationary.
- **Attach** (value 1) — Camera moves with the subject at a fixed offset and will rotate as the subject rotates.
- **Watch** (value 2) — Camera is stationary but will rotate to keep the subject in the center of the screen.
- **Track** (value 3) — Camera moves with the subject but does not rotate automatically.
- **Follow** (value 4) — Camera moves with the subject and rotates to keep the subject in the center.
- **Custom** (value 5) — Default mode used by Roblox core scripts.
- **Scriptable** (value 6) — No default behavior. Used when developers need to script custom behavior.
- **Orbital** (value 7) — The camera has a fixed Y position, but can be rotated around the player.
