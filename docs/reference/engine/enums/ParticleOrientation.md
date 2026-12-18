---
title: "ParticleOrientation"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleOrientation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleOrientation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleOrientation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7372c24467221b6bb96e0e8fceb3d13f701065efc622f8ef2da020b3b5ea4364
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleOrientation

Specifies how a particle's rendered geometry is oriented.

- **Kind:** enum

## Description

Controls the orientation mode used by [`Class.ParticleEmitter.Orientation`](../classes/ParticleEmitter.md).

## Items

- **FacingCamera** (value 0) — Orients particles as billboards that face the camera.
- **FacingCameraWorldUp** (value 1) — Orients particles toward the camera while keeping them upright on the world Y axis.
- **VelocityParallel** (value 2) — Orients particles parallel to their direction of movement.
- **VelocityPerpendicular** (value 3) — Orients particles perpendicular to their direction of movement.
