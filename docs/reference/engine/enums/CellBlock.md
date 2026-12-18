---
title: "CellBlock"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CellBlock.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CellBlock.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CellBlock
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1e16c8d56f206ffd85cc1fa1dbf417db61649395dcebddf3662ac8d023b76949
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CellBlock

Deprecated enum specifying the geometric block shape of a legacy voxel terrain
cell, used with the removed [`Class.Terrain:SetCell()`](../classes/Terrain.md) method.

- **Kind:** enum
- **Deprecated:** This enum is deprecated. It used to work with [`Class.Terrain:SetCell()`](../classes/Terrain.md) - a
function that is no longer supported by the [`Class.Terrain`](../classes/Terrain.md) engine.

## Description

Specifies the geometric shape of a legacy voxel terrain cell, used with the
deprecated [`Class.Terrain:SetCell()`](../classes/Terrain.md) and [`Class.Terrain:SetCells()`](../classes/Terrain.md) methods.
Each value corresponds to one of the five reflected block shapes in the old
voxel terrain system. This enum and the methods that consume it are
deprecated; use smooth terrain APIs instead.

## Items

- **Solid** (value 0) — A legacy voxel cell that is completely filled, occupying the full cell volume.
- **VerticalWedge** (value 1) — A legacy voxel cell shaped as a vertical wedge, occupying half of a full cell's volume.
- **CornerWedge** (value 2) — A legacy voxel cell shaped as a corner wedge, occupying approximately one-third of a full cell's volume.
- **InverseCornerWedge** (value 3) — A legacy voxel cell shaped as an inverse corner wedge, occupying approximately two-thirds of a full cell's volume.
- **HorizontalWedge** (value 4) — A legacy voxel cell shaped as a horizontal wedge, occupying half of a full cell's volume.
