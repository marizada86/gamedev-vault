---
title: "FacialAnimationStreamingState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FacialAnimationStreamingState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FacialAnimationStreamingState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FacialAnimationStreamingState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 62d9c2909730bca07307168ae967663030f9cd961e3e39ae969853c4eb2a4736
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FacialAnimationStreamingState

A bitmask enum describing which facial animation streaming capabilities are
active for a user or service.

- **Kind:** enum

## Description

`FacialAnimationStreamingState` is a bitmask enum that represents which facial
animation streaming modalities are currently enabled. Values can be combined
via bitwise OR to represent multiple active states simultaneously. It covers
both per-user opt-in state and place- or server-level enablement.

## Items

- **None** (value 0) — Indicates that no facial animation streaming is active.
- **Audio** (value 1) — Indicates that audio-based facial animation streaming is enabled for the user.
- **Video** (value 2) — Indicates that video-based facial animation streaming is enabled for the user.
- **Place** (value 4) — Indicates that facial animation streaming is enabled at the place level.
- **Server** (value 8) — Indicates that facial animation streaming is enabled at the server level.
