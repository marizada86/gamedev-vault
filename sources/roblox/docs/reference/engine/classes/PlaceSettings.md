---
title: "PlaceSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlaceSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlaceSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlaceSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fa3ddb067ce04eb71a11791f4fe0d1028b2cba19a4f2dd1de3ad7a16e1b8e4c0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlaceSettings

A service that reads and sets temporary rollout settings that stage engine
behavior changes in a place.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

[`Class.PlaceSettings`](PlaceSettings.md) reads and sets temporary rollout settings by name.
Roblox uses these settings to introduce engine behavior changes in stages,
typically with enum values such as `Default`, `Disabled`, and `Enabled`. Each
setting belongs to a property on another service, such as [`Class.Workspace`](Workspace.md),
but it isn't a permanent part of the API.

Call [`Class.PlaceSettings:GetActiveRollouts()`](PlaceSettings.md) to list the available settings,
then use [`Class.PlaceSettings:GetRolloutState()`](PlaceSettings.md) and
[`Class.PlaceSettings:SetRolloutState()`](PlaceSettings.md) to read or change one. Settings are
removed once their rollout finishes, so don't assume a name remains available
over time.

This service can only be used from plugins and Open Cloud.

## Methods

### PlaceSettings:GetActiveRollouts

Returns the names of the rollout settings that can currently be read and
set.

The returned names aren't in a guaranteed order.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PluginOrOpenCloud

**Returns**

- `Array` — An array of rollout setting names. Pass any of these names to [`Class.PlaceSettings:GetRolloutState()`](PlaceSettings.md) or [`Class.PlaceSettings:SetRolloutState()`](PlaceSettings.md).

### PlaceSettings:GetRolloutState

Returns the current value of the named rollout setting.

This returns the value that is stored for the setting, not the behavior it
resolves to. A value of `Default` means Roblox decides the behavior, which
can change as the rollout progresses.

This method errors if `rolloutName` isn't an active rollout setting.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PluginOrOpenCloud

**Parameters**

- `rolloutName` (`string`) — The name of the rollout setting, as returned by [`Class.PlaceSettings:GetActiveRollouts()`](PlaceSettings.md).

**Returns**

- `Variant` — The stored value of the setting, typically an [`EnumItem`](../datatypes/EnumItem.md).

### PlaceSettings:SetRolloutState

Sets the value of the named rollout setting.

This method errors if `rolloutName` isn't an active rollout setting or if
the type of `state` doesn't match the type of the setting.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** PluginOrOpenCloud

**Parameters**

- `rolloutName` (`string`) — The name of the rollout setting, as returned by [`Class.PlaceSettings:GetActiveRollouts()`](PlaceSettings.md).
- `state` (`Variant`) — The new value, which must be the same type as the setting's current value.

**Returns**

- `()`
