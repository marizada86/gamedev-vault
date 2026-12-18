---
title: "ParticleFlipbookTextureCompatible"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleFlipbookTextureCompatible.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleFlipbookTextureCompatible.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleFlipbookTextureCompatible
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ace641c6cf434b615cf9dbb72505fcf596158597c2bb4f6de8d367d15f0d1580
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleFlipbookTextureCompatible

Indicates whether a [`Class.ParticleEmitter`](../classes/ParticleEmitter.md)'s flipbook texture dimensions are
compatible with the selected flipbook layout.

- **Kind:** enum

## Description

Describes runtime compatibility between a [`Class.ParticleEmitter`](../classes/ParticleEmitter.md)'s texture
and its [`FlipbookLayout`](../classes/ParticleEmitter.md). Flipbook
playback requires a 1024×1024 texture; if the texture does not meet this
requirement, the engine sets
[`Enum.ParticleFlipbookTextureCompatible.NotCompatible`](ParticleFlipbookTextureCompatible.md) and disables flipbook
playback. The value begins as [`Enum.ParticleFlipbookTextureCompatible.Unknown`](ParticleFlipbookTextureCompatible.md)
and transitions to [`Enum.ParticleFlipbookTextureCompatible.Compatible`](ParticleFlipbookTextureCompatible.md) or
[`Enum.ParticleFlipbookTextureCompatible.NotCompatible`](ParticleFlipbookTextureCompatible.md) once texture dimensions
are resolved. Set automatically by the engine; not writable from scripts.

## Items

- **NotCompatible** (value 0) — The [`Class.ParticleEmitter`](../classes/ParticleEmitter.md)'s flipbook texture dimensions are incompatible with the active flipbook layout (the texture must be 1024×1024); flipbook playback is suppressed.
- **Compatible** (value 1) — The [`Class.ParticleEmitter`](../classes/ParticleEmitter.md)'s flipbook texture dimensions are confirmed compatible with the active flipbook layout; flipbook playback proceeds normally.
- **Unknown** (value 2) — Compatibility has not yet been determined; this is the initial state before the engine resolves the flipbook texture dimensions.
