---
title: "InfoType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InfoType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InfoType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InfoType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b2b6ea21983cb9a3ee5b9d171379b5797db4de81642cb72c049dc927b794fc74
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InfoType

Specifies the type of product information returned by
[`Class.MarketplaceService:GetProductInfoAsync()`](../classes/MarketplaceService.md).

- **Kind:** enum

## Description

Used to represent the possible information formats returnable by
[`Class.MarketplaceService:GetProductInfoAsync()`](../classes/MarketplaceService.md).

## Items

- **Asset** (value 0) — The product is an asset.
- **Product** (value 1) — Product such as a [Developer Product](../../../production/monetization/developer-products.md).
- **GamePass** (value 2) — The product is a game pass.
- **Subscription** (value 3) — The product is a subscription.
- **Bundle** (value 4) — The product is a bundle.
