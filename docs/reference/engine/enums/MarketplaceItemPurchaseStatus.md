---
title: "MarketplaceItemPurchaseStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/MarketplaceItemPurchaseStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/MarketplaceItemPurchaseStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/MarketplaceItemPurchaseStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7155713cc9568683d80532ed90c7dba3625186d69c31d7e993acbbabee6390bd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MarketplaceItemPurchaseStatus

The status of the item purchase through MarketplaceService.

- **Kind:** enum

## Description

The status of the item purchase through MarketplaceService.

## Items

- **Success** (value 1) — The item is purchased successfully.
- **SystemError** (value 2) — Unable to purchase item due to Roblox system error.
- **AlreadyOwned** (value 3) — Unable to purchase item because user already owns the item. Users can only own one copy of non-limited item.
- **InsufficientRobux** (value 4) — Unable to purchase item because of insufficient Robux.
- **QuantityLimitExceeded** (value 5) — User has reached the max quantity allowed per user set by the creator for limited items.
- **QuotaExceeded** (value 6) — The user has exceeded our [purchase request limit](../../../marketplace/marketplace-fees-and-commissions.md#rate-limits).
- **NotForSale** (value 7) — Item is not for sale.
- **NotAvailableForPurchaser** (value 8) — This item is restricted to a group of users and the purchaser is not in this group.
- **PriceMismatch** (value 9) — The provided price does not match the item price. Most likely the price changed since displayed to the user.
- **SoldOut** (value 10) — The item is sold out.
- **PurchaserIsSeller** (value 11) — The purchaser is the same user as the seller, for a resale purchase.
- **InsufficientMembership** (value 12) — The user does not have sufficient premium membership to purchase this item.
- **PlaceInvalid** (value 13) — The item is not allowed to be sold in the place.
