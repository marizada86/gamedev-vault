---
title: "TeleportType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TeleportType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TeleportType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TeleportType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec3d962b4af5593642ebfdb55ff751855e9890e6fb82c7f292c92dc07ab68542
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportType

Determines the type of teleport destination for a [`Class.TeleportService`](../classes/TeleportService.md)
teleport call.

- **Kind:** enum

## Description

Determines the type of teleport destination for a [`Class.TeleportService`](../classes/TeleportService.md)
teleport call.

## Items

- **ToPlace** (value 0) — The teleport destination is a place (no specific instance).
- **ToInstance** (value 1) — The teleport destination is an instance of a place.
- **ToReservedServer** (value 2) — The destination of the teleport is a reserved server (a place instance that is reserved for a select group of players).
- **ToVIPServer** (value 3) — The teleport destination is a VIP (player-owned private) server instance.
- **ToInstanceBack** (value 4) — The teleport destination is a previously-visited place instance (back navigation).
