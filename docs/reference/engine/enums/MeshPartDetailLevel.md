---
title: "MeshPartDetailLevel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MeshPartDetailLevel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MeshPartDetailLevel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MeshPartDetailLevel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bcfdf2377b53258e3658bdd9bc39d002ea5976f6deb7389583b2280dc7964447
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MeshPartDetailLevel

The level of detail of `MeshParts` displayed in Studio.

- **Kind:** enum

## Description

The level of detail of `MeshParts` displayed in Studio. Used to visually
verify the quality of MeshParts at lower level of detail at close range.
Level01 being the highest detail and Level04 being the lowest detail.

## Items

- **DistanceBased** (value 0) — Select level of detail based on distance (default behavior as in game).
- **Level00** (value 1) — Forces MeshParts to render at LOD index 0, the finest detail level.
- **Level01** (value 2) — Highest level of detail.
- **Level02** (value 3) — Second highest level of detail.
- **Level03** (value 4) — Third highest level of detail.
- **Level04** (value 5) — Lowest level of detail.
- **Level05** (value 6) — Forces MeshParts to render at LOD index 5.
- **Level06** (value 7) — Forces MeshParts to render at LOD index 6.
- **Level07** (value 8) — Forces MeshParts to render at LOD index 7.
- **Level08** (value 9) — Forces MeshParts to render at LOD index 8.
- **Level09** (value 10) — Forces MeshParts to render at LOD index 9, the coarsest available.
