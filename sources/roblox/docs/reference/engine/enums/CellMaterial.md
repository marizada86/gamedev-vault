---
title: "CellMaterial"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CellMaterial.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CellMaterial.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CellMaterial
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0f972977fc962e7b23b5976d243748e94d7c6820c48d1f409140b623f56a48da
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CellMaterial

Material values for individual cells in the deprecated legacy voxel-based
[`Class.Terrain`](../classes/Terrain.md) engine.

- **Kind:** enum
- **Deprecated:** This enum is deprecated. It used to work with the legacy [`Class.Terrain`](../classes/Terrain.md)
engine to set the material of terrain cells.

## Description

Deprecated. Material values for individual cells in the legacy voxel-based
[`Class.Terrain`](../classes/Terrain.md) engine. These values were passed to the deprecated
[`Class.Terrain:SetCell()`](../classes/Terrain.md) and [`Class.Terrain:SetCells()`](../classes/Terrain.md) methods. When a
legacy place is loaded, the engine converts these cell materials to their
closest equivalents in the modern smooth terrain system. Use [`Enum.Material`](Material.md)
with the current terrain APIs instead.

## Items

- **Empty** (value 0) — Represents an air (unfilled) cell in the legacy voxel terrain; converted to air in the modern terrain system.
- **Grass** (value 1) — A green grassy cell material in the legacy voxel terrain, converted to [`Enum.Material.Grass`](Material.md) in the modern terrain system.
- **Sand** (value 2) — A sandy cell material in the legacy voxel terrain, converted to [`Enum.Material.Sand`](Material.md) in the modern terrain system.
- **Brick** (value 3) — A red brick cell material in the legacy voxel terrain, converted to [`Enum.Material.Brick`](Material.md) in the modern terrain system.
- **Granite** (value 4) — A speckled stone cell material in the legacy voxel terrain, converted to [`Enum.Material.Slate`](Material.md) in the modern terrain system.
- **Asphalt** (value 5) — A dark paved road cell material in the legacy voxel terrain, converted to [`Enum.Material.Asphalt`](Material.md) in the modern terrain system.
- **Iron** (value 6) — A dark metallic cell material in the legacy voxel terrain, converted to [`Enum.Material.Concrete`](Material.md) in the modern terrain system.
- **Aluminum** (value 7) — A metallic silver cell material in the legacy voxel terrain, converted to [`Enum.Material.Concrete`](Material.md) in the modern terrain system.
- **Gold** (value 8) — A golden metallic cell material in the legacy voxel terrain, converted to [`Enum.Material.Concrete`](Material.md) in the modern terrain system.
- **WoodPlank** (value 9) — A flat wooden plank cell material in the legacy voxel terrain, converted to [`Enum.Material.WoodPlanks`](Material.md) in the modern terrain system.
- **WoodLog** (value 10) — A round wooden log cell material in the legacy voxel terrain, converted to [`Enum.Material.WoodPlanks`](Material.md) in the modern terrain system.
- **Gravel** (value 11) — A loose-stone cell material in the legacy voxel terrain, converted to [`Enum.Material.Asphalt`](Material.md) in the modern terrain system.
- **CinderBlock** (value 12) — A rough masonry cell material in the legacy voxel terrain, converted to [`Enum.Material.Concrete`](Material.md) in the modern terrain system.
- **MossyStone** (value 13) — A weathered stone cell material in the legacy voxel terrain, converted to [`Enum.Material.Pavement`](Material.md) in the modern terrain system.
- **Cement** (value 14) — A gray cement cell material in the legacy voxel terrain, converted to [`Enum.Material.Concrete`](Material.md) in the modern terrain system.
- **RedPlastic** (value 15) — A red-tinted cell material in the legacy voxel terrain, converted to [`Enum.Material.Sandstone`](Material.md) in the modern terrain system.
- **BluePlastic** (value 16) — A blue-tinted cell material in the legacy voxel terrain, converted to [`Enum.Material.Ice`](Material.md) in the modern terrain system.
- **Water** (value 17) — A water-filled cell in the legacy voxel terrain, converted to [`Enum.Material.Water`](Material.md) in the modern terrain system.
