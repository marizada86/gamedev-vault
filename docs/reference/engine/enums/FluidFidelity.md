---
title: "FluidFidelity"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FluidFidelity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FluidFidelity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FluidFidelity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e5b6918a98a44e362d22f338411d793f92b0e3f5dad72310a3ec3c73336527d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FluidFidelity

Determines the geometric representation used to compute aerodynamic forces.

- **Kind:** enum

## Description

Determines the geometric representation used to compute aerodynamic forces and
torques for [`Class.MeshPart`](../classes/MeshPart.md) and [`Class.PartOperation`](../classes/PartOperation.md) instances.

## Items

- **Automatic** (value 0) — Let the physics engine select the geometric representation for aerodynamic force and torque calculations.
- **UseCollisionGeometry** (value 1) — Use the current collision geometry specified by [`Class.TriangleMeshPart.CollisionFidelity`](../classes/TriangleMeshPart.md) for aerodynamic force and torque calculations .
- **UsePreciseGeometry** (value 2) — Force the engine to compute aerodynamic forces and torques using a more precise geometry representation based on the original mesh. This option may increase join and replication time if used on a large scale.
