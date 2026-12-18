---
title: "CellOrientation"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CellOrientation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CellOrientation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CellOrientation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 903271f8fe6a047037c8829d83d07c2f47614af8b312c99bf5eb108e51578770
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CellOrientation

Specifies the corner orientation of a legacy terrain cell, used with the
deprecated [`Class.Terrain:SetCell()`](../classes/Terrain.md) method.

- **Kind:** enum
- **Deprecated:** This enum is deprecated. It used to work with the legacy [`Class.Terrain`](../classes/Terrain.md)
engine to set the orientation of terrain cells.

## Description

Deprecated. Specifies the corner from which a legacy terrain cell's block
begins, used with the deprecated [`Class.Terrain:SetCell()`](../classes/Terrain.md) and
[`Class.Terrain:SetCells()`](../classes/Terrain.md) methods. When viewed from directly above (downward
vertical perspective), the value identifies which corner of the cell the block
occupies, ordered clockwise starting from the upper-left.

## Items

- **NegZ** (value 0) — Upper-left corner orientation when the cell is viewed from directly above.
- **X** (value 1) — Upper-right corner orientation when the cell is viewed from directly above.
- **Z** (value 2) — Lower-right corner orientation when the cell is viewed from directly above.
- **NegX** (value 3) — Lower-left corner orientation when the cell is viewed from directly above.
