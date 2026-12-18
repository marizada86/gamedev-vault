---
title: "AdornShading"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AdornShading.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AdornShading.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AdornShading
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d0976f07362546bfe09c68709df5484cc82c39b019ec911ac18c79f89f164988
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AdornShading

Determines the shading material and render pass used to draw a handle
adornment.

- **Kind:** enum

## Description

Used by the `Shading` property on handle adornments
([`Class.BoxHandleAdornment`](../classes/BoxHandleAdornment.md), [`Class.SphereHandleAdornment`](../classes/SphereHandleAdornment.md),
[`Class.CylinderHandleAdornment`](../classes/CylinderHandleAdornment.md), [`Class.ConeHandleAdornment`](../classes/ConeHandleAdornment.md),
[`Class.PyramidHandleAdornment`](../classes/PyramidHandleAdornment.md)) to control whether the adornment is drawn
unlit or lit by the scene, and whether it renders through occluding geometry
or on top of everything.

## Items

- **Default** (value 0) — Draws the adornment unlit and occluded by scene geometry like an ordinary world object.
- **Shaded** (value 1) — Draws the adornment lit by scene lighting and occluded by scene geometry.
- **XRay** (value 2) — Draws the adornment unlit and visible through geometry that would otherwise occlude it.
- **XRayShaded** (value 3) — Draws the adornment lit by scene lighting and visible through geometry that would otherwise occlude it.
- **AlwaysOnTop** (value 4) — Draws the adornment unlit on top of all other geometry with no depth testing.
