---
title: "AnalyticsEconomyTransactionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnalyticsEconomyTransactionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnalyticsEconomyTransactionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnalyticsEconomyTransactionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d6bc5e8c3aa8d3f73f6d4475609a3d30e75dc3c23d49aca4cc83875e2620e8cc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnalyticsEconomyTransactionType

Categorizes the context of an in-experience economic transaction for use with
[`Class.AnalyticsService:LogEconomyEvent()`](../classes/AnalyticsService.md).

- **Kind:** enum

## Description

This enum provides recommended values for the `transactionType` parameter of
[`Class.AnalyticsService:LogEconomyEvent()`](../classes/AnalyticsService.md). Because `transactionType` is typed
as a string, pass the `Name` property of the enum item (for example,
[`Enum.AnalyticsEconomyTransactionType.IAP.Name`](AnalyticsEconomyTransactionType.md)). Using these standard values
enables Roblox-provided analytics charts to break down economy data by
transaction context. Custom strings are also accepted; the experience is
limited to 20 unique transaction types total.

## Items

- **IAP** (value 0) — Represents a source of currency purchased via Robux, for example in-experience "gold" purchased for Robux.
- **Shop** (value 1) — Purchases within a shop, for example in-experience "coins" used to buy an item within the experience.
- **Gameplay** (value 2) — Currency earned or paid through gameplay, for example in-experience "gold" earned from winning a match.
- **ContextualPurchase** (value 3) — Purchase with direct context to a reward, for example in-experience "gold" used to purchase an extra life.
- **TimedReward** (value 4) — Time-based reward, for example in-experience "gold" rewarded for logging in daily.
- **Onboarding** (value 5) — Transaction related to onboarding, for example in-experience "gold" rewarded for completing the tutorial.
