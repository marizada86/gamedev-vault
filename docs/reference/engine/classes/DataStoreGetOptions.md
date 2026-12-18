---
title: "DataStoreGetOptions"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreGetOptions.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreGetOptions.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreGetOptions
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99a0d117c4c0a6425fe32cb5324d9700c2cd901cc78d840bebe339563720bf26
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreGetOptions

Specifies additional parameters for a [`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) call.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

An object that specifies additional parameters for a
[`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) call.

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreGetOptions.UseCache

Specifies whether [`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) can return a locally
cached value.

This property controls whether [`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) may
return a locally cached value instead of fetching from the data store
backend. It defaults to `true`.

When `true`, if a cached value for the key exists and has not expired,
[`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) returns that cached value immediately
without a backend request. When `false`, the cache is bypassed and the
call always retrieves the latest value from the data store backend.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** DataStore
