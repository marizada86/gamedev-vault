---
title: "AnalyticsEconomyAction"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsEconomyAction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsEconomyAction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsEconomyAction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ed6e6cd8fa31d36b77d88843bfb8708336a4f5c5a22d91978cf15196aee87d13
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsEconomyAction

Describes the type of economic transaction in
[`Class.AnalyticsService:FireInGameEconomyEvent()`](../classes/AnalyticsService.md).

- **Kind:** enum

## Description

This enum is used as an argument in
[`Class.AnalyticsService:FireInGameEconomyEvent()`](../classes/AnalyticsService.md).

## Items

- **Default** (value 0) — Default action. Used for an undefined Action.
- **Acquire** (value 1) — Indicates the acquisition of an in game resource. For example, a player acquires virtual currency by completing a specific in game task.
- **Spend** (value 2) — Indicates the spending or loss of an in game resource. For example, a player spends virtual currency to acquire a new item.
