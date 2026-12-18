---
title: "Pages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Pages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Pages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Pages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0400c88e23f07a9ec1f056b53680f1c0ff2fba964aeab32d0e804d78e4e9ec37
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Pages

An abstract class for pages objects.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** pages-iterator
- **Descendants:** AudioPages, BanHistoryPages, CapturesPages, CatalogPages, DataStoreKeyPages, DataStoreListingPages, DataStorePages, DataStoreVersionPages, FriendPages, InventoryPages, MemoryStoreHashMapPages, OutfitPages, StandardPages, RecommendationPages

## Description

An object which is essentially a table of pages, each of which is a sorted
list of the key/value pairs.

## Properties

### Pages.IsFinished

Whether or not the current page is the last page available.

Whether or not the current page is the last page available.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### Pages:AdvanceToNextPageAsync

Iterates to the next page in the pages object, if possible.

Iterates to the next page in the pages object, if possible. The request
limit is the same of the endpoint originally called.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Pages:GetCurrentPage

Returns the items on the current page. The keys in the item are determined
by the source of this object.

Returns the items on the current page. The keys in the item are determined
by the source of this object.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Array` — An array of entries on the current page, where the keys in each entry are determined by the service that originally provided this Pages object.
