---
title: "PathfindingUseImprovedSearch"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PathfindingUseImprovedSearch.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PathfindingUseImprovedSearch.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PathfindingUseImprovedSearch
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56dbfce367dfa6d9cb36bafaf0085b11095cef460753f9d792a45b22c918a2b5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PathfindingUseImprovedSearch

Controls whether [`Class.PathfindingService`](../classes/PathfindingService.md) uses an improved search algorithm.

- **Kind:** enum

## Description

Determines whether [`Class.PathfindingService`](../classes/PathfindingService.md) uses an improved pathfinding
search algorithm. This enum is used by
[`Class.Workspace.PathfindingUseImprovedSearch`](../classes/Workspace.md).

## Items

- **Default** (value 0) — Uses the engine-default pathfinding behavior.
- **Disabled** (value 1) — Uses the legacy pathfinding search algorithm.
- **Enabled** (value 2) — Uses the improved pathfinding search algorithm.
