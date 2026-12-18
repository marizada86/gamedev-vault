---
title: "RenderingCacheOptimizationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RenderingCacheOptimizationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RenderingCacheOptimizationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RenderingCacheOptimizationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 58a5a9b1f0984cfe79ad7202edd8b04de266e4ea5551adf6184c527c1c44df16
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RenderingCacheOptimizationMode

Controls rendering cache optimization behavior.

- **Kind:** enum

## Description

Determines whether the renderer caches per-object rendering state to avoid
redundant per-frame work. This enum is used by
[`Class.Workspace.RenderingCacheOptimizations`](../classes/Workspace.md).

## Items

- **Default** (value 0) — Uses the engine-default rendering cache state.
- **Disabled** (value 1) — Rendering cache optimizations are disabled.
- **Enabled** (value 2) — Rendering cache optimizations are enabled.
