---
title: "PlayerCharacterDestroyBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerCharacterDestroyBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerCharacterDestroyBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerCharacterDestroyBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 08578ae731b92cae26a59c7497cf527956f11508de5de3b98d468d836d797f50
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerCharacterDestroyBehavior

Controls destruction behavior when a player character is removed.

- **Kind:** enum

## Description

Controls whether the engine automatically calls `Destroy()` on a player's old
character when it is replaced and on the `Player` object when the player
leaves. This enum is used by [`Class.Workspace.PlayerCharacterDestroyBehavior`](../classes/Workspace.md).

## Items

- **Default** (value 0) — Uses the engine-default behavior.
- **Disabled** (value 1) — Automatic `Destroy()` calls on character replacement and player removal are disabled.
- **Enabled** (value 2) — The engine automatically calls `Destroy()` on old characters when they are replaced (for example, on respawn) and on `Player` objects when players leave.
