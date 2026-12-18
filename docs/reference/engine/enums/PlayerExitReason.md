---
title: "PlayerExitReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PlayerExitReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PlayerExitReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PlayerExitReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5fac38808cf2cd5972ccad1d3fad2cbcd782f52d472455b07c64b0cbe22f14b0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlayerExitReason

An enum that specifies the reason for **Players.PlayerRemoving** signal.

- **Kind:** enum

## Description

Second argument in [`Class.Players.PlayerRemoving`](../classes/Players.md). Helps identify whether a
kick was caused by the Roblox platform or the Creator.

## Items

- **Unknown** (value 0) — Catch-all for all other disconnect reasons.
- **PlatformKick** (value 1) — User was kicked by Roblox systems, such as being blocked while in a Private Server.
- **CreatorKick** (value 2) — Creator called **Player:Kick()**
