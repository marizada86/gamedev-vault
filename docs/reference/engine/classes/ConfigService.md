---
title: "ConfigService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ConfigService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ConfigService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ConfigService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05f261a1f003ddbeb3fe56c5a989c8bc124cd60e160a3278e77ae52fa9959f31
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ConfigService

A game service that gives access to in-experience configuration with updates
in real time.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

**ConfigService** exposes methods for getting [`Class.ConfigSnapshot`](ConfigSnapshot.md) objects.
Configs can only be accessed by game servers, so you can't use
[`Class.ConfigService`](ConfigService.md) within client scripts.

See [Experience configs](../../../production/configs.md) for an in-depth guide
on managing keys, deploying real-time updates, error handling, limits, and
more.

## Methods

### ConfigService:ClearTestingValue

Clears current testing value for the given key.

Removes a testing override created by the
[`SetTestingValue()`](ConfigService.md) function. The
actual configured value will be returned after calling this function.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `key` (`string`) — Key of the configuration to clear testing value for.

**Returns**

- `()`

### ConfigService:GetConfigAsync

Retrieves a snapshot of the latest configuration.

This function retrieves the latest available configuration as a
[`Class.ConfigSnapshot`](ConfigSnapshot.md) instance without player targeting. Snapshots can be
refreshed to the latest values by calling
[`Class.ConfigSnapshot:Refresh()`](ConfigSnapshot.md).

Experiments are not applied since there is no player context.

If configuration fails to load and there is no previously available
configuration, this function throws an error.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `ConfigSnapshot` — A [`Class.ConfigSnapshot`](ConfigSnapshot.md) instance with the latest configuration.

### ConfigService:GetConfigForPlayerAsync

Retrieves a snapshot of the latest configuration for a specific player.

Retrieves the latest available configuration as a [`Class.ConfigSnapshot`](ConfigSnapshot.md)
instance targeting to the given player. Snapshots can be refreshed to the
latest values by calling [`Class.ConfigSnapshot:Refresh()`](ConfigSnapshot.md).

This function applies all experiments running for the player.

If configuration fails to load and there is no previously available
configuration, this function throws an error.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `player` (`Player`) — The player to get the configuration for.

**Returns**

- `ConfigSnapshot` — A [`Class.ConfigSnapshot`](ConfigSnapshot.md) instance with the latest configuration targeted to the player.

### ConfigService:SetTestingValue

Sets a testing override for the given key.

Sets a testing override for the specified configuration key in the current
server instance. When a testing value is set, calls to
[`Class.ConfigSnapshot:GetValue()`](ConfigSnapshot.md) for that key will return the testing
value instead of the actual configured value.

Testing values can be cleared by calling the
[`ClearTestingValue()`](ConfigService.md) function.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `key` (`string`) — Key of the configuration to override with a testing value.
- `value` (`Variant`) — Value to set as the testing override.

**Returns**

- `()`
