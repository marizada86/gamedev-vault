---
title: "PhysicsSteppingMethod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PhysicsSteppingMethod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PhysicsSteppingMethod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PhysicsSteppingMethod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b520d8acd83bfe2b60fa5c942f93c9de9895ba8deba0aca0ad55c787b251a64d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PhysicsSteppingMethod

Controls how the physics engine advances simulation time for assemblies in a
[`Class.Workspace`](../classes/Workspace.md).

- **Kind:** enum

## Description

The `PhysicsSteppingMethod` enum determines the timestep arbiter strategy used
by the physics engine for all simulated assemblies in a place. It is set via
the [`Class.Workspace.PhysicsSteppingMethod`](../classes/Workspace.md) property. The default value is
[`Enum.PhysicsSteppingMethod.Default`](PhysicsSteppingMethod.md), which currently resolves to the same
behavior as [`Enum.PhysicsSteppingMethod.Adaptive`](PhysicsSteppingMethod.md).

## Items

- **Default** (value 0) — The current default is `Adaptive`.
- **Fixed** (value 1) — All simulated assemblies inside the workspace will advance forward at 240 Hz. This option is best for optimal stability and simulation accuracy.
- **Adaptive** (value 2) — The engine attempts to assign optimal simulation rates for individual assemblies of either 240 Hz, 120 Hz, or 60 Hz. This setting is optimized for performance.
