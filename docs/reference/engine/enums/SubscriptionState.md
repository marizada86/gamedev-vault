---
title: "SubscriptionState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SubscriptionState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SubscriptionState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SubscriptionState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4daa3604758375c5165a1694a8ad5b390a081b935b03e9bf8231d0679dac6ecd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SubscriptionState

Describes the current subscription state of a user's in-experience
subscription product.

- **Kind:** enum

## Description

The `SubscriptionState` enum describes the current subscription state of a
user with respect to a specific in-experience subscription product. It is
returned in the `SubscriptionState` key of the table from
[`Class.MarketplaceService:GetUserSubscriptionDetailsAsync()`](../classes/MarketplaceService.md), which must be
called from a server-side [`Class.Script`](../classes/Script.md). See [`Enum.SubscriptionState`](SubscriptionState.md) for the
lifecycle values (never subscribed, active with or without renewal, renewal
payment pending, and expired).

## Items

- **NeverSubscribed** (value 0) — User has never subscribed to the product.
- **SubscribedWillRenew** (value 1) — Subscription is active and will renew.
- **SubscribedWillNotRenew** (value 2) — Subscription is active and will not renew.
- **SubscribedRenewalPaymentPending** (value 3) — Subscription is active and renewal payment is pending.
- **Expired** (value 4) — Subscription has expired.
