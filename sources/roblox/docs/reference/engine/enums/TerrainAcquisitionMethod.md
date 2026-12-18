---
title: "TerrainAcquisitionMethod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TerrainAcquisitionMethod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TerrainAcquisitionMethod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TerrainAcquisitionMethod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9181bea9c51ff62cdb9dea999fc31525dffc1401fd319f2ee0fa8454ce330811
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TerrainAcquisitionMethod

Describes how terrain in a place was originally created or last substantially
modified.

- **Kind:** enum

## Description

Describes how the terrain in a place was originally created or last
substantially modified. This value is stored on the `AcquisitionMethod`
property of [`Class.Terrain`](../classes/Terrain.md) and is updated automatically by the engine
whenever terrain changes.

## Items

- **None** (value 0) — No terrain is present, or terrain acquisition method has not been recorded.
- **Legacy** (value 1) — Terrain was deserialized from a place file that predates acquisition-method tracking.
- **Template** (value 2) — Terrain was loaded from a Studio place template.
- **Generate** (value 3) — Terrain was created using the Studio terrain generator.
- **Import** (value 4) — Terrain was created by importing a heightmap or colormap image via the Studio terrain importer.
- **Convert** (value 5) — Terrain was created by converting legacy smooth terrain from an older place format.
- **EditAddTool** (value 6) — Terrain was created or last modified using the Studio terrain editor's Add tool.
- **EditSeaLevelTool** (value 7) — Terrain was created or last modified using the Studio terrain editor's Sea Level tool.
- **EditReplaceTool** (value 8) — Terrain was created or last modified using the Studio terrain editor's Replace tool.
- **RegionFillTool** (value 9) — Terrain was created or last modified using the Studio terrain editor's Fill region tool.
- **RegionPasteTool** (value 10) — Terrain was created or last modified by pasting a previously copied terrain region in the Studio terrain editor.
- **Other** (value 11) — Terrain was created or modified by an untracked method, such as a third-party plugin.
