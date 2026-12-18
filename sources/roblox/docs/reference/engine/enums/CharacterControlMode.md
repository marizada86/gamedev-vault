---
title: "CharacterControlMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CharacterControlMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CharacterControlMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CharacterControlMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 307cb710b64044841bf409fdbd2eec593795750bf1de47f3eac345237af5df62
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CharacterControlMode

Specifies which character controller implementation an experience uses.

- **Kind:** enum

## Description

Controls the character controller selected by
[`Class.StarterPlayer.LuaCharacterController`](../classes/StarterPlayer.md).

## Items

- **Default** (value 0) — Uses Roblox's default character controller selection.
- **Legacy** (value 1) — Uses the legacy character controller.
- **NoCharacterController** (value 2) — Does not load a character controller.
- **LuaCharacterController** (value 3) — Uses the Luau character controller.
