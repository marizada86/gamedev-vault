---
title: "CatalogSearchParams"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/CatalogSearchParams.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/CatalogSearchParams.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/CatalogSearchParams
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3bf08bde98dc51459f4edd4278fa2004c8cff9fe7154fd49efd74f80bb59a432
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CatalogSearchParams

Stores parameters used in catalog searches via
[`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md).

- **Kind:** datatype

## Description

The [`Datatype.CatalogSearchParams`](CatalogSearchParams.md) data type stores the parameters of a
catalog search via [`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md).

When accessing the value of the [`Datatype.CatalogSearchParams.BundleTypes`](CatalogSearchParams.md) or
[`Datatype.CatalogSearchParams.AssetTypes`](CatalogSearchParams.md) property the returned table will be
read-only to avoid confusion when not directly accessing the
[`Datatype.CatalogSearchParams`](CatalogSearchParams.md) instance.

For example, you can use these properties as follows:

```lua
local params = CatalogSearchParams.new()
params.SearchKeyword = "Test"
params.MinPrice = 5000
params.MaxPrice = 10000
params.BundleTypes = {Enum.BundleType.Animations, Enum.BundleType.BodyParts}

local types = params.BundleTypes
for _, val in types do
  print(val)
end
-- table.insert(types, Enum.BundleType.Animations) -- This would not work because the table is read only
```

## Constructors

### CatalogSearchParams.new

Returns a blank [`Datatype.CatalogSearchParams`](CatalogSearchParams.md).

Returns a blank [`Datatype.CatalogSearchParams`](CatalogSearchParams.md) object. This constructor
does not have any parameters, so you should set its properties
appropriately before passing it to
[`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md).

## Properties

### CatalogSearchParams.SearchKeyword

The keyword to search for catalog results with.

The keyword to search for catalog results with.

- **Type:** `string`

### CatalogSearchParams.MinPrice

The minimum item price to search for.

The minimum item price to search for.

- **Type:** `number`
- **Default:** `0`

### CatalogSearchParams.MaxPrice

The maximum item price to search for.

The maximum item price to search for.

- **Type:** `number`
- **Default:** `2147483647`

### CatalogSearchParams.SortType

The order in which to sort the results.

The order in which to sort the results, represented by a
[`Enum.CatalogSortType`](../enums/CatalogSortType.md).

- **Type:** `CatalogSortType`
- **Default:** [`Enum.CatalogSortType.Relevance`](../enums/CatalogSortType.md)

### CatalogSearchParams.SortAggregation

The time period to use to aggregate the sort results.

The time period to use to aggregate the sort results by, represented by a
[`Enum.CatalogSortAggregation`](../enums/CatalogSortAggregation.md). This only applies when the sort type is
[`Enum.CatalogSortType.MostFavorited`](../enums/CatalogSortType.md) or
[`Enum.CatalogSortType.BestSelling`](../enums/CatalogSortType.md). It does not apply for other sort
types.

- **Type:** [`Enum.CatalogSortAggregation`](../enums/CatalogSortAggregation.md)
- **Default:** [`Enum.CatalogSortAggregation.AllTime`](../enums/CatalogSortAggregation.md)

### CatalogSearchParams.CategoryFilter

The category to filter the search by.

The category to filter the search by, represented by a
[`Enum.CatalogCategoryFilter`](../enums/CatalogCategoryFilter.md).

- **Type:** `CatalogCategoryFilter`
- **Default:** [`Enum.CatalogCategoryFilter.None`](../enums/CatalogCategoryFilter.md)

### CatalogSearchParams.SalesTypeFilter

The sales type filter the search by.

The sales type to filter the search by, represented by a
[`Enum.SalesTypeFilter`](../enums/SalesTypeFilter.md). [`Enum.SalesTypeFilter.TimedOptions`](../enums/SalesTypeFilter.md) is deprecated,
and searches that use it return empty results.

- **Type:** [`Enum.SalesTypeFilter`](../enums/SalesTypeFilter.md)
- **Default:** [`Enum.SalesTypeFilter.All`](../enums/SalesTypeFilter.md)

### CatalogSearchParams.BundleTypes

An array containing [`Enum.BundleType`](../enums/BundleType.md) values to filter the search by.

An array containing [`Enum.BundleType`](../enums/BundleType.md) values to filter the search by.

- **Type:** `Array<BundleType>`
- **Default:** `{}`

### CatalogSearchParams.AssetTypes

An array containing [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) values to filter the search by.

An array containing [`Enum.AvatarAssetType`](../enums/AvatarAssetType.md) values to filter the search by.

- **Type:** `Array<AvatarAssetType>`

### CatalogSearchParams.IncludeOffSale

Whether off sale items should be included in the results.

Whether off sale items should be included in the results.

- **Type:** `bool`
- **Default:** `false`

### CatalogSearchParams.CreatorName

Search for items with the given creator name.

Search for items with the given creator name. Specify whether to search
users, groups, or both with [`Datatype.CatalogSearchParams.CreatorType`](CatalogSearchParams.md).

- **Type:** `string`

### CatalogSearchParams.CreatorType

Search for items created by the given creator type.

Search for items created by the given creator type. When unspecified, it
defaults to returning creations from both [`Enum.CreatorTypeFilter.User`](../enums/CreatorTypeFilter.md)
and [`Enum.CreatorTypeFilter.Group`](../enums/CreatorTypeFilter.md). Searching by
[`Datatype.CatalogSearchParams.CreatorId`](CatalogSearchParams.md) with [`Enum.CreatorTypeFilter.All`](../enums/CreatorTypeFilter.md)
results in a HTTP 400 Bad Request error.

- **Type:** [`Enum.CreatorTypeFilter`](../enums/CreatorTypeFilter.md)
- **Default:** [`Enum.CreatorTypeFilter.All`](../enums/CreatorTypeFilter.md)

### CatalogSearchParams.CreatorId

Search for items created by the given creator ID.

Search for items created by the single creator ID. Specify user or group
with [`Datatype.CatalogSearchParams.CreatorType`](CatalogSearchParams.md). Searching by creator ID
**and** creator name is not supported; specify one, not both.

- **Type:** `number`
- **Default:** `0`

### CatalogSearchParams.Limit

Specifies the number of items to return. Accepts `10`, `28`, `30`, `60`,
and `120`. Defaults to `30`.

Specifies the number of items to return. Accepts `10`, `28`, `30`, `60`,
and `120`. Defaults to `30`.

- **Type:** `number`
