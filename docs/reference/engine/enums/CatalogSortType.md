---
title: "CatalogSortType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CatalogSortType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CatalogSortType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CatalogSortType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4691920dff9c3159a90dd62218fdab51725a1ca208f1831bd93ae7a3c351d5a0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CatalogSortType

Specifies the sort order for catalog search results returned by
[`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md).

- **Kind:** enum

## Description

[`Enum.CatalogSortType`](CatalogSortType.md) specifies how catalog search results are ordered when
using [`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md). Set this on a
[`Datatype.CatalogSearchParams`](../datatypes/CatalogSearchParams.md) object via its `SortType` property, which
defaults to [`Enum.CatalogSortType.Relevance`](CatalogSortType.md).

For [`Enum.CatalogSortType.Bestselling`](CatalogSortType.md) and
[`Enum.CatalogSortType.MostFavorited`](CatalogSortType.md), the time window used to aggregate the
sort metric is controlled by [`Datatype.CatalogSearchParams.SortAggregation`](../datatypes/CatalogSearchParams.md).

## Items

- **Relevance** (value 1) — Sorts catalog results by relevance to the search keyword or other query parameters.
- **PriceHighToLow** (value 2) — Sorts catalog results from the highest price to the lowest price.
- **PriceLowToHigh** (value 3) — Sorts catalog results from the lowest price to the highest price.
- **MostFavorited** (value 5) — Sorts catalog results by the number of times items have been favorited, with most-favorited items listed first.
- **RecentlyCreated** (value 6) — Sorts catalog results by creation date, with the most recently created items listed first.
- **Bestselling** (value 7) — Sorts catalog results by total sales, with best-selling items listed first.
