---
title: "ProductPurchaseDecision"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProductPurchaseDecision.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProductPurchaseDecision.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProductPurchaseDecision
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 50cce12b0a66c44b11d20820d54f02a409ec5c0d5310e7a16d5b96c37aea97ad
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProductPurchaseDecision

The `ProductPurchaseDecisionEnum` works with [`Class.MarketplaceService`](../classes/MarketplaceService.md) to
indicate the status of the sale of developer products.

- **Kind:** enum

## Description

The `ProductPurchaseDecisionEnum` is used to work with
[`Class.MarketplaceService`](../classes/MarketplaceService.md), and the sale of developer products.

## Items

- **NotProcessedYet** (value 0) — The purchase request has been sent but not yet processed.
- **PurchaseGranted** (value 1) — The purchase has been processed and granted to the user who initiated the purchase request.
