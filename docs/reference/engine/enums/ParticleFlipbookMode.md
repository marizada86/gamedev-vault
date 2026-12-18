---
title: "ParticleFlipbookMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ParticleFlipbookMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ParticleFlipbookMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ParticleFlipbookMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4bff0c0dd00b756ab855521f12be80ab313db8a4f243f2cbb0b8aad76390f2c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ParticleFlipbookMode

Determines the type of the flipbook animation.

- **Kind:** enum

## Description

Determines the type of the flipbook animation.

## Items

- **Loop** (value 0) — Continuously play through all frames, starting back at the first frame after playing the last.
- **OneShot** (value 1) — Play through the animation only once across the particle's lifetime. With this setting, the [`Class.ParticleEmitter.FlipbookFramerate`](../classes/ParticleEmitter.md) property doesn't apply; instead, the framerate is determined by the particle's [`Class.ParticleEmitter.Lifetime`](../classes/ParticleEmitter.md) divided evenly by the number of frames in the animation. **OneShot** animations are useful for clear non-repeating animations, such as an explosion that creates a puff of smoke and then fades out.
- **PingPong** (value 2) — Play from the first to the last frame, then in reverse from the last to the first, repeating throughout the [`Class.ParticleEmitter.Lifetime`](../classes/ParticleEmitter.md) of the particle.
- **Random** (value 3) — Play the frames in a random order, blending/crossfading from one frame to the next. This can be useful for organic particle textures at low framerates, such as stars slowly twinkling between subtly different shapes.
