---
title: "PhysicalConstraintType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PhysicalConstraintType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PhysicalConstraintType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PhysicalConstraintType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 242c5eacab8c529cbaebfed63a016f2b95ea4f7d1dfce5b9baed1d50ec9f38d0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PhysicalConstraintType

Specifies the type of physical joint created when importing a rigged asset.

- **Kind:** enum

## Description

Controls which joint class connects bones in an imported rig skeleton.

## Items

- **AnimationConstraint** (value 0) — Import creates [`Class.AnimationConstraint`](../classes/AnimationConstraint.md) instances to connect the rig's bone joints.
- **Motor6D** (value 1) — Import creates [`Class.Motor6D`](../classes/Motor6D.md) instances to connect the rig's bone joints.
