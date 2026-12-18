---
title: "DataStoreKeyInfo"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreKeyInfo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreKeyInfo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreKeyInfo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f274a56673c1ac0ef00688b30ccf04441a3fe085101c994270a7790e7231d205
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreKeyInfo

An object specifying information about a particular version of the key.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

An object describing information about a particular version of the key. This
is returned as the second return value by [`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md),
[`Class.GlobalDataStore:UpdateAsync()`](GlobalDataStore.md),
[`Class.GlobalDataStore:IncrementAsync()`](GlobalDataStore.md),
[`Class.GlobalDataStore:RemoveAsync()`](GlobalDataStore.md), and
[`Class.DataStore:GetVersionAsync()`](DataStore.md).

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreKeyInfo.CreatedTime

The date and time the object was created.

This property indicates the date and time the object was created,
formatted as the number of milliseconds since epoch.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

### DataStoreKeyInfo.UpdatedTime

The date and time the object was last updated.

This property indicates the date and time the object was last updated,
formatted as the number of milliseconds since epoch.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

### DataStoreKeyInfo.Version

Uniquely identifies the version of the object.

This property uniquely identifies the version of the object. It can be
passed to [`Class.DataStore:GetVersionAsync()`](DataStore.md) or
[`Class.DataStore:RemoveVersionAsync()`](DataStore.md) to get or remove the version
respectively.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

## Methods

### DataStoreKeyInfo:GetMetadata

Returns the metadata associated with the object.

This function returns the metadata associated with the latest version of
the object.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Returns**

- `Dictionary` — Metadata associated with the key.

### DataStoreKeyInfo:GetUserIds

An array of [`UserIds`](Player.md) tagged with a key.

This function returns an array of [`UserIds`](Player.md) tagged
with the object.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Returns**

- `Array` — An array of [`UserIds`](Player.md) associated with the object.
