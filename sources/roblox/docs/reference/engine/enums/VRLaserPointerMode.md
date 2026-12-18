---
title: "VRLaserPointerMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VRLaserPointerMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VRLaserPointerMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VRLaserPointerMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 637a1247e67711423d69fc576267aee4cd426f2dedda0f0c3675837a60a78452
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRLaserPointerMode

Specifies the display mode of the VR laser pointer used to interact with the
user interface.

- **Kind:** enum

## Description

Specifies the display mode of the laser pointer that a VR player uses to
interact with the user interface. This enum is the type of
[`Class.VRService.LaserPointer`](../classes/VRService.md), which defaults to
[`Pointer`](VRLaserPointerMode.md).

## Items

- **Disabled** (value 0) — The laser pointer is hidden and no pointer is rendered for any VR hand.
- **Pointer** (value 1) — A single laser pointer is shown for the primary VR hand; this is the default value of [`Class.VRService.LaserPointer`](../classes/VRService.md).
- **DualPointer** (value 2) — A laser pointer is shown for each VR hand simultaneously.
