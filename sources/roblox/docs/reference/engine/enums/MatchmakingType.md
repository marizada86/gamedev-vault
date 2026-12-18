---
title: "MatchmakingType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MatchmakingType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MatchmakingType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MatchmakingType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 23a5b9b7dc8a3363e4b0e4fa199e9d00ab1111e6d1f65708717ad8646a518f53
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MatchmakingType

Used with [`Class.DataModel.MatchmakingType`](../classes/DataModel.md) to represent how players in the
server are handled by matchmaking.

- **Kind:** enum

## Description

This enum is used with [`Class.DataModel.MatchmakingType`](../classes/DataModel.md) to represent how
players in the server are handled by matchmaking.

## Items

- **Default** (value 1) — Includes desktop, mobile, cross-play enabled players, etc.
- **XboxOnly** (value 2) — Xbox players with cross-play disabled.
- **PlayStationOnly** (value 3) — PlayStation players with cross-play disabled.
