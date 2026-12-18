---
title: "SolverConvergenceMetricType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SolverConvergenceMetricType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SolverConvergenceMetricType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SolverConvergenceMetricType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1794442d568dd97f78916fb252d8e74915d179554948614eb09e18874ff4ac2e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SolverConvergenceMetricType

Specifies the metric used to identify the least-converged constraint when
visualizing physics solver convergence.

- **Kind:** enum

## Description

Specifies the metric used to determine which constraint is least converged
within a solver island when
[`Class.PhysicsSettings.SolverConvergenceVisualizationMode`](../classes/PhysicsSettings.md) is active. The
selected metric controls what data is gathered per constraint and displayed in
the per-edge and per-island overlay. The default value, stored on
[`Class.PhysicsSettings.SolverConvergenceMetricType`](../classes/PhysicsSettings.md), is
[`Enum.SolverConvergenceMetricType.AlgorithmAgnostic`](SolverConvergenceMetricType.md).

## Items

- **IterationBased** (value 0) — Identifies the least-converged constraint using the estimated force change from an additional, non-applied solver iteration.
- **AlgorithmAgnostic** (value 1) — Identifies the least-converged constraint using a residual-based convergence metric supported across solver algorithms.
