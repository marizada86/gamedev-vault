---
title: "InstanceFileSyncService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InstanceFileSyncService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InstanceFileSyncService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InstanceFileSyncService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 28aa921bf50f8954da95ce10e1359ef0a1cba14eafd3d026657fafba5b0ed6c0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InstanceFileSyncService

A service for interacting with file sync from a plugin.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

The `InstanceFileSyncService` service provides an interface for plugins to
interact with the file sync system (currently known as **Script Sync**). It
allows querying the sync status of instances and retrieving instances based on
file paths.

## Methods

### InstanceFileSyncService:GetAllInstances

Returns an array of all instances currently involved in file
synchronization.

Returns an array containing every [`Class.Instance`](Instance.md) that is currently being
tracked or synchronized by file sync.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Instances` — Returns an array of [`Instances`](Instance.md).

### InstanceFileSyncService:GetStatus

Returns the synchronization status of a specific instance.

Returns the current [`Enum.InstanceFileSyncStatus`](../enums/InstanceFileSyncStatus.md) of the provided
[`Class.Instance`](Instance.md). This indicates whether the instance is synced as a root,
as a descendant, or if it is in an error state.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `instance` (`Instance`) — The instance to check.

**Returns**

- `InstanceFileSyncStatus` — Returns the [`Enum.InstanceFileSyncStatus`](../enums/InstanceFileSyncStatus.md) for the instance.

### InstanceFileSyncService:GetSyncedInstance

Returns the instance corresponding to a given file path.

Returns the [`Class.Instance`](Instance.md) associated with the specified absolute file
path. Returns `nil` if the path is not mapped to any instance.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `filePath` (`string`) — The absolute path to the file.

**Returns**

- `Instance?` — Returns the Instance being synced to the file path, if one exists. Otherwise, returns nil.

## Events

### InstanceFileSyncService.StatusChanged

Fires when the synchronization status of an instance changes.

This event fires when the [`Enum.InstanceFileSyncStatus`](../enums/InstanceFileSyncStatus.md) of an
[`Class.Instance`](Instance.md) changes. It passes the affected instance and the new file
sync status enum value.

- **security:** PluginSecurity

**Parameters**

- `instance` (`Instance`) — The instance whose status changed.
- `status` (`InstanceFileSyncStatus`) — The new synchronization status.
