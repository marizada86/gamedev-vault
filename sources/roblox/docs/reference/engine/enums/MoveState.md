---
title: "MoveState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MoveState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MoveState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MoveState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22e6aeba44344c9b1d1a371d8b3bc24063de30964c02c08f966bf85f8dab1bf2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MoveState

Represents the state of a [`Class.SkateboardPlatform`](../classes/SkateboardPlatform.md).

- **Kind:** enum

## Description

Represents the state of a [`Class.SkateboardPlatform`](../classes/SkateboardPlatform.md).

## Items

- **Stopped** (value 0) — Skateboard is stopped (not moving).
- **Coasting** (value 1) — Skateboard is coasting (not actively speeding up / being pushed).
- **Pushing** (value 2) — Skateboard is being pushed (speeding up).
- **Stopping** (value 3) — Skateboard is stopping, but still moving.
- **AirFree** (value 4) — Skateboard is in the air.
