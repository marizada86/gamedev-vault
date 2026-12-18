---
title: "TeleportAsyncResult"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TeleportAsyncResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TeleportAsyncResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TeleportAsyncResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5eef2c62f8809f5318ad825afc6818b092bfa6b2ab06eaff4693f4f0961de5b1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TeleportAsyncResult

The return structure of the `TeleportAsync` function call.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

This class is an instance that is returned by the `TeleportAsync` function
with information about the teleport.

## Properties

### TeleportAsyncResult.PrivateServerId

The private server ID of the destination server that the players are being
teleported to.

The private server ID of the destination server that the players are being
teleported to. This field is populated when the teleport targets a private
server, including:

- [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) — The supplied reserved server
  ID.
- [`Class.TeleportOptions.VipServerId`](TeleportOptions.md) — The supplied VIP server ID.
- [`Class.TeleportOptions.ReservedServerAccessCode`](TeleportOptions.md) (deprecated) — The
  destination's private server ID.
- [`Class.TeleportOptions.ShouldReserveServer`](TeleportOptions.md) (deprecated) — The newly
  allocated private server ID.

This value matches [`Class.DataModel.PrivateServerId`](DataModel.md) on the destination
server.

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Teleport

### TeleportAsyncResult.ReservedServerAccessCode

The access code of the reserved server that the players are being
teleported to. Populated only for legacy access-code teleports.

The access code of the reserved server that the players are being
teleported to. This field is populated only when the teleport was
initiated using a legacy [`Class.TeleportOptions.ReservedServerAccessCode`](TeleportOptions.md)
or [`Class.TeleportOptions.ShouldReserveServer`](TeleportOptions.md). It is not populated for
teleports that use [`Class.TeleportOptions.ReservedServerId`](TeleportOptions.md) or
[`Class.TeleportOptions.VipServerId`](TeleportOptions.md).

This allows developers using legacy access codes to perform subsequent
teleports to the same reserved server.

For more information on how to teleport players between servers, see
[Teleporting Between Places](../../../projects/teleport.md).

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Teleport
