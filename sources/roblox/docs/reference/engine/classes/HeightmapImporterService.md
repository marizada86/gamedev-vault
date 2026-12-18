---
title: "HeightmapImporterService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HeightmapImporterService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HeightmapImporterService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HeightmapImporterService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ef41fc180a79b1ebeb8568204bed4327cd422c5ee9856715e0de512902b8dc74
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HeightmapImporterService

A Studio-only service that backs the Terrain Editor's heightmap import tool,
converting heightmap and colormap images into voxel [`Class.Terrain`](Terrain.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Service, NotReplicated

## Description

Studio-only Terrain Editor service; members require elevated security and are
not callable from experience scripts. Powers **Import Heightmap**: given a
[`Datatype.Region3`](../datatypes/Region3.md) and the asset IDs of a grayscale heightmap plus an optional
colormap, samples the images and generates smooth-voxel [`Class.Terrain`](Terrain.md) in
that region — heightmap luminance drives height; colormap colors map to the
nearest terrain [`Enum.Material`](../enums/Material.md), falling back to a supplied default and
warning when too many pixels are unmatched.
