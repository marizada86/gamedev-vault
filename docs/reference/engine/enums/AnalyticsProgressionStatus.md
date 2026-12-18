---
title: "AnalyticsProgressionStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsProgressionStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsProgressionStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsProgressionStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 84405e34ef52e881866b9489051321cea9292dd0eb4645f5dcd6c27732b05b5e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsProgressionStatus

This enum is used as an argument in
[`Class.AnalyticsService:FirePlayerProgressionEvent()`](../classes/AnalyticsService.md) to describe the status
of progression.

- **Kind:** enum

## Description

This enum is used as an argument in
[`Class.AnalyticsService:FirePlayerProgressionEvent()`](../classes/AnalyticsService.md) to describe the status
of progression.

## Items

- **Default** (value 0) — Default status. Used for an undefined status.
- **Begin** (value 1) — Indicates the beginning of progression.
- **Complete** (value 2) — Indicates the progression completed.
- **Abandon** (value 3) — Indicates the progression abandoned.
- **Fail** (value 4) — Indicates the progression failed.
