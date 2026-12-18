---
title: "LocationType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/LocationType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/LocationType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/LocationType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 308f4c5ce882ad07c316a14e9cfa236334b789b295fe63fa3d0d25b3a8e73df8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LocationType

Specifies how `HeatmapService` determines a player's representative world
position for heatmap data collection.

- **Kind:** enum

## Description

Controls which point in 3D space is sampled as a player's location when
`HeatmapService` records positional heatmap events. The value is stored per
[`Class.Player`](../classes/Player.md) and defaults to [`Enum.LocationType.Character`](LocationType.md). See the items
below for each sampling mode.

## Items

- **Character** (value 0) — Use the player's character model world position as the heatmap location (default).
- **Camera** (value 1) — Use the current workspace camera's world position as the player's heatmap location.
- **ObjectPosition** (value 2) — Use the world position of a configured target object as the player's heatmap location.
