---
title: "MemoryStoreService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MemoryStoreService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MemoryStoreService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MemoryStoreService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d3ace358fb6db77970a714df9a4569ef9ee02ca90b9fd529dc465efcbb5ecc28
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MemoryStoreService

Exposes methods to access specific primitives within MemoryStore.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Service

## Description

A top-level singleton class which exposes methods to access specific
primitives within the MemoryStoreService. Use it for any data that rapidly
changes that other servers can restore, such as global leaderboards,
matchmaking queues, and auction houses.

For a more in-depth look, see
[Memory Stores](../../../cloud-services/memory-stores/index.md). For the
limits and quotas of the service, see
[Limits and Quotas](../../../cloud-services/memory-stores/index.md#limits-and-quotas).

## Methods

### MemoryStoreService:GetHashMap

Returns a [`Class.MemoryStoreHashMap`](MemoryStoreHashMap.md) instance for the provided name.

Returns a [`Class.MemoryStoreHashMap`](MemoryStoreHashMap.md) instance for the provided name. The
name is global within the game, so any place that uses the same name
accesses the same hash map.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `name` (`string`) — The name of the hash map.

**Returns**

- `MemoryStoreHashMap` — A [`Class.MemoryStoreHashMap`](MemoryStoreHashMap.md) instance for the provided name.

### MemoryStoreService:GetQueue

Returns a [`Class.MemoryStoreQueue`](MemoryStoreQueue.md) instance for the provided name.

Returns a [`Class.MemoryStoreQueue`](MemoryStoreQueue.md) instance for the provided name. The
name is global within the game, thus any place that uses the same name
accesses the same queue.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `name` (`string`) — Name of the queue.
- `invisibilityTimeout` (`int`, default `30`) — **(Optional)** Invisibility timeout, in seconds, for read operations through this queue instance. If not provided, defaults to 30 seconds.

**Returns**

- `MemoryStoreQueue` — A [`Class.MemoryStoreQueue`](MemoryStoreQueue.md) instance for the provided name.

### MemoryStoreService:GetSortedMap

Returns a [`Class.MemoryStoreSortedMap`](MemoryStoreSortedMap.md) instance for the provided name.

Returns a [`Class.MemoryStoreSortedMap`](MemoryStoreSortedMap.md) instance for the provided name. The
name is global within the game, so any place that uses the same name
accesses the same sorted map.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DataStore

**Parameters**

- `name` (`string`) — Name of the sorted map.

**Returns**

- `MemoryStoreSortedMap` — A [`Class.MemoryStoreSortedMap`](MemoryStoreSortedMap.md) instance for the provided name.
