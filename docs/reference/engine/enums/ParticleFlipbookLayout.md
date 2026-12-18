---
title: "ParticleFlipbookLayout"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleFlipbookLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleFlipbookLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleFlipbookLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2063537e33b34f51b8d9778397654876865c89f777724138b5303748e0cc1e7b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleFlipbookLayout

Determines the layout of the flipbook texture.

- **Kind:** enum

## Description

Determines the layout of the flipbook texture.

## Items

- **None** (value 0) — Disable flipbook features and use the texture as a single static texture over the particle's lifetime.
- **Grid2x2** (value 1) — 2&times;2 frames for a 4-frame animation.
- **Grid4x4** (value 2) — 4&times;4 frames for a 16-frame animation.
- **Grid8x8** (value 3) — 8&times;8 frames for a 64-frame animation.
- **Custom** (value 4) — A custom grid size defined by [`FlipbookSizeX`](../classes/ParticleEmitter.md) and [`FlipbookSizeY`](../classes/ParticleEmitter.md).
