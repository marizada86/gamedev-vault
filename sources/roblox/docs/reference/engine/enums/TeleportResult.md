---
title: "TeleportResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TeleportResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TeleportResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TeleportResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0d642fed19a411f73c60c0a27f83261ddb4f8891491a5f597f2fed92533c77cb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportResult

Describes the result of a teleport.

- **Kind:** enum

## Description

Describes the result of a teleport.

## Items

- **Success** (value 0) — The teleport was successful.
- **Failure** (value 1) — The teleport failed for an unknown reason.
- **GameNotFound** (value 2) — The game that this player attempted to teleport to could not be found.
- **GameEnded** (value 3) — The game that this player attempted to teleport to has ended.
- **GameFull** (value 4) — The game that this player attempted to teleport to is full.
- **Unauthorized** (value 5) — The player is not authorized to complete this teleport.
- **Flooded** (value 6) — Too many teleport requests have been made recently.
- **IsTeleporting** (value 7) — The player is currently being teleported.
