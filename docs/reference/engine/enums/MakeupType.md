---
title: "MakeupType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MakeupType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MakeupType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MakeupType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 55401d139541e7b96fbd7916482b2c88e53a5b06b2f71fcce883e84d77e0a6fd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MakeupType

The category of makeup asset applied to an avatar through a
[`Class.MakeupDescription`](../classes/MakeupDescription.md).

- **Kind:** enum

## Description

`MakeupType` categorizes the region of the avatar face that a
[`Class.MakeupDescription`](../classes/MakeupDescription.md) targets. Each `MakeupDescription` child of a
[`Class.HumanoidDescription`](../classes/HumanoidDescription.md) carries a `MakeupType` that determines which
platform asset type is used when loading and compositing the makeup layer.
Multiple layers of the same type can be stacked; their compositing order is
controlled by [`Class.MakeupDescription.Order`](../classes/MakeupDescription.md). Makeup is only supported on R15
characters with [`Class.MeshPart`](../classes/MeshPart.md) heads.

## Items

- **Face** (value 0) — Makeup asset applied broadly across the face, such as blush or foundation; the default value of [`Class.MakeupDescription.MakeupType`](../classes/MakeupDescription.md).
- **Lip** (value 1) — Makeup asset targeting the lip area, such as lipstick or lip gloss.
- **Eye** (value 2) — Makeup asset targeting the eye region, such as eyeshadow or eyeliner.
