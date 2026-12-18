---
title: "AnalyticsLogLevel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsLogLevel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsLogLevel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsLogLevel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ff7bd0257dc954894e23fe3f3ff765f62434daf47fc1a1cf75940ffb60823f5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsLogLevel

Specifies the severity level of an analytics log event passed to
[`Class.AnalyticsService:FireLogEvent()`](../classes/AnalyticsService.md).

- **Kind:** enum

## Description

This enum is used as an argument in [`Class.AnalyticsService:FireLogEvent()`](../classes/AnalyticsService.md) to
describe the error severity level.

## Items

- **Trace** (value 0) — Trace is the noisiest level, rarely (if ever) enabled for a production app.
- **Debug** (value 1) — Used for debugging.
- **Information** (value 2) — Used for general informational messages that highlight progress or state changes during normal operation.
- **Warning** (value 3) — Used for warning.
- **Error** (value 4) — When functionality is unavailable or expectations broken.
- **Fatal** (value 5) — The most critical level, Fatal events demand immediate attention.
