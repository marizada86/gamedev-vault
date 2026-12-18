---
title: "PlayerPlatformActivationStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerPlatformActivationStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerPlatformActivationStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerPlatformActivationStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 897d1de29c29dcb0565cc58d49c5af247b5b46669be646d0ab80789aec822be4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerPlatformActivationStatus

Describes whether a player is new, active, lapsed, or reactivated on Roblox.

- **Kind:** enum

## Description

The `PlayerPlatformActivationStatus` enum describes a player's platform-wide
activity status on Roblox, based on the last 60 days.

## Items

- **Unknown** (value 0) — Segment data is unavailable.
- **New** (value 1) — The player signed up for Roblox within the last 60 days.
- **Active** (value 2) — The player played on Roblox in the last 60 days and is not `New` or `Reactivated`.
- **Lapsed** (value 3) — The player has not played on Roblox in the last 60 days.
- **Reactivated** (value 4) — The player returned to Roblox within the last 60 days after being `Lapsed`.
