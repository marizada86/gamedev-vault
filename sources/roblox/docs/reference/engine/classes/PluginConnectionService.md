---
title: "PluginConnectionService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginConnectionService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginConnectionService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginConnectionService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba418859a8646f72a7e97813c6f3f1de3eb65b4acd6802c129d1b9185faa8022
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginConnectionService

This service is used by plugins to communicate with other instances of
themselves running in other data models.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** plugin-connection-echo

## Description

This service is used by plugins to communicate with other instances of
themselves running in other data models (e.g. a plugin in the Studio edit data
model can communicate with the instance of that same plugin in the Studio
playtest Server data model). Plugins can retrieve [`Class.PluginConnection`](PluginConnection.md)
objects from this service, which provide an API for sending messages across
the data model boundary. All access to this class is restricted to Plugin
security. The command bar is not currently supported.

## Methods

### PluginConnectionService:CanHaveConnectionType

Checks if the current data model context can ever have connections of a
given type.

Checks if the current data model can potentially have connections of a
given [`Enum.PluginConnectionTargetType`](../enums/PluginConnectionTargetType.md). Note that it is possible for this
function to return true even if no such connections currently exist.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `type` (`PluginConnectionTargetType`) — The connection type to check.

**Returns**

- `boolean` — Whether the current data model can potentially have connections of the given type.

### PluginConnectionService:GetPluginConnectionsOfType

Returns a list of currently connected [`Class.PluginConnection`](PluginConnection.md) objects
with the given connection type.

Returns a list of currently connected [`Class.PluginConnection`](PluginConnection.md) objects
with the given connection type. Each `PluginConnection` from this list
will initially have their `Connected` property set to true and correspond
to a connected data model related to the current data model according to
their [`Enum.PluginConnectionTargetType`](../enums/PluginConnectionTargetType.md). For example, an edit data model
may have [`Enum.PluginConnectionTargetType.Test`](../enums/PluginConnectionTargetType.md) connections to communicate
with its ongoing playtest data models, and each test data model will have
an [`Enum.PluginConnectionTargetType.Edit`](../enums/PluginConnectionTargetType.md) connection back to its edit data
model.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `type` (`PluginConnectionTargetType`) — The connection type to check.

**Returns**

- `List<PluginConnection>` — An array of the currently connected [`Class.PluginConnection`](PluginConnection.md) objects with that target type.

## Events

### PluginConnectionService.Connected

Fires just after a new [`Class.PluginConnection`](PluginConnection.md) successfully connects.

Fires just after a new [`Class.PluginConnection`](PluginConnection.md) successfully connects.
Plugins may listen for this signal to learn when a new data model that
they can communicate with becomes available.

Note: On startup, it is possible some
[`PluginConnections`](PluginConnection.md) already exist. Plugins should
query [`Class.PluginConnectionService:GetPluginConnectionsOfType()`](PluginConnectionService.md) for
each type they are interested in after connecting to this function.

- **security:** PluginSecurity

**Parameters**

- `conn` (`PluginConnection`) — The newly connected [`Class.PluginConnection`](PluginConnection.md).
