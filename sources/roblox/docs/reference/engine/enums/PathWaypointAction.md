---
title: "PathWaypointAction"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PathWaypointAction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PathWaypointAction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PathWaypointAction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ce90b0e438136813079edf2bf00e94ea5fcef68c7f2cbcc67eb0ab2e90612601
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PathWaypointAction

Describes the action to take when a [`Datatype.PathWaypoint`](../datatypes/PathWaypoint.md) is reached.

- **Kind:** enum

## Description

Describes the action to take when a [`Datatype.PathWaypoint`](../datatypes/PathWaypoint.md) is reached.

## Items

- **Walk** (value 0) — Walk action needed to reach the next waypoint.
- **Jump** (value 1) — Jump action needed to reach the next waypoint.
- **Custom** (value 2) — A developer-defined custom action is needed to traverse a [`Class.PathfindingLink`](../classes/PathfindingLink.md) to reach the next waypoint.
