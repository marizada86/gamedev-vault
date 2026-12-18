---
title: "SalesTypeFilter"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SalesTypeFilter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SalesTypeFilter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SalesTypeFilter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15c1eb2685cd73d130162238c51857afac4b8aa2760bc3b9e9639862dff8e838
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SalesTypeFilter

Filters catalog search results by sales type.

- **Kind:** enum

## Description

The [`Enum.SalesTypeFilter`](SalesTypeFilter.md) enum is used with
[`Datatype.CatalogSearchParams.SalesTypeFilter`](../datatypes/CatalogSearchParams.md) to filter catalog search
results by their sales type when calling
[`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md).

## Items

### All

Returns all items regardless of sales type.

- **Value:** 1

### Collectibles

Returns only collectible items (Limited and Limited Unique).

- **Value:** 2

### Premium

Returns only items with Premium pricing.

- **Value:** 3

### TimedOptions

Previously returned only items that have timed options available.

- **Value:** 4
- **Tags:** Deprecated
- **Deprecated:** Timed options are deprecated.
[`Class.AvatarEditorService:SearchCatalogAsync()`](../classes/AvatarEditorService.md) returns empty results for
this filter.
