---
title: "WaterForce"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/WaterForce.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/WaterForce.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/WaterForce
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d50729f4f4885b13fa663a2354ff45a893ec62c6d1fd1150af1f9302620727f7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WaterForce

The WaterForce Enum is used to work with [`Class.Terrain`](../classes/Terrain.md) water cells.

- **Kind:** enum
- **Deprecated:** This item is deprecated. Do not use it for new work. Please see
[`Class.Terrain`](../classes/Terrain.md) for a list of current function, events, and properties.

## Description

The WaterForce Enum is used to work with [`Class.Terrain`](../classes/Terrain.md) water cells.

## Items

- **None** (value 0) — No flow force on a legacy voxel terrain water cell; the water is still.
- **Small** (value 1) — A low flow force level of a legacy voxel terrain water cell.
- **Medium** (value 2) — A moderate flow force level of a legacy voxel terrain water cell, between [`Enum.WaterForce.Small`](WaterForce.md) and [`Enum.WaterForce.Strong`](WaterForce.md).
- **Strong** (value 3) — A high flow force level of a legacy voxel terrain water cell, one step below [`Enum.WaterForce.Max`](WaterForce.md).
- **Max** (value 4) — The maximum flow force level of a legacy voxel terrain water cell.
