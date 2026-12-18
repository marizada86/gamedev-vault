---
title: "VRComfortSetting"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/VRComfortSetting.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/VRComfortSetting.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/VRComfortSetting
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5d40a750a2a06b57a8abf36b7fdab4eb8c285c5b01e02c20805fe74057031fcf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VRComfortSetting

Named presets for VR comfort assists such as vignette, smooth rotation, and
third-person follow camera.

- **Kind:** enum

## Description

Named presets for VR comfort assists. `Comfort`, `Normal`, and `Expert` are
fixed combinations of vignette, smooth rotation, and third-person follow
camera. `Custom` is not a fixed combination: it lets those assists be
configured independently. The [`Class.UserGameSettings`](../classes/UserGameSettings.md) property that stores
this value is RobloxScript-secured and hidden from the Properties window.

## Items

- **Comfort** (value 0) — Most restrictive comfort preset: enables vignette, disables smooth rotation, and disables the third-person follow camera.
- **Normal** (value 1) — Default balanced preset: enables vignette and third-person follow camera while keeping smooth rotation disabled.
- **Expert** (value 2) — Least restrictive comfort preset: disables vignette and enables both smooth rotation and the third-person follow camera.
- **Custom** (value 3) — Lets vignette, smooth rotation, and third-person follow camera be configured independently rather than as a fixed preset.
