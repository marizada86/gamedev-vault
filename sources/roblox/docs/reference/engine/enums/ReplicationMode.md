---
title: "ReplicationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ReplicationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ReplicationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ReplicationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fad207fdf811c9a62deb3d872db183e863568860e0e5b71752d5640a846d4a44
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReplicationMode

Used by [`Class.Workspace.ReplicationFrequency`](../classes/Workspace.md) and
[`Class.Workspace.ReplicationThroughput`](../classes/Workspace.md).

- **Kind:** enum

## Description

Sets the level used by [`Class.Workspace.ReplicationFrequency`](../classes/Workspace.md) to control the
server's replication send rate, and by [`Class.Workspace.ReplicationThroughput`](../classes/Workspace.md)
to control the server's per-player replication bandwidth budget. Both
properties only apply when [`Class.Workspace.NextGenerationReplication`](../classes/Workspace.md) is
enabled, and the server reads them once when it starts.

## Items

- **Automatic** (value 0) — Lets the engine choose the replication rate or bandwidth automatically.
- **Low** (value 1) — The lowest of the three fixed replication levels.
- **Medium** (value 2) — The middle of the three fixed replication levels.
- **High** (value 3) — The highest of the three fixed replication levels.
