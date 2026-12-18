---
title: "MeshScaleUnit"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MeshScaleUnit.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MeshScaleUnit.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MeshScaleUnit
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 11db58bd0b02edcd2dfc90e88ab867d003759b799e3757c0e641bad56f246a06
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MeshScaleUnit

Specifies the real-world unit of length that a source 3D mesh file was
authored in, used by the mesh importer to scale geometry to Roblox studs.

- **Kind:** enum

## Description

Specifies the unit of length used when the source 3D asset was modeled. The
mesh importer reads this value and applies a conversion factor so that the
imported geometry is proportionally sized in Roblox studs. Choosing the
correct unit ensures that a 1-meter object in the source file arrives at the
correct stud dimensions.

## Items

- **Stud** (value 0) — Treats the source mesh as authored in Roblox studs, applying no unit conversion on import.
- **Meter** (value 1) — Treats the source mesh as authored in meters and scales it to Roblox studs on import.
- **CM** (value 2) — Treats the source mesh as authored in centimeters and scales it to Roblox studs on import.
- **MM** (value 3) — Treats the source mesh as authored in millimeters and scales it to Roblox studs on import.
- **Foot** (value 4) — Treats the source mesh as authored in feet and scales it to Roblox studs on import.
- **Inch** (value 5) — Treats the source mesh as authored in inches and scales it to Roblox studs on import.
