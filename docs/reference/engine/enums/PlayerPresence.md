---
title: "PlayerPresence"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerPresence.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerPresence.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerPresence
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 34d139e29d8975d1efd5f5b8b91a26097953084dbb47c28b11134dda43fe3e29
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerPresence

Indicates whether a player's device has finished loading the experience.

- **Kind:** enum

## Description

Used by [`Class.Player.Presence`](../classes/Player.md). A player starts as
[`Enum.PlayerPresence.Loading`](PlayerPresence.md) when they join and becomes
[`Enum.PlayerPresence.Connected`](PlayerPresence.md) once their device has finished loading the
experience.

## Items

- **Loading** (value 0) — The player has joined the server, but their device is still loading the experience or is showing something in front of it, such as a pre-roll ad.
- **Connected** (value 1) — The player's device has finished loading the experience and is showing it.
