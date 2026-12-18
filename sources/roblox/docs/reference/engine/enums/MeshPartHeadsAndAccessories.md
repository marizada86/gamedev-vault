---
title: "MeshPartHeadsAndAccessories"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MeshPartHeadsAndAccessories.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MeshPartHeadsAndAccessories.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MeshPartHeadsAndAccessories
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 19e5c63a373fa88cad2c1c40d8c3a357bd733a6efd8a269f1ad0c439fa43bb0f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MeshPartHeadsAndAccessories

Controls the [`Class.Workspace.MeshPartHeadsAndAccessories`](../classes/Workspace.md) feature.

- **Kind:** enum

## Description

Controls whether the [`Class.Workspace`](../classes/Workspace.md) loads R15 avatar heads and accessories
as [`Class.MeshPart`](../classes/MeshPart.md) objects. When set to `Default` or `Enabled`, heads and
accessories resolve through the `MeshPart`-based avatar pipeline, which
supports modern rendering, layered clothing, and [`Class.MeshPart`](../classes/MeshPart.md)-specific
deformation. When set to `Disabled`, heads and accessories use the legacy
[`Class.SpecialMesh`](../classes/SpecialMesh.md)-based pipeline.

[`Class.Workspace.MeshPartHeadsAndAccessories`](../classes/Workspace.md) defaults to `Default`.

## Items

- **Default** (value 0) — The default option to control the [`Class.Workspace.MeshPartHeadsAndAccessories`](../classes/Workspace.md) feature. This currently has the same meaning as "Enabled".
- **Disabled** (value 1) — Disables the [`Class.Workspace.MeshPartHeadsAndAccessories`](../classes/Workspace.md) feature.
- **Enabled** (value 2) — Enables the [`Class.Workspace.MeshPartHeadsAndAccessories`](../classes/Workspace.md) feature.
