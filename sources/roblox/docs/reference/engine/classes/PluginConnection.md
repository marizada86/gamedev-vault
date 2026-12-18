---
title: "PluginConnection"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PluginConnection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PluginConnection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PluginConnection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 13a38f3715d0df8b0e623f4861584cce11eb3722a7f5c20721555cb38577218b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PluginConnection

Encapsulates a connection between the current data model and another for
plugin communication.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

Studio plugins run in each Studio data model that the user opens, including
both edit and playtest data models. `PluginConnection` objects allow these
instances of the same plugin to communicate across data model boundaries.
Messages sent by [`Class.PluginConnection:SendMessage()`](PluginConnection.md) will be received in
the remote data model via the callback the same plugin registers with
[`Class.PluginConnection:BindToMessage()`](PluginConnection.md). Each `PluginConnection` object can
both send and receive messages while connected, and messages will be received
reliably and in order unless the connection drops (e.g. due to the remote data
model shutting down) before their receipt.

Note that although multiple plugins may share the same `PluginConnection`
object, they each have their own internal connection; each plugin will receive
only its own messages in its callback to `BindToMessage()`, even if other
plugins call `SendMessage()`.

## Properties

### PluginConnection.Connected

Whether this `PluginConnection` object is still connected.

If true, then this `PluginConnection` remains connected to the target data
model, and it is still possible to send messages to that data model and
receive them from it. If false, then the connection has been lost. Once
disconnected, `PluginConnection` objects cannot reconnect, so a value of
false here indicates it is now safe to discard the `PluginConnection`
object.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginConnection.TargetId

A unique ID for the target data model.

This string contains a globally unique identifier for the target data
model, which will be the same for any two plugin connections that target
the same data model (even if those connections originate from different
data models). This property is immutable.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### PluginConnection.Type

This [`Enum.PluginConnectionTargetType`](../enums/PluginConnectionTargetType.md) describes the relationship of the
target data model to the current one.

This [`Enum.PluginConnectionTargetType`](../enums/PluginConnectionTargetType.md) describes the relationship of the
target data model to the current data model. For example, a value of
[`Enum.PluginConnectionTargetType.Test`](../enums/PluginConnectionTargetType.md) means that the target data model is
a playtest data model spawned from this data model. Alternatively, a value
of [`Enum.PluginConnectionTargetType.Edit`](../enums/PluginConnectionTargetType.md) means the target data model is
the edit session which spawned this test data model. This property is
immutable.

- **Type:** `PluginConnectionTargetType`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### PluginConnection:BindToMessage

Binds a callback to this `PluginConnection` to receive messages from
`SendMessage()`.

This function binds a callback to this connection, which will be called
when the connection receives a message from the current plugin running in
the remote data model. The message passed to the callback will be the same
as the one the plugin passed to `SendMessage()`. The `PluginConnection`
will buffer any messages received before the plugin calls
`BindToMessage()` and deliver them immediately when the plugin does call
`BindToMessage()`. Each plugin may only bind one callback at a time.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `callback` (`Function`) — A function accepting a string or a buffer which will be called when this `PluginConnection` receives a message.

**Returns**

- `RBXScriptConnection` — A [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) representing the binding of this callback to the `PluginConnection`. Disconnect it to disconnect this callback from the connection.

### PluginConnection:SendMessage

Sends a payload to the remote data model.

This function transmits a string or buffer to the remote data model. The
callback registered in `BindToMessage()` by the instance of the current
plugin running in the remote data model will be called asynchronously with
the message as its argument.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `message` (`string | buffer`) — The string or buffer to be sent.

**Returns**

- `()`
