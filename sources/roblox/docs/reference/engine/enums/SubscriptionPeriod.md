---
title: "SubscriptionPeriod"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SubscriptionPeriod.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SubscriptionPeriod.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SubscriptionPeriod
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05a6f7d95ec30553a70a1428e1f12b69369a6f1d2fb3f7e79318d69c40cbc83a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SubscriptionPeriod

Describes the billing period for a [`Class.MarketplaceService`](../classes/MarketplaceService.md) subscription
product.

- **Kind:** enum

## Description

Describes the recurring billing interval of a subscription product sold
through [`Class.MarketplaceService`](../classes/MarketplaceService.md). The value is returned in the
`SubscriptionPeriod` field of the dictionary produced by
[`Class.MarketplaceService:GetSubscriptionProductInfoAsync()`](../classes/MarketplaceService.md).

## Items

- **Month** (value 0) — The subscription renews on a monthly billing cycle.
