---
title: "SolverConvergenceVisualizationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SolverConvergenceVisualizationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SolverConvergenceVisualizationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SolverConvergenceVisualizationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e84e473fac8d6f11b0c70d46b07bdef4981c48b41741016b730c85e9eae829b0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SolverConvergenceVisualizationMode

Controls whether and at what granularity the physics solver's convergence
quality is overlaid as a debug visualization in Studio.

- **Kind:** enum

## Description

Controls whether and at what granularity the physics solver's convergence
quality is overlaid as a 3D debug visualization in Roblox Studio. When active,
constraint edges connecting assembly root bodies are drawn as colored
cylinders; the worst-ranked edge within each simulation island is drawn in
red, while all remaining edges stay green. This visualization is only rendered
in Studio (not in published experiences). The metric used to rank convergence
is selected separately via
[`Class.PhysicsSettings.SolverConvergenceMetricType`](../classes/PhysicsSettings.md). Defaults to
[`Enum.SolverConvergenceVisualizationMode.Disabled`](SolverConvergenceVisualizationMode.md).

## Items

- **Disabled** (value 0) — No solver convergence visualization is rendered; the default state.
- **PerIsland** (value 1) — Renders a single convergence metric label at the center of each simulation island displaying the velocity-stage and position-stage maxima, which may come from different constraints.
- **PerEdge** (value 2) — Renders convergence metrics as text labels on each aggregated body-pair edge between assembly root bodies.
