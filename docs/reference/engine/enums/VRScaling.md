---
title: "VRScaling"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VRScaling.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VRScaling.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VRScaling
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f47545ccff9d819613c5eefc433f23d6edd9e7f4d490ad660e3ad5d06146d77
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRScaling

Controls whether [`Class.VRService`](../classes/VRService.md) automatically adjusts the perceived scale
of the world in VR to match the player's avatar size.

- **Kind:** enum

## Description

`VRScaling` is used by the [`Class.VRService.AutomaticScaling`](../classes/VRService.md) property to
determine how the engine scales the player's view in VR. When set to
[`Enum.VRScaling.World`](VRScaling.md), the engine automatically adjusts
[`Class.Camera.HeadScale`](../classes/Camera.md) so that the scale of the world matches the player's
avatar height, preserving immersion when avatars differ in size. When set to
[`Enum.VRScaling.Off`](VRScaling.md), no automatic adjustment is made and you can set
[`Class.Camera.HeadScale`](../classes/Camera.md) manually to control the perceived world scale.

## Items

- **World** (value 0) — Adjusts [`Class.Camera.HeadScale`](../classes/Camera.md) so that the world in VR is seen from the avatar's perspective.
- **Off** (value 1) — Disables VR automatic scaling; set [`Class.Camera.HeadScale`](../classes/Camera.md) manually if needed.
