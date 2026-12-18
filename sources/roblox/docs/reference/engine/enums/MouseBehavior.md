---
title: "MouseBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MouseBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MouseBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MouseBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 386253cbc89fa2f1622e73ae1e88d2cf2a41c3869c19ee3a43d8e0c1c106f471
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MouseBehavior

Sets the user's mouse behavior.

- **Kind:** enum

## Description

Used with the [`Class.UserInputService.MouseBehavior`](../classes/UserInputService.md) property of
[`Class.UserInputService`](../classes/UserInputService.md) to set how the user's mouse behaves.

## Items

- **Default** (value 0) — The mouse moves freely around the user's screen.
- **LockCenter** (value 1) — The mouse is locked and cannot move from the center of the user's screen.
- **LockCurrentPosition** (value 2) — The mouse is locked and cannot move from its current position on the user's screen at the time of locking.
