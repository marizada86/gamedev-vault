---
title: "AvatarEditorService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AvatarEditorService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AvatarEditorService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AvatarEditorService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 431ecac1d447452bb2046b8b2cdb77fd83a583c3652a4a0cf0edb3739aa57a8a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarEditorService

A service to support developer Avatar Editors.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

AvatarEditorService is a service to support developer Avatar Editors. It
provides methods to modify the player's platform avatar, request information
about a user's inventory, and request information about the catalog.

For more information regarding the Avatar Editor, see
[Avatar Editor Service](../../../players/avatar-editor.md).

###### Throttling

The following endpoints on `AvatarEditorService` have experience-level
throttling:

- [`Class.AvatarEditorService.GetItemDetailsAsync`](AvatarEditorService.md)
- [`Class.AvatarEditorService.GetBatchItemDetailsAsync`](AvatarEditorService.md)
- [`Class.AvatarEditorService.GetRecommendedAssetsAsync`](AvatarEditorService.md)
- [`Class.AvatarEditorService.GetRecommendedBundlesAsync`](AvatarEditorService.md)
- [`Class.AvatarEditorService.SearchCatalogAsync`](AvatarEditorService.md)
- [`Class.AvatarEditorService.PromptSetFavorite`](AvatarEditorService.md)
- [`Class.AvatarEditorService.GetFavoriteAsync`](AvatarEditorService.md)

For each experience, this throttling allows you to send up to 100 requests per
second to these `AvatarEditorService` endpoints, regardless of the number of
servers or user count. Exceeding these limits returns a
`429 Too Many Requests` error.

###### Item Details Response

The following methods return item data in a shared response format:

- [`Class.AvatarEditorService:GetItemDetailsAsync()`](AvatarEditorService.md)
- [`Class.AvatarEditorService:GetBatchItemDetailsAsync()`](AvatarEditorService.md)
- [`Class.AvatarEditorService:GetBundlesByAssetIdAsync()`](AvatarEditorService.md)
- [`Class.AvatarEditorService:SearchCatalogAsync()`](AvatarEditorService.md)

```lua
{
  "Id": 0,
  "ItemType": "Asset",
  "AssetType": "Image",
  "BundleType": "BodyParts",
  "Name": "string",
  "Description": "string",
  "ProductId": 0,
  "ItemStatus": ["New"],
  "ItemRestrictions": ["Collectible"],

  "BundledItems": [
    {
      "Id": 0,
      "Name": "string",
      "Type": "Asset",
      "AssetType": "string",
      "SupportsHeadShapes": false,
      "Owned": false
    }
  ],
  "IsRecolorable": false,

  "CollectibleItemId": "string",
  "TotalQuantity": 0,
  "UnitsAvailableForConsumption": 0,
  "QuantityLimitPerUser": 0,
  "HasResellers": false,
  "OffSaleDeadline": null,

  "Price": 0,
  "PremiumPricing": {
    "PremiumDiscountPercentage": 0,
    "PremiumPriceInRobux": 0
  },
  "LowestPrice": 0,
  "LowestResalePrice": 0,
  "PriceStatus": "string",
  "SaleLocationType": "ShopAndAllExperiences",
  "PurchaseCount": 0,
  "FavoriteCount": 0,

  "CreatorType": "User",
  "CreatorTargetId": 0,
  "CreatorName": "string",
  "CreatorHasVerifiedBadge": false,

  "SupportsHeadShapes": false
}
```

###### Basic Information

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>Id</code></td>
    <td>number</td>
    <td>The unique identifier of the item.</td>
  </tr>
  <tr>
    <td><code>ItemType</code></td>
    <td>string</td>
    <td>The type of item: <code>"Asset"</code> or <code>"Bundle"</code>. Corresponds to <code>Enum.AvatarItemType</code>.</td>
  </tr>
  <tr>
    <td><code>AssetType</code></td>
    <td>string</td>
    <td>The asset type. Corresponds to <code>Enum.AvatarAssetType</code> values (e.g., <code>"Hat"</code>, <code>"Shirt"</code>). Only present if <code>ItemType</code> is <code>"Asset"</code>.</td>
  </tr>
  <tr>
    <td><code>SupportsHeadShapes</code></td>
    <td>boolean</td>
    <td>Whether the asset supports head shape swapping. Only present if <code>AssetType</code> is <code>"DynamicHead"</code>.</td>
  </tr>
  <tr>
    <td><code>BundleType</code></td>
    <td>string</td>
    <td>The bundle type. Corresponds to <code>Enum.BundleType</code> values (e.g., <code>"BodyParts"</code>, <code>"Animations"</code>). Only present if <code>ItemType</code> is <code>"Bundle"</code>.</td>
  </tr>
  <tr>
    <td><code>Name</code></td>
    <td>string</td>
    <td>The display name of the item.</td>
  </tr>
  <tr>
    <td><code>Description</code></td>
    <td>string</td>
    <td>The item's description text.</td>
  </tr>
  <tr>
    <td><code>ProductId</code></td>
    <td>number</td>
    <td>The product ID associated with this item.</td>
  </tr>
  <tr>
    <td><code>ItemStatus</code></td>
    <td>array</td>
    <td>An array of status strings (e.g., <code>"New"</code>, <code>"Sale"</code>, <code>"XboxExclusive"</code>, <code>"AmazonExclusive"</code>).</td>
  </tr>
  <tr>
    <td><code>ItemRestrictions</code></td>
    <td>array</td>
    <td>An array of restriction strings. See the <code>itemRestrictions</code> table below.</td>
  </tr>
  </tbody>
</table>

###### Bundle Information

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>BundledItems</code></td>
    <td>array</td>
    <td>An array of items contained in the bundle. Only present if <code>ItemType</code> is <code>"Bundle"</code>. Each entry contains:</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>Id</code>: The unique identifier of the bundled item.</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>Name</code>: The display name of the bundled item.</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>Type</code>: The type of the bundled item (e.g., <code>"Asset"</code>).</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>AssetType</code>: The asset type as a string. Corresponds to <code>Enum.AvatarAssetType</code> values (e.g., <code>"Hat"</code>, <code>"DynamicHead"</code>).</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>SupportsHeadShapes</code>: Whether the asset supports head shape swapping. Only present if <code>AssetType</code> is <code>"DynamicHead"</code>.</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>Owned</code>: Whether the bundled item is owned by the current user.</td>
  </tr>
  <tr>
    <td><code>IsRecolorable</code></td>
    <td>boolean</td>
    <td>Whether the bundle supports skin tone matching. Only applies to BodyParts and DynamicHead bundles.</td>
  </tr>
  </tbody>
</table>

###### Collectible Information

<table>
  <thead>
    <tr>
      <th>Field</th>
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
    <td><code>TotalQuantity</code></td>
    <td>number</td>
    <td>The total quantity of the collectible available for purchase (not resale).</td>
  </tr>
  <tr>
    <td><code>UnitsAvailableForConsumption</code></td>
    <td>number</td>
    <td>The number of units available for purchase. Only applies to Limited items with remaining stock.</td>
  </tr>
  <tr>
    <td><code>QuantityLimitPerUser</code></td>
    <td>number</td>
    <td>Maximum number of the same collectible item a user can own.</td>
  </tr>
  <tr>
    <td><code>HasResellers</code></td>
    <td>boolean</td>
    <td><code>true</code> when item is a Limited collectible and there are copies available for resale.</td>
  </tr>
  <tr>
    <td><code>OffSaleDeadline</code></td>
    <td>string</td>
    <td>The date/time when the item goes off sale.</td>
  </tr>
  </tbody>
</table>

###### Pricing and Sale Information

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>Price</code></td>
    <td>number</td>
    <td>The price in Robux. <code>0</code> if free or not for sale.</td>
  </tr>
  <tr>
    <td><code>PremiumPricing</code></td>
    <td>table</td>
    <td>Premium pricing information. Contains the following fields:</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>PremiumDiscountPercentage</code>: The discount percentage for Premium members.</td>
  </tr>
  <tr>
    <td colspan="2"></td>
    <td><code>PremiumPriceInRobux</code>: The discounted price in Robux for Premium members.</td>
  </tr>
  <tr>
    <td><code>LowestPrice</code></td>
    <td>number</td>
    <td>The lowest resale price for Limited items.</td>
  </tr>
  <tr>
    <td><code>LowestResalePrice</code></td>
    <td>number</td>
    <td>The lowest resale price for the collectible in Robux.</td>
  </tr>
  <tr>
    <td><code>PriceStatus</code></td>
    <td>string</td>
    <td>The price status (e.g., <code>"Free"</code>, <code>"Off Sale"</code>, <code>"No Resellers"</code>).</td>
  </tr>
  <tr>
    <td><code>SaleLocationType</code></td>
    <td>string</td>
    <td>The type of sale location setting. See <code>SaleLocationType</code> values below.</td>
  </tr>
  <tr>
    <td><code>PurchaseCount</code></td>
    <td>number</td>
    <td>The total number of times this item has been purchased.</td>
  </tr>
  <tr>
    <td><code>FavoriteCount</code></td>
    <td>number</td>
    <td>The total number of users who have favorited this item.</td>
  </tr>
  </tbody>
</table>

###### Creator Information

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>CreatorType</code></td>
    <td>string</td>
    <td>Either <code>User</code> or <code>Group</code>. See <code>Enum.CreatorType</code>.</td>
  </tr>
  <tr>
    <td><code>CreatorTargetId</code></td>
    <td>number</td>
    <td>The ID of the creator user or group.</td>
  </tr>
  <tr>
    <td><code>CreatorName</code></td>
    <td>string</td>
    <td>The display name of the creator.</td>
  </tr>
  <tr>
    <td><code>CreatorHasVerifiedBadge</code></td>
    <td>boolean</td>
    <td>Boolean of whether the creator has a verified badge.</td>
  </tr>
  </tbody>
</table>

###### Timed Options Information

<table>
  <thead>
    <tr>
      <th>Field</th>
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

###### SaleLocationType Values

| Value                    | Description                                                                            |
| :----------------------- | :------------------------------------------------------------------------------------- |
| `NotApplicable`          | Default value, should not occur in practice.                                           |
| `ShopOnly`               | Item can only be purchased in the Roblox catalog shop.                                 |
| `MyExperiencesOnly`      | Item can only be purchased in the creator's experiences.                               |
| `ShopAndMyExperiences`   | Item can be purchased in the Roblox catalog shop or the creator's experiences.         |
| `ExperiencesById`        | Item can only be purchased in a specific list of experiences.                          |
| `ShopAndAllExperiences`  | Item can be purchased in the Roblox catalog shop and all experiences.                  |
| `ExperiencesDevApiOnly`  | Item can only be purchased in experiences via developer APIs.                          |
| `ShopAndExperiencesById` | Item can be purchased in the Roblox catalog shop or a whitelisted list of experiences. |

###### itemRestrictions Values

| itemRestrictions | Limited or Unlimited  |
| :--------------: | :-------------------: |
|     `empty`      |       Unlimited       |
|  `Collectible`   |      UGC Limited      |
|    `Limited`     |    Roblox Limited     |
| `LimitedUnique`  | Roblox Limited Unique |

## Methods

### AvatarEditorService:CheckApplyDefaultClothing

Used to apply default clothing to the [`Class.HumanoidDescription`](HumanoidDescription.md) if
necessary.

Deprecated in favor of
[`Class.AvatarEditorService:CheckApplyDefaultClothingAsync()`](AvatarEditorService.md). This method
has the same behavior: it returns a new [`Class.HumanoidDescription`](HumanoidDescription.md) with
the Shirt and Pants properties updated if necessary, or `nil` if default
clothing was not needed.

Default clothing is necessary if the HumanoidDescription does not
currently have Shirt and Pants equipped and the body colors are too
similar.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The HumanoidDescription to check if default clothing is required.

**Returns**

- `HumanoidDescription` — Returns a HumanoidDescription if default clothing was necessary. Otherwise returns `nil`.

### AvatarEditorService:CheckApplyDefaultClothingAsync

Used to apply default clothing to the [`Class.HumanoidDescription`](HumanoidDescription.md) if
necessary.

Returns a new [`Class.HumanoidDescription`](HumanoidDescription.md) with the Shirt and Pants
properties updated if necessary. Returns `nil` if default clothing was not
needed.

Default clothing is necessary if the HumanoidDescription does not
currently have Shirt and Pants equipped and the body colors are too
similar.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The HumanoidDescription to check if default clothing is required.

**Returns**

- `HumanoidDescription` — Returns a HumanoidDescription if default clothing was necessary. Otherwise returns `nil`.

### AvatarEditorService:ConformToAvatarRules

Deprecated. Returns a copy of the given [`Class.HumanoidDescription`](HumanoidDescription.md) that
conforms to the platform Avatar rules.

Deprecated in favor of
[`Class.AvatarEditorService:ConformToAvatarRulesAsync()`](AvatarEditorService.md). Clones the given
description and adjusts scale values, accessory counts, accessory
adjustments, default clothing, and layered-clothing limits to comply with
the platform Avatar rules. It also remaps classic face and classic head
assets to their corresponding Dynamic Head asset IDs.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) to conform to the platform Avatar rules.

**Returns**

- `HumanoidDescription` — A new [`Class.HumanoidDescription`](HumanoidDescription.md) that conforms to the platform Avatar rules.

### AvatarEditorService:ConformToAvatarRulesAsync

Returns a copy of the given [`Class.HumanoidDescription`](HumanoidDescription.md) that conforms to
the platform Avatar rules.

This method also remaps classic face and classic head assets to their
corresponding Dynamic Head asset IDs, with the appropriate
[`HeadShape`](BodyPartDescription.md) pre-applied. This
remapping happens automatically and requires no code changes.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AvatarAppearance

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) to conform.

**Returns**

- `HumanoidDescription` — A new [`Class.HumanoidDescription`](HumanoidDescription.md) that conforms to the platform Avatar rules.

### AvatarEditorService:GetAccessoryType

Returns the [`Enum.AccessoryType`](../enums/AccessoryType.md) that corresponds to the given
[`Enum.AvatarAssetType`](../enums/AvatarAssetType.md).

Returns the [`Enum.AccessoryType`](../enums/AccessoryType.md) that corresponds to the given
[`Enum.AvatarAssetType`](../enums/AvatarAssetType.md), which is useful for grouping avatar assets by the
accessory slot they occupy.

The mapping covers accessory asset types — for example,
[`Enum.AvatarAssetType.HairAccessory`](../enums/AvatarAssetType.md) maps to [`Enum.AccessoryType.Hair`](../enums/AccessoryType.md),
and layered-clothing types such as [`Enum.AvatarAssetType.ShirtAccessory`](../enums/AvatarAssetType.md)
map to [`Enum.AccessoryType.Shirt`](../enums/AccessoryType.md). An [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) that does not
correspond to an accessory (for example, an animation or a body part)
returns [`Enum.AccessoryType.Unknown`](../enums/AccessoryType.md).

This method returns immediately; it does not yield or perform a web
request.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `avatarAssetType` (`AvatarAssetType`) — The [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) to convert to its corresponding [`Enum.AccessoryType`](../enums/AccessoryType.md).

**Returns**

- `AccessoryType` — The [`Enum.AccessoryType`](../enums/AccessoryType.md) corresponding to the given [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md), or [`Enum.AccessoryType.Unknown`](../enums/AccessoryType.md) if the asset type has no matching accessory type.

### AvatarEditorService:GetAvatarRules

Returns the platform Avatar rules for things such as scaling, default
shirts and pants, number of wearable assets.

Deprecated in favor of [`Class.AvatarEditorService:GetAvatarRulesAsync()`](AvatarEditorService.md).
This method has the same behavior: it returns a dictionary containing the
platform Avatar rules. See
[`Class.AvatarEditorService:GetAvatarRulesAsync()`](AvatarEditorService.md) for the response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Dictionary` — A dictionary containing the platform Avatar rules for things like scaling, default shirts and pants, number of wearable assets, ect. See the example return in the main description above.

### AvatarEditorService:GetAvatarRulesAsync

Returns the platform Avatar rules for things such as scaling, default
shirts and pants, number of wearable assets.

This function returns the platform Avatar rules for things like scaling,
default shirts and pants, number of wearable assets, ect.

The returned table includes the following fields:

```lua
{
  "PlayerAvatarTypes": [
    "R6"
  ],
  "Scales": {},
  "WearableAssetTypes": [
    {
      "MaxNumber": 0,
      "Id": 0,
      "Name": "string"
    }
  ],
  "BodyColorsPalette": [
    {
      "BrickColorId": 0,
      "NexColor": "string",
      "Name": "string"
    }
  ],
  "BasicBodyColorsPalette": [
    {
      "BrickColorId": 0,
      "HexColor": "string",
      "Name": "string"
    }
  ],
  "MinimumDeltaEBodyColorDifference": 0,
  "ProportionsAndBodyTypeEnabledForUser": true,
  "DefaultClothingAssetLists": {
    "DefaultShirtAssetIds": [
      0
    ],
    "DefaultPantAssetIds": [
      0
    ]
  },
  "BundlesEnabledForUser": true,
  "EmotesEnabledForUser": true
}
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Dictionary` — A dictionary containing the platform Avatar rules for things like scaling, default shirts and pants, number of wearable assets, ect. See the example return in the main description above.

### AvatarEditorService:GetBatchItemDetails

Gets the item details for a list of items at once.

Deprecated in favor of
[`Class.AvatarEditorService:GetBatchItemDetailsAsync()`](AvatarEditorService.md). This method has
the same behavior: it gets the item details for a list of items at once
and returns an array of item details in the Item Details Response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `itemIds` (`Array`) — The list of item ids to get details of.
- `itemType` (`AvatarItemType`) — The type of the item ids provided.

**Returns**

- `Array` — Returns an array of item details. See [`Class.AvatarEditorService:GetBatchItemDetailsAsync()`](AvatarEditorService.md) for the response format.

### AvatarEditorService:GetBatchItemDetailsAsync

Gets the item details for a list of items at once.

Gets the item details for a list of items at once. More efficient than
[`Class.AvatarEditorService:GetItemDetailsAsync()`](AvatarEditorService.md) if you need to get the
item details for multiple items.

You can request up to 100 item IDs per call. If `itemIds` contains more
than 100 IDs, this method raises an error.

Returns an array of items (see Item Details Response above in summary).
Timed options are deprecated, so items no longer include the
`TimedOptions` field.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `itemIds` (`Array`) — The list of item ids to get details of.
- `itemType` (`AvatarItemType`) — The type of the item ids provided.

**Returns**

- `Array` — Returns an array of item details.

### AvatarEditorService:GetBundlesByAssetIdAsync

Returns a [`Class.CatalogPages`](CatalogPages.md) object containing bundles that include the
given asset.

Returns a paginated list of bundles that contain the specified asset.
Results are returned in ascending order by date created. Each page entry
uses the **Item Details Response** format (see service description above).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `assetId` (`int64`) — The ID of the asset to find bundles for.
- `limit` (`int64`, default `10`) — The number of results per page. Accepts `10`, `25`, `50`, and `100`.

**Returns**

- `CatalogPages` — A [`Class.CatalogPages`](CatalogPages.md) object containing bundles that include the given asset.

### AvatarEditorService:GetFavorite

Returns if the [`Class.Players.LocalPlayer`](Players.md) has favorited the given bundle
or asset.

Deprecated in favor of [`Class.AvatarEditorService:GetFavoriteAsync()`](AvatarEditorService.md).
This method has the same behavior: it returns whether the
[`Class.Players.LocalPlayer`](Players.md) has favorited the given bundle or asset.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Parameters**

- `itemId` (`int64`) — The ID of the specified asset or bundle.
- `itemType` (`AvatarItemType`) — The [`Enum.AvatarItemType`](../enums/AvatarItemType.md) of the specified asset or bundle.

**Returns**

- `boolean` — Whether the `LocalPlayer` has favorited the given bundle or asset.

### AvatarEditorService:GetFavoriteAsync

Returns if the [`Class.Players.LocalPlayer`](Players.md) has favorited the given bundle
or asset.

This function returns if the [`Class.Players.LocalPlayer`](Players.md) has favorited the
given bundle or asset.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Parameters**

- `itemId` (`int64`) — The ID of the specified asset or bundle.
- `itemType` (`AvatarItemType`) — The [`Enum.AvatarItemType`](../enums/AvatarItemType.md) of the specified asset or bundle.

**Returns**

- `boolean` — Whether the `LocalPlayer` has favorited the given bundle or asset.

### AvatarEditorService:GetHeadShapesAsync

Returns an array of head shape names that the [`Class.Players.LocalPlayer`](Players.md)
owns.

Each head shape corresponds to a classic head owned by the user and can be
applied to any Dynamic Head that supports shape swapping (see
[`Class.BodyPartDescription.HeadShape`](BodyPartDescription.md)).

This method requires the user to have accepted the
[`Class.AvatarEditorService:PromptAllowInventoryReadAccess()`](AvatarEditorService.md) prompt.

- **Tags:** Yields
- **Code samples:** getting-owned-head-shapes
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Returns**

- `Array` — An array of strings, each identifying a head shape owned by [`Class.Players.LocalPlayer`](Players.md). Possible values include: `"Blockhead"`, `"Cheeks"`, `"Chiseled"`, `"ClassicFemaleV2"`, `"ClassicMaleV2"`, `"CoolThing"`, `"Default"`, `"EraserHead"`, `"FatHead"`, `"FlatTop"`, `"GoldenKorbloxGeneral"`, `"GoldenMrRobot"`, `"KnightOfChivalry"`, `"KnightOfCourage"`, `"ManHead"`, `"MercilessNinja"`, `"MrToilet"`, `"Narrow"`, `"NeoClassicFemaleV2"`, `"NeoClassicMaleV2"`, `"Paragon"`, `"Peabrain"`, `"Perfection"`, `"RobloxClassic"`, `"Roll"`, `"Roundy"`, `"RoxBox"`, `"StrongJaw"`, `"TheEngineer"`, `"Trim"`, `"WomanHead"`.

### AvatarEditorService:GetInventory

Returns an [`Class.InventoryPages`](InventoryPages.md) object with information about owned
items in the users inventory with the given AvatarAssetTypes.

Deprecated in favor of [`Class.AvatarEditorService:GetInventoryAsync()`](AvatarEditorService.md).
This method has the same behavior: it returns an [`Class.InventoryPages`](InventoryPages.md)
object with information about items owned by the
[`Class.Players.LocalPlayer`](Players.md) that match the given
[`AvatarAssetTypes`](../enums/AvatarAssetType.md). See
[`Class.AvatarEditorService:GetInventoryAsync()`](AvatarEditorService.md) for the response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Parameters**

- `assetTypes` (`Array`) — The [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) that can will be checked for in the player's inventory.

**Returns**

- `InventoryPages` — An [`Class.InventoryPages`](InventoryPages.md) object containing information about owned items matching the given asset types.

### AvatarEditorService:GetInventoryAsync

Returns an [`Class.InventoryPages`](InventoryPages.md) object with information about owned
items in the users inventory with the given AvatarAssetTypes.

Returns an [`Class.InventoryPages`](InventoryPages.md) object with information about owned
items in the users inventory with the given
[`AvatarAssetTypes`](../enums/AvatarAssetType.md).

The returned table includes the following fields:

```lua
[
    {
      "AssetId": 0,
      "AssetType": "string",
      "Created": "string",
      "Name": "string",
      "CreatedTime": DateTime,
    }
]
```

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>AssetId</code></td>
    <td>number</td>
    <td>The asset ID.</td>
  </tr>
  <tr>
    <td><code>AssetType</code></td>
    <td>string</td>
    <td>The asset type as a string.</td>
  </tr>
  <tr>
    <td><code>Created</code></td>
    <td>string</td>
    <td>ISO 8601 timestamp of when the item was acquired.</td>
  </tr>
  <tr>
    <td><code>Name</code></td>
    <td>string</td>
    <td>The display name of the item.</td>
  </tr>
  <tr>
    <td><code>CreatedTime</code></td>
    <td>DateTime</td>
    <td>When the item was acquired, as a <code>Datatype.DateTime</code> value.</td>
  </tr>
  <tr>
    <td><code>ExpirationTime</code> <i>(deprecated)</i></td>
    <td>DateTime</td>
    <td>No longer returned. Timed options are deprecated, and items acquired via a timed option are removed from the inventory when they expire.</td>
  </tr>
  </tbody>
</table>

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Parameters**

- `assetTypes` (`Array`) — The [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) that can will be checked for in the player's inventory.

**Returns**

- `InventoryPages` — An [`Class.InventoryPages`](InventoryPages.md) object containing information about owned items matching the given asset types.

### AvatarEditorService:GetItemDetails

Returns the item details for the given item.

Deprecated in favor of [`Class.AvatarEditorService:GetItemDetailsAsync()`](AvatarEditorService.md).
This method has the same behavior: it returns a table containing the item
details for the given item. See
[`Class.AvatarEditorService:GetItemDetailsAsync()`](AvatarEditorService.md) for the response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `itemId` (`int64`) — The ID of the item whose details are being retrieved.
- `itemType` (`AvatarItemType`) — An enum value indicating the type of item whose details are being retrieved.

**Returns**

- `Dictionary` — A table containing the item info for the retrieved item. See above for a sample table.

### AvatarEditorService:GetItemDetailsAsync

Returns the item details for the given item.

This function returns the item details for the given item. It accepts two
parameters - the first indicating the ID of the item being retrieved and
the second indicating its [`Enum.AvatarItemType`](../enums/AvatarItemType.md).

The response includes all fields from Item Details Response (see above in
summary), plus the following additional fields specific to single-item
queries:

<table>
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
  <tr>
    <td><code>Owned</code></td>
    <td>boolean</td>
    <td>Whether the item is owned by the current user.</td>
  </tr>
  <tr>
    <td><code>IsPurchasable</code></td>
    <td>boolean</td>
    <td>Whether the item can be purchased by the current user.</td>
  </tr>
  <tr>
    <td><code>ExpectedSellerId</code></td>
    <td>number</td>
    <td>The user ID of the lowest private seller if resellable, or the creator's target ID otherwise. Used when calling purchase APIs.</td>
  </tr>
  <tr>
    <td><code>CreatingUniverseId</code></td>
    <td>number</td>
    <td>If this asset was created in an experience via the In-Experience Creation (IEC) pipeline, this is the universe ID of the creating experience. <code>nil</code> for standard catalog items. Use this to display attribution (e.g., "Created in [experience]") in your avatar editor UI.</td>
  </tr>
  <tr>
    <td><code>ExpirationTime</code> <i>(deprecated)</i></td>
    <td>DateTime</td>
    <td>No longer returned. Timed options are deprecated, and items acquired via a timed option are removed from the inventory when they expire.</td>
  </tr>
  </tbody>
</table>

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `itemId` (`int64`) — The ID of the item whose details are being retrieved.
- `itemType` (`AvatarItemType`) — An enum value indicating the type of item whose details are being retrieved.

**Returns**

- `Dictionary` — A table containing the item info for the retrieved item.

### AvatarEditorService:GetOutfitDetails

Returns the outfit details for the given outfit.

Deprecated in favor of
[`Class.AvatarEditorService:GetOutfitDetailsAsync()`](AvatarEditorService.md). This method has the
same behavior: it returns a table containing the outfit details for the
given outfit. See [`Class.AvatarEditorService:GetOutfitDetailsAsync()`](AvatarEditorService.md) for
the response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `outfitId` (`int64`) — The ID of the outfit whose details are being retrieved.

**Returns**

- `Dictionary` — A table containing the outfit info for the retrieved outfit. See above for a sample table.

### AvatarEditorService:GetOutfitDetailsAsync

Returns the outfit details for the given outfit.

This function returns the outfit details for the given outfit. It accepts
one parameter: the ID of the outfit.

Data returns in the following format:

```lua
{
  "Assets": [
    {
      "AssetType": {
        "Id": 31,
        "Name": "RightLeg"
      },
      "CurrentVersionId": 16447385805,
      "Id": 11584239464,
      "Name": "Anime Female - Right Leg",
      "SupportsHeadShapes": false
    }
  ],
  "BodyColors": {
    "HeadColor": Color3(204, 142, 105),
    "LeftArmColor": Color3(204, 142, 105),
    "LeftLegColor": Color3(204, 142, 105),
    "RightArmColor": Color3(204, 142, 105),
    "RightLegColor": Color3(204, 142, 105),
    "TorsoColor": Color3(204, 142, 105)
  },
  "Id": 14703770624,
  "IsEditable": true,
  "Name": "Your Costume",
  "OutfitType": "Avatar",
  "PlayerAvatarType": "R15",
  "Scale": {
    "BodyType": 0,
    "Depth": 1,
    "Head": 1,
    "Height": 1,
    "Proportion": 0,
    "Width": 1
  },
}
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `outfitId` (`int64`) — The ID of the outfit whose details are being retrieved.

**Returns**

- `Dictionary` — A table containing the outfit info for the retrieved outfit. See above for a sample table.

### AvatarEditorService:GetOutfits

Returns outfit data for the [`Class.Players.LocalPlayer`](Players.md).

Deprecated in favor of [`Class.AvatarEditorService:GetOutfitsAsync()`](AvatarEditorService.md). This
method has the same behavior: it returns outfit data for the
[`Class.Players.LocalPlayer`](Players.md). See
[`Class.AvatarEditorService:GetOutfitsAsync()`](AvatarEditorService.md) for the response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Parameters**

- `outfitSource` (`OutfitSource`, default `All`) — An [`Enum.OutfitSource`](../enums/OutfitSource.md) filter specifying which outfits to include. Defaults to [`Enum.OutfitSource.All`](../enums/OutfitSource.md).
- `outfitType` (`OutfitType`, default `All`) — An [`Enum.OutfitType`](../enums/OutfitType.md) filter specifying the type of outfits to return. Defaults to [`Enum.OutfitType.All`](../enums/OutfitType.md).

**Returns**

- `OutfitPages` — An [`Class.OutfitPages`](OutfitPages.md) object containing the outfit data for the local player.

### AvatarEditorService:GetOutfitsAsync

Returns outfit data for the [`Class.Players.LocalPlayer`](Players.md).

This function returns outfit data for the [`Class.Players.LocalPlayer`](Players.md).
This would be used with
[`Class.Players:GetHumanoidDescriptionFromOutfitIdAsync()`](Players.md) to update the
players character to the outfit. Access to this would also depend on
[`Class.AvatarEditorService:PromptAllowInventoryReadAccess()`](AvatarEditorService.md) being
accepted by the user.

The returned table includes the following fields:

```lua
[
    {
      "Id": 0,
      "Name": "string",
      "IsEditable": true
    }
]
```

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>type</th>
	<th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>id</td>
            <td>int</td>
            <td></td>
        </tr>
        <tr>
            <td>name</td>
            <td>string</td>
            <td></td>
        </tr>
        <tr>
            <td>isEditable</td>
            <td>boolean</td>
            <td></td>
        </tr>
    </tbody>
</table>

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Parameters**

- `outfitSource` (`OutfitSource`, default `All`) — An [`Enum.OutfitSource`](../enums/OutfitSource.md) filter specifying which outfits to include. Defaults to [`Enum.OutfitSource.All`](../enums/OutfitSource.md).
- `outfitType` (`OutfitType`, default `All`) — An [`Enum.OutfitType`](../enums/OutfitType.md) filter specifying the type of outfits to return. Defaults to [`Enum.OutfitType.All`](../enums/OutfitType.md).

**Returns**

- `OutfitPages` — An [`Class.OutfitPages`](OutfitPages.md) object containing the outfit data for the local player.

### AvatarEditorService:GetRecommendedAssets

Returns a list of recommended assets based on a given [`Enum.AssetType`](../enums/AssetType.md) and
asset ID.

Deprecated in favor of
[`Class.AvatarEditorService:GetRecommendedAssetsAsync()`](AvatarEditorService.md). This method has
the same behavior: it returns a list of recommended assets based on the
given [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) and context asset ID. See
[`Class.AvatarEditorService:GetRecommendedAssetsAsync()`](AvatarEditorService.md) for the response
format.

- **Tags:** Yields, Deprecated
- **Code samples:** getting-a-hat-recommendation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `assetType` (`AvatarAssetType`) — The type of asset recommendations to retrieve recommendations for. Only affects the response when item based recommendations don't exist for the given `contextAssetId`.
- `contextAssetId` (`int64`, default `0`) — The ID of an asset with a type matching the provided assetType used for context when retrieving recommendations.

**Returns**

- `Array` — A list of recommendations based on the given [`Enum.AssetType`](../enums/AssetType.md).

### AvatarEditorService:GetRecommendedAssetsAsync

Returns a list of recommended assets based on a given [`Enum.AssetType`](../enums/AssetType.md) and
asset ID.

Returns a list of recommended assets based on a given [`Enum.AssetType`](../enums/AssetType.md) and
asset ID. Use this to gather a list of similar assets to the asset
provided. Take a look at the code sample below for more information on
possible usages for this function.

Data is in the format:

```lua
[
    {
      "Item": {
        "AssetId": 0,
        "Name": "string",
        "Price": 0,
        "PremiumPrice": 0
      },
      "Creator": {
        "CreatorId": 0,
        "CreatorType": "string",
        "Name": "string"
      },
      "Product": {
        "Id": 0,
        "PriceInRobux": 0,
        "IsForSale": true,
        "IsResellable": true,
        "IsLimited": true,
        "IsLimitedUnique": true,
        "TotalPrivateSales": 0,
        "OffsaleDeadline": "string",
        "IsFree": true
      }
    }
]
```

- **Tags:** Yields
- **Code samples:** getting-a-hat-recommendation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `assetType` (`AvatarAssetType`) — The type of asset recommendations to retrieve recommendations for. Only affects the response when item based recommendations don't exist for the given `contextAssetId`.
- `contextAssetId` (`int64`, default `0`) — The ID of an asset with a type matching the provided assetType used for context when retrieving recommendations.

**Returns**

- `Array` — A list of recommendations based on the given [`Enum.AssetType`](../enums/AssetType.md).

### AvatarEditorService:GetRecommendedBundles

Returns a list of recommended bundles for a given bundle id.

Deprecated in favor of
[`Class.AvatarEditorService:GetRecommendedBundlesAsync()`](AvatarEditorService.md). This method has
the same behavior: it returns a list of recommended bundles for a given
bundle ID. See [`Class.AvatarEditorService:GetRecommendedBundlesAsync()`](AvatarEditorService.md)
for the response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `bundleId` (`int64`) — A list of recommended bundles.

**Returns**

- `Array` — The bundle ID that the recommended bundles will be returned for.

### AvatarEditorService:GetRecommendedBundlesAsync

Returns a list of recommended bundles for a given bundle id.

This function returns a list of recommended bundles for a given bundle id.

Data is in the format:

```lua
[
    {
      "Id": 0,
      "Name": "string",
      "Description": "string",
      "BundleType": "string",
      "Items": [
        {
          "Owned": true,
          "Id": 0,
          "Name": "string",
          "Type": "string",
          "AssetType": "string",
          "SupportsHeadShapes": false
        }
      ],
      "Creator": {
        "Id": 0,
        "Name": "string",
        "Type": "string"
      },
      "Product": {
        "Id": 0,
        "Type": "string",
        "IsPublicDomain": true,
        "IsForSale": true,
        "PriceInRobux": 0,
        "PremiumPricing": {
          "PremiumDiscountPercentage": 0,
          "PremiumPriceInRobux": 0
        }
      }
    }
]
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `bundleId` (`int64`) — A list of recommended bundles.

**Returns**

- `Array` — The bundle ID that the recommended bundles will be returned for.

### AvatarEditorService:PromptAllowInventoryReadAccess

Prompts the [`Class.Players.LocalPlayer`](Players.md) to allow the developer to read
what items the user has in their inventory and other avatar editor related
information.

Prompts the [`Class.Players.LocalPlayer`](Players.md) to allow the developer to read
what items the user has in their inventory and other avatar editor related
information. The prompt needs to be confirmed by the user for the
developer to use [`Class.AvatarEditorService:GetInventoryAsync()`](AvatarEditorService.md),
[`Class.AvatarEditorService:GetOutfitsAsync()`](AvatarEditorService.md) and
[`Class.AvatarEditorService:GetFavoriteAsync()`](AvatarEditorService.md). Permission does not
persist between sessions.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, AssetRead

**Returns**

- `()`

### AvatarEditorService:PromptCreateOutfit

Prompts the [`Class.Players.LocalPlayer`](Players.md) to save the given
[`Class.HumanoidDescription`](HumanoidDescription.md) as an outfit.

Prompts the [`Class.Players.LocalPlayer`](Players.md) to save the given
[`Class.HumanoidDescription`](HumanoidDescription.md) as an outfit. Does not yield. The result can
be retrieved by listening to the
[`Class.AvatarEditorService.PromptCreateOutfitCompleted`](AvatarEditorService.md) event.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `outfit` (`HumanoidDescription`) — The `Outfit` that the player will be prompted to created.
- `rigType` (`HumanoidRigType`) — The [`Enum.HumanoidRigType`](../enums/HumanoidRigType.md) that the outfit will be created for if the player confirms the prompt.
- `outfitOptions` (`Dictionary`, default `nil`) — Reserved for future options. Must be empty or omitted.
- `outfitType` (`Enum.OutfitType?`) — Optional [`Enum.OutfitType`](../enums/OutfitType.md). Only `Avatar` and `Makeup` values are accepted. When omitted, the type is inferred from the description.

**Returns**

- `()`

### AvatarEditorService:PromptDeleteOutfit

Prompts the [`Class.Players.LocalPlayer`](Players.md) to delete the given outfit.

Prompts the [`Class.Players.LocalPlayer`](Players.md) to delete the given outfit. Does
not yield. The result can be retrieved by listening to the
[`Class.AvatarEditorService.PromptDeleteOutfitCompleted`](AvatarEditorService.md) event.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `outfitId` (`int64`) — The outfitId of the outfit to delete.

**Returns**

- `()`

### AvatarEditorService:PromptRenameOutfit

Prompts the [`Class.Players.LocalPlayer`](Players.md) to rename the given outfit.

Prompts the [`Class.Players.LocalPlayer`](Players.md) to rename the given outfit. Does
not yield. The result can be retrieved by listening to the
[`Class.AvatarEditorService.PromptRenameOutfitCompleted`](AvatarEditorService.md) event.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `outfitId` (`int64`) — The outfitId of the outfit to rename.

**Returns**

- `()`

### AvatarEditorService:PromptSaveAvatar

Prompts the [`Class.Players.LocalPlayer`](Players.md) to update their avatar based on
the given [`Class.HumanoidDescription`](HumanoidDescription.md) and [`Enum.HumanoidRigType`](../enums/HumanoidRigType.md) of R6 or
R15.

This function prompts the [`Class.Players.LocalPlayer`](Players.md) to update their
avatar based on the given [`Class.HumanoidDescription`](HumanoidDescription.md) and
[`Enum.HumanoidRigType`](../enums/HumanoidRigType.md) (R6 or R15). Does not yield and can get the result
by listening to the PromptSaveAvatarCompleted event. This is similar to
how other prompts such as PromptPurchase work.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `humanoidDescription` (`HumanoidDescription`) — The given [`Class.HumanoidDescription`](HumanoidDescription.md) being prompted to save.
- `rigType` (`HumanoidRigType`) — The [`Enum.HumanoidRigType`](../enums/HumanoidRigType.md) that the avatar will be saved for if the player confirms the prompt.

**Returns**

- `()`

### AvatarEditorService:PromptSetFavorite

Prompts the [`Class.Players.LocalPlayer`](Players.md) to favorite or unfavorite the
given asset or bundle.

This function prompts the [`Class.Players.LocalPlayer`](Players.md) to favorite or
unfavorite the given asset or bundle.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `itemId` (`int64`) — The ItemId of the item being prompted to favorite.
- `itemType` (`AvatarItemType`) — The type of item being prompted to favorite.
- `shouldFavorite` (`boolean`) — Whether to favorite (`true`) or unfavorite (`false`) the item.

**Returns**

- `()`

### AvatarEditorService:PromptUpdateOutfit

Prompts the [`Class.Players.LocalPlayer`](Players.md) to update the given outfit.

Prompts the [`Class.Players.LocalPlayer`](Players.md) to update the given outfit with
the given HumanoidDescription.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `outfitId` (`int64`) — The outfitId of the outfit to update.
- `updatedOutfit` (`HumanoidDescription`) — A [`Class.HumanoidDescription`](HumanoidDescription.md) that represents the new outfit data.
- `rigType` (`HumanoidRigType`) — The [`Enum.HumanoidRigType`](../enums/HumanoidRigType.md) to update the outfit to.

**Returns**

- `()`

### AvatarEditorService:SearchCatalog

Returns a [`Class.CatalogPages`](CatalogPages.md) object containing the result of the given
search.

Deprecated in favor of [`Class.AvatarEditorService:SearchCatalogAsync()`](AvatarEditorService.md).
This method has the same behavior: it returns a [`Class.CatalogPages`](CatalogPages.md)
object containing the result of the given search. See
[`Class.AvatarEditorService:SearchCatalogAsync()`](AvatarEditorService.md) for details on the
response format.

- **Tags:** Yields, Deprecated
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchParameters` (`CatalogSearchParams`) — An object containing the parameters used for the search.

**Returns**

- `CatalogPages` — A [`Class.CatalogPages`](CatalogPages.md) object containing the search results.

### AvatarEditorService:SearchCatalogAsync

Returns a [`Class.CatalogPages`](CatalogPages.md) object containing the result of the given
search.

This function returns a [`Class.CatalogPages`](CatalogPages.md) object containing the result
of the given search.

Each item in the returned pages uses the Item Details Response format (see
above in summary). Timed options are deprecated, so items no longer
include the `TimedOptions` field.

If [`Datatype.CatalogSearchParams.SalesTypeFilter`](../datatypes/CatalogSearchParams.md) is set to the deprecated
[`Enum.SalesTypeFilter.TimedOptions`](../enums/SalesTypeFilter.md), no results are returned.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Parameters**

- `searchParameters` (`CatalogSearchParams`) — An object containing the parameters used for the search.

**Returns**

- `CatalogPages` — A [`Class.CatalogPages`](CatalogPages.md) object containing the search results.

## Events

### AvatarEditorService.PromptAllowInventoryReadAccessCompleted

Fires when the
[`Class.AvatarEditorService:PromptAllowInventoryReadAccess()`](AvatarEditorService.md) prompt is
responded to by the user.

This event fires when the
[`Class.AvatarEditorService:PromptAllowInventoryReadAccess()`](AvatarEditorService.md) prompt is
responded to by the user. It can only return the Success or
PermissionDenied [`enum`](../enums/AvatarPromptResult.md) statuses as it does not
perform any web requests which could fail.

- **security:** None
- **capabilities:** Players, AssetRead

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.

### AvatarEditorService.PromptCreateOutfitCompleted

Fires when the PromptSaveOutfit operation is completed.

This event fires when the PromptSaveOutfit operation is completed. It
gives a status [`enum`](../enums/AvatarPromptResult.md) indicating whether the
prompt succeeded, failed or permission was not granted by the user.

- **Code samples:** AvatarEditorService-PromptCreateOutfitCompleted
- **security:** None
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.
- `failureType` (`Variant`) — An [`Enum.CreateOutfitFailure`](../enums/CreateOutfitFailure.md) value indicating the reason the outfit creation failed, or `nil` on success.

### AvatarEditorService.PromptDeleteOutfitCompleted

Fires when the PromptDeleteOutfit operation is completed.

Fires when the PromptDeleteOutfit operation is completed. It gives a
status [`enum`](../enums/AvatarPromptResult.md) indicating whether the prompt
succeeded, failed or permission was not granted by the user.

- **security:** None
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.

### AvatarEditorService.PromptRenameOutfitCompleted

Fires when the PromptRenameOutfit operation is completed.

Fires when the PromptRenameOutfit operation is completed. It gives a
status [`enum`](../enums/AvatarPromptResult.md) indicating whether the prompt
succeeded, failed or permission was not granted by the user.

- **security:** None
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.

### AvatarEditorService.PromptSaveAvatarCompleted

Fires when the [`Class.AvatarEditorService:PromptSaveAvatar()`](AvatarEditorService.md) operation is
completed.

This event fires when the [`Class.AvatarEditorService:PromptSaveAvatar()`](AvatarEditorService.md)
operation is completed. It gives a status [`enum`](../enums/AvatarPromptResult.md)
indicating whether the prompt succeeded, failed or permission was not
granted by the user.

- **security:** None
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.
- `humanoidDescription` (`HumanoidDescription`) — The [`Class.HumanoidDescription`](HumanoidDescription.md) that was saved (or attempted to be saved) to the platform avatar.

### AvatarEditorService.PromptSetFavoriteCompleted

Fires when the [`Class.AvatarEditorService:PromptSetFavorite()`](AvatarEditorService.md) operation
is completed.

Fires when the [`Class.AvatarEditorService:PromptSetFavorite()`](AvatarEditorService.md) operation
is completed. It gives a status [`enum`](../enums/AvatarPromptResult.md) indicating
whether the prompt succeeded, failed or permission was not granted by the
user.

- **security:** None
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.

### AvatarEditorService.PromptUpdateOutfitCompleted

Fires when the [`Class.AvatarEditorService:PromptUpdateOutfit()`](AvatarEditorService.md) operation
is completed.

Fires when the [`Class.AvatarEditorService:PromptUpdateOutfit()`](AvatarEditorService.md) operation
is completed. It gives a status [`enum`](../enums/AvatarPromptResult.md) indicating
whether the prompt succeeded, failed or permission was not granted by the
user.

- **security:** None
- **capabilities:** Players, PlatformAvatarEditing

**Parameters**

- `result` (`AvatarPromptResult`) — The result of the prompt.
