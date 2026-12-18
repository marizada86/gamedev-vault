---
title: "ReceiptDecision"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ReceiptDecision.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ReceiptDecision.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ReceiptDecision
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3cba9580ebabefc988d7b14dccf8b8265a7eeae995855b6a777d2ae10a311b74
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReceiptDecision

`ReceiptDecision` works with [`Class.MarketplaceService`](../classes/MarketplaceService.md) to indicate the
acknowledgement of receipts.

- **Kind:** enum

## Description

`ReceiptDecision` is the required return type for callbacks registered with
[`Class.MarketplaceService:BindReceiptHandler()`](../classes/MarketplaceService.md). The value you return
determines whether the receipt is marked as complete or remains unresolved for
future processing.

## Items

- **NotProcessedYet** (value 0) — The receipt has not been processed yet. Returning this value keeps the receipt unresolved so it will be redelivered to the user's handler later, either during their existing session or the next time they join a server if they have disconnected.
- **Processed** (value 1) — The receipt has been processed and all benefits have been granted. The receipt is marked as complete and will not be delivered again.
