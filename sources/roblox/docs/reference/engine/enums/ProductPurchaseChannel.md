---
title: "ProductPurchaseChannel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProductPurchaseChannel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProductPurchaseChannel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProductPurchaseChannel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 479320f93db3a028f6cca79d71c470a9173cd247d0e20f033b8ed2970ee55068
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProductPurchaseChannel

Enum which works with [`Class.MarketplaceService`](../classes/MarketplaceService.md) to represent how the  
user acquired the developer product.

- **Kind:** enum

## Description

The `ProductPurchaseChannel` enum works with [`Class.MarketplaceService`](../classes/MarketplaceService.md) and
represents how the user acquired the developer product.

## Items

- **InExperience** (value 1) — The purchase was made inside of an experience.
- **ExperienceDetailsPage** (value 2) — The purchase was made outside of an experience, on the **Store** tab of the experience details page.
- **AdReward** (value 3) — The product was rewarded to the user when they watched a video ad to completion.
- **CommerceProduct** (value 4) — The user acquired the product as a benefit of purchasing commerce merchandise from the developer of the experience.
