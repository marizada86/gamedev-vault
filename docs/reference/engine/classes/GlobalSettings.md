---
title: "GlobalSettings"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GlobalSettings.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GlobalSettings.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GlobalSettings
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eb25f1ab3f15911e8083f4bcfb22197b80cb6d31ef04173ed36a40e771c8fbdf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GlobalSettings

Collection of menu settings for Roblox Studio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GenericSettings
- **Tags:** NotCreatable, NotBrowsable

## Description

The base object used for Roblox Studio's settings menu. Can be accessed by
using the `settings()` function, which requires the Plugin capability.

#### Settings classes under the GlobalSettings

- [`Class.DebugSettings`](DebugSettings.md)
- [`Class.GameSettings`](GameSettings.md)
- [`Class.LuaSettings`](LuaSettings.md)
- [`Class.NetworkSettings`](NetworkSettings.md)
- [`Class.PhysicsSettings`](PhysicsSettings.md)
- [`Class.RenderSettings`](RenderSettings.md)
- [`Class.Studio`](Studio.md)

## Methods

### GlobalSettings:GetFFlag

Returns the value of an FFlag if it exists.

Looks up the fast flag registered under `name` and returns its current
value as a boolean: `true` when the flag's value is `true`, and `false`
otherwise. Provide the flag's registered name without its type prefix, for
example `MyFeature` rather than `FFlagMyFeature`. If no flag with that
name is defined in the engine, the method raises an error instead of
returning a value, so avoid querying flags that might not exist. Access it
through the `settings()` global (requires the Plugin capability), as in
`settings():GetFFlag("MyFeature")`.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `name` (`string`) — The registered name of the fast flag to query, without its type prefix (for example, `MyFeature` rather than `FFlagMyFeature`).

**Returns**

- `boolean` — `true` when the named flag's value is `true`, and `false` otherwise; raises an error if no flag with that name is defined.

### GlobalSettings:GetFVariable

Returns the value of an FVariable, if it exists.

Looks up the fast variable registered under `name` and returns its current
value as a string. Provide the variable's registered name without its type
prefix. As with [`Class.GlobalSettings:GetFFlag()`](GlobalSettings.md), if no variable with
that name is defined in the engine, the method raises an error rather than
returning a value. Access it through the `settings()` global (requires the
Plugin capability), as in `settings():GetFVariable("MyValue")`.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `name` (`string`) — The registered name of the fast variable to query, without its type prefix (for example, `MyValue` rather than `FIntMyValue`).

**Returns**

- `string` — The current value of the named fast variable as a string; raises an error if no variable with that name is defined.
