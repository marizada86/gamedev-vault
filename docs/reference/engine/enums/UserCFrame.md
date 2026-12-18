---
title: "UserCFrame"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UserCFrame.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UserCFrame.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UserCFrame
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 82c5faf3e90b34fabf69cad18314eb7e915622425033b6afe49ae33d314e681d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserCFrame

Determines what body part is being tracked by a VR device, and what its
[`Datatype.CFrame`](../datatypes/CFrame.md) actually is.

- **Kind:** enum

## Description

Determines what body part is being tracked by a VR device, and what its
[`Datatype.CFrame`](../datatypes/CFrame.md) actually is.

## Items

- **Head** (value 0) — The `CFrame` of the user's head.
- **LeftHand** (value 1) — The `CFrame` of the user's left hand.
- **RightHand** (value 2) — The `CFrame` of the user's right hand.
- **Floor** (value 3) — The `CFrame` of the center of the floor.
