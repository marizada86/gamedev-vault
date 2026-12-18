---
title: "GameAvatarType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GameAvatarType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GameAvatarType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GameAvatarType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 89e4d12dc6db7823c5c34ae4994b0bd4afd2ffb14e0a5f06e504b7a5cbdea714
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GameAvatarType

Value indicating which type of avatar an experience uses.

- **Kind:** enum

## Description

The value of this Enum indicates which type of avatar an experience uses. Some
experiences may specify explicitly R6/R15, while some will allow the player's
choice of avatar to be used.

## Items

- **R6** (value 0) — The R6 character rig.
- **R15** (value 1) — The R15 character rig.
- **PlayerChoice** (value 2) — The rig (either R6 or [R15](../../../avatar/character-bodies/specifications.md#rigging) determined by a player's character settings set on the website in the 'Edit Avatar' page.
