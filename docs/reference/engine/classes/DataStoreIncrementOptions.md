---
title: "DataStoreIncrementOptions"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreIncrementOptions.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreIncrementOptions.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreIncrementOptions
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0c342a22bb07bfa5dc3a946fc39a344ea70fadefec8a9a25d9dce82bc5730e80
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreIncrementOptions

Specifies additional parameters for a [`Class.GlobalDataStore:IncrementAsync()`](GlobalDataStore.md)
call.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

An object that specifies additional parameters for a
[`Class.GlobalDataStore:IncrementAsync()`](GlobalDataStore.md) call.

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Methods

### DataStoreIncrementOptions:GetMetadata

Gets the custom metadata set with this [`Class.DataStoreIncrementOptions`](DataStoreIncrementOptions.md)
instance.

This function gets custom metadata associated with this
[`Class.DataStoreIncrementOptions`](DataStoreIncrementOptions.md) instance.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Returns**

- `Dictionary` — Metadata associated with this [`Class.DataStoreIncrementOptions`](DataStoreIncrementOptions.md) instance.

### DataStoreIncrementOptions:SetMetadata

Sets custom metadata to be associated with the key.

This function sets custom metadata used by
[`Class.GlobalDataStore:IncrementAsync()`](GlobalDataStore.md) to associate metadata with a key.
Metadata should be in key-value pair form.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `attributes` (`Dictionary`) — Metadata values to set for the key.

**Returns**

- `()`
