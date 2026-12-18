---
title: "CloseReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CloseReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CloseReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CloseReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df3e3664a3330e31dc14db78d64dc3c168a4975ca97dad43ff529e6d2897ff09
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CloseReason

Specifies the reason for the experience server shutdown.

- **Kind:** enum

## Description

Specifies the reason for the experience server shutdown. This enum value is
the first parameter passed to functions bound by
[`BindToClose()`](../classes/DataModel.md).

The **DeveloperShutdown** value must always be passed to functions bound by
[`BindToClose()`](../classes/DataModel.md) when they're called in Studio.

## Items

- **Unknown** (value 0) — The server shut down for an unknown reason.
- **RobloxMaintenance** (value 1) — The server shut down for maintenance.
- **DeveloperShutdown** (value 2) — The experience developer has shut down the server, or functions bound by [`BindToClose()`](../classes/DataModel.md) have been called inside Studio.
- **DeveloperUpdate** (value 3) — The experience developer has migrated the server to a new place version.
- **ServerEmpty** (value 4) — The last player has left and the experience is empty.
- **OutOfMemory** (value 5) — The experience has hit the memory limit for the game server.
- **Moderation** (value 6) — The server was shut down because the experience or place was taken down for moderation.
