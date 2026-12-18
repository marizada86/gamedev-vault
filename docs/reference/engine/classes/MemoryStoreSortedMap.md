---
title: "MemoryStoreSortedMap"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MemoryStoreSortedMap.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MemoryStoreSortedMap.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MemoryStoreSortedMap
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8c112b4a32f0f1c7672d28b1bfabf7b71b3ffb083f332e887a6c1bf45df18df6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MemoryStoreSortedMap

Provides access to a sorted map within [`Class.MemoryStoreService`](MemoryStoreService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Provides access to a sorted map within [`Class.MemoryStoreService`](MemoryStoreService.md). A sorted
map is a collection of items where string keys are associated with arbitrary
values (up to the maximum allowed size -- see
[Memory Stores](../../../cloud-services/memory-stores/sorted-map.md)). Each
item can also have an optional sort key, which can be a number or a string. In
the ordering of items, the sort key, if provided, takes precedence over the
key. Items with numeric sort keys are sorted before items with string sort
keys, which are sorted before items with no sort key. Items with the same sort
key and items with no sort key are arranged in alphabetical order by key.

## Methods

### MemoryStoreSortedMap:GetAsync

Retrieves the value and sort key of a key in the sorted map.

Retrieves the value and sort key of a key in the sorted map.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key whose value and sort key to retrieve.

**Returns**

- `Tuple` — A tuple of two values: - Key value, or `nil` if there's no item with the specified key. - Sort key, or `nil` if there's no sort key associated with the   specified key.

### MemoryStoreSortedMap:GetRangeAsync

Retrieves items within a sorted range of keys and sort keys.

Gets items within a sorted range of keys and sort keys.

- **Tags:** Yields
- **Code samples:** retrieving-memorystore-keys
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `direction` (`SortDirection`) — Sort direction, ascending or descending.
- `count` (`int`) — The number of items to retrieve; the maximum allowed value for this parameter is 200.
- `exclusiveLowerBound` (`Variant`) — **(Optional)** Lower bound, exclusive, for the returned keys. This is provided as a table where one or both of key and sort key can be specified: { key: string, sortKey: Variant } .
- `exclusiveUpperBound` (`Variant`) — **(Optional)** Upper bound, exclusive, for the returned keys. This is provided as a table where one or both of key and sort key can be specified: { key: string, sortKey: Variant } .

**Returns**

- `Array` — Item keys, values and sort keys in the requested range.

### MemoryStoreSortedMap:GetSizeAsync

Gets the size of the sorted map.

Gets the size of the sorted map.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Returns**

- `int` — The number of items currently stored in the sorted map.

### MemoryStoreSortedMap:RemoveAsync

Removes the provided key from the sorted map.

Removes the provided key from the sorted map.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key to remove.

**Returns**

- `()`

### MemoryStoreSortedMap:SetAsync

Sets the value of a key.

Sets the value and sort key of the key overwriting any existing key value
and sort key.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key whose value to set.
- `value` (`Variant`) — Key value to set.
- `expiration` (`int64`) — Item expiration, in seconds. The item is automatically removed from the sorted map once the expiration duration is reached. The maximum expiration time is 45 days (3,888,000 seconds).
- `sortKey` (`Variant`) — **(Optional)** Sort key to set for this key. Accepted types are a number (integer or decimal) or a string.

**Returns**

- `boolean` — `true` if the value of an existing key was overwritten, or `false` if a new key was added to the sorted map.

### MemoryStoreSortedMap:UpdateAsync

Retrieves the value and sort key of a key from a sorted map and updates it
with a new value and sort key.

Retrieves the value and sort key of a key from a sorted map and lets you
update it to a new value and sort key via a callback function.

This method accepts a callback function that transforms the old value and
old sort key into the updated value and updated sort key as required. The
method retrieves the existing key value and sort key and passes it to the
transform function which returns the new value and sort key for the item,
with these exceptions:

- If the key does not exist, the old value and old sort key passed to the
  function will be `nil`.
- If the function returns `nil`, the update is canceled.

The new value and new sort key is saved only if the key was not updated
(e.g. by a different game server) since the moment it was read. If the
value or sort key did change, the transform function is invoked again with
the most recent item value and sort key. This cycle repeats until the
value and sort key are saved successfully or the transform function
returns `nil` to abort the operation.

- **Tags:** Yields
- **Code samples:** updating-sorted-map-memory-store
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — Key whose value to update.
- `transformFunction` (`Function`) — A function which you need to provide. The function takes the key's old value and old sort key as input and returns the new value and new sort key.
- `expiration` (`int64`) — Item expiration time, in seconds, after which the item will be automatically removed from the sorted map. The maximum expiration time is 45 days (3,888,000 seconds).

**Returns**

- `Tuple` — The return value is a tuple of the last value and sort key returned by the transform function.
