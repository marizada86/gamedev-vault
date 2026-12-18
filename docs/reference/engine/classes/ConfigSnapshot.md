---
title: "ConfigSnapshot"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ConfigSnapshot.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ConfigSnapshot.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ConfigSnapshot
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c044b9b1124739f6e4ab2510fc10bcb7431354a3af9ab72c80c96d3e8a1de6e4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ConfigSnapshot

A snapshot of configuration values at a given version. Can be player-specific.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

An object with the configuration values at a specific version. A snapshot can
be targeted to a single player to apply experimentation values. This is
returned by [`Class.ConfigService:GetConfigAsync()`](ConfigService.md) and
[`Class.ConfigService:GetConfigForPlayerAsync()`](ConfigService.md).

For more information, see
[Experience configs](../../../production/configs.md).

## Properties

### ConfigSnapshot.Error

Populated if snapshot was in an error state.

Populated if snapshot was in an error state.

- **Type:** `ConfigSnapshotErrorState`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

### ConfigSnapshot.Outdated

If true, indicates the snapshot is outdated and can be refreshed to newer
values.

If true, indicates the snapshot is outdated and can be refreshed to newer
values.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

## Methods

### ConfigSnapshot:GetValue

Returns the value for the given key.

Returns the value for the provided key in the snapshot.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `key` (`string`) — Key of the configuration to get the value for.

**Returns**

- `Variant` — The value of the configuration for the given key.

### ConfigSnapshot:GetValueChangedSignal

Returns a signal that fires when the value for the given key changes due
to a refresh.

Returns a signal that fires when the value for the provided key changes
after calling [`Class.ConfigSnapshot:Refresh()`](ConfigSnapshot.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `key` (`string`) — Key of the configuration to get the change signal for.

**Returns**

- `RBXScriptSignal` — A `DataType.RBXScriptSignal` that fires when the value for the given key changes upon refresh.

### ConfigSnapshot:Refresh

Refreshes the snapshot to the latest configuration values.

Refreshes the snapshot to the latest configuration values from the
service. If not called, the snapshot will continue to reflect the values
at the time it was created or last refreshed.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`

## Events

### ConfigSnapshot.UpdateAvailable

Fires when a newer version of the configuration is available.

Fires when a newer version of the configuration is available than the
current snapshot. You can perform validation and/or call
[`Class.ConfigSnapshot:Refresh()`](ConfigSnapshot.md) to update to the latest values.

- **security:** None
- **capabilities:** Basic
