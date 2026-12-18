---
title: "MemoryStoreHashMap"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MemoryStoreHashMap.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MemoryStoreHashMap.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MemoryStoreHashMap
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7edecbffc70c862d10bceb123419cd6e708cede80d66102fe412d16404fe3be4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MemoryStoreHashMap

Provides access to a hash map within [`Class.MemoryStoreService`](MemoryStoreService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Provides access to a hash map within [`Class.MemoryStoreService`](MemoryStoreService.md). A hash map is
a collection of items where string keys are associated with arbitrary values
(up to the maximum allowed size -- see
[Memory Stores](../../../cloud-services/memory-stores/hash-map.md)). The keys
have no ordering guarantees.

## Methods

### MemoryStoreHashMap:GetAsync

Retrieves the value of a key in the hash map.

Retrieves the value of a key in the hash map.

- **Tags:** Yields
- **Code samples:** getting-data-hash-map-memory-store
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — The key whose value you want to retrieve.

**Returns**

- `Variant` — The value, or `nil` if the key doesn't exist.

### MemoryStoreHashMap:ListItemsAsync

Returns a [`Class.MemoryStoreHashMapPages`](MemoryStoreHashMapPages.md) object for enumerating through
items in the hash map.

Returns a [`Class.MemoryStoreHashMapPages`](MemoryStoreHashMapPages.md) object for enumerating through
items in the hash map. The valid range is 1 to 200 inclusive.

- **Tags:** Yields
- **Code samples:** listing-data-hash-map-memory-store
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `count` (`int`) — Maximum possible number of items that can be returned.

**Returns**

- `MemoryStoreHashMapPages` — A [`Class.MemoryStoreHashMapPages`](MemoryStoreHashMapPages.md) instance that enumerates the items as [`Class.MemoryStoreHashMapPages`](MemoryStoreHashMapPages.md) instances.

### MemoryStoreHashMap:RemoveAsync

Removes an item from the hash map.

Removes an item from the hash map.

- **Tags:** Yields
- **Code samples:** removing-data-hash-map-memory-store
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — The key to remove.

**Returns**

- `()`

### MemoryStoreHashMap:SetAsync

Sets the value of a key in the hash map.

Sets the value of a key in the hash map, overwriting any existing value.

- **Tags:** Yields
- **Code samples:** adding-data-hash-map-memory-store
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — The key whose value to set.
- `value` (`Variant`) — The value to set.
- `expiration` (`int64`) — Item expiration in seconds, after which the item is automatically removed from the hash map. The maximum expiration time is 45 days (3,888,000 seconds).

**Returns**

- `boolean` — `true` if the key already had a value that was overwritten, or `false` if the key was newly created.

### MemoryStoreHashMap:UpdateAsync

Retrieves the value of a key from a hash map and lets you update it to a
new value.

Retrieves the value of a key from a hash map and lets you update it to a
new value.

This method accepts a callback function that retrieves the existing key
value and passes it to a transform function, which returns the new value
for the item, with these exceptions:

- If the key does not exist, the old value passed to the function is
  `nil`.
- If the function returns `nil`, the update is canceled.

The new value is saved only if the key was not updated (for example, by a
different game server) since the moment it was read. If the value changed
in that time, the transform function is called again with the most recent
item value. This cycle repeats until the value is saved successfully or
the transform function returns `nil` to abort the operation.

- **Tags:** Yields
- **Code samples:** updating-hash-map-memory-store
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `key` (`string`) — The key whose value you want to update.
- `transformFunction` (`Function`) — The transform function, which you provide. This function takes the old value as an input and returns the new value.
- `expiration` (`int64`) — Item expiration in seconds, after which the item is automatically removed from the hash map. The maximum expiration time is 45 days (3,888,000 seconds).

**Returns**

- `Variant` — The last value returned by the transform function.
