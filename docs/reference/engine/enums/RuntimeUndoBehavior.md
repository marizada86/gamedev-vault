---
title: "RuntimeUndoBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RuntimeUndoBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RuntimeUndoBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RuntimeUndoBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b3fff376f2c7d932932ce136529d59f6777ae7936bd54402117bf6551b95b3f0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RuntimeUndoBehavior

Controls how [`Class.ChangeHistoryService`](../classes/ChangeHistoryService.md) records and handles undo history
during a Studio playtest session.

- **Kind:** enum

## Description

`RuntimeUndoBehavior` is the type of the
`ChangeHistoryService.RuntimeUndoBehavior` property and determines what Studio
does when a waypoint is requested (via
[`Class.ChangeHistoryService:SetWaypoint()`](../classes/ChangeHistoryService.md) or the recording API) while the
game is in the run state (i.e., during a playtest). The three values offer
different trade-offs between undo granularity and physics-change handling.

The default behavior is [`Enum.RuntimeUndoBehavior.Aggregate`](RuntimeUndoBehavior.md): waypoints are
suppressed during the run, all runtime edits accumulate into a single
waypoint, and they are all reverted at once when the playtest stops or resets.

## Items

- **Aggregate** (value 0) — Rejects waypoint requests during a run session; all runtime changes accumulate into a single waypoint that is reverted together when the session stops or resets.
- **Snapshot** (value 1) — Accepts waypoint requests during a run session and captures a snapshot of each instance's position and velocity at every waypoint boundary so that physics state can be fully restored on undo.
- **Hybrid** (value 2) — Accepts waypoint requests during a run session but excludes unsolicited physics changes (position and velocity drift from simulation) from the recorded history.
