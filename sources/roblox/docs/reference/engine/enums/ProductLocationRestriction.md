---
title: "ProductLocationRestriction"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProductLocationRestriction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProductLocationRestriction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProductLocationRestriction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 157a75a27f4ee7b953cb8413666a6640221a72405194d284eacd89441c918b6e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProductLocationRestriction

Specifies the purchase locations permitted for an avatar item.

- **Kind:** enum

## Description

Specifies the purchase locations permitted for an avatar item, as returned in
the `AllowedSaleLocations` field of the product info table from
[`Class.MarketplaceService:GetProductInfo()`](../classes/MarketplaceService.md). The item creator sets the
restriction on the Marketplace; it controls whether the item can be sold
in-experience and in which experiences. See [`Enum.ProductLocationRestriction`](ProductLocationRestriction.md)
items for each restriction.

## Items

- **AvatarShop** (value 0) — Item is purchasable only in the Marketplace.
- **AllowedGames** (value 1) — Item is purchasable in the Marketplace and experiences owned by the item creator.
- **AllGames** (value 2) — (Default) Item is purchasable in the Marketplace and all experiences.
