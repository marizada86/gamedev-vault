---
title: "VRSessionState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VRSessionState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VRSessionState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VRSessionState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2e8e3ac625c9ebf9a2f981d583424cae8b0644968efbcd5a2ad9f800f2df22e7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRSessionState

The lifecycle state of the active VR session, as reported by the
`VRSessionState` property of [`Class.VRService`](../classes/VRService.md).

- **Kind:** enum

## Description

Represents the current state of the VR session managed by [`Class.VRService`](../classes/VRService.md).
The engine updates `VRSessionState` each frame from the active session.

## Items

- **Undefined** (value 0) — The VR session state is unknown or has not yet been established; the default value of `VRSessionState`.
- **Idle** (value 1) — The VR headset is connected and ready but is not yet presenting frames to the user.
- **Visible** (value 2) — The VR session is rendering frames visible to the user but does not yet have XR input focus; haptic feedback is available.
- **Focused** (value 3) — The VR session has full XR input focus and is rendering visible frames; haptic feedback is available.
- **Stopping** (value 4) — The VR session is in the process of stopping and will transition to an inactive state.
