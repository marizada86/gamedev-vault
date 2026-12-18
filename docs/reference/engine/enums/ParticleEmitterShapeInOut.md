---
title: "ParticleEmitterShapeInOut"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleEmitterShapeInOut.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleEmitterShapeInOut.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleEmitterShapeInOut
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5277781a24e3041e1eac28047561e9392bbaa6296135934345621a667401bc26
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleEmitterShapeInOut

Controls the direction particles travel when emitted from a shaped
[`Class.ParticleEmitter`](../classes/ParticleEmitter.md).

- **Kind:** enum

## Description

Controls whether particles emitted from a [`Class.ParticleEmitter`](../classes/ParticleEmitter.md) travel
outward from, inward toward, or in both directions relative to the emitter
shape surface. Used with the [`Class.ParticleEmitter.ShapeInOut`](../classes/ParticleEmitter.md) property,
which defaults to [`Enum.ParticleEmitterShapeInOut.Outward`](ParticleEmitterShapeInOut.md).

## Items

- **Outward** (value 0) — Particles emit directed outward away from the emitter shape surface.
- **Inward** (value 1) — Particles emit directed inward toward the center of the emitter shape.
- **InAndOut** (value 2) — Particles emit in both outward and inward directions from the emitter shape surface, chosen randomly per particle.
