---
title: "CatalogCategoryFilter"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CatalogCategoryFilter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CatalogCategoryFilter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CatalogCategoryFilter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c445f2f72c9d26f330a0bfe22265e41bbf539946140e69db3a80cff1bccb2c87
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CatalogCategoryFilter

Filters Avatar Shop catalog search results by a predefined category such as
Featured, Premium, or Recommended.

- **Kind:** enum

## Description

Used with [`Datatype.CatalogSearchParams.CategoryFilter`](../datatypes/CatalogSearchParams.md) to narrow Avatar Shop
catalog search results by category when calling
[`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md). Defaults to
[`Enum.CatalogCategoryFilter.None`](CatalogCategoryFilter.md), which applies no category filter and
returns items from all categories.

To filter by collectible items (Limited and Limited Unique), use
[`Enum.SalesTypeFilter.Collectibles`](SalesTypeFilter.md) via
[`Datatype.CatalogSearchParams.SalesTypeFilter`](../datatypes/CatalogSearchParams.md) instead of the deprecated
[`Enum.CatalogCategoryFilter.Collectibles`](CatalogCategoryFilter.md) value.

## Items

### None

No category filter is applied; returns items from all categories. This is
the default value of [`Datatype.CatalogSearchParams.CategoryFilter`](../datatypes/CatalogSearchParams.md).

- **Value:** 1

### Featured

Returns only items editorially featured in the Avatar Shop catalog.

- **Value:** 2

### Collectibles

Deprecated. Previously filtered for collectible items; use
[`Enum.SalesTypeFilter.Collectibles`](SalesTypeFilter.md) via
[`Datatype.CatalogSearchParams.SalesTypeFilter`](../datatypes/CatalogSearchParams.md) instead.

- **Value:** 3
- **Tags:** Deprecated

### CommunityCreations

Returns only items created by community developers.

- **Value:** 4

### Premium

Returns only items available to Roblox Premium subscribers.

- **Value:** 5

### Recommended

Returns only items recommended by the catalog for the current user.

- **Value:** 6
