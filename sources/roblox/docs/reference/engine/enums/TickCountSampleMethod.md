---
title: "TickCountSampleMethod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/TickCountSampleMethod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/TickCountSampleMethod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/TickCountSampleMethod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7aedccb8c44bf29ec0f030fdb2c26011a30def09e1c925dcf35d3e889fe00e66
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TickCountSampleMethod

Controls the precision and performance trade-off used when sampling the
current time.

- **Kind:** enum

## Description

Controls the precision and performance trade-off used when sampling the
current time via [`Class.DebugSettings.TickCountPreciseOverride`](../classes/DebugSettings.md).

## Items

- **Fast** (value 0) — Compute time using a faster, but less precise method.
- **Benchmark** (value 1) — Dynamically decide between using `Fast` and `Precise` depending on the value of `DebugSettings.TickCountPreciseOverride`.
- **Precise** (value 2) — Compute time using a precise method.
