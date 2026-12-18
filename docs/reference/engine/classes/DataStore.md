---
title: "DataStore"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStore.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStore.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStore
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 78164e4b9e262e2bd3cf63fca640be7b05b8a5378865d1e33c576aae6197c32b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStore

A [`Class.GlobalDataStore`](GlobalDataStore.md) that also supports versioning, key metadata, and
enumerating keys.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GlobalDataStore
- **Tags:** NotCreatable, NotReplicated

## Description

See [Data stores](../../../cloud-services/data-stores/index.md) for an
in-depth guide on data structure, management, error handling, limits, and
more.

## Methods

### DataStore:GetVersionAsync

Retrieves the specified key version.

This function retrieves the specified key version as well as a
[`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance. A version identifier can be found
through [`Class.DataStore:ListVersionsAsync()`](DataStore.md) or alternatively be the
identifier returned by [`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for which the version info is requested. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `version` (`string`) — Version number of the key for which the version info is requested.

**Returns**

- `Tuple` — The value of the key at the specified version and a [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance that includes the version number, date and time the version was created, and functions to retrieve [`UserIds`](Player.md) and metadata.

### DataStore:GetVersionAtTimeAsync

Retrieves the key version that was current at a given time.

This function retrieves the key version that was current at a given time
as well as a [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance.

- **Tags:** Yields
- **Code samples:** retrieving-datastore-versions-by-time
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for which the version info is requested. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `timestamp` (`int64`) — Unix timestamp in milliseconds for which the requested version was current. Must be greater than zero. Must not be more than ten minutes in the future.

**Returns**

- `Tuple` — The value of the key that was current at the specified time and a [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance that includes the version number, date and time the version was created, and functions to retrieve [`UserIds`](Player.md) and metadata. `nil` if no available version was current at the requested time.

### DataStore:ListKeysAsync

Returns a [`Class.DataStoreKeyPages`](DataStoreKeyPages.md) object for enumerating through keys of
a data store.

This function returns a [`Class.DataStoreKeyPages`](DataStoreKeyPages.md) object for enumerating
through keys of a data store. It accepts an optional `prefix` parameter to
only locate keys whose names start with the provided prefix.

If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the
data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), keys will be
returned with all scopes as prefixes.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `prefix` (`string`) — **(Optional)** Prefix to use for locating keys.
- `pageSize` (`int`, default `0`) — **(Optional)** Number of items to be returned in each page. If no value is given, the engine sends a default value of 0 to the data store web service, which in turn defaults to 50 items per page.
- `cursor` (`string`) — **(Optional)** Cursor to continue iteration.
- `excludeDeleted` (`boolean`, default `false`) — **(Optional)** Exclude deleted keys from being returned. When enabled ListKeys will check up to 512 keys. If all checked keys are deleted then it will return an empty list with a cursor to continue iteration.

**Returns**

- `DataStoreKeyPages` — A [`Class.DataStoreKeyPages`](DataStoreKeyPages.md) instance that enumerates the keys as [`Class.DataStoreKey`](DataStoreKey.md) instances.

### DataStore:ListVersionsAsync

Enumerates all versions of a key.

This function enumerates versions of the specified key in either ascending
or descending order specified by a [`Enum.SortDirection`](../enums/SortDirection.md) parameter. It can
optionally filter the returned versions by minimum and maximum timestamp.

- **Tags:** Yields
- **Code samples:** retrieving-datastore-versions-with-a-date-filter
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for the versions to list. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `sortDirection` (`SortDirection`, default `Ascending`) — **(Optional)** Enum specifying ascending or descending sort order.
- `minDate` (`int64`, default `0`) — **(Optional)** Unix timestamp in milliseconds after which the versions should be listed.
- `maxDate` (`int64`, default `0`) — **(Optional)** Unix timestamp in milliseconds up to which the versions should be listed.
- `pageSize` (`int`, default `0`) — **(Optional)** Number of items to be returned in each page. If no value is given, the engine sends a default value of 0 to the data store web service, which in turn defaults to 1024 items per page.

**Returns**

- `DataStoreVersionPages` — A [`Class.DataStoreVersionPages`](DataStoreVersionPages.md) instance that enumerates all the versions of the key as [`Class.DataStoreObjectVersionInfo`](DataStoreObjectVersionInfo.md) instances.

### DataStore:RemoveVersionAsync

Permanently deletes the specified version of a key.

This function permanently deletes the specified version of a key. Version
identifiers can be found through [`Class.DataStore:ListVersionsAsync()`](DataStore.md).

Unlike [`Class.GlobalDataStore:RemoveAsync()`](GlobalDataStore.md), this function does not
create a new "tombstone" version and the removed value cannot be retrieved
later.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for which a version is to be removed. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `version` (`string`) — Version number of the key to remove.

**Returns**

- `()`
