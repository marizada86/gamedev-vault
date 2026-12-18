---
title: "TrackerLodFlagMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TrackerLodFlagMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TrackerLodFlagMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TrackerLodFlagMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0dde98e15272d917af422a1f91f82f2e179bc4b2df915dc9f72a5022f95512df
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TrackerLodFlagMode

Controls whether a real-time face-tracker feature (audio or video) is forced
on, forced off, or left to the automatic LOD system.

- **Kind:** enum

## Description

Type of the `AudioMode` and `VideoMode` properties on `TrackerLodController`.
Each defaults to [`Enum.TrackerLodFlagMode.Auto`](TrackerLodFlagMode.md). Lets a script force a tracker
pipeline (audio-based or video-based facial animation) on or off, or leave the
decision to the automatic LOD system.

## Items

- **ForceFalse** (value 0) — Forces the associated tracker feature disabled, regardless of the current LOD state.
- **ForceTrue** (value 1) — Forces the associated tracker feature enabled, regardless of the current LOD state.
- **Auto** (value 2) — Defers the enabled/disabled decision to the automatic LOD system.
