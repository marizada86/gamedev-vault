---
title: "ParticleEmitterShapeStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleEmitterShapeStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleEmitterShapeStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleEmitterShapeStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 85cde5d75dd7b300555a832bfd3aa422ed894efc29edbe7b354bbb9c477cef6c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleEmitterShapeStyle

Controls whether a [`Class.ParticleEmitter`](../classes/ParticleEmitter.md) emits particles from the surface or
the volume of its shape.

- **Kind:** enum

## Description

Controls whether a [`Class.ParticleEmitter`](../classes/ParticleEmitter.md) emits particles from the surface or
throughout the volume of the shape defined by [`Class.ParticleEmitter.Shape`](../classes/ParticleEmitter.md).
Used with the [`Class.ParticleEmitter.ShapeStyle`](../classes/ParticleEmitter.md) property, which defaults to
[`Enum.ParticleEmitterShapeStyle.Volume`](ParticleEmitterShapeStyle.md).

## Items

- **Volume** (value 0) — Particles emit from throughout the interior volume of the emitter shape.
- **Surface** (value 1) — Particles emit only from the outer surface of the emitter shape.
