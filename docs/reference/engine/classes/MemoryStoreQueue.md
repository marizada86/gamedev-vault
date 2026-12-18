---
title: "MemoryStoreQueue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MemoryStoreQueue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MemoryStoreQueue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MemoryStoreQueue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9eb46e630dcf207595c413ff351792d6e429426a2a49069ea68805de23b0f580
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MemoryStoreQueue

Provides access to a queue within MemoryStore.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

Provides access to a queue within MemoryStore. A queue is a data structure
that provides temporary storage for arbitrary items (up to the maximum item
size -- see
[MemoryStore Limits](../../../cloud-services/memory-stores/index.md#limits-and-quotas)).
Each queue item has a numeric priority: MemoryStore retrieves items with
higher priority from the queue first, and it retrieves Items with the same
priority in order of addition.

Items in the queue can optionally be set to expire after a certain amount of
time. Expired items simply disappear from the queue as if they were never
added.

## Methods

### MemoryStoreQueue:AddAsync

Adds an item to the queue.

Adds an item to the queue with the given priority and expiration. Items
with a higher `priority` are retrieved from the queue before items with a
lower priority, and items with the same priority are retrieved in the
order they were added; `priority` defaults to 0. The `expiration` value,
in seconds, sets how long the item remains in the queue before it is
automatically removed. This method yields until the item has been added.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `value` (`Variant`) — The value of the item to add to the queue.
- `expiration` (`int64`) — Item expiration time, in seconds, after which the item will be automatically removed from the queue.
- `priority` (`double`, default `0`) — Item priority. Items with higher priority are retrieved from the queue before items with lower priority.

**Returns**

- `()`

### MemoryStoreQueue:GetSizeAsync

Gets the size of the queue.

Returns the number of items currently in the queue. By default the
returned count includes invisible items -- items that have been read with
[`Class.MemoryStoreQueue:ReadAsync()`](MemoryStoreQueue.md) but not yet removed and whose
invisibility timeout has not expired. Set the `excludeInvisible` parameter
to `true` to omit these items from the count; it defaults to `false`. This
method yields until the size is retrieved.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `excludeInvisible` (`boolean`, default `false`) — Determines whether to exclude invisible items from the size count.

**Returns**

- `int` — The number of items currently in the queue. Items that have been read but not yet removed (invisible items) are included in the count unless `excludeInvisible` is `true`.

### MemoryStoreQueue:ReadAsync

Reads one or more items from the queue.

Reads one or more items from the queue as a single atomic operation.

This method does not automatically delete the returned items from the
queue but makes them invisible to other ReadAsync calls for the period of
the invisibility timeout. The items must be explicitly removed from the
queue with [`Class.MemoryStoreQueue:RemoveAsync()`](MemoryStoreQueue.md) before the invisibility
timeout expires. The invisibility timeout defaults to 30 seconds unless a
different value was provided in [`Class.MemoryStoreService:GetQueue()`](MemoryStoreService.md).

- **Tags:** Yields
- **Code samples:** using-a-memorystorequeue
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `count` (`int`) — Number of items to read. The maximum allowed value of this parameter is 100.
- `allOrNothing` (`boolean`, default `false`) — Controls the behavior of the method in the case the queue has fewer than `count` items: if set to false the method returns all available items; if set to true, it returns no items. The default value is false.
- `waitTimeout` (`double`, default `-1`) — The duration, in seconds, for which the method will wait if the required number of items is not immediately available in the queue. Reads are attempted every two seconds during this period. This parameter can be set to zero to indicate no wait. If this parameter is not provided or set to -1, the method will wait indefinitely.

**Returns**

- `Tuple` — A tuple of two elements. The first element is an array of item values read from the queue. The second element is a string identifier that should be passed to [`Class.MemoryStoreQueue:RemoveAsync()`](MemoryStoreQueue.md) to permanently remove these items from the queue.

### MemoryStoreQueue:RemoveAsync

Removes an item or items previously read from the queue.

Removes an item or items previously read from the queue. This method uses
the identifier returned by [`Class.MemoryStoreQueue:ReadAsync()`](MemoryStoreQueue.md) to
identify the items to remove. If called after the invisibility timeout has
expired, the call has no effect.

- **Tags:** Yields
- **Code samples:** using-a-memorystorequeue
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `id` (`string`) — Identifies the items to delete. Use the value returned by [`Class.MemoryStoreQueue:ReadAsync()`](MemoryStoreQueue.md).

**Returns**

- `()`
