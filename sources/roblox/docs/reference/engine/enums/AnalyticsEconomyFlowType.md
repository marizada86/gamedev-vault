---
title: "AnalyticsEconomyFlowType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsEconomyFlowType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsEconomyFlowType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsEconomyFlowType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ecbd0682d9ef5209cfd47e31114ec5ca82272071acab2a4fc0c973c17c9722fa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsEconomyFlowType

Specifies the direction of currency flow in an economy event logged by
[`Class.AnalyticsService:LogEconomyEvent()`](../classes/AnalyticsService.md).

- **Kind:** enum

## Description

Passed as the `flowType` argument to
[`Class.AnalyticsService:LogEconomyEvent()`](../classes/AnalyticsService.md) to indicate whether an
in-experience currency transaction is adding currency to or removing currency
from a player's balance. Use [`Source`](AnalyticsEconomyFlowType.md)
when the player gains currency (for example, purchasing coins with Robux or
earning gold from gameplay) and [`Sink`](AnalyticsEconomyFlowType.md) when
the player spends currency (for example, buying an item from a shop).

## Items

- **Sink** (value 0) — Currency is being removed from the player's account.
- **Source** (value 1) — Currency is being added to the player's account.
