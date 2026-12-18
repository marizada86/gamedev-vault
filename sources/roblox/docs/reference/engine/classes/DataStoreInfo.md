---
title: "DataStoreInfo"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreInfo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreInfo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreInfo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e1f0454f045dadecd36f0f68ba0516530022f624b4bf9e14fb64bfbdd96e9944
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreInfo

Object describing data store information.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Object describing data store information such as name, created time, and time
last updated. This object is a member of the [`Class.DataStoreListingPages`](DataStoreListingPages.md)
object returned by [`Class.DataStoreService:ListDataStoresAsync()`](DataStoreService.md).

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreInfo.CreatedTime

Indicates when the data store was created in milliseconds since epoch.

This property indicates when the data store was created in milliseconds
since epoch.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

### DataStoreInfo.DataStoreName

The name of the data store.

This property indicates the name of the data store. It is used as a unique
identifier to retrieve a data store instance with
[`Class.DataStoreService:GetDataStore()`](DataStoreService.md).

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

### DataStoreInfo.UpdatedTime

Indicates the last time the data store was updated in milliseconds since
epoch.

This property indicates the last time the data store was updated in
milliseconds since epoch.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore
