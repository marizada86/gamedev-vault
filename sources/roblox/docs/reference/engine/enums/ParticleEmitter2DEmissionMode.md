---
title: "ParticleEmitter2DEmissionMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleEmitter2DEmissionMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleEmitter2DEmissionMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleEmitter2DEmissionMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e44c529db956905264424df37c8a9af556ff19168eaa30b934baf0af4d0b669
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleEmitter2DEmissionMode

Determines the region of a [`Class.ParticleEmitter2D`](../classes/ParticleEmitter2D.md) object's parent
[`Class.GuiObject`](../classes/GuiObject.md) that particles emit from.

- **Kind:** enum

## Description

The `ParticleEmitter2DEmissionMode` enum determines the region of a
[`Class.ParticleEmitter2D`](../classes/ParticleEmitter2D.md) object's parent [`Class.GuiObject`](../classes/GuiObject.md) that particles
emit from, set through [`EmissionMode`](../classes/ParticleEmitter2D.md).

## Items

- **Point** (value 0) — Particles emit from a single point at the center of the parent [`Class.GuiObject`](../classes/GuiObject.md), or from an ellipse around it if [`EmissionSpread`](../classes/ParticleEmitter2D.md) is increased.
- **BoundingBox** (value 1) — Particles emit from anywhere within the bounds of the parent [`Class.GuiObject`](../classes/GuiObject.md).
