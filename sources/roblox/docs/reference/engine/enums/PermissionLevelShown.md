---
title: "PermissionLevelShown"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PermissionLevelShown.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PermissionLevelShown.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PermissionLevelShown
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 88b44d7a0eda04f48419963a4cf385174712ab7c70593fc16b4d6f6efddf4e38
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PermissionLevelShown

Used to set the highest permission level that APIs have to have in order to be
shown in the Object Browser.

- **Kind:** enum

## Description

Used to set the highest permission level that APIs have to have in order to be
shown in the Object Browser.

## Items

- **Game** (value 0) — Member must have no security permissions in order to be shown.
- **RobloxGame** (value 1) — Member must have security permissions less than or equal to **RobloxPlaceSecurity** to be shown.
- **RobloxScript** (value 2) — Member must have security permissions less than or equal to **RobloxScriptSecurity** to be shown.
- **Studio** (value 3) — Member must have security permissions less than or equal to **LocalUserSecurity** to be shown.
- **Roblox** (value 4) — Member is shown no matter what security it has.
