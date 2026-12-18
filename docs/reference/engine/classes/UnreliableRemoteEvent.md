---
title: "UnreliableRemoteEvent"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UnreliableRemoteEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UnreliableRemoteEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UnreliableRemoteEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 45d932ee9f438465c954b35efcf6861d948a6370a9afda82fb1283a98ff5001f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UnreliableRemoteEvent

An object which facilitates asynchronous, unordered and unreliable, one-way
communication across the client-server boundary. Scripts firing a
[`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) do not yield.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BaseRemoteEvent

## Description

The **UnreliableRemoteEvent** object is a variant of the [`Class.RemoteEvent`](RemoteEvent.md)
object. It facilitates asynchronous, unordered and unreliable, one-way
communication across the [client-server](../../../projects/client-server.md)
boundary without yielding for a response. This communication can be directed
from one client to the server, from the server to a specific client, or from
the server to all clients.

In order for both the server and clients to access a
[`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) instance, it must be in a place where both sides
can see it, such as [`Class.ReplicatedStorage`](ReplicatedStorage.md), although in some cases it's
appropriate to store it in [`Class.Workspace`](Workspace.md) or inside a [`Class.Tool`](Tool.md).

[`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) is best used for ephemeral events, including
effects that are only relevant for a short time, or for replicating
continuously changing data. These events are not resent if they are lost and
they do not wait for previously fired events to arrive before being processed,
potentially resulting in reduced latency and network traffic. When you need
ordering and reliability, use a [`Class.RemoteEvent`](RemoteEvent.md) instead.

If no connected listener exists to handle an event, you might see a
`Remote event invocation discarded` error in the log to indicate that the
event was discarded and that you need to implement either `OnClientEvent` or
`OnServerEvent`.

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
passed as a parameter when an [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) is fired, as well
as Luau types such as numbers, strings, and booleans, although you should
carefully explore the
[limitations](../../../scripting/events/remote.md#argument-limitations).

Events with payloads larger than 1000 bytes are dropped. When this happens in
Studio, a log message in the [Output](../../../studio/output.md) window
indicates the number of bytes the event went over.

Like all events, the [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) methods encode and compress
certain object types, such as buffers, which shrinks the payload size and can
make it difficult to verify whether you are under the limit prior to firing
the event. If you frequently reach this limit, consider whether a standard
[`Class.RemoteEvent`](RemoteEvent.md) is the better fit for your use case.

## Methods

### UnreliableRemoteEvent:FireAllClients

Fires the [`OnClientEvent`](UnreliableRemoteEvent.md) event
for all connected clients. Has a 1000 byte limit to the payload of the
event. Events with larger payloads are dropped.

Fires the [`OnClientEvent`](UnreliableRemoteEvent.md) event
for all connected clients. Unlike
[`FireClient()`](UnreliableRemoteEvent.md), this event does
not take a target [`Class.Player`](Player.md) as the first argument, since it fires to
multiple clients. Since this method is used to communicate from the server
to clients, it only works when used in a [`Class.Script`](Script.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — Values to pass to all [`OnClientEvent`](UnreliableRemoteEvent.md) events connected to the same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md).

**Returns**

- `()`

### UnreliableRemoteEvent:FireClient

Fires the [`OnClientEvent`](UnreliableRemoteEvent.md) event
for a specific client. Has a 1000 byte limit to the payload of the event.
Events with larger payloads are dropped.

Fires the [`OnClientEvent`](UnreliableRemoteEvent.md) event
for the specific client in the required [`Class.Player`](Player.md) argument. Since
this method is used to communicate from the server to a client, it only
works when used in a [`Class.Script`](Script.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `player` (`Player`) — The client of the [`Class.Player`](Player.md) to fire the event to.
- `arguments` (`Tuple`) — Values to pass to [`OnClientEvent`](UnreliableRemoteEvent.md) events connected to the same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md).

**Returns**

- `()`

### UnreliableRemoteEvent:FireServer

Fires the [`OnServerEvent`](UnreliableRemoteEvent.md) event
on the server from one connected client. Has a 1000 byte limit to the
payload of the event. Events with larger payloads are dropped.

Fires the [`OnServerEvent`](UnreliableRemoteEvent.md) event
on the server from one connected client. Connected events receive the
[`Class.Player`](Player.md) argument of the firing client. Since this method is used to
communicate from a client to the server, it only works when used in a
client script.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — Values to pass to [`OnServerEvent`](UnreliableRemoteEvent.md) events connected to the same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md).

**Returns**

- `()`

## Events

### UnreliableRemoteEvent.OnClientEvent

Fires from a [`Class.LocalScript`](LocalScript.md) when either
[`FireClient()`](UnreliableRemoteEvent.md) or
[`FireAllClients()`](UnreliableRemoteEvent.md) is called
on the same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) instance from a [`Class.Script`](Script.md),
although this firing is not guaranteed even if one of the above methods
are called. This can occur due to packet loss or to maintain optimal
engine performance.

Fires from a [`Class.LocalScript`](LocalScript.md) when either
[`FireClient()`](UnreliableRemoteEvent.md) or
[`FireAllClients()`](UnreliableRemoteEvent.md) is called
on the same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) instance from a [`Class.Script`](Script.md),
although this firing is not guaranteed even if one of the above methods
are called. This can occur due to packet loss or to maintain optimal
engine performance.

Also note that it is not guaranteed that the order of events will match
the order of [`FireClient()`](UnreliableRemoteEvent.md) or
[`FireAllClients()`](UnreliableRemoteEvent.md) calls.

- **security:** None
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — The parameters sent through [`FireClient()`](UnreliableRemoteEvent.md) or [`FireAllClients()`](UnreliableRemoteEvent.md).

### UnreliableRemoteEvent.OnServerEvent

Fires from a [`Class.Script`](Script.md) when
[`FireServer()`](UnreliableRemoteEvent.md) is called on the
same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) instance from a [`Class.LocalScript`](LocalScript.md),
although this firing is not guaranteed even if the above methods is
called. This can occur due to packet loss or to maintain optimal engine
performance.

Fires from a [`Class.Script`](Script.md) when
[`FireServer()`](UnreliableRemoteEvent.md) is called on the
same [`Class.UnreliableRemoteEvent`](UnreliableRemoteEvent.md) instance from a [`Class.LocalScript`](LocalScript.md),
although this firing is not guaranteed even if the above methods is
called. This can occur due to packet loss or to maintain optimal engine
performance.

Also note that it is not guaranteed that the order of events will match
the order of [`FireServer()`](UnreliableRemoteEvent.md)
calls.

- **security:** None
- **capabilities:** RemoteEvent

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) associated with the client that the [`FireServer()`](UnreliableRemoteEvent.md) call originates from.
- `arguments` (`Tuple`) — The parameters sent through [`FireServer()`](UnreliableRemoteEvent.md).
