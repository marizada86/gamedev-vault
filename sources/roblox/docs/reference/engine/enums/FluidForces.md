---
title: "FluidForces"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FluidForces.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FluidForces.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FluidForces
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 735b37d675e03b868e5af774d3be9ef327c25906470af7199b0427cf0b0fc3be
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FluidForces

Controls the enablement of aerodynamic forces on parts and assemblies in the
workspace.

- **Kind:** enum

## Description

Used as an enum value for [`Class.Workspace.FluidForces`](../classes/Workspace.md) to control the
enablement of aerodynamic forces on parts and assemblies in the workspace.
Note that this enum is not applicable in scripting and
[`Class.Workspace.FluidForces`](../classes/Workspace.md) must be toggled in Studio.

## Items

- **Default** (value 0) — Aerodynamic forces will not be calculated on any [`BaseParts`](../classes/BasePart.md).
- **Experimental** (value 1) — Aerodynamic forces will be calculated on [`BaseParts`](../classes/BasePart.md) with [`EnableFluidForces`](../classes/BasePart.md) set to true. During the beta phase, the behavior of the aerodynamic force model may change as the model improves.
