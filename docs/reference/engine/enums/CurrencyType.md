---
title: "CurrencyType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CurrencyType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CurrencyType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CurrencyType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: add3ced4c10f1bedad0f38927e8c2db8ef2445e2aaa412c20f9b61410119ee02
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CurrencyType

The CurrencyType Enum is used with [`Class.MarketplaceService`](../classes/MarketplaceService.md) to set the
currency used.

- **Kind:** enum
- **Deprecated:** Tickets have been removed, so this Enum shouldn't need to be used.

## Description

The CurrencyType Enum is used with [`Class.MarketplaceService`](../classes/MarketplaceService.md) to set the
currency used. As tickets no longer exist on the Roblox platform, this enum is
**ignored** in most API that previously used it, such as
[`PromptPurchase`](../classes/MarketplaceService.md).

## Items

- **Default** (value 0) — Use the default currency (Robux), equivalent to not specifying a currency.
- **Robux** (value 1) — Use Robux.
- **Tix** (value 2) — Use Tickets.
