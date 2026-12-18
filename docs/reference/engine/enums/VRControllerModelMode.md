---
title: "VRControllerModelMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VRControllerModelMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VRControllerModelMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VRControllerModelMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: db0185a4b9400529180b4fce010a9f31142c19d1cdcee80ac8cbf1ee422ab5a0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRControllerModelMode

Controls whether and how the player's VR hand controller models are rendered
in an experience.

- **Kind:** enum

## Description

`VRControllerModelMode` is used by the [`Class.VRService.ControllerModels`](../classes/VRService.md)
property to determine how the 3D models representing a VR player's hand
controllers are displayed.

The default value of [`Class.VRService.ControllerModels`](../classes/VRService.md) is
[`Transparent`](VRControllerModelMode.md).

## Items

- **Disabled** (value 0) — The player's VR hand controller models are not rendered.
- **Transparent** (value 1) — The player's VR hand controller models are rendered with transparency.
