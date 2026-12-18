---
title: "TeleportState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TeleportState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TeleportState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TeleportState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6a87bcf99c327bc4bd0d8e597fb9c4b83ae32e17942dcd5a9822ebea76e4a0b2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportState

Determines the current teleportation state of a player.

- **Kind:** enum

## Description

Represents each stage of a player teleport as reported by the
[`Class.Player.OnTeleport`](../classes/Player.md) event. Scripts connect to [`Class.Player.OnTeleport`](../classes/Player.md)
to observe state changes throughout the teleport lifecycle and react
accordingly — for example, showing a loading screen when `InProgress` fires or
displaying an error when `Failed` fires.

## Items

- **RequestedFromServer** (value 0) — The server has requested that the client teleport.
- **Started** (value 1) — The client has started attempting to teleport.
- **WaitingForServer** (value 2) — The client is waiting for the server to respond to the teleport request.
- **Failed** (value 3) — The teleport failed.
- **InProgress** (value 4) — The teleport is currently in progress. The player usually disconnects and teleports to the destination after this.
