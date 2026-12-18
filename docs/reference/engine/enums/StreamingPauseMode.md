---
title: "StreamingPauseMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StreamingPauseMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StreamingPauseMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StreamingPauseMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3c9795c5e95114e3ae926538d0ae54e06ca4982946487e60fd945858426cff7b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StreamingPauseMode

Determines how a client should handle not having enough content streamed in to
continue playing properly.

- **Kind:** enum
- **Deprecated:** Please use [`Class.Workspace.StreamingIntegrityMode`](../classes/Workspace.md) instead.

## Description

This enum is used to control [`Class.Workspace.StreamingPauseMode`](../classes/Workspace.md) behavior.
The `Disabled` mode indicates that gameplay continues unchanged even if player
does not have the minimum streaming radius available. In `ClientPhysicsPause`
mode, client-side physics is paused when the player doesn't have the minimum
radius present and resumed when the minimum radius is available.

## Items

### Default

Default behavior (subject to change).

- **Value:** 0
- **Tags:** Deprecated

### Disabled

No change to gameplay due to streaming region availability.

- **Value:** 1
- **Tags:** Deprecated

### ClientPhysicsPause

Client owned physics is paused.

- **Value:** 2
- **Tags:** Deprecated
