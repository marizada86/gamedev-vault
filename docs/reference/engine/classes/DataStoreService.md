---
title: "DataStoreService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0768b85f9ed8a2f627eab6a0415207795b47b263784730aefb311f2e312ecadb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreService

A game service that gives access to persistent data storage across places in a
game.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** DataStore-Budget

## Description

**DataStoreService** exposes methods for getting [`Class.GlobalDataStore`](GlobalDataStore.md) and
[`Class.OrderedDataStore`](OrderedDataStore.md) objects. Data stores can only be accessed by game
servers, so you can only use [`Class.DataStoreService`](DataStoreService.md) within a [`Class.Script`](Script.md)
or a [`Class.ModuleScript`](ModuleScript.md) that is used by a [`Class.Script`](Script.md).

See [Data stores](../../../cloud-services/data-stores/index.md) for an
in-depth guide on data structure, management, error handling, limits, and
more.

## Methods

### DataStoreService:GetDataStore

Creates a [`Class.DataStore`](DataStore.md) instance with the provided name and scope.

This function creates a [`Class.DataStore`](DataStore.md) instance with the provided name
and scope. Subsequent calls to this method with the same name/scope will
return the same object.

Using the `scope` parameter will restrict operations to that scope by
automatically prepending the scope to keys in all operations done on the
data store. This function also accepts an optional
[`Class.DataStoreOptions`](DataStoreOptions.md) instance which includes options for enabling
[`AllScopes`](DataStoreOptions.md). See
[Versioning, listing, and caching](../../../cloud-services/data-stores/versioning-listing-and-caching.md#scopes)
for details on scope.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `name` (`string`) — Name of the data store.
- `scope` (`string`, default `global`) — **(Optional)** A string specifying the scope.
- `options` (`Instance`, default `nil`) — **(Optional)** A [`Class.DataStoreOptions`](DataStoreOptions.md) instance to enable experimental features and v2 API features.

**Returns**

- `DataStore` — A [`Class.DataStore`](DataStore.md) instance with provided name and optional scope.

### DataStoreService:GetGlobalDataStore

Returns the default data store.

This function returns the default [`Class.GlobalDataStore`](GlobalDataStore.md). If you want to
access a specific **named** data store instead, you should use the
[`GetDataStore()`](DataStoreService.md) function.

Note that the [`Class.DataStore`](DataStore.md) returned by this function always uses the
scope `u`. See [Data stores](../../../cloud-services/data-stores/index.md)
for details on scope.

- **Code samples:** get-a-globaldatastore-instance
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Returns**

- `DataStore` — The default [`Class.GlobalDataStore`](GlobalDataStore.md) instance.

### DataStoreService:GetOrderedDataStore

Get an [`Class.OrderedDataStore`](OrderedDataStore.md) given a name and optional scope.

This method returns an [`Class.OrderedDataStore`](OrderedDataStore.md), similar to the way
[`GetDataStore()`](DataStoreService.md) does with
[`GlobalDataStores`](GlobalDataStore.md). Subsequent calls to this method
with the same name/scope will return the same object.

- **Code samples:** OrderedDataStore-Basics
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `name` (`string`) — Name of the ordered data store.
- `scope` (`string`, default `global`) — **(Optional)** A string specifying the scope. Default is "global".

**Returns**

- `OrderedDataStore` — An [`Class.OrderedDataStore`](OrderedDataStore.md) instance with the provided name and scope.

### DataStoreService:GetRequestBudgetForRequestType

Returns the number of requests that can be made by the given request type.

This function returns the number of data store requests that the current
place can make based on the given [`Enum.DataStoreRequestType`](../enums/DataStoreRequestType.md). Any
requests made that exceed this budget are subject to throttling.
Monitoring and adjusting the frequency of data store requests using this
function is recommended.

- **Code samples:** DataStoreService-GetRequestBudgetForRequestType1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `requestType` (`DataStoreRequestType`) — The [`Enum.DataStoreRequestType`](../enums/DataStoreRequestType.md) to check the budget for.

**Returns**

- `int` — The number of data store requests that can currently be made for the specified request type.

### DataStoreService:ListDataStoresAsync

Returns a [`Class.DataStoreListingPages`](DataStoreListingPages.md) object for enumerating through all
of the experience's data stores.

Returns a [`Class.DataStoreListingPages`](DataStoreListingPages.md) object for enumerating through all
of the experience's data stores. It accepts an optional `prefix` parameter
to only locate data stores whose names start with the provided prefix.

Only data stores containing at least one object will be listed via this
function.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `prefix` (`string`) — **(Optional)** Prefix to enumerate data stores that start with the given prefix.
- `pageSize` (`int`, default `0`) — **(Optional)** Number of items to be returned in each page. If no value is given, the engine sends a default value of 0 to the data store web service, which in turn defaults to 32 items per page.
- `cursor` (`string`) — **(Optional)** Cursor to continue iteration.

**Returns**

- `DataStoreListingPages` — [`Class.DataStoreListingPages`](DataStoreListingPages.md) instance containing [`Class.DataStoreInfo`](DataStoreInfo.md) instances that provide details such as name, creation time, and time last updated.

### DataStoreService:SetRateLimitForRequestType

Sets the rate limit for a given request type per minute.

Sets the per-server rate limit (requests per minute) for a given Data
Store request type. The configured limit overrides the default rate limit
for that request type on the current server. The rate limit is calculated
as `rateLimit = baseLimit + (perPlayerLimit * numPlayers)`, where
`numPlayers` is the current number of active players on the server.
[`DataStoreRequestType.OnUpdate`](../enums/DataStoreRequestType.md) and
[`DataStoreRequestType.UpdateAsync`](../enums/DataStoreRequestType.md)
cannot be configured with this function. Calling this API with those
request types will result in an error.

You should call this API **once per request type during server
initialization**. We don't recommend calling this API during active
experience logic. If called multiple times, the new limit definitions will
immediately overwrite the previous ones.

The `baseLimit` and `perPlayerLimit` have different constraints depending
on the request type. See the table below for more information.

###### Constraints by Request Type

| Request Type            | baseLimit constraints | perPlayerLimit constraints |
| :---------------------- | :-------------------- | :------------------------- |
| GetAsync                | [0, 60]               | [0, 40]                    |
| SetIncrementAsync       | [0, 60]               | [0, 40]                    |
| UpdateAsync             | N/A                   | N/A                        |
| GetSortedAsync          | [0, 5]                | [0, 2]                     |
| SetIncrementSortedAsync | [0, 30]               | [0, 5]                     |
| OnUpdate                | N/A                   | N/A                        |
| ListAsync               | [0, 5]                | [0, 2]                     |
| GetVersionAsync         | [0, 5]                | [0, 2]                     |
| RemoveVersionAsync      | [0, 5]                | [0, 2]                     |
| StandardRead            | [0, 10000]            | [0, 200]                   |
| StandardWrite           | [0, 10000]            | [0, 200]                   |
| StandardList            | [0, 10000]            | [0, 200]                   |
| StandardRemove          | [0, 10000]            | [0, 200]                   |
| OrderedRead             | [0, 10000]            | [0, 200]                   |
| OrderedWrite            | [0, 10000]            | [0, 200]                   |
| OrderedList             | [0, 10000]            | [0, 200]                   |
| OrderedRemove           | [0, 10000]            | [0, 200]                   |

- **Code samples:** DataStoreService-SetRateLimitForRequestType1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `requestType` (`DataStoreRequestType`) — The [`Enum.DataStoreRequestType`](../enums/DataStoreRequestType.md) to configure the rate limit for.
- `baseLimit` (`int`) — The base number of requests allowed per minute regardless of player count.
- `perPlayerLimit` (`int`) — The additional number of requests per minute granted for each connected player.

**Returns**

- `()`
