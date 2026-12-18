---
title: "DataStoreObjectVersionInfo"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreObjectVersionInfo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreObjectVersionInfo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreObjectVersionInfo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: acc45e434d1a76eb0073176691895c52622ed23e335f1b82da0d4d32936fe7e8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreObjectVersionInfo

An instance describing version information for a key.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

An instance describing version information for a key, including the version
string, created time, and whether it has been marked as deleted.

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.

## Properties

### DataStoreObjectVersionInfo.CreatedTime

Indicates when the version was created in milliseconds since epoch.

This property indicates when the version was created in milliseconds since
epoch.

- **Type:** `int64`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

### DataStoreObjectVersionInfo.IsDeleted

Whether the version has been marked as deleted.

This property describes whether the version has been marked as deleted.
Deleted versions will be permanently deleted after 30 days.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore

### DataStoreObjectVersionInfo.Version

Uniquely identifies a particular version of the key.

This property uniquely identifies a particular version of the key. It can
be passed to [`Class.DataStore:GetVersionAsync()`](DataStore.md) or
[`Class.DataStore:RemoveVersionAsync()`](DataStore.md) to get or remove the version
respectively.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** DataStore
