---
title: "SubscriptionExpirationReason"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SubscriptionExpirationReason.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SubscriptionExpirationReason.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SubscriptionExpirationReason
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8293f3d30b5d0aea8d7451e53dfb31beaf562ee5266c929d1bc82efe8df6ad03
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SubscriptionExpirationReason

Describes the reason a user's subscription has expired.

- **Kind:** enum

## Description

[`Enum.SubscriptionExpirationReason`](SubscriptionExpirationReason.md) describes why a subscription entered the
[`Expired`](SubscriptionState.md) state. It appears under the
`ExpirationReason` key in the `ExpirationDetails` table returned by
[`Class.MarketplaceService:GetUserSubscriptionDetailsAsync()`](../classes/MarketplaceService.md).

## Items

- **ProductInactive** (value 0) — The subscription product is inactive.
- **ProductDeleted** (value 1) — The subscription product was deleted.
- **SubscriberCancelled** (value 2) — The subscriber cancelled the subscription.
- **SubscriberRefunded** (value 3) — The subscriber received a refund that ended the subscription.
- **Lapsed** (value 4) — The subscription expired because payment lapsed.
