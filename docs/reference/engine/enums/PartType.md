---
title: "PartType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PartType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PartType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PartType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 913d2f3f320ea03124e38be50039f836efd57ddf2a15001f55d0258343d84fff
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PartType

Controls the [`Class.Part.Shape`](../classes/Part.md) of an object.

- **Kind:** enum

## Description

The **PartType** enum specifies the primitive geometry shape of a
[`Class.Part`](../classes/Part.md), assigned through its [`Shape`](../classes/Part.md) property. A new
[`Class.Part`](../classes/Part.md) defaults to `Block`. The five available shapes are Ball (sphere),
Block (rectangular prism), Cylinder (oriented along the X axis), Wedge (a ramp
with a slope on one face), and CornerWedge (a ramp with slopes on two
perpendicular faces).

## Items

- **Ball** (value 0) — A spherical shape.
- **Block** (value 1) — A block shape.
- **Cylinder** (value 2) — A cylinder shape oriented along the **X** axis.
- **Wedge** (value 3) — A wedge shape with a slope on one side.
- **CornerWedge** (value 4) — A wedge shape with slopes on two sides.
