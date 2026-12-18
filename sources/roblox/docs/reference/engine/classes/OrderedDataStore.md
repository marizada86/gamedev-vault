---
title: "OrderedDataStore"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/OrderedDataStore.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/OrderedDataStore.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/OrderedDataStore
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 18b5dde3777120e63fcdcf307af4f323f8df8e85c9e0ccac05809199835dd96b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OrderedDataStore

A GlobalDataStore that also allows for ordered data store entries.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GlobalDataStore
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** OrderedDataStore-Basics

## Description

A **OrderedDataStore** is essentially a [`Class.GlobalDataStore`](GlobalDataStore.md) with the
exception that stored values must be **integers**. It exposes a method
[`GetSortedAsync()`](OrderedDataStore.md) which allows
inspection of the entries in sorted order using a [`Class.DataStorePages`](DataStorePages.md)
object.

Ordered data stores do not support versioning and metadata, so
[`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) is always `nil` for keys in an
[`Class.OrderedDataStore`](OrderedDataStore.md). If you need versioning and metadata support, use a
[`Class.DataStore`](DataStore.md).

Ordered data stores do not support the optional `userIds` parameter for
[`SetAsync()`](OrderedDataStore.md) or
[`IncrementAsync()`](OrderedDataStore.md).

See [Data stores](../../../cloud-services/data-stores/index.md) for an
overview on how to use ordered data stores.

## Methods

### OrderedDataStore:GetSortedAsync

Returns a [`Class.DataStorePages`](DataStorePages.md) object.

Returns a [`Class.DataStorePages`](DataStorePages.md) object. The sort order is determined by
**ascending**, the length of each page by **pageSize**, and
**minValue**/**maxValue** are optional parameters which filter the
results.

See
[Error codes and limits](../../../cloud-services/data-stores/error-codes-and-limits.md)
for request limits and descriptions of the error codes.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `ascending` (`boolean`) — A boolean indicating whether the returned data pages are in ascending order.
- `pagesize` (`int`) — The length of each page. By default is 50. The max allowed value is 100.
- `minValue` (`Variant`) — Optional parameter. If set, data pages with a value less than **minValue** will be excluded.
- `maxValue` (`Variant`) — Optional parameter. If set, data pages with a value greater than **maxValue** will be excluded.

**Returns**

- `DataStorePages` — A sorted [`Class.DataStorePages`](DataStorePages.md) object based on the provided arguments.
