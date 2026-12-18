---
title: "PlayerPlatformSpenderStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerPlatformSpenderStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerPlatformSpenderStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerPlatformSpenderStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 30786052d128a3037dcd5de629ebcb8549a95c14dc26ad77a61e173231101421
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerPlatformSpenderStatus

Describes a player's platform-wide spender status bucket.

- **Kind:** enum

## Description

The `PlayerPlatformSpenderStatus` enum describes a player's platform-wide
spender status bucket.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **Active** (value 1) — The player is an active platform spender.
- **OtherPayer** (value 2) — The player is not an active platform spender, including players who have never spent.
