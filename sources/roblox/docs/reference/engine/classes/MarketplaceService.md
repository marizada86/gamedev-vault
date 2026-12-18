---
title: "MarketplaceService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MarketplaceService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MarketplaceService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MarketplaceService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7300c1da274424cdf2e53bbb1f4014cc8af4e42a2af75b5bf1ad83fd88162354
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MarketplaceService

The service responsible for in-experience transactions.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.MarketplaceService`](MarketplaceService.md) is responsible for in-experience transactions. The
most notable methods are
[`PromptProductPurchase`](MarketplaceService.md) and
[`PromptPurchase`](MarketplaceService.md), as well as the
callback [`ProcessReceipt`](MarketplaceService.md) which must
be defined so that developer product transactions do not fail.
[`BindReceiptHandler`](MarketplaceService.md) is a newer
alternative that processes developer product receipts (and Robux transfer
receipts) through one or more bound handlers instead of the single
`ProcessReceipt` callback.

[`Class.MarketplaceService`](MarketplaceService.md) also has methods that fetch information about
[developer products](../../../production/monetization/developer-products.md)
([`GetProductInfoAsync`](MarketplaceService.md) and
[`GetDeveloperProductsAsync`](MarketplaceService.md)),
[passes](../../../production/monetization/passes.md)
([`UserOwnsGamePassAsync()`](MarketplaceService.md)),
and other assets
([`PlayerOwnsAssetAsync`](MarketplaceService.md),
[`PlayerOwnsBundleAsync`](MarketplaceService.md)).

Understanding [`Class.MarketplaceService`](MarketplaceService.md) is the first step towards learning to
[monetize](../../../production/monetization/index.md) an experience on Roblox,
as well as learning to use [`Class.DataStoreService`](DataStoreService.md), which is responsible for
saving and loading all data related to purchases.

## Methods

### MarketplaceService:BindReceiptHandler

Registers a callback to process receipts of a specific type.

`BindReceiptHandler` registers a callback to process receipts of a
specific [`Enum.ReceiptType`](../enums/ReceiptType.md). You can use it to handle developer product
receipts ([`Enum.ReceiptType.DeveloperProduct`](../enums/ReceiptType.md)) and Robux transfer receipts
([`Enum.ReceiptType.RobuxTransferSender`](../enums/ReceiptType.md) and
[`Enum.ReceiptType.RobuxTransferReceiver`](../enums/ReceiptType.md)).

For [`Enum.ReceiptType.DeveloperProduct`](../enums/ReceiptType.md), you can register handlers in two
ways:

- **Filtered** &mdash; Pass a `filter` array of developer product IDs so
  the handler only fires for receipts whose `ProductId` is in that array.
  Use this to route specific products to dedicated handlers.
- **Catch-all** &mdash; Omit `filter` so the handler fires for any
  developer product receipt not already claimed by a filtered handler.

For developer products, `BindReceiptHandler` is an alternative to the
legacy [`ProcessReceipt`](MarketplaceService.md) callback.
A bound handler takes precedence; if no bound handler matches a developer
product receipt, it falls through to `ProcessReceipt`. This lets you adopt
`BindReceiptHandler` incrementally without removing an existing
`ProcessReceipt` callback.

The `handler` callback receives a receipt info dictionary and must return
an [`Enum.ReceiptDecision`](../enums/ReceiptDecision.md) value:

- [`Enum.ReceiptDecision.Processed`](../enums/ReceiptDecision.md) &mdash; Indicates the receipt was
  successfully processed and all benefits have been granted. The receipt
  is marked as complete.
- [`Enum.ReceiptDecision.NotProcessedYet`](../enums/ReceiptDecision.md) &mdash; Indicates the receipt has
  not been processed yet. The receipt remains unresolved and will be
  delivered again on the next opportunity.

###### Receipt Info Dictionary

The receipt info dictionary passed to the `handler` contains the following
fields:

<table size="small">
<thead>
  <tr>
    <th>Key</th>
    <th>Type</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
<tr>
  <td><code>PurchaseId</code></td>
  <td>string</td>
  <td>A unique identifier for this specific receipt.</td>
</tr>
<tr>
  <td><code>PlayerId</code></td>
  <td>number</td>
  <td>The <code>Class.Player.UserId</code> of the user associated with
  this receipt.</td>
</tr>
<tr>
  <td><code>PlaceIdWherePurchased</code></td>
  <td>number</td>
  <td>The place ID where the transaction was initiated.</td>
</tr>
<tr>
  <td><code>ReceiptType</code></td>
  <td><code>Enum.ReceiptType</code></td>
  <td>The type of this receipt.</td>
</tr>
<tr>
  <td><code>ProductId</code></td>
  <td>number</td>
  <td>The developer product ID. Only present for
  <code>Enum.ReceiptType.DeveloperProduct</code> receipts.</td>
</tr>
<tr>
  <td><code>CurrencyType</code></td>
  <td><code>Enum.CurrencyType</code></td>
  <td>The currency used for the purchase. Only present for
  <code>Enum.ReceiptType.DeveloperProduct</code> receipts.</td>
</tr>
<tr>
  <td><code>CurrencySpent</code></td>
  <td>number</td>
  <td>The amount of Robux involved in the transaction. For
  <code>Enum.ReceiptType.DeveloperProduct</code> receipts, this is the
  product's price. For
  <code>Enum.ReceiptType.RobuxTransferSender</code> receipts, this is
  the amount sent. For
  <code>Enum.ReceiptType.RobuxTransferReceiver</code> receipts, this is
  the amount received.</td>
</tr>
<tr>
  <td><code>TransferRequestId</code></td>
  <td>string</td>
  <td>The transfer request ID from
  <code>Class.MarketplaceService:PromptRobuxTransferAsync()</code>. Only
  present for <code>Enum.ReceiptType.RobuxTransferSender</code> and
  <code>Enum.ReceiptType.RobuxTransferReceiver</code> receipts.</td>
</tr>
</tbody>
</table>

###### Receipt Timing

For Robux transfer receipts, `handler` is invoked once the transfer
settles. A settled receipt is delivered to whichever server the user is
currently in (the user does not need to rejoin).

- [`Enum.ReceiptType.RobuxTransferReceiver`](../enums/ReceiptType.md) &mdash; Delivered to the server
  the receiver is currently in once the transfer settles. If the receiver
  is offline at that time, delivery happens the next time they join a
  server.
- [`Enum.ReceiptType.RobuxTransferSender`](../enums/ReceiptType.md) &mdash; Delivered immediately if
  the transfer settles synchronously. If the transfer is gated on receiver
  approval (for example, parental consent), delivery happens once the
  receiver accepts, to whichever server the sender is currently in or on
  their next join if they are offline.

For developer product receipts, `handler` is invoked when the purchase
completes while the buyer is on a server. If the handler returns
[`Enum.ReceiptDecision.NotProcessedYet`](../enums/ReceiptDecision.md), or the buyer is not reachable, the
receipt remains unresolved and is redelivered on a later opportunity or
the next time the buyer joins a server.

The user must be on a server for `handler` to fire.

###### Errors

This method throws an error if:

- A handler is already registered for the same [`Enum.ReceiptType`](../enums/ReceiptType.md) and
  product ID combination.
- A catch-all handler is already registered for the same
  [`Enum.ReceiptType`](../enums/ReceiptType.md).

- **Code samples:** MarketplaceService-BindReceiptHandler1, MarketplaceService-BindReceiptHandler2
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `transactionType` (`ReceiptType`) — The [`Enum.ReceiptType`](../enums/ReceiptType.md) indicating which kind of receipt to handle.
- `handler` (`Function`) — A callback function that receives a receipt info dictionary and must return an [`Enum.ReceiptDecision`](../enums/ReceiptDecision.md) value.
- `filter` (`Array?`) — An optional array of product IDs. When provided, the handler only fires for receipts matching those product IDs. Not supported for `RobuxTransferSender` or `RobuxTransferReceiver` receipt types.

**Returns**

- `RBXScriptConnection` — A [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) that can be disconnected to unregister the handler.

### MarketplaceService:GetDeveloperProductsAsync

Returns a [`Class.Pages`](Pages.md) object which contains information for all of the
current experience's developer products.

Returns a [`Class.Pages`](Pages.md) object which contains information for all of the
current experience's
[developer products](../../../production/monetization/developer-products.md).

- **Tags:** Yields
- **Code samples:** MarketplaceService-GetDeveloperProductsAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Returns**

- `Instance` — A [`Class.Pages`](Pages.md) object whose entries describe the current experience's developer products.

### MarketplaceService:GetProductInfo

Returns the product information of an asset using its asset ID.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`GetProductInfoAsync()`](MarketplaceService.md).
- **Code samples:** MarketplaceService-GetProductInfo1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `assetId` (`int64`) — The asset ID of the specified product.
- `infoType` (`InfoType`, default `Asset`) — An [`Enum.InfoType`](../enums/InfoType.md) enum value specifying the type of information being retrieved.

**Returns**

- `Dictionary` — A dictionary containing information about the queried item, described in the previous tables.

### MarketplaceService:GetProductInfoAsync

Returns the product information of an asset using its asset ID.

This method provides information about an asset,
[developer product](../../../production/monetization/developer-products.md),
or [pass](../../../production/monetization/passes.md) based on the asset
ID and the [`Enum.InfoType`](../enums/InfoType.md). If an item with the given ID does not exist,
this method throws an error.

Information about the queried item is provided in a dictionary with the
following keys. Note that not all information is provided or necessarily
relevant for the kind of product you're querying.

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>Name</code></td>
	  <td>string</td>
	  <td>The name shown on the asset's page.</td>
  </tr>
	<tr>
	  <td><code>Description</code></td>
	  <td>string</td>
	  <td>The description shown on the asset's page; can be <code>nil</code> if blank.</td>
  </tr>
	<tr>
	  <td><code>PriceInRobux</code></td>
	  <td>number</td>
	  <td>The cost of purchasing the asset using Robux.</td>
  </tr>
  <tr>
	  <td><code>UserBasePriceInRobux</code></td>
	  <td>number</td>
	  <td>The base price of the asset in Robux before any discounts are applied.</td>
  </tr>
  <tr>
	  <td><code>PriceDiscountDetails</code></td>
	  <td>Array</td>
	  <td>An ordered list of discounts representing the difference between <code>UserBasePriceInRobux</code> and <code>PriceInRobux</code>. Each entry contains the following keys:</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
	  <td><code>Type</code>: The type of discount. <code>"RobloxPlusSubscription"</code> indicates that the discount was applied due to the user’s Roblox Plus subscription.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
	  <td><code>AmountInRobux</code>: number — The value of the discount in Robux.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
	  <td><code>Percent</code>: number — The percentage of the discount.</td>
  </tr>
  <tr>
	  <td><code>ProductId</code></td>
	  <td>number</td>
	  <td>The product ID if <code>Enum.InfoType</code> is <code>Product</code>.</td>
  </tr>
  <tr>
	  <td><code>ProductType</code></td>
	  <td>string</td>
	  <td>A string describing what the product is. Not to be confused with <code>Enum.MarketplaceProductType</code>.</td>
  </tr>
	<tr>
	  <td><code>Created</code></td>
	  <td>string</td>
	  <td>Timestamp of when the asset was created, for example <code>2022-01-02T10:30:45Z</code>. Formatted using ISO 8601.</td>
  </tr>
	<tr>
	  <td><code>Updated</code></td>
	  <td>string</td>
	  <td>Timestamp of when the asset was last updated by its creator, for example <code>2022-02-12T11:22:15Z</code>. Formatted using ISO 8601.</td>
  </tr>
	<tr>
	  <td><code>ContentRatingTypeId</code></td>
	  <td>number</td>
	  <td>Indicates whether the item is marked as 13+ in catalog.</td>
  </tr>
	<tr>
	  <td><code>MinimumMembershipLevel</code></td>
	  <td>number</td>
	  <td>The minimum subscription level necessary to purchase the item.</td>
  </tr>
	<tr>
	  <td><code>IsPublicDomain</code></td>
	  <td>boolean</td>
	  <td>Describes whether the asset can be taken for free.</td>
  </tr>
  <tr>
	  <td><code>TargetId</code></td>
	  <td>number</td>
	  <td>The ID of the product or asset.</td>
  </tr>
  </tbody>
</table>

###### Creator Information

<table size="small">
  <thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>Creator</code></td>
	  <td>table</td>
	  <td>Dictionary table of information describing the creator of the asset, containing the following fields:</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>CreatorType</code>: Either <code>User</code> or <code>Group</code>.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>CreatorTargetId</code>: The ID of the creator user or group.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>HasVerifiedBadge</code>: Boolean of whether the creator has a verified badge.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>Name</code>: The name/username of the creator.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>Id</code>: Use <code>CreatorTargetId</code> instead.</td>
  </tr>
  </tbody>
</table>

###### Asset Information

<table size="small">
  <thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>AssetId</code></td>
	  <td>number</td>
	  <td>The asset ID if <code>Enum.InfoType</code> is <code>Asset</code>.</td>
  </tr>
	<tr>
	  <td><code>AssetTypeId</code></td>
	  <td>number</td>
	  <td>The type of asset. See <code>Enum.AssetType</code> for the asset type ID numbers.</td>
  </tr>
  <tr>
	  <td><code>IconImageAssetId</code></td>
	  <td>number</td>
	  <td>The asset ID of the product's icon, or <code>0</code> if there isn't one.</td>
  </tr>
	<tr>
	  <td><code>IsForSale</code></td>
	  <td>boolean</td>
	  <td>Describes whether the asset is purchasable.</td>
  </tr>
	<tr>
	  <td><code>IsLimited</code></td>
	  <td>boolean</td>
	  <td>Describes whether the asset is a Roblox Limited that is no longer (if ever) sold.</td>
  </tr>
	<tr>
	  <td><code>IsLimitedUnique</code></td>
	  <td>boolean</td>
	  <td>Describes whether the asset is a unique Roblox Limited ("Limited&nbsp;U") item that only has a fixed number sold.</td>
  </tr>
	<tr>
	  <td><code>IsNew</code></td>
	  <td>boolean</td>
	  <td>Describes whether the asset is marked as "new" in the catalog.</td>
  </tr>
	<tr>
	  <td><code>Remaining</code></td>
	  <td>number</td>
	  <td>The remaining number of times a limited unique item may be sold.</td>
  </tr>
	<tr>
	  <td><code>Sales</code></td>
	  <td>number</td>
	  <td>The number of times the asset has been sold.</td>
  </tr>
  </tbody>
</table>

###### Collectibles Information

<table size="small">
  <thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
  <tr>
	  <td><code>CollectibleItemId</code></td>
	  <td>string</td>
	  <td>The unique item ID of the collectible.</td>
  </tr>
	<tr>
	  <td><code>CollectibleProductId</code></td>
	  <td>string</td>
	  <td>The unique product ID of the collectible.</td>
  </tr>
  <tr>
	  <td><code>CollectiblesItemDetails</code></td>
	  <td>table</td>
	  <td>Dictionary table of information describing the collectible, containing the following fields:</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>CollectibleLowestAvailableResaleItemInstanceId</code>: The unique item instance ID of the lowest available resale for the collectible.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>CollectibleLowestAvailableResaleProductId</code>: The unique product ID of the lowest available resale for the collectible.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>CollectibleLowestResalePrice</code>: The lowest resale price for the collectible in Robux.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>IsForSale</code>: Boolean of whether the collectible is available for sale (not resale).</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>IsLimited</code>: Boolean of whether or not the collectible is limited.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
    <td><code>TotalQuantity</code>: The total quantity of the collectible available for purchase (not resale).</td>
  </tr>
  </tbody>
</table>

###### Sale Location Settings

<table size="small">
  <thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>CanBeSoldInThisGame</code></td>
	  <td>boolean</td>
	  <td>Describes whether the asset is purchasable in the current experience.</td>
  </tr>
  <tr>
	  <td><code>SaleLocation</code></td>
	  <td>table</td>
	  <td>Dictionary table of information describing where the item can be sold, containing the following fields:</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
	  <td><code>SaleLocationType</code>: The type of sale location setting. See <code>Enum.ProductLocationRestriction</code> for the sale location setting ID numbers.</td>
  </tr>
  <tr>
	  <td colspan="2"></td>
	  <td><code>UniverseIds</code>: Array table of universes in which the item can be sold (not currently implemented).</td>
  </tr>
  </tbody>
</table>

###### Timed Options

<table size="small">
  <thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
  <tr>
	  <td><code>TimedOptions</code> <i>(deprecated)</i></td>
	  <td>array</td>
	  <td>No longer returned. Timed options are deprecated; scripts that read this field should treat it as absent.</td>
  </tr>
  </tbody>
</table>

###### Batching behavior

This method is **Transparent Batching capable**. If you spawn multiple
calls concurrently using `task.spawn`, the engine automatically combines
them into fewer HTTP requests behind the scenes. This is faster and helps
you avoid rate limits. See
[Transparent Batching](../../../scripting/transparent-batching.md) for
details and a code example.

- **Tags:** Yields
- **Code samples:** MarketplaceService-GetProductInfo1, MarketplaceService-GetProductInfo2, MarketplaceService-GetProductInfo-TransparentBatching
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `assetId` (`int64`) — The asset ID of the specified product.
- `infoType` (`InfoType`, default `Asset`) — An [`Enum.InfoType`](../enums/InfoType.md) enum value specifying the type of information being retrieved.

**Returns**

- `Dictionary` — A dictionary containing information about the queried item, described in the previous tables.

### MarketplaceService:GetRobloxSubscriptionDetailsAsync

Returns the subscription details for the given user for the Roblox
Subscription ecosystem.

This method is a streamlined endpoint to check for a single, platform-wide
Roblox subscription product. By providing `StartTime` (conditionally) and
`IsOriginExperience` to reward long-term loyalists without compromising
user data across the platform.

The returned dictionary contains the following fields:

<table size="small">
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>IsSubscribed</code></td>
      <td>bool</td>
      <td>Returns true if the user has an active Roblox Subscription membership.</td>
    </tr>
    <tr>
      <td><code>IsOriginExperience</code></td>
      <td>bool</td>
      <td>Returns true if the user originally subscribed to Roblox Subscription while inside the current Experience (Universe).</td>
    </tr>
    <tr>
      <td><code>StartTime</code></td>
      <td>DateTime?</td>
      <td>A <code>Datatype.DateTime</code> object representing the time when the user’s subscription period first began. Note: For privacy reasons, this field is only returned if <code>IsOriginExperience</code> is true. If the user subscribed in a different experience or on the web, this field will be nil.</td>
    </tr>
  </tbody>
</table>

- **Tags:** Yields
- **Code samples:** MarketplaceService-GetRobloxSubscriptionDetailsAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `user` (`Player`) — The user regarding whom to check the subscription status.

**Returns**

- `Dictionary` — A dictionary containing subscription details such as `IsSubscribed`, `IsOriginExperience`, and optionally `StartTime`.

### MarketplaceService:GetSubscriptionProductInfoAsync

Returns the product information of a subscription for the given
`subscriptionId`.

Returns the product information of a subscription for the given
`subscriptionId`. Because it returns a localized price, you can only call
this method from a [`Class.Script`](Script.md) with [`Enum.RunContext.Client`](../enums/RunContext.md).

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>Name</code></td>
	  <td>string</td>
	  <td>The name of the subscription product.</td>
  </tr>
	<tr>
	  <td><code>Description</code></td>
	  <td>string</td>
	  <td>The description of the subscription product.</td>
  </tr>
	<tr>
	  <td><code>IconImageAssetId</code></td>
	  <td>number</td>
    <td>The asset ID of the subscription product icon.</td>
  </tr>
	<tr>
	  <td><code>SubscriptionPeriod</code></td>
	  <td><code>Enum.SubscriptionPeriod</code></td>
    <td>The duration of the subscription (for example, <code>Month</code>, <code>Year</code>, etc.).</td>
  </tr>
	<tr>
	  <td><code>DisplayPrice</code></td>
	  <td>string</td>
    <td>Localized price with the appropriate currency symbol for display (for example, <code>$4.99</code>). For users in unsupported countries, <code>DisplayPrice</code> returns a string without specific price information.</td>
  </tr>
	<tr>
	  <td><code>DisplaySubscriptionPeriod</code></td>
	  <td>string</td>
    <td>Localized subscription period text for display (for example, <code>/month</code>). Can be used together with <code>DisplayPrice</code>.</td>
  </tr>
	<tr>
	  <td><code>SubscriptionProviderName</code></td>
	  <td>string</td>
    <td>Name of the subscription benefit provider (for example, the name of the associated experience).</td>
  </tr>
	<tr>
	  <td><code>IsForSale</code></td>
	  <td>boolean</td>
	  <td>True if the subscription product is available for sale.</td>
  </tr>
  <tr>
	  <td><code>PriceTier</code></td>
	  <td>number</td>
	  <td>A number that can be used to compare the price of different subscription products. This is not the actual price of the subscription (for example, 499).</td>
  </tr>
  <tr>
      	  <td><code>PriceInRobux</code></td>
      	  <td>number</td>
      	  <td>The equivalent cost of the subscription in Robux. Returns 0 if the subscription product is not available to be purchased in Robux.</td>
  </tr>
  </tbody>
</table>

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `subscriptionId` (`string`) — The ID of the subscription to check.

**Returns**

- `Dictionary` — A dictionary containing the subscription product information described in the following table.

### MarketplaceService:GetUsersPriceLevelsAsync

Returns the regionalized price levels of users, representing the
recommended price for an item in each user's regional market.

Returns the regionalized price levels of users, representing the
recommended price for an item in each user's regional market. For example,
a price level of 100 means that the suggested price for that user (based
on their region and purchasing power) is 100 Robux.

See
[Protect your trades and gifts](../../../production/monetization/regional-pricing.md#protect-your-trades-and-gifts)
for more information.

- **Tags:** Yields
- **Code samples:** MarketplaceService-GetUsersPriceLevelAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `userIds` (`List<number>`) — An array of user IDs.

**Returns**

- `List<PriceLevelInfo>` — Returns an array of `PriceLevelInfo` objects with a dictionary where the keys are user IDs (strings) and their values are the corresponding price levels (integers between 1 and 1000).

### MarketplaceService:GetUserSubscriptionDetailsAsync

Returns a table that contains the details of the user's subscription for a
given `subscriptionId`.

Returns a dictionary table containing the details of the user's
subscription for the given `subscriptionId`. The table contains the
following keys:

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>SubscriptionState</code></td>
	  <td><code>Enum.SubscriptionState</code></td>
	  <td>Current state of this particular subscription.</td>
  </tr>
	<tr>
	  <td><code>NextRenewTime</code></td>
	  <td><code>Datatype.DateTime</code></td>
	  <td>
      Renewal time for this current subscription. May be in the past if the subscription is in
      <code>Enum.SubscriptionState.SubscribedRenewalPaymentPending|SubscribedRenewalPaymentPending</code> state. This
      field is will be <code>nil</code> if the subscription will not renew, is <code>Enum.SubscriptionState.Expired|Expired</code>, or the user never subscribed.
    </td>
  </tr>
  <tr>
	  <td><code>ExpireTime</code></td>
	  <td><code>Datatype.DateTime</code></td>
	  <td>
      When this subscription expires. This field will be <code>nil</code>
      if the subscription is not cancelled or the user never subscribed.
    </td>
  </tr>
  <tr>
	  <td><code>ExpirationDetails</code></td>
	  <td><code>Library.table</code></td>
	  <td>
      Table containing the details of the subscription expiration. This
      field will be <code>nil</code> if the subscription is not in the
      <code>Enum.SubscriptionState.Expired|Expired</code> state. If populated, the table contains a <code>ExpirationReason</code> key of type <code>Enum.SubscriptionExpirationReason</code> describing why the subscription is expired.
    </td>
  </tr>
  </tbody>
</table>

Note that this method can only be called from a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) of
[`Server`](../enums/RunContext.md). If you only need to determine the
`IsSubscribed` status of a user, it's recommended to use
[`GetUserSubscriptionStatusAsync`](MarketplaceService.md)
as it is faster and more efficient for that particular purpose.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) object whose subscription details you want to check.
- `subscriptionId` (`string`) — The ID of the subscription to check.

**Returns**

- `Dictionary` — A dictionary containing the user's subscription details described in the following table.

### MarketplaceService:GetUserSubscriptionPaymentHistoryAsync

Returns an [`Array`](../libraries/table.md) that contains up to one year of the
user's subscription payment history for the given `subscriptionId`.

Returns an [`Array`](../libraries/table.md) that contains up to one year of the
user's subscription payment history for the given `subscriptionId`, sorted
from the most recent status to the least recent. You can only call this
method from a [`Class.Script`](Script.md) with [`Enum.RunContext.Server`](../enums/RunContext.md).

Each entry in the payment history [`Array`](../libraries/table.md) contains the
following keys:

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>CycleStartTime</code></td>
	  <td><code>Datatype.DateTime</code></td>
	  <td><code>Datatype.DateTime</code> at the start of this particular subscription period.</td>
  </tr>
	<tr>
	  <td><code>CycleEndTime</code></td>
	  <td><code>Datatype.DateTime</code></td>
	  <td><code>Datatype.DateTime</code> at the end of this particular subscription period.</td>
  </tr>
  <tr>
	  <td><code>PaymentStatus</code></td>
	  <td><code>Enum.SubscriptionPaymentStatus</code></td>
	  <td><code>Enum.SubscriptionPaymentStatus.Paid</code> if the user paid for this particular subscription period.
    <code>Enum.SubscriptionPaymentStatus.Refunded</code> if the user refunded this particular subscription period.
    </td>
  </tr>
  </tbody>
</table>

###### Payment History Length

Only creators affiliated with the subscription product can access up to
**one year** worth of the user's subscription payment history.
Non-associated creators can only get the user's **current** subscription
payment status or an empty [`Array`](../libraries/table.md) if the user has no active
subscription.

###### Grace Period

Subscription renewal payments can have some processing time. Payment
history doesn't return a table for this period. However, in order to
preserve a user's subscription experience during the processing period,
[`GetUserSubscriptionStatusAsync`](MarketplaceService.md)
returns `IsSubscribed: true` for the given user. Don't grant durable items
or currency type subscription benefits to the user until after payment has
been confirmed for the current cycle.

For example, on August 31, 2023, User A's Subscription B is up for
renewal. On September 1, 2023, the payment has yet to be processed. If you
call
[`GetUserSubscriptionPaymentHistoryAsync`](MarketplaceService.md)
on September 1, 2023 on User A for Subscription B, the first entry of the
return value is:

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Value</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>CycleStartTime</code></td>
	  <td>...</td>
  </tr>
	<tr>
	  <td><code>CycleEndTime</code></td>
	  <td>August 31, 2023</td>
  </tr>
  <tr>
	  <td><code>PaymentStatus</code></td>
	  <td><code>Enum.SubscriptionPaymentStatus.Paid</code></td>
  </tr>
  </tbody>
</table>

Note that since the user is within the grace period, the cycle they have
yet to pay for (September 1, 2023) does not appear in the return value at
all. This field only populates after the payment has been received and
processed.

At the same time,
[`GetUserSubscriptionStatusAsync`](MarketplaceService.md)
returns the following result until the renewal payment process fails or
the user cancels:

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Return</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>IsSubscribed</code></td>
	  <td>True</td>
  </tr>
	<tr>
	  <td><code>IsRenewing</code></td>
	  <td>True</td>
  </tr>
  </tbody>
</table>

- **Tags:** Yields
- **Code samples:** MarketplaceService-GetUserSubscriptionPaymentHistoryAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) whose subscription payment history you want to retrieve.
- `subscriptionId` (`string`) — The ID of the subscription whose payment history you want to retrieve.

**Returns**

- `Array` — An array of payment-history entries, ordered from most recent to least recent, as described in the following table.

### MarketplaceService:GetUserSubscriptionStatusAsync

Returns a [`Library.table`](../libraries/table.md) that contains the subscription status of the
user for the given `subscriptionId`.

Returns a [`Library.table`](../libraries/table.md) that contains the subscription status of the
user for the given `subscriptionId`. The table contains the following
keys:

<table size="small">
	<thead>
	  <tr>
	    <th>Key</th>
	    <th>Type</th>
	    <th>Description</th>
	  </tr>
	</thead>
  <tbody>
	<tr>
	  <td><code>IsSubscribed</code></td>
	  <td>boolean</td>
	  <td>True if the user's subscription is active.</td>
  </tr>
	<tr>
	  <td><code>IsRenewing</code></td>
	  <td>boolean</td>
	  <td>True if the user is set to renew this subscription after the current subscription period ends.</td>
  </tr>
  </tbody>
</table>

Note that `IsSubscribed` will be `true` only when a user has purchased the
subscription and the payment has been successfully processed. If the
payment for a user's initial subscription purchase is still processing or
has failed, `IsSubscribed` returns `false`. To understand when a user's
subscription status has changed, see the
[`Class.Players.UserSubscriptionStatusChanged`](Players.md) event.

- **Tags:** Yields
- **Code samples:** MarketplaceService-GetUserSubscriptionStatusAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) object whose subscription status you want to check.
- `subscriptionId` (`string`) — The ID of the subscription to check for.

**Returns**

- `Dictionary` — A dictionary containing the user's subscription status described in the following table.

### MarketplaceService:OpenShop

Opens a personalized in-game Shop for the given player.

Opens an [in-game Shop](../../../production/monetization/shop.md) as an
overlay window for the given [`Class.Player`](Player.md). Shop displays a personalized
list of the experience's
[passes](../../../production/monetization/passes.md) and
[developer products](../../../production/monetization/developer-products.md)
ranked for the user.

A default Shop is generated automatically for every game and requires no
additional developer setup. You can customize which items appear in the
shop from Creator Hub.

This method can be called from either a server [`Class.Script`](Script.md) or a
[`Class.LocalScript`](LocalScript.md). When called from a [`Class.LocalScript`](LocalScript.md), `player` must
match the local player.

You can call this method in response to any user action, such as a button
click, the player reaching a specific location, or joining the experience.

- **Code samples:** MarketplaceService-OpenShop
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) for whom to open the shop. If called from a [`Class.LocalScript`](LocalScript.md), this must be the local player.

**Returns**

- `()`

### MarketplaceService:PlayerOwnsAsset

Returns whether the given user has the given asset.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`PlayerOwnsAssetAsync()`](MarketplaceService.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) whose inventory is tested for ownership of the given asset.
- `assetId` (`int64`) — The asset ID for which the given player's inventory is tested.

**Returns**

- `boolean` — Indicates whether the given player's inventory contains the given asset.

### MarketplaceService:PlayerOwnsAssetAsync

Returns whether the given user has the given asset.

Returns whether the inventory of a specific user contains an asset, based
on the asset ID. This method throws an error if the query fails, so you
should wrap calls to this method in `pcall()`.

Calling this method from a [`Class.LocalScript`](LocalScript.md) for another player whose
inventory visibility isn't **Everyone** can throw an error (HTTP 403), for
example if their inventory is visible only to friends and the local player
isn't their friend.

For [`Class.Players.LocalPlayer`](Players.md), this method can be called from a
[`Class.LocalScript`](LocalScript.md) with any inventory visibility setting. To check
ownership for other players without inventory visibility restrictions,
call this method from a server [`Class.Script`](Script.md).

- This method should **not** be used for
  [passes](../../../production/monetization/passes.md) since they use a
  separate ID system. Legacy passes that still depend on an asset ID
  should use
  [`UserOwnsGamePassAsync()`](MarketplaceService.md)
  instead of this method.
- This method cannot be used to check for
  [developer products](../../../production/monetization/developer-products.md)
  since they can be purchased multiple times but not owned themselves.
  Instead, use a [data store](../../../cloud-services/data-stores) to save
  when a user buys a developer product.

- **Tags:** Yields
- **Code samples:** MarketplaceService-PlayerOwnsAsset1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) whose inventory is tested for ownership of the given asset.
- `assetId` (`int64`) — The asset ID for which the given player's inventory is tested.

**Returns**

- `boolean` — Indicates whether the given player's inventory contains the given asset.

### MarketplaceService:PlayerOwnsBundle

Returns whether the given player owns the given bundle.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method has been superseded by
[`PlayerOwnsBundleAsync()`](MarketplaceService.md).
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose inventory is tested for ownership of the given bundle.
- `bundleId` (`int64`) — The bundle ID for which the given player's inventory is tested.

**Returns**

- `boolean` — Indicates whether the given player's inventory contains the given bundle.

### MarketplaceService:PlayerOwnsBundleAsync

Returns whether the given player owns the given bundle.

Returns whether the inventory of a specific user contains a bundle, based
on the bundle ID. This method throws an error if the query fails, so you
should wrap calls to this method in `pcall()`.

Calling this method from a [`Class.LocalScript`](LocalScript.md) for another player whose
inventory visibility isn't **Everyone** can throw an error (HTTP 403), for
example if their inventory is visible only to friends and the local player
isn't their friend.

For [`Class.Players.LocalPlayer`](Players.md), this method can be called from a
[`Class.LocalScript`](LocalScript.md) with any inventory visibility setting. To check
ownership for other players without inventory visibility restrictions,
call this method from a server [`Class.Script`](Script.md).

- **Tags:** Yields
- **Code samples:** MarketplaceService-PlayerOwnsBundle1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose inventory is tested for ownership of the given bundle.
- `bundleId` (`int64`) — The bundle ID for which the given player's inventory is tested.

**Returns**

- `boolean` — Indicates whether the given player's inventory contains the given bundle.

### MarketplaceService:PromptBulkPurchase

Prompts a user to purchase multiple avatar items with the given `assetId`
or `bundleId`.

Prompts a user to purchase multiple avatar items with the given `assetId`
or `bundleId`. Does not work with non-avatar items.

`PromptBulkPurchase` only allows prompting from server scripts.

For limited items, original copies are prompted until they run out,
regardless of the price. Once original copies are out, resale copies are
prompted.

A maximum of 20 items can be added to a single bulk purchase prompt.

###### PurchaseOptions

Each line item can optionally include a `PurchaseOptions` array to control
which purchase option appears in the prompt. If omitted, the user is
prompted for a permanent purchase only (default behavior).

Timed options are deprecated. [`Enum.PurchaseOption.TimedOption`](../enums/PurchaseOption.md) is no
longer accepted, and passing it throws an error. Use
[`Enum.PurchaseOption.Permanent`](../enums/PurchaseOption.md) or omit `PurchaseOptions`.

`PurchaseOptions` currently supports only one entry. If more than one
option is provided, the API throws an error.

Each entry in `PurchaseOptions` contains:

<table size="small">
  <thead>
    <tr>
      <th>Key</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>Type</code></td>
    <td>Enum</td>
    <td><code>Enum.PurchaseOption.Permanent</code> for standard purchase. <code>Enum.PurchaseOption.TimedOption</code> is deprecated and throws an error.</td>
  </tr>
  <tr>
    <td><code>Value</code> <i>(deprecated)</i></td>
    <td>number</td>
    <td>Only used with <code>TimedOption</code>.</td>
  </tr>
  </tbody>
</table>

- **Code samples:** Prompt-Bulk-Purchase-Local, Prompt-Bulk-Purchase-Server
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Player`) — The user to prompt to purchase items.
- `lineItems` (`Array`) — An array of avatar items to be included in the bulk purchase. Each line item contains the following structure: ```lua {   Type: MarketplaceProductType,   Id: string,   PurchaseOptions: { {Type: PurchaseOption, Value: number?} }? } ``` Each line item contains the following pairs: - `Type`: The corresponding [`Enum.MarketplaceProductType`](../enums/MarketplaceProductType.md) (Enum). - `Id`: The ID of the asset or bundle. - `PurchaseOptions`: Optional. An array containing a single purchase   option to display in the prompt. If omitted, the permanent purchase   is prompted. See the PurchaseOptions section below for details.
- `options` (`Dictionary`) — Not available at this time.

**Returns**

- `()`

### MarketplaceService:PromptBundlePurchase

Prompts a user to purchase a bundle with the given `bundleId`.

Prompts a user to purchase a bundle with the given `bundleId`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) to prompt.
- `bundleId` (`int64`) — The ID of the bundle to purchase.

**Returns**

- `()`

### MarketplaceService:PromptCancelSubscription

Prompts a user to cancel a subscription for the given `subscriptionId`.

Prompts a user to cancel a subscription for the given `subscriptionId`.
Once the user successfully cancels the subscription, the
[`Class.Players.UserSubscriptionStatusChanged`](Players.md) event fires.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) to prompt.
- `subscriptionId` (`string`) — The ID of the subscription to cancel.

**Returns**

- `()`

### MarketplaceService:PromptGamePassPurchase

Prompts a user to purchase a pass with the given `gamePassId`.

Prompts a user to purchase a
[pass](../../../production/monetization/passes.md) with the given
`gamePassId`.

You can only prompt purchases of passes that belong to the current game.
Purchases of passes from other games fail, even if you own both games.

In Studio, mocked purchases don't check that the pass belongs to the
current game, so prompting a pass purchase from another game might appear
to succeed. Before you publish, verify that the `gamePassId` belongs to
the current game.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) to prompt.
- `gamePassId` (`int64`) — The pass ID to purchase. This is the `TargetId` returned by [`GetProductInfo()`](MarketplaceService.md) when [`Enum.InfoType`](../enums/InfoType.md) is `GamePass`. It is not the pass's asset ID and not its `ProductId`.

**Returns**

- `()`

### MarketplaceService:PromptPremiumPurchase

Prompts a user to purchase Roblox Premium.

Prompts a user to purchase
[Roblox Premium](https://www.roblox.com/premium/membership). To learn more
about Premium and about incorporating Premium incentives into your
experience, see
[Engagement-based payouts](../../../production/monetization/engagement-based-payouts.md).

###### See Also

- [`Class.MarketplaceService.PromptPremiumPurchaseFinished`](MarketplaceService.md) which fires
  when the Premium purchase UI closes.
- [`Class.Players.PlayerMembershipChanged`](Players.md) which fires when the server
  recognizes that a user's membership has changed.

- **Tags:** Deprecated
- **Deprecated:** This method has been superseded by
[`PromptRobloxSubscriptionPurchase()`](MarketplaceService.md).
- **Code samples:** prompt-premium-upsell
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The user being prompted to purchase Premium.

**Returns**

- `()`

### MarketplaceService:PromptProductPurchase

Prompts a user to purchase a developer product with the given `productId`.

Prompts a user to purchase a
[developer product](../../../production/monetization/developer-products.md)
with the given `productId`.

You can only prompt purchases of developer products that belong to the
current game. Purchases of developer products from other games fail, even
if you own both games.

In Studio, mocked purchases don't check that the product belongs to the
current game, so prompting a product purchase from another game might
appear to succeed. Before you publish, verify that the `productId` belongs
to the current game.

- **Code samples:** MarketplaceService-PromptProductPurchase1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) to prompt.
- `productId` (`int64`) — The ID of the developer product to purchase.
- `equipIfPurchased` (`boolean`, default `true`) — Ignored.
- `currencyType` (`CurrencyType`, default `Default`) — Ignored.

**Returns**

- `()`

### MarketplaceService:PromptPurchase

Prompts a user to purchase an item with the given `assetId`. Does not work
for USD Creator Store purchases.

Prompts a user to purchase an item with the given `assetId`.

- This does not work for
  [USD Creator Store](../../../production/creator-store.md) purchases.
- If the item has the
  [Sale Location](../../../marketplace/publish-to-marketplace.md#sale-location)
  set as `Experience By Place ID (API Only)`, you must call
  [`Class.MarketplaceService:PromptPurchase`](MarketplaceService.md) from a server script.
- If prompting a purchase of a
  [limited](../../../marketplace/marketplace-fees-and-commissions.md#limiteds)
  item:
  - (Recommended) Server requests prompt original copies until they run
    out, regardless of the price. Once original copies run out, resale
    copies are prompted.
  - Client requests prompt from the lowest resale price even if original
    copies are available.

- **Code samples:** MarketplaceService-PromptPurchase1, market
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) to prompt.
- `assetId` (`int64`) — The ID of the asset to purchase.
- `equipIfPurchased` (`boolean`, default `true`) — Ignored.
- `currencyType` (`CurrencyType`, default `Default`) — Ignored.

**Returns**

- `()`

### MarketplaceService:PromptRobloxSubscriptionPurchase

Prompts a user to purchase a Roblox Plus subscription.

Prompts a user to purchase a Roblox Plus subscription. When the user
successfully subscribes, any experience-defined rewards for the upsell are
granted automatically through the engine API.

###### See Also

- [`Class.MarketplaceService.PromptRobloxSubscriptionPurchaseFinished`](MarketplaceService.md)
  which fires when the Roblox Plus purchase UI closes.
- [`Class.Player.HasRobloxSubscription`](Player.md) which can be observed via
  [`Class.Instance:GetPropertyChangedSignal()`](Instance.md) to detect when a user's
  subscription status changes.

- **Code samples:** MarketplaceService-PromptRobloxSubscriptionPurchase
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) to be prompted to purchase Roblox Plus.

**Returns**

- `()`

### MarketplaceService:PromptRobuxTransferAsync

Initiates a Robux transfer from the sender to another user.

`PromptRobuxTransferAsync` initiates a Robux transfer from the `sender` to
the user specified by `receiverUserId`. This is a server-only method and
must be called from a [`Class.Script`](Script.md) with `RunContext` set to `Server`.

After a successful transfer, both the sender and receiver will have
receipts delivered to their respective
[`BindReceiptHandler`](MarketplaceService.md)
callbacks:

- The sender's receipt has [`Enum.ReceiptType.RobuxTransferSender`](../enums/ReceiptType.md).
- The receiver's receipt has [`Enum.ReceiptType.RobuxTransferReceiver`](../enums/ReceiptType.md).

Both receipts include a `TransferRequestId` field matching the
`transferRequestId` returned by this method, which you can use for logging
or to correlate sender and receiver receipts.

###### Receipt Timing

Both receipts are delivered to whichever server the corresponding user is
currently in once the transfer settles (neither side needs to rejoin). If
a transfer is gated on receiver approval, for example parental consent for
the receiver's account, it does not settle until approval lands; receipts
are delivered after that point.

- **Receiver receipt** is delivered to the server the receiver is
  currently in once the transfer settles, or on their next session join if
  they are offline.
- **Sender receipt** is delivered immediately if the transfer settles
  synchronously. If approval is required, it is delivered to the server
  the sender is currently in once the receiver accepts, or on the sender's
  next session join if they are offline.

###### Errors

This method throws an error if:

- The `sender` is not a valid [`Class.Player`](Player.md) instance.
- `receiverUserId` is not a positive integer.
- `amount` is not a positive integer.
- The method is called from the client instead of the server.

- **Tags:** Yields
- **Code samples:** MarketplaceService-PromptRobuxTransferAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `sender` (`Player`) — The [`Class.Player`](Player.md) initiating the transfer. Must be a valid player currently in the server.
- `receiverUserId` (`int64`) — The [`UserId`](Player.md) of the user who will receive the Robux.
- `amount` (`int64`) — The amount of Robux to transfer. Must be a positive integer.

**Returns**

- `string` — A string `transferRequestId` that uniquely identifies this transfer request. Use this ID to correlate with receipts delivered through [`BindReceiptHandler`](MarketplaceService.md).

### MarketplaceService:PromptSubscriptionPurchase

Prompts a user to purchase a subscription for the given `subscriptionId`.

Prompts a user to purchase a subscription for the given `subscriptionId`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) object to be prompted to subscribe.
- `subscriptionId` (`string`) — The ID of the subscription to subscribe to.

**Returns**

- `()`

### MarketplaceService:PromptVIPServerPurchase

Prompts a user to purchase a VIP server for the current experience.

Prompts a user to purchase a VIP server for the current experience. Roblox
checks whether the user is eligible and, if so, shows the price and
handles the purchase. Ineligible users see a message explaining that the
purchase is unavailable.

This method returns immediately and does not report whether the user
completed the purchase. If a purchase prompt is already open for the user,
additional calls are ignored.

This method can be called from a [`Class.Script`](Script.md) for any player in the
server, or from a [`Class.LocalScript`](LocalScript.md) for the local player only.

- **Code samples:** MarketplaceService-PromptVIPServerPurchase
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) to be prompted to purchase a private server.

**Returns**

- `()`

### MarketplaceService:RankProductsAsync

Takes a list of product IDs and returns a personalized ordered list of
those products.

Takes a list of product IDs and returns a personalized ordered list of
those products.

This API has a client-side throttling limit of 10 requests per minute. If
you exceed this limit, wait 60 seconds and make the request again.

- **Tags:** Yields
- **Code samples:** MarketplaceService-RankProductsSample
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `productIdentifiers` (`List<ProductIdentifier>`) — An array of objects identifying the products you want to rank. This array can include up to 50 items. Each `ProductIdentifier` has: - [`Enum.InfoType`](../enums/InfoType.md): Enum.InfoType   - Must be either [`Enum.InfoType.GamePass`](../enums/InfoType.md) or     [`Enum.InfoType.Product`](../enums/InfoType.md). - `Id`: number   - The ID of the game pass or developer product. ```lua local ProductIdentifier = { 	InfoType = Enum.InfoType.GamePass, 	Id = 123456 } ```

**Returns**

- `List<RankedItem>` — The array of ranked items in a personalized order for the current user. Each array has: - `ProductIdentifier`: The corresponding ID from the input array. - `ProductInfo`: The standard product info dictionary returned by   [`GetProductInfoAsync`](MarketplaceService.md).

### MarketplaceService:RecommendTopProductsAsync

- Takes an array of [`Enum.InfoType`](../enums/InfoType.md) and returns up to 50 items
  representing the products a user is most likely to engage with and
  purchase.

Takes an array of [`Enum.InfoType`](../enums/InfoType.md) and returns up to 50 items representing
the products a user is most likely to engage with and purchase. If no
recommendations can be determined, the method returns an empty list.

This API has a client-side throttling limit of 5 requests per minute. If
you exceed this limit, wait 60 seconds and make the request again.

- **Tags:** Yields
- **Code samples:** MarketplaceService-RecommendTopProductsSample
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `infoTypes` (`List<Enum.InfoType>`) — An array of [`Enum.InfoType`](../enums/InfoType.md) values specifying the types of product to retrieve recommendations for. Supported `InfoTypes`: [`Enum.InfoType.GamePass`](../enums/InfoType.md), [`Enum.InfoType.Product`](../enums/InfoType.md). ```lua local infoTypes = { 	Enum.InfoType.GamePass, 	Enum.InfoType.Product } ```

**Returns**

- `List<RankedItem>` — A ranked list of up to 50 items the user is most likely to engage with, based on the provided `InfoTypes`. If no recommendations can be determined, the method returns an empty list.

### MarketplaceService:UserOwnsGamePassAsync

Returns true if the player with the given [`UserId`](Player.md)
owns the pass with the given `gamePassId`.

Returns true if the user with the given [`UserId`](Player.md) owns
the [pass](../../../production/monetization/passes.md) with the given
`gamePassId` (not to be confused with an asset ID). You can use this
method on both the client and the server.

###### Caching Behavior

The results of this function are cached so that repeated calls are
returned faster. When the
[`PromptGamePassPurchaseFinished`](MarketplaceService.md)
event fires, the cache gets updated to reflect the latest ownership state
of the associated game pass.

If the user purchases a game pass outside of the experience while
remaining in the same session, the cache is eventually updated, but this
process might take several minutes to propagate.

When a user first enters a server after purchasing a game pass, this
functions always returns true.

###### Batching behavior

This method is **Transparent Batching capable**. If you spawn multiple
calls concurrently using `task.spawn`, the engine automatically combines
them into fewer HTTP requests behind the scenes. This is faster and helps
you avoid rate limits. See
[Transparent Batching](../../../scripting/transparent-batching.md) for
details.

- **Tags:** Yields
- **Code samples:** MarketplaceService-UserOwnsGamePassAsync-TransparentBatching
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `userId` (`User`) — The [`UserId`](Player.md) of the [`Class.Player`](Player.md) whose inventory you're checking.
- `gamePassId` (`int64`) — The pass ID you want to check for. Not to be confused with an asset ID.

**Returns**

- `boolean` — Whether the user owns the pass.

## Events

### MarketplaceService.PromptBulkPurchaseFinished

Fires when a purchase prompt for bulk avatar items is closed.

This event fires when a purchase prompt for a bulk avatar items closes.
For example, when a user receives the purchase prompt and clicks
**Cancel**, or when they receive a success or error message and click
**OK**.

Note: This is not a trusted event from the client. To check if the user
owns the items purchased, use
[`Class.MarketplaceService.PlayerOwnsAssetAsync`](MarketplaceService.md) or
[`Class.MarketplaceService.PlayerOwnsBundleAsync`](MarketplaceService.md).

- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) who received the prompt.
- `status` (`MarketplaceBulkPurchasePromptStatus`) — The status of the bulk purchase.
- `results` (`Dictionary`) — The table type containing the line items and their status in the following format: ```lua {   RobuxSpent: number   Items: {     {       type: MarketplaceProductType,       id: string,       status: MarketplaceItemPurchaseStatus     },     ...   } } ``` Each line item contains the following pairs: - `type`: The corresponding [`Enum.MarketplaceProductType`](../enums/MarketplaceProductType.md) (Enum). - `id`: The ID of the asset or bundle (string). - `status`: The [`Enum.MarketplaceItemPurchaseStatus`](../enums/MarketplaceItemPurchaseStatus.md) of the purchase   (Enum)

### MarketplaceService.PromptBundlePurchaseFinished

Fires when a bundle purchase prompt closes.

This event fires when a purchase prompt for a bundle closes. Use
[`PlayerOwnsBundleAsync()`](MarketplaceService.md)
to verify ownership instead of trusting this client-originated event.

- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) who received the prompt.
- `bundleId` (`int64`) — The ID of the bundle shown in the prompt.
- `wasPurchased` (`boolean`) — Whether the bundle was purchased.

### MarketplaceService.PromptGamePassPurchaseFinished

Fires when a purchase prompt for a pass is closed.

This event fires when a purchase prompt for a
[pass](../../../production/monetization/passes.md) closes. For example,
when a user receives the purchase prompt and clicks **Cancel**, or when
they receive a success or error message and click **OK**.

###### See Also

- For repeatable **developer product** purchase prompts, use
  [`PromptProductPurchaseFinished`](MarketplaceService.md).
- For **affiliate gear sales** or other assets, use
  [`PromptPurchaseFinished`](MarketplaceService.md).
- For more information on saving and replicating user data like purchases
  and progress, see
  [Implementing player data and purchases](https://devforum.roblox.com/t/implementing-player-data-and-purchasing-systems/2839941).

- **Code samples:** handling-gamepass
- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) who received the prompt.
- `gamePassId` (`int64`) — The ID number of the pass shown in the prompt. Not to be confused with an asset ID.
- `wasPurchased` (`boolean`) — Indicates if the user pressed **OK** (true), **Cancel** (false) on the purchase prompt, or if the purchase prompt errored (false). When `PromptGamePassPurchaseFinished` fires, it updates the cache used by [`UserOwnsGamePassAsync()`](MarketplaceService.md) to reflect the current ownership state. `PromptGamePassPurchaseFinished` should only be listened to in a server script. When used on the server, values such as `wasPurchased` reflect the final outcome of the purchase attempt. When used in a local script, these values should not be relied on for validation or game logic.

### MarketplaceService.PromptPremiumPurchaseFinished

Fires when a purchase prompt for Roblox Premium is closed.

This event fires when a purchase prompt for
[Roblox Premium](https://www.roblox.com/premium/membership) closes. For
example, when a user receives the purchase prompt and clicks **Cancel**,
or when they receive a success or error message and click **OK**.

###### See Also

- [`PromptPremiumPurchase`](MarketplaceService.md)
  to prompt a user to purchase Premium.
- [`PlayerMembershipChanged`](Players.md), which
  fires when the server recognizes that a user's membership has changed.

- **security:** None
- **capabilities:** PromptExternalPurchase

### MarketplaceService.PromptProductPurchaseFinished

Fires when a purchase prompt for a developer product is closed. Do not use
this event to process purchases.

**IMPORTANT:** Do **not** use the `PromptProductPurchaseFinished` event to
process purchases; instead, use the
[`ProcessReceipt`](MarketplaceService.md) callback. The
firing of `PromptProductPurchaseFinished` does **not** mean that a user
has successfully purchased an item.

This event fires when a purchase prompt for a
[developer product](../../../production/monetization/developer-products.md)
closes. For example, when a user receives the purchase prompt and clicks
**Cancel**, or when they receive a success or error message and click
**OK**. The firing of this event does **not** mean that a user has
successfully purchased an item.

While you can use the `PromptProductPurchaseFinished` event to detect when
a user closes a purchase prompt, you should **not** use it to process
purchases because those purchases might still fail in the backend for
several reasons. For example, if a Roblox system is offline, or if the
product price has changed and the user now doesn't have enough Robux to
make the purchase. To process purchases, you must use
[`ProcessReceipt`](MarketplaceService.md). Using
`ProcessReceipt` allows you to confirm that the purchase has succeeded
before you grant the user the item they have purchased.

The `PromptProductPurchaseFinished` event fires with a `Player.UserId`
instead of a reference to the `Player` object.

###### See Also

- [`PromptGamePassPurchaseFinished`](MarketplaceService.md)
  to prompt a user to purchase a pass.
- [`PromptPurchaseFinished`](MarketplaceService.md)
  to prompt a user to purchase affiliate gear or other assets.
- For more information on saving and replicating user data like purchases
  and progress, see
  [Implementing player data and purchases](https://devforum.roblox.com/t/implementing-player-data-and-purchasing-systems/2839941).

- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `userId` (`int64`) — The [`UserId`](Player.md) of the user who received the developer product prompt.
- `productId` (`int64`) — The ID number of the developer product shown in the prompt. Not to be confused with an asset ID.
- `isPurchased` (`boolean`) — Indicates if the user pressed **OK** (true), **Cancel** (false) on the purchase prompt, or if the purchase prompt errored (false). Do not use this parameter to process developer product purchases.

### MarketplaceService.PromptPurchaseFinished

Fires when a purchase prompt for an affiliate gear sale or other asset is
closed. Does **not** fire for developer product or pass prompts.

This event fires when a purchase prompt for an affiliate gear sale or
other asset closes. For example, when a user receives the purchase prompt
and clicks **Cancel**, or when they receive a success or error message and
click **OK**.

This event does not fire for
[developer product](../../../production/monetization/developer-products.md)
or [pass](../../../production/monetization/passes.md) prompts.

###### See Also

- [`PromptGamePassPurchaseFinished`](MarketplaceService.md)
  to prompt a user to purchase a pass.
- [`PromptProductPurchaseFinished`](MarketplaceService.md)
  to prompt a user to purchase a developer product.
- For more information on saving and replicating user data like purchases
  and progress, see
  [Implementing player data and purchases](https://devforum.roblox.com/t/implementing-player-data-and-purchasing-systems/2839941).

- **Code samples:** MarketplaceService-PromptPurchaseFinished1
- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `player` (`Instance`) — The [`Class.Player`](Player.md) who received the prompt.
- `assetId` (`int64`) — The asset ID of the item shown in the prompt.
- `isPurchased` (`boolean`) — Indicates if the user pressed **OK** (true), **Cancel** (false) on the purchase prompt, or if the purchase prompt errored (false). This might not accurately reflect if the purchase itself has been successfully processed.

### MarketplaceService.PromptRobloxSubscriptionPurchaseFinished

Fires when a purchase prompt for Roblox Plus is closed.

This event fires when a purchase prompt for Roblox Plus closes. For
example, when a user receives the purchase prompt and clicks **Cancel**,
or when they receive a success or error message and click **OK**.

Note that this event firing does **not** guarantee the subscription was
successfully processed. Listen to [`Class.Player.HasRobloxSubscription`](Player.md) via
[`Class.Instance:GetPropertyChangedSignal()`](Instance.md) on the server to confirm a
subscription change before granting rewards.

###### See Also

- [`PromptRobloxSubscriptionPurchase`](MarketplaceService.md)
  to prompt a user to purchase Roblox Plus.
- [`Class.Player.HasRobloxSubscription`](Player.md), which can be observed via
  [`Class.Instance:GetPropertyChangedSignal()`](Instance.md) to detect when a user's
  subscription status changes.

- **Code samples:** MarketplaceService-PromptRobloxSubscriptionPurchaseFinished
- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) who received the prompt.
- `didTryPurchasing` (`boolean`) — Whether the user attempted to purchase Roblox Plus.

### MarketplaceService.PromptSubscriptionPurchaseFinished

Fires when a purchase prompt for a subscription is closed.

This event fires when a purchase prompt for an affiliate gear sale or
other asset closes. For example, when a user receives the purchase prompt
and clicks **Cancel**, or when they receive a success or error message and
click **OK**.

###### See Also

- [`PromptSubscriptionPurchase`](MarketplaceService.md)
  to prompt a user to purchase a subscription.
- [`UserSubscriptionStatusChanged`](Players.md),
  which fires when the server recognizes that a user's membership has
  changed.

- **security:** None
- **capabilities:** PromptExternalPurchase

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) who received the prompt.
- `subscriptionId` (`string`) — The ID of the subscription with a status change.
- `didTryPurchasing` (`boolean`) — Whether the user attempted to purchase the subscription.

## Callbacks

### MarketplaceService.ProcessReceipt

A callback to process receipts of developer product purchases.

`ProcessReceipt` is a callback to process receipts from
[developer product purchases](../../../production/monetization/developer-products.md).
You can sell developer products inside an experience using
`MarketplaceService` functions, or outside an experience on the Store tab
of your experience details page.

You should only set the `ProcessReceipt` callback one time in a single
server-side [`Script`](Script.md). This callback must handle the receipts
for all developer products you have for sale.

**IMPORTANT:** It's **highly recommended** that you properly implement the
`ProcessReceipt` callback in order to sell your developer products. You
should use `ProcessReceipt` to grant users their purchased product over
any other granting method. If your `ProcessReceipt` implementation isn't
correct, you will **not** be able to grant users the products they have
purchased on the Store tab of your experience details page.

###### Guarantees

The `ProcessReceipt` callback is called for all unresolved developer
product purchases when:

- A user successfully completes the purchase of a developer product.
- A successful developer product purchase prompt appears to the user.
- A user joins the server.

A purchase is considered **successfully initiated** when:

- The purchase is processed on Roblox's backend.
- The funds are placed in escrow.

A purchase is considered **resolved** when:

- The `ProcessReceipt` callback returns a [`Enum.ProductPurchaseDecision`](../enums/ProductPurchaseDecision.md)
  enum of [`PurchaseGranted`](../enums/ProductPurchaseDecision.md).
- The purchase is successfully recorded on Roblox's backend.

###### Unresolved Developer Product Purchases

An **unresolved developer product purchase** takes place when a user's
purchase of a developer product has not yet been acknowledged by the
server through the `ProcessReceipt` function.

Unresolved developer product purchases are not removed or refunded after
the escrow period expires.

###### Retries and Timeouts

`ProcessReceipt` has no time-based retry mechanism. If a user makes a
purchase that returns a [`Enum.ProductPurchaseDecision`](../enums/ProductPurchaseDecision.md) enum of
[`NotProcessedYet`](../enums/ProductPurchaseDecision.md), the
`ProcessReceipt` callback is only called again on the same server if:

- The user successfully initiates another developer product purchase.
- The user re-joins any server under the same experience.

`ProcessReceipt` also has no timeout for yielded callbacks. A
`ProcessReceipt` callback can yield for as long as the server is running,
and the callback result is still accepted when the result returns.

###### Limitations

- If you don't implement a `ProcessReceipt` callback, your receipts will
  be auto-acknowledged. You can't get a receipt back after it has been
  acknowledged.
- When there are multiple purchases pending for a user, `ProcessReceipt`
  callbacks are called in a non-deterministic order.
- The user must be on the server for the `ProcessReceipt` callback to be
  invoked.
- The user does not have to be on the server for the result of the
  `ProcessReceipt` callback to be recorded on the backend.
- The `ProcessReceipt` callback for a specific purchase might run on two
  different servers at the same time if the user joins the second server
  before the callback returns on the first server.
- The `ProcessReceipt` callback might still fail to be recorded on the
  backend, even if it returns a [`Enum.ProductPurchaseDecision`](../enums/ProductPurchaseDecision.md) enum of
  [`PurchaseGranted`](../enums/ProductPurchaseDecision.md). When
  this happens, the purchase remains unresolved.

- **Code samples:** ProcessReceipt-Example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `receiptInfo` (`Dictionary`) — The `receiptInfo` table passed to this callback contains the following data: - `PurchaseId` &mdash; A unique identifier for the specific purchase. - `PlayerId` &mdash; The user ID of the user who made the purchase. - `ProductId` &mdash; The ID of the purchased product. - `PlaceIdWherePurchased` &mdash; The place ID in which the purchase   was made. Depending on where the user is during gameplay, the   purchase place's ID can be the same as or different from the current   place's ID. - `CurrencySpent` &mdash; The amount of currency spent in the   transaction. - `CurrencyType` &mdash; The type of currency spent in the purchase;   always [`Enum.CurrencyType.Robux`](../enums/CurrencyType.md). - `ProductPurchaseChannel` — How the user acquired the developer   product. One of [`Enum.ProductPurchaseChannel`](../enums/ProductPurchaseChannel.md).

**Returns**

- `ProductPurchaseDecision` — An enum that represents how the developer product receipt was processed. - `PurchaseGranted`:   - Indicates that the experience successfully granted the player the     developer product.   - Indicates to Roblox that the developer product sale was     successful. - `NotProcessedYet`:   - Indicates that the experience failed to grant the player the     developer product.
