---
title: "JoinSource"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/JoinSource.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/JoinSource.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/JoinSource
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 31addb788b7cfa590c87cf3f1976475d5b4748f21359e4f5d490cb0da39ff365
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# JoinSource

Identifies the context in which a player joined an experience via a deeplink.

- **Kind:** enum

## Description

Identifies the context in which a player joined an experience via a deeplink.
The value is available as the `JoinSource` key in the `GameJoinContext` table
returned by [`Class.Player:GetJoinData()`](../classes/Player.md). Experiences can inspect this value
on [`Class.Players.PlayerAdded`](../classes/Players.md) to customize the player's starting state
depending on how they arrived.

## Items

- **CreatedItemAttribution** (value 1) — The player joined by following an attribution link for an item created inside an experience.
