---
title: "PrimitiveType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PrimitiveType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PrimitiveType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PrimitiveType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a97c23cfbdd1a4ba76d4f5d28495d703a8df437b4216b1c218bac14045f1f28
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PrimitiveType

Identifies the base primitive shape of a [`Class.BasePart`](../classes/BasePart.md) node within a CSG
operation graph.

- **Kind:** enum

## Description

Identifies the base primitive shape of a [`Class.BasePart`](../classes/BasePart.md) node within a CSG
(Constructive Solid Geometry) operation graph (`OperationGraph`). Used when
performing union, negate, and intersect operations to determine how each input
part's geometry is represented during the operation.

## Items

- **Null** (value 0) — Sentinel value indicating no valid primitive shape; used for uninitialized or invalid nodes in a CSG operation graph.
- **Ball** (value 1) — A spherical primitive shape, corresponding to the ball/sphere geometry of a [`Class.Part`](../classes/Part.md).
- **Cylinder** (value 2) — A cylindrical primitive shape, corresponding to the cylinder geometry of a [`Class.Part`](../classes/Part.md).
- **Block** (value 3) — A box primitive shape, corresponding to the standard rectangular block geometry of a [`Class.Part`](../classes/Part.md); the default primitive type for new Part nodes in a CSG operation graph.
- **Wedge** (value 4) — A wedge primitive shape, corresponding to the geometry of a [`Class.WedgePart`](../classes/WedgePart.md).
- **CornerWedge** (value 5) — A corner wedge primitive shape, corresponding to the geometry of a [`Class.CornerWedgePart`](../classes/CornerWedgePart.md).
