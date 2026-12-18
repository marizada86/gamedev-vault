---
title: "PurchaseOption"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PurchaseOption.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PurchaseOption.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PurchaseOption
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 36f9ed5090038b86f708580681cf5af57a92f73cf1485aeb1057e28d868c0e44
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PurchaseOption

Specifies the type of purchase option in a bulk purchase prompt.

- **Kind:** enum

## Description

The [`Enum.PurchaseOption`](PurchaseOption.md) enum specifies the type of purchase option when
building the `PurchaseOptions` array for
[`Class.MarketplaceService:PromptBulkPurchase()`](../classes/MarketplaceService.md).

Use `Permanent` for standard full-price purchase. `TimedOption` is deprecated.
Only one entry is allowed in `PurchaseOptions`; providing more than one throws
an error.

## Items

### TimedOption

A timed ownership option. The `Value` field specified the duration in
seconds.

- **Value:** 1
- **Tags:** Deprecated
- **Deprecated:** Timed options are deprecated.
[`Class.MarketplaceService:PromptBulkPurchase()`](../classes/MarketplaceService.md) throws an error when a
line item uses this option.

### Permanent

A permanent ownership purchase option.

- **Value:** 2
