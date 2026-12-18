---
title: "DataStoreListingPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreListingPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreListingPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreListingPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f006d2da802e3d4dff206c5094ba5b43be582cfa668c738cbc8034146fab5a25
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreListingPages

A special type of [`Class.Pages`](Pages.md) object whose pages contain
[`Class.DataStoreInfo`](DataStoreInfo.md) instances.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated

## Description

A special type of [`Class.Pages`](Pages.md) object whose pages contain
[`Class.DataStoreInfo`](DataStoreInfo.md) instances. [`Class.Pages:GetCurrentPage()`](Pages.md) can be used to
retrieve an array of the [`Class.DataStoreInfo`](DataStoreInfo.md) instances.

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreListingPages.Cursor

Marks the position from which the next page of data stores is retrieved.

A read-only pagination cursor that marks the position from which the next
page of data stores is retrieved. Defaults to an empty string.

When you call [`Class.Pages:AdvanceToNextPageAsync()`](Pages.md), a non-empty cursor
is sent as the exclusive start key so the request returns the data stores
that follow the current page; while it remains empty, the request fetches
the first page. The cursor is cleared once there are no more data stores
to return, at which point [`Class.Pages.IsFinished`](Pages.md) becomes `true`.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore
