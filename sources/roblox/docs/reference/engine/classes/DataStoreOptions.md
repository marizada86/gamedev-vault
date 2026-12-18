---
title: "DataStoreOptions"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreOptions.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreOptions.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreOptions
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ea90337172dfdc25f380b09f6c01558724269bb66fe82c4aa1b171315fd28e3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreOptions

Object used to provide additional parameters to
[`Class.DataStoreService:GetDataStore()`](DataStoreService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

A configuration object passed as the third argument to
[`Class.DataStoreService:GetDataStore()`](DataStoreService.md) to customize how the returned
[`Class.DataStore`](DataStore.md) behaves. Create one with `Instance.new("DataStoreOptions")`,
set its properties, then pass it to `GetDataStore`. Currently the only
behavioral property is [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md).

## Properties

### DataStoreOptions.AllScopes

Whether the [`Class.GlobalDataStore`](GlobalDataStore.md) should work with all scopes.

When set to `true`, the [`Class.DataStore`](DataStore.md) returned by
[`Class.DataStoreService:GetDataStore()`](DataStoreService.md) operates across all scopes instead
of a single scope. The `scope` parameter (second argument) to
`GetDataStore` must be an empty string (`""`) when this property is
enabled; passing a non-empty scope throws an error.

In all-scopes mode, every key is prefixed with its scope and a slash
separator. For example, [`Class.DataStore:ListKeysAsync()`](DataStore.md) returns keys
such as `global/player_data_1234` or `houses/house3`. When you create or
access a key, you must include the scope prefix in the format
`scope/keyname`; omitting the slash throws an error.

Default value is `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** DataStore

## Methods

### DataStoreOptions:SetExperimentalFeatures

Currently has no observable effect on data store behavior.

Accepts a dictionary of feature-name keys mapped to boolean values and
stores them on this [`Class.DataStoreOptions`](DataStoreOptions.md) instance. Calling this method
has no observable effect on runtime behavior.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `experimentalFeatures` (`Dictionary`) — Luau table in `key = value` format where the key is the experimental feature name and the value is a boolean which specifies whether to enable.

**Returns**

- `()`
