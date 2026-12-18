---
title: "TeleportMethod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TeleportMethod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TeleportMethod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TeleportMethod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e0976db971eab7d0cd1f37202d647447104b8b56727595116e862a118397791b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportMethod

Identifies which [`Class.TeleportService`](../classes/TeleportService.md) API method initiated a teleport.

- **Kind:** enum

## Description

`TeleportMethod` identifies the [`Class.TeleportService`](../classes/TeleportService.md) call that initiated a
given teleport. Each enum item corresponds to a specific public
[`Class.TeleportService`](../classes/TeleportService.md) method.

## Items

- **TeleportToSpawnByName** (value 0) — Teleport was initiated by [`Class.TeleportService:TeleportToSpawnByName()`](../classes/TeleportService.md), which sends a player to a named [`Class.SpawnLocation`](../classes/SpawnLocation.md) in a place.
- **TeleportToPlaceInstance** (value 1) — Teleport was initiated by [`Class.TeleportService:TeleportToPlaceInstance()`](../classes/TeleportService.md), which sends a player to a specific running server instance identified by its `instanceId`.
- **TeleportToPrivateServer** (value 2) — Teleport was initiated by [`Class.TeleportService:TeleportToPrivateServer()`](../classes/TeleportService.md), a deprecated method that sends players to a reserved server using a legacy access code.
- **TeleportPartyAsync** (value 3) — Teleport was initiated by [`Class.TeleportService:TeleportPartyAsync()`](../classes/TeleportService.md), which sends a group of players to a place together.
- **TeleportToVIPServer** (value 4) — Teleport was initiated to a VIP (creator-owned private) server; the engine upgrades the method tag to this value when VIP server credentials are present at teleport time.
- **TeleportToInstanceBack** (value 5) — Teleport was initiated by back-navigation, returning a player to a specific prior place instance.
- **TeleportUnknown** (value 6) — Fallback value used when the teleport method cannot be determined.
