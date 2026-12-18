---
title: "BenefitType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/BenefitType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/BenefitType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/BenefitType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0f359c55a742eefa606783abd349cee72c7a0bc4e9f8d34287b98655363250cb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BenefitType

Indicates the type of virtual benefit granted to a user when they purchase a
commerce product through [`Class.CommerceService`](../classes/CommerceService.md).

- **Kind:** enum

## Description

The `BenefitType` enum classifies the virtual items that a user receives as
part of a [`Class.CommerceService`](../classes/CommerceService.md) commerce product purchase. Each benefit
entry returned by [`Class.CommerceService:GetCommerceProductInfoAsync()`](../classes/CommerceService.md)
includes a `BenefitType` field that identifies whether the granted item is a
developer product, an individual avatar asset, or an avatar bundle.

## Items

- **DeveloperProduct** (value 0) — The benefit is a developer product whose receipt is delivered through [`Class.MarketplaceService:BindReceiptHandler()`](../classes/MarketplaceService.md) upon purchase of a commerce product.
- **AvatarAsset** (value 1) — The benefit is a single avatar asset granted to the user's inventory upon purchase of a commerce product.
- **AvatarBundle** (value 2) — The benefit is an avatar bundle granted to the user's inventory upon purchase of a commerce product.
