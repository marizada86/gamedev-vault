---
title: "DataStoreKeyPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreKeyPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreKeyPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreKeyPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 13a9e6297eab35a6f1239fd099cceac07d6acebb05830051873127eea6c443e3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreKeyPages

A special type of [`Class.Pages`](Pages.md) object whose pages contain
[`Class.DataStoreKey`](DataStoreKey.md) instances.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated

## Description

A special type of [`Class.Pages`](Pages.md) object whose pages contain
[`Class.DataStoreKey`](DataStoreKey.md) instances. [`Class.Pages:GetCurrentPage()`](Pages.md) can be used to
retrieve an array of the [`Class.DataStoreKey`](DataStoreKey.md) instances.

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreKeyPages.Cursor

Marks the position from which the next page of keys is retrieved.

A read-only pagination cursor that marks the position from which the next
page of keys is retrieved. It defaults to an empty string.

The cursor advances as each page is retrieved. When you call
[`Class.Pages:AdvanceToNextPageAsync()`](Pages.md), a non-empty cursor is sent as the
exclusive start key so the request returns the keys that follow the
current page; while it remains empty, the request fetches the first page.
The cursor is cleared once there are no more keys to return, at which
point [`Class.Pages.IsFinished`](Pages.md) becomes `true`.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore
