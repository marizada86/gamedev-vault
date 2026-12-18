---
title: "RemoteFunction"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RemoteFunction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RemoteFunction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RemoteFunction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 341386016df40475730cdb7255156ae53cc5d84663a6dcbe6a7abe43fed02573
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RemoteFunction

An object which facilitates synchronous, two-way communication across the
client-server boundary. Scripts invoking a [`Class.RemoteFunction`](RemoteFunction.md) yield until
they receive a response from the recipient.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The **RemoteFunction** object facilitates synchronous, two-way communication
across the [client-server](../../../projects/client-server.md) boundary. You
can use it to define a custom callback function and invoke it manually by
calling [`Class.RemoteFunction:InvokeClient()`](RemoteFunction.md) or
[`Class.RemoteFunction:InvokeServer()`](RemoteFunction.md). The code invoking the function
**yields** until it receives a response from the recipient.

In order for both the server and clients to access a [`Class.RemoteFunction`](RemoteFunction.md)
instance, it must be in a place where both sides can see it, such as
[`Class.ReplicatedStorage`](ReplicatedStorage.md), although in some cases it's appropriate to store it
in [`Class.Workspace`](Workspace.md) or inside a [`Class.Tool`](Tool.md).

If the result is **not** needed, it is recommended that you use a
[`Class.RemoteEvent`](RemoteEvent.md) instead, since its call is asynchronous and doesn't need
to wait for a response to continue execution. See
[Remote Events and Callbacks](../../../scripting/events/remote.md) for code
samples and further details on [`Class.RemoteFunction`](RemoteFunction.md).

###### Streaming Precautions

Note that if an invoked [`Class.RemoteFunction`](RemoteFunction.md) creates an instance on the
server, there is no guarantee that it exists on the client when the function
returns. This is particularly important in places where instance
[streaming](../../../workspace/streaming/index.md) is enabled and when the
created instances are [`BaseParts`](BasePart.md) or [`Models`](Model.md),
since parts that are far away from the player's character may not be streamed
to the client, and models that are [`Atomic`](../enums/ModelStreamingMode.md) depend on
whether their parts are streamed. Even if a model is
[`Persistent`](../enums/ModelStreamingMode.md), there may be some delay between the
creation of the model and when it is replicated to the client.

###### Parameter Limitations

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter when a [`Class.RemoteFunction`](RemoteFunction.md) is invoked,
as well as Luau types such as numbers, strings, and booleans, although you
should carefully explore the
[limitations](../../../scripting/events/remote.md#argument-limitations).

## Methods

### RemoteFunction:InvokeClient

Invokes the [`Class.RemoteFunction`](RemoteFunction.md) which in turn calls the
[`OnClientInvoke`](RemoteFunction.md) callback.

Invokes the [`Class.RemoteFunction`](RemoteFunction.md) which in turn calls the
[`OnClientInvoke`](RemoteFunction.md) callback. Since this
method is used to communicate from the server to a client, it will only
work when used in a [`Class.Script`](Script.md).

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter to
[`InvokeClient()`](RemoteFunction.md), as well as Luau
types such as numbers, strings, and booleans, although you should
carefully explore the
[limitations](../../../scripting/events/remote.md#argument-limitations).

See [Remote Events and Callbacks](../../../scripting/events/remote.md) for
code samples and further details on [`Class.RemoteFunction`](RemoteFunction.md).

###### Warning

In practice, the server does not often invoke the client, as clients
typically do not have information that the server doesn't have, and
actions that only a client can take, such as displaying a GUI, typically
do not require a callback. As such, [`Class.RemoteEvent:FireClient()`](RemoteEvent.md) is
recommended as an asynchronous method that doesn't need to wait for a
response to continue execution.

If you legitimately need to invoke a client from the server, note the
following risks:

- If the client throws an error, the server throws the error too.
- If the client disconnects while it's being invoked,
  [`InvokeClient()`](RemoteFunction.md) throws an error.
- If the client doesn't return a value, the server yields forever.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) associated with the client to invoke.
- `arguments` (`Tuple`) — Values to pass to the [`OnClientInvoke`](RemoteFunction.md) callback.

**Returns**

- `Tuple` — Values returned from the [`OnClientInvoke`](RemoteFunction.md) callback.

### RemoteFunction:InvokeServer

Invokes the [`Class.RemoteFunction`](RemoteFunction.md) which in turn calls the
[`OnServerInvoke`](RemoteFunction.md) callback.

Invokes the [`Class.RemoteFunction`](RemoteFunction.md) which in turn calls the
[`OnServerInvoke`](RemoteFunction.md) callback. Since this
method is used to communicate from a client to the server, it will only
work when used in a [`Class.LocalScript`](LocalScript.md).

If a returned result is not needed, it's recommended to use
[`Class.RemoteEvent:FireServer()`](RemoteEvent.md) instead, as its call is asynchronous and
doesn't need to wait for a response to continue execution.

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter to
[`InvokeServer()`](RemoteFunction.md), as well as Luau
types such as numbers, strings, and booleans, although you should
carefully explore the
[limitations](../../../scripting/events/remote.md#argument-limitations).

See [Remote Events and Callbacks](../../../scripting/events/remote.md) for
code samples and further details on [`Class.RemoteFunction`](RemoteFunction.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — Values to pass to the [`OnServerInvoke`](RemoteFunction.md) callback.

**Returns**

- `Tuple` — Values returned from the [`OnServerInvoke`](RemoteFunction.md) callback.

## Callbacks

### RemoteFunction.OnClientInvoke

Callback for when the [`Class.RemoteFunction`](RemoteFunction.md) is invoked with
[`InvokeClient()`](RemoteFunction.md).

This callback is called when the [`Class.RemoteFunction`](RemoteFunction.md) is invoked with
[`InvokeClient()`](RemoteFunction.md). When the bound
function returns, the returned values are sent back to the calling server.

See [Remote Events and Callbacks](../../../scripting/events/remote.md) for
code samples and further details on
[`OnClientInvoke`](RemoteFunction.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `arguments` (`Tuple`) — The parameters sent through [`InvokeClient()`](RemoteFunction.md).

**Returns**

- `Tuple` — Values returned by the callback function.

### RemoteFunction.OnServerInvoke

Callback for when the [`Class.RemoteFunction`](RemoteFunction.md) is invoked with
[`InvokeServer()`](RemoteFunction.md).

This callback is called when the [`Class.RemoteFunction`](RemoteFunction.md) is invoked with
[`InvokeServer()`](RemoteFunction.md). When the bound
function returns, the returned values are sent back to the calling client.

See [Remote Events and Callbacks](../../../scripting/events/remote.md) for
code samples and further details on
[`OnServerInvoke`](RemoteFunction.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** RemoteEvent

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) associated with the client that the [`InvokeServer()`](RemoteFunction.md) call originates from.
- `arguments` (`Tuple`) — The parameters sent through [`InvokeServer()`](RemoteFunction.md).

**Returns**

- `Tuple` — Values returned by the callback function.
