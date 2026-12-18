---
title: "SurfaceType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SurfaceType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SurfaceType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SurfaceType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 564809e7a7d5d297e84648c1330211ac304e0f84e0b65ee11c60892ed940b6fe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceType

Used to determine how a surface should be displayed on a part and how
automatic surface joints should behave.

- **Kind:** enum
- **Deprecated:** **SurfaceType** joining is deprecated, leaving only visual changes on the
affected [`Class.Part`](../classes/Part.md). It should not be used for future work.

## Description

Used to determine how a surface should be displayed on a part and how
automatic surface joints should behave.

## Items

- **Smooth** (value 0) — Adds no details on the surface.
- **Glue** (value 1) — Adds an "X" pattern across the surface.
- **Weld** (value 2) — Adds an "X" pattern across the surface.
- **Studs** (value 3) — Adds square studs across the surface.
- **Inlet** (value 4) — Adds square holes across the surface where studs would be.
- **Universal** (value 5) — Adds a checker pattern to the surface using studs and inlets.
- **Hinge** (value 6) — Adds a yellow hinge to the surface. Parts touching it stick to the surface, allowing for rotations using physics. This should not be used for future work and existing instances should be replaced with a [`Class.HingeConstraint`](../classes/HingeConstraint.md).
- **Motor** (value 7) — Functioned identically to a hinge with the addition of a grey ring.
- **SteppingMotor** (value 8) — Functioned identically to a motor. It may have functioned differently in the past, but that functionality is non-existent.
- **SmoothNoOutlines** (value 10) — Previously similar to **Smooth** with outlines but no longer relevant since outlines have been removed.
