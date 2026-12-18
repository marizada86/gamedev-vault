---
title: "DataStoreKey"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreKey.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreKey.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreKey
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4f5922e388644a4f0b3115c186a00e48c92696064f17c7c035963a7c918fed41
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreKey

Object representing a key on a [`Class.DataStoreKeyPages`](DataStoreKeyPages.md) object.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Object representing a key on a [`Class.DataStoreKeyPages`](DataStoreKeyPages.md) object. It contains
the key name as [`Class.DataStoreKey.KeyName`](DataStoreKey.md). This object is a member of the
[`Class.DataStoreKeyPages`](DataStoreKeyPages.md) object returned by
[`Class.DataStore:ListKeysAsync()`](DataStore.md).

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreKey.KeyName

The name of the key.

This property indicates the name of the key. This name can then be used in
other operations such as [`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) and
[`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md).

If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the
data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), the name will
include its scope as a prefix.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore
