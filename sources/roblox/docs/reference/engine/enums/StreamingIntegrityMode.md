---
title: "StreamingIntegrityMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StreamingIntegrityMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StreamingIntegrityMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StreamingIntegrityMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 65d70551688b671eafddae0b7f6d59694132a93aa28a0337bac09c2a1afc8276
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StreamingIntegrityMode

Determines how a user's client should handle not having enough content
streamed in.

- **Kind:** enum

## Description

This enum is used to control [`Class.Workspace.StreamingIntegrityMode`](../classes/Workspace.md)
behavior. For all modes, the replication focus defaults to be the local
character model unless explicitly set via [`Class.Player.ReplicationFocus`](../classes/Player.md).

Note that `MinimumRadiusPause` and `PauseOutsideLoadedArea` both set the
[`Class.Player.GameplayPaused`](../classes/Player.md) property when their respective pause logic is
triggered, and a default message is displayed on the client.

## Items

- **Default** (value 0) — Default behavior (subject to change).
- **Disabled** (value 1) — Simulation of the replication focus is never paused, regardless of the amount of content streamed in on the client.
- **MinimumRadiusPause** (value 2) — All client-side simulation is paused when content is not streamed in up to the minimum radius.
- **PauseOutsideLoadedArea** (value 3) — Simulation of the replication focus is paused when any part of its bounding box is not in a streamed-in area.
