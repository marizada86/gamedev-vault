---
title: "TerrainFace"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TerrainFace.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TerrainFace.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TerrainFace
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 859595ff33bd4f7be193e2bd946b92e738831dfc616089b4d78854bd06a0364b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TerrainFace

Identifies which face direction of a terrain voxel a [`Class.TerrainDetail`](../classes/TerrainDetail.md)
object overrides.

- **Kind:** enum

## Description

Identifies which face direction of a terrain voxel a [`Class.TerrainDetail`](../classes/TerrainDetail.md)
object targets. Terrain renders its top (+Y), side (horizontal), and bottom
(-Y) faces independently; this enum lets each [`Class.TerrainDetail`](../classes/TerrainDetail.md) child of a
[`Class.MaterialVariant`](../classes/MaterialVariant.md) declare which of those three surfaces it overrides.

## Items

- **Top** (value 0) — The top (+Y) face of a terrain voxel.
- **Side** (value 1) — The horizontal (side) faces of a terrain voxel, perpendicular to the Y axis.
- **Bottom** (value 2) — The bottom (-Y) face of a terrain voxel.
