---
title: "RemoteEvent"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RemoteEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RemoteEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RemoteEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca39869159de6cddef5ec4638e5c2b7236570c69a2fa6b37c46910d530317095
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RemoteEvent

An object which facilitates asynchronous, one-way communication across the
client-server boundary. Scripts firing a [`Class.RemoteEvent`](RemoteEvent.md) do not yield.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseRemoteEvent

## Description

The **RemoteEvent** object facilitates asynchronous, one-way communication
across the [client-server](../../../projects/client-server.md) boundary
without yielding for a response. This communication can be directed from one
client to the server, from the server to a specific client, or from the server
to all clients.

In order for both the server and clients to access a [`Class.RemoteEvent`](RemoteEvent.md)
instance, it must be in a place where both sides can see it, such as
[`Class.ReplicatedStorage`](ReplicatedStorage.md), although in some cases it's appropriate to store it
in [`Class.Workspace`](Workspace.md) or inside a [`Class.Tool`](Tool.md).

If no connected listener exists to handle an event, you might see a
`Remote event invocation discarded` error in the log to indicate that the
event was discarded and that you need to implement either `OnClientEvent` or
`OnServerEvent`. Unlike [`UnreliableRemoteEvents`](UnreliableRemoteEvent.md),
[`RemoteEvents`](RemoteEvent.md) buffer a large number of events before
throwing this error.

If you need the result of the call, you should use a [`Class.RemoteFunction`](RemoteFunction.md)
instead. Otherwise a remote event is recommended since it will minimize
network traffic/latency and won't yield the script to wait for a response.

See [Remote events and callbacks](../../../scripting/events/remote.md) for
code samples and further details.

###### Throttling

Remote events are subject to rate limits when sent from the client to the
server with the [`FireServer()`](RemoteEvent.md) method.
[`RemoteEvents`](RemoteEvent.md) and
[`UnreliableRemoteEvents`](UnreliableRemoteEvent.md) both have a limit of
approximately 500 requests per second, per client. This limit is **shared
among all remote events of the same type**. To avoid throttling and latency
issues, limit recurring remote events whenever possible.

###### Parameter limitations

Any type of Roblox object ([`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), etc.) can be
passed as a parameter when a [`Class.RemoteEvent`](RemoteEvent.md) is fired, as well as Luau
types such as numbers, strings, and booleans, although you should carefully
explore the
[limitations](../../../scripting/events/remote.md#argument-limitations).

## Methods

### RemoteEvent:FireAllClients

Fires the [`OnClientEvent`](RemoteEvent.md) event for each
connected client.

Fires the [`OnClientEvent`](RemoteEvent.md) event for each
connected client. Unlike [`FireClient()`](RemoteEvent.md),
this event does not take a target [`Class.Player`](Player.md) as the first argument,
since it fires to multiple clients. Since this method is used to
communicate from the server to clients, it only works when used in a
[`Class.Script`](Script.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — Values to pass to all [`OnClientEvent`](RemoteEvent.md) events connected to the same [`Class.RemoteEvent`](RemoteEvent.md).

**Returns**

- `()`

### RemoteEvent:FireClient

Fires the [`OnClientEvent`](RemoteEvent.md) event for a
specific client.

Fires the [`OnClientEvent`](RemoteEvent.md) event for the
specific client in the required [`Class.Player`](Player.md) argument. Since this method
is used to communicate from the server to a client, it only works when
used in a [`Class.Script`](Script.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `player` (`Player`) — The client of the [`Class.Player`](Player.md) to fire the event to.
- `arguments` (`Tuple`) — Values to pass to [`OnClientEvent`](RemoteEvent.md) events connected to the same [`Class.RemoteEvent`](RemoteEvent.md).

**Returns**

- `()`

### RemoteEvent:FireServer

Fires the [`OnServerEvent`](RemoteEvent.md) event on the
server from one connected client.

Fires the [`OnServerEvent`](RemoteEvent.md) event on the
server from one client. Connected events receive the [`Class.Player`](Player.md)
argument of the firing client. Since this method is used to communicate
from a client to the server, it only works when used in a client script.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — Values to pass to [`OnServerEvent`](RemoteEvent.md) events connected to the same [`Class.RemoteEvent`](RemoteEvent.md).

**Returns**

- `()`

## Events

### RemoteEvent.OnClientEvent

Fires from a [`Class.LocalScript`](LocalScript.md) when either
[`FireClient()`](RemoteEvent.md) or
[`FireAllClients()`](RemoteEvent.md) is called on the
same [`Class.RemoteEvent`](RemoteEvent.md) instance from a [`Class.Script`](Script.md).

Fires from a [`Class.LocalScript`](LocalScript.md) when either
[`FireClient()`](RemoteEvent.md) or
[`FireAllClients()`](RemoteEvent.md) is called on the
same [`Class.RemoteEvent`](RemoteEvent.md) instance from a [`Class.Script`](Script.md).

See [Remote Events and Callbacks](../../../scripting/events/remote.md) for
code samples and further details on
[`OnClientEvent`](RemoteEvent.md).

- **security:** None
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — The parameters sent through [`FireClient()`](RemoteEvent.md) or [`FireAllClients()`](RemoteEvent.md).

### RemoteEvent.OnServerEvent

Fires from a [`Class.Script`](Script.md) when
[`FireServer()`](RemoteEvent.md) is called on the same
[`Class.RemoteEvent`](RemoteEvent.md) instance from a [`Class.LocalScript`](LocalScript.md).

Fires from a [`Class.Script`](Script.md) when
[`FireServer()`](RemoteEvent.md) is called on the same
[`Class.RemoteEvent`](RemoteEvent.md) instance from a [`Class.LocalScript`](LocalScript.md).

See [Remote Events and Callbacks](../../../scripting/events/remote.md) for
code samples and further details on
[`OnServerEvent`](RemoteEvent.md).

- **security:** None
- **capabilities:** RemoteEvent

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) associated with the client that the [`FireServer()`](RemoteEvent.md) call originates from.
- `arguments` (`Tuple`) — The parameters sent through [`FireServer()`](RemoteEvent.md).
