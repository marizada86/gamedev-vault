---
title: "GlobalDataStore"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GlobalDataStore.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GlobalDataStore.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GlobalDataStore
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cb9baf1950d1571174b7ca7031525552341f92dfde911d20564b6705318912af
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GlobalDataStore

An object that exposes methods to access a single data store.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated
- **Descendants:** DataStore, OrderedDataStore

## Description

A **GlobalDataStore** exposes functions for saving and loading data for the
[`Class.DataStoreService`](DataStoreService.md).

See [Data stores](../../../cloud-services/data-stores/index.md) for an
in-depth guide on data structure, management, error handling, limits, and
more.

Ordered data stores do not support versioning and metadata, so
[`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) is always `nil` for keys in an
[`Class.OrderedDataStore`](OrderedDataStore.md). If you need versioning and metadata support, use a
[`Class.DataStore`](DataStore.md).

## Methods

### GlobalDataStore:BatchGetAsync

Returns the values of multiple keys from the data store in a single
request.

This function retrieves the values of multiple keys in a single request.

This method is currently only supported on [`Class.OrderedDataStore`](OrderedDataStore.md).
Calling it on a standard [`Class.GlobalDataStore`](GlobalDataStore.md) or [`Class.DataStore`](DataStore.md) will
throw an error.

Unlike [`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md), this method does not return
[`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) since ordered data stores do not support
versioning or metadata.

The returned dictionary maps each key to a table with a `value` field. For
example, if you request keys `{"coins", "gems"}`, the result might look
like:

```lua
{
    coins = { value = 100 },
    gems = { value = 50 }
}
```

Keys that do not exist in the data store or have empty values are omitted
from the result rather than returning nil values.

###### Limits

The `keys` array must contain at least one key and no more than the
server-configured maximum (default 100). Exceeding the limit will throw an
error. Each call counts against the ordered data store read budget based
on the number of keys requested.

- **Tags:** Yields
- **Code samples:** GlobalDataStore-BatchGetAsync1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `keys` (`Array`) — An array of key name strings to retrieve. The maximum number of keys per request is determined by a server-side limit (default 100).
- `options` (`BatchDataStoreGetOptions?`, default `nil`) — **(Optional)** Unused; has no effect.

**Returns**

- `Dictionary` — A dictionary mapping each requested key (string) to a table containing a `value` field with the key's current value. Keys that don't exist or have no value are omitted from the result.

### GlobalDataStore:GetAsync

Returns the value of a key in a specified data store and a
[`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance.

This function returns the latest value of the provided key and a
[`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance. If the key does not exist or if the
latest version has been marked as deleted, both return values will be
`nil`.

Keys are cached locally for 4 seconds after the first read. A
[`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) call within these 4 seconds returns a
value from the cache. Modifications to the key by
[`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md) or
[`Class.GlobalDataStore:UpdateAsync()`](GlobalDataStore.md) apply to the cache immediately and
restart the 4 second timer.

To get a specific version, such as a version before the latest, use
[`Class.DataStore:GetVersionAsync()`](DataStore.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — The key name for which the value is requested. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `options` (`DataStoreGetOptions`, default `nil`) — **(Optional)** A [`Class.DataStoreGetOptions`](DataStoreGetOptions.md) instance that controls aspects of the read, such as whether to bypass the locally cached value via its [`Class.DataStoreGetOptions.UseCache`](DataStoreGetOptions.md) property.

**Returns**

- `Tuple` — The value of the entry in the data store with the given key and a [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance that includes the version number, date and time the version was created, and functions to retrieve [`UserIds`](Player.md) and metadata.

### GlobalDataStore:IncrementAsync

Increments the value of a key by the provided amount (both must be
integers).

This function increments the value of a key by the provided amount (both
must be integers).

Values in [`GlobalDataStores`](GlobalDataStore.md) are **versioned** as
outlined in
[versioning](../../../cloud-services/data-stores/versioning-listing-and-caching.md#versioning).
[`OrderedDataStores`](OrderedDataStore.md) do not support versioning, so
calling this method on an ordered data store key will overwrite the
current value with the incremented value and make previous versions
inaccessible.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for which the value should be updated. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `delta` (`int`, default `1`) — Amount to increment the current value by.
- `userIds` (`Array`, default `{}`) — **(Optional)** A table of [`UserIds`](Player.md) to associate with the key.
- `options` (`DataStoreIncrementOptions`, default `nil`) — **(Optional)** [`Class.DataStoreIncrementOptions`](DataStoreIncrementOptions.md) instance that combines multiple additional parameters as custom metadata and allows for future extensibility.

**Returns**

- `Variant` — The updated value of the entry in the data store with the given key.

### GlobalDataStore:OnUpdate

Sets a callback function to be executed any time the value associated with
a key is changed.

This function sets `callback` as the function to be run any time the value
associated with the `key` changes. Once every minute, OnUpdate polls for
changes by other servers. Changes made on the same server will run the
function immediately. In other words, functions like
[`IncrementAsync()`](GlobalDataStore.md),
[`SetAsync()`](GlobalDataStore.md), and
[`UpdateAsync()`](GlobalDataStore.md) change the key's value
in the data store and will cause the function to run.

It's recommended that you **disconnect** the connection when the
subscription to the key is no longer needed.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated and should not be used in new work. You
can use the [`Cross Server Messaging Service`](MessagingService.md) to
publish and subscribe to topics to receive near real-time updates,
completely replacing the need for this function.
- **Code samples:** GlobalDataStore-OnUpdate1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — The key identifying the entry being retrieved from the data store.
- `callback` (`Function`) — The function to be executed any time the value associated with **key** is changed.

**Returns**

- `RBXScriptConnection` — The connection to the key being tracked for updates.

### GlobalDataStore:RemoveAsync

Removes the specified key while also retaining an accessible version.

This function marks the specified key as deleted by creating a new
"tombstone" version of the key. Prior to this, it returns the latest
version prior to the remove call.

After a key is removed via this function,
[`Class.GlobalDataStore:GetAsync()`](GlobalDataStore.md) calls for the key will return `nil`.
Older versions of the key remain accessible through
[`Class.DataStore:ListVersionsAsync()`](DataStore.md) and
[`Class.DataStore:GetVersionAsync()`](DataStore.md), assuming they have not expired.

[`Class.OrderedDataStore`](OrderedDataStore.md) does not support versioning, so calling
[`RemoveAsync()`](GlobalDataStore.md) on an
[`Class.OrderedDataStore`](OrderedDataStore.md) key will permanently delete it.

Removed objects will be deleted permanently after 30 days.

If the previous values were already deleted via
[`Class.GlobalDataStore:RemoveAsync()`](GlobalDataStore.md) or
[`Class.DataStore:RemoveVersionAsync()`](DataStore.md), the function will return `nil`,
`nil` for value and [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) respectively.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name to be removed. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".

**Returns**

- `Tuple` — The value of the data store prior to deletion and a [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance that includes the version number, date and time the version was created, and functions to retrieve [`UserIds`](Player.md) and metadata.

### GlobalDataStore:SetAsync

Sets the value of the data store for the given key.

This function sets the latest value, [`UserIds`](Player.md), and
metadata for the given key.

Values in [`GlobalDataStores`](GlobalDataStore.md) are **versioned** as
outlined in
[versioning](../../../cloud-services/data-stores/versioning-listing-and-caching.md#versioning).
[`OrderedDataStores`](OrderedDataStore.md) do not support versioning, so
calling this method on an ordered data store key will overwrite the
current value and make previous versions inaccessible.

Metadata definitions must always be updated with a value, even if there
are no changes to the current value; otherwise the current value will be
lost.

Any string being stored in a data store must be valid
[`UTF-8`](../libraries/utf8.md). In UTF-8, values greater than 127 are used
exclusively for encoding multi-byte codepoints, so a single byte greater
than 127 will not be valid UTF-8 and the
[`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md) attempt will fail.

###### Set vs. Update

[`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md) is best for a quick update of a
specific key, and it only counts against the write limit. However, it may
cause data inconsistency if two servers attempt to set the same key at the
same time. [`Class.GlobalDataStore:UpdateAsync()`](GlobalDataStore.md) is safer for handling
multi-server attempts because it reads the current key value (from
whatever server last updated it) before making any changes. However, it's
somewhat slower because it reads before it writes, and it also counts
against both the read and write limit.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for which the value should be set. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `value` (`Variant`) — The value that the data store key will be set to.
- `userIds` (`Array`, default `{}`) — Table of [`UserIds`](Player.md), highly recommended to assist with GDPR tracking/removal.
- `options` (`DataStoreSetOptions`, default `nil`) — **(Optional)** [`Class.DataStoreSetOptions`](DataStoreSetOptions.md) instance that allows for metadata specification on the key.

**Returns**

- `Variant` — The version identifier of the newly created version. It can be used to retrieve key info using [`GetVersionAsync()`](DataStore.md) or to remove it using [`RemoveVersionAsync()`](DataStore.md).

### GlobalDataStore:UpdateAsync

Updates a key's value with a new value from the specified callback
function.

This function retrieves the value and metadata of a key from the data
store and updates it with a new value determined by the callback function
specified through the second parameter. If the callback returns `nil`, the
write operation is cancelled and the value remains unchanged.

Values in [`GlobalDataStores`](GlobalDataStore.md) are **versioned** as
outlined in
[versioning](../../../cloud-services/data-stores/versioning-listing-and-caching.md#versioning).
[`OrderedDataStores`](OrderedDataStore.md) do not support versioning, so
calling this method on an ordered data store key will overwrite the
current value and make previous versions inaccessible.

In cases where another game server updated the key in the short timespan
between retrieving the key's current value and setting the key's value,
[`Class.GlobalDataStore:UpdateAsync()`](GlobalDataStore.md) will call the function again,
discarding the result of the previous call. The function will be called as
many times as needed until the data is saved **or** until the callback
function returns `nil`. This can be used to ensure that no data is
overwritten.

Any string being stored in a data store must be valid
[`UTF-8`](../libraries/utf8.md). In UTF-8, values greater than 127 are used
exclusively for encoding multi-byte codepoints, so a single byte greater
than 127 will not be valid UTF-8 and the
[`Class.GlobalDataStore:UpdateAsync()`](GlobalDataStore.md) attempt will fail.

###### Set vs. Update

[`Class.GlobalDataStore:SetAsync()`](GlobalDataStore.md) is best for a quick update of a
specific key, and it only counts against the write limit. However, it may
cause data inconsistency if two servers attempt to set the same key at the
same time. [`Class.GlobalDataStore:UpdateAsync()`](GlobalDataStore.md) is safer for handling
multi-server attempts because it reads the current key value (from
whatever server last updated it) before making any changes. However, it's
somewhat slower because it reads before it writes, and it also counts
against both the read and write limit.

###### Callback Function

The callback function accepts two arguments:

- Current value of the key prior to the update.
- [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance that contains the latest version
  information (this argument can be ignored if metadata is not being
  used).

In turn, the callback function returns up to three values:

- The new value to set for the key.
- An array of [`UserIds`](Player.md) to associate with the key.
  [`Class.DataStoreKeyInfo:GetUserIds()`](DataStoreKeyInfo.md) should be returned unless the
  existing IDs are being changed; otherwise all existing IDs will be
  cleared.
- A Luau table containing metadata to associate with the key.
  [`Class.DataStoreKeyInfo:GetMetadata()`](DataStoreKeyInfo.md) should be returned unless the
  existing metadata is being changed; otherwise all existing metadata will
  be cleared.

If the callback returns `nil` instead, the current server will stop
attempting to update the key.

The callback function cannot yield, so do **not** include calls like
[`Library.task.wait()`](../libraries/task.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key name for which the value should be updated. If [`Class.DataStoreOptions.AllScopes`](DataStoreOptions.md) was set to true when accessing the data store through [`Class.DataStoreService:GetDataStore()`](DataStoreService.md), this key name must be prepended with the original scope as in "scope/key".
- `transformFunction` (`Function`) — Transform function that takes the current value and [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) as parameters and returns the new value along with optional [`UserIds`](Player.md) and metadata.

**Returns**

- `Tuple` — The updated value of the entry in the data store with the given key and a [`Class.DataStoreKeyInfo`](DataStoreKeyInfo.md) instance that includes the version number, date and time the version was created, and functions to retrieve [`UserIds`](Player.md) and metadata.
