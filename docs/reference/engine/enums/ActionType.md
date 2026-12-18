---
title: "ActionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ActionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ActionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ActionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 729a7c0d6437809701cbf65a0395230f6043017ac141de82b2a4161ba8cb6e80
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ActionType

Describes the outcome of a game action, such as winning, losing, or drawing.

- **Kind:** enum

## Description

Legacy enum historically used with the player-points and badge-award system to
classify game results. No current engine API property or method accepts or
returns this enum; it remains in the Luau reflection system for backward
compatibility.

## Items

- **Nothing** (value 0) — No specific game action occurred.
- **Pause** (value 1) — The game or round was paused.
- **Lose** (value 2) — The player lost the game or round.
- **Draw** (value 3) — The game or round ended in a draw with no winner.
- **Win** (value 4) — The player won the game or round.
