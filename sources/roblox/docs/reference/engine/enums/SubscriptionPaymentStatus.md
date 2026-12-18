---
title: "SubscriptionPaymentStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SubscriptionPaymentStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SubscriptionPaymentStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SubscriptionPaymentStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d086edea6d6c7f4005c9c5bd34b3b134c5000add97b1e4519ff26421ce4e668d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SubscriptionPaymentStatus

Describes the payment outcome for a single entry in a user's subscription
payment history.

- **Kind:** enum

## Description

The `SubscriptionPaymentStatus` enum describes whether a billing cycle for a
[`Class.MarketplaceService`](../classes/MarketplaceService.md) subscription was successfully charged or
subsequently refunded. It appears as the `subscriptionPaymentStatus` field on
each record returned by
[`Class.MarketplaceService:GetUserSubscriptionPaymentHistoryAsync()`](../classes/MarketplaceService.md).

## Items

- **Paid** (value 0) — Payment for the subscription has been received.
- **Refunded** (value 1) — Payment for the subscription has been refunded.
