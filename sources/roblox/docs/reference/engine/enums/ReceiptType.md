---
title: "ReceiptType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ReceiptType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ReceiptType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ReceiptType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 754973ba9f03f61ac75aa275c536871406b041fd52ee4aba9e5346c3b57dfc8d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReceiptType

`ReceiptType` is used to work with server-sided receipt processing.

- **Kind:** enum

## Description

`ReceiptType` works with [`Class.MarketplaceService:BindReceiptHandler()`](../classes/MarketplaceService.md) to
indicate the different type of receipts a developer can bind to for
processing. When you call
[`BindReceiptHandler`](../classes/MarketplaceService.md), you pass a
`ReceiptType` to specify which kind of receipt your handler should process.

`DeveloperProduct` is used for developer product purchases and provides a
`BindReceiptHandler`-based alternative to the legacy
[`ProcessReceipt`](../classes/MarketplaceService.md) callback.
`RobuxTransferSender` and `RobuxTransferReceiver` are used for Robux
transfers, described below.

For Robux transfers initiated with
[`PromptRobuxTransferAsync`](../classes/MarketplaceService.md),
two receipts are generated: one for the sender (`RobuxTransferSender`) and one
for the receiver (`RobuxTransferReceiver`). You should register handlers for
both types to fully process a transfer.

Transfer receipts are delivered to whichever server the user is currently in
once the transfer settles (the user does not need to rejoin). If the user is
offline when the transfer settles, the receipt is delivered the next time they
join a server. See
[`BindReceiptHandler`](../classes/MarketplaceService.md) for
details.

## Items

- **DeveloperProduct** (value 0) — Used for processing receipts from developer product purchases made with [`PromptProductPurchase`](../classes/MarketplaceService.md). The receipt includes `ProductId`, `CurrencyType`, and `CurrencySpent` fields. A handler bound for this type processes developer product receipts in place of the legacy [`ProcessReceipt`](../classes/MarketplaceService.md) callback; receipts with no matching bound handler fall through to `ProcessReceipt`.
- **RobuxTransferSender** (value 1) — Used for processing receipts for the user who initiated a Robux transfer. The receipt's `PlayerId` is the sender's user ID and includes a `TransferRequestId` field. Delivered immediately if the transfer settles synchronously. If receiver approval is required, delivered to the server the sender is currently in once the receiver accepts, or on the sender's next session join if they are offline.
- **RobuxTransferReceiver** (value 2) — Used for processing receipts for the user who received Robux via a transfer. The receipt's `PlayerId` is the receiver's user ID and includes a `TransferRequestId` field. Delivered to the server the receiver is currently in once the transfer settles, or on their next session join if they are offline.
