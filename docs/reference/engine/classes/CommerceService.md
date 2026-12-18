---
title: "CommerceService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CommerceService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CommerceService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CommerceService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c25833694322b4f500f8d92d054e0529bca829da8c80b550deec0c494dbd78fd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CommerceService

Supports real-world purchases that you can bundle with digital benefits.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.CommerceService`](CommerceService.md) is a service that supports real-world purchases that
you can bundle with virtual items. For information on eligibility and
implementation, see
[Commerce products](../../../production/monetization/commerce-products.md).

## Methods

### CommerceService:GetCommerceProductInfoAsync

Retrieves information about the commerce products you are selling in
experience.

Retrieves information about the products that you are selling and surface
them within your experience. How you surface products to your users is
entirely up to you.

This method requires a signed-in user context; call it from a
`LocalScript` or other client-side context. Calling it from server-side
code in a live experience, where no user session exists, currently returns
an HTTP 401 error.

<table><thead>
  <tr>
    <th>Name</th>
    <th>string</th>
    <th>Localized name of of the physical item</th>
  </tr></thead>
<tbody>
  <tr>
    <td>Description</td>
    <td>string</td>
    <td>Localized description of the physical item</td>
  </tr>
  <tr>
    <td>IconImageAssetId</td>
    <td>number</td>
    <td>The image asset ID of main default image of the physical item</td>
  </tr>
  <tr>
    <td>DisplayPrice</td>
    <td>string</td>
    <td>Localized price string with currency symbol of the physical item. e.g. “$4.99“</td>
  </tr>
  <tr>
    <td>IsPurchasable</td>
    <td>bool</td>
    <td>If the item can be added to a merchant checkout session, i.e. item is in stock, or can be backordered</td>
  </tr>
</tbody>
</table>

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `commerceProductId` (`string`) — The identifier of the commerce product to look up, either the numeric ID or the full `COM-`-prefixed form.

**Returns**

- `Dictionary` — A dictionary of information about the commerce product, including whether it `IsForSale`, an `Item` sub-table of display details (`Name`, `Description`, `IconImageAssetId`, `DisplayPrice`, and `IsPurchasable`), and the `Benefits` granted by purchasing it.

### CommerceService:PromptCommerceProductPurchase

Prompts a user to purchase a commerce product using the provided
`commerceProductId`. Opens a webview that guides the user through the
purchasing flow.

Prompts a user to purchase a commerce product using the provided
`commerceProductId`. Opens a webview that guides the user through the
purchasing flow.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) to prompt with the purchase flow. When called from a client script, this must be the local player.
- `commerceProductId` (`string`) — The identifier of the commerce product to purchase, either the numeric ID or the full `COM-`-prefixed form.

**Returns**

- `()`

### CommerceService:PromptRealWorldCommerceBrowser

Legacy endpoint that opens an in-experience browser to a real-world
commerce URL for the specified player; superseded by
[`Class.CommerceService:PromptCommerceProductPurchase()`](CommerceService.md).

This is a legacy endpoint that is not meant for use. To open the webview
to the purchasing flow for real world commerce, see
[`Class.CommerceService:PromptCommerceProductPurchase`](CommerceService.md). For more
information, see
[Commerce products](../../../production/monetization/commerce-products.md)

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) for whom the browser opens. When called from a client script, this must be the local player.
- `url` (`string`) — The real-world commerce URL to open. The URL must be on the commerce allowlist, or the request is ignored.

**Returns**

- `()`

### CommerceService:UserEligibleForRealWorldCommerceAsync

Legacy endpoint that returns whether the current user is eligible for
real-world commerce; superseded by [`Class.PolicyService`](PolicyService.md).

This is a legacy endpoint that is not meant for use. To check if a user is
eligible for real world commerce, see
[`Class.PolicyService.IsEligibleToPurchaseCommerceProduct`](PolicyService.md). For more
information, see
[Commerce products](../../../production/monetization/commerce-products.md)

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Monetization

**Returns**

- `boolean` — `true` if the current user is eligible for real-world commerce.

## Events

### CommerceService.PromptCommerceProductPurchaseFinished

Fires when commerce purchase webview has closed - not an indicator that a
purchase was successful.

Use this signal to detect when a user has completed the purchasing flow
and the webview has closed to resume gameplay within the experience.
**This signal does not indicate a successful purchase**, so do not grant
virtual items solely from this signal.

While optional, it is recommended to use this signal to reorient your
users on Android, as the commerce purchasing flow will have forced them
into portrait mode.

- **security:** None
- **capabilities:** Monetization

**Parameters**

- `user` (`Player`) — The [`Class.Player`](Player.md) who was prompted with the purchase flow.
- `productId` (`string`) — The identifier of the commerce product whose purchase flow finished.
