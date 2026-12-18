---
title: "RBXScriptSignal"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/RBXScriptSignal.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/RBXScriptSignal.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/RBXScriptSignal
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8203a0110b8d1cacc2d7612605d891f4a93062eccc35530357c322e6e31cbf58
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RBXScriptSignal

An object that runs connected functions upon a specific occurrence.

- **Kind:** datatype

## Description

The [`Datatype.RBXScriptSignal`](RBXScriptSignal.md) data type, more commonly known as an **Event**,
provides a way for user-defined functions, called **listeners**, to call when
something happens in the game. When an event happens, the
[`Datatype.RBXScriptSignal`](RBXScriptSignal.md) fires and calls any listeners that are connected to
it. An [`Datatype.RBXScriptSignal`](RBXScriptSignal.md) may also pass arguments to each listener to
provide extra information about the event.

## Methods

### RBXScriptSignal:Connect

Connects the given function to the event and returns an
[`Datatype.RBXScriptConnection`](RBXScriptConnection.md) that represents it.

Establishes a function to be called when the event fires. Returns an
[`Datatype.RBXScriptConnection`](RBXScriptConnection.md) object associated with the connection.

**Parameters**

- `func` (`function`) — The callback function to invoke each time the event fires.

**Returns**

- `RBXScriptConnection` — A connection object that can be used to disconnect the listener from the event.

### RBXScriptSignal:ConnectParallel

Connects the given function to the event and returns an
[`Datatype.RBXScriptConnection`](RBXScriptConnection.md) that represents it.

Establishes a function to be called when the event fires. Returns an
[`Datatype.RBXScriptConnection`](RBXScriptConnection.md) object associated with the connection. When
the event fires, the signal callback is executed in a desynchronized
state. Using `ConnectParallel` is similar to, but more efficient than,
using `Connect` followed by a call to [`Library.task.desynchronize()`](../libraries/task.md) in
the signal handler.

Note: Scripts that connect in parallel must be rooted under an Actor.

**Parameters**

- `func` (`function`) — The callback function to invoke when the event fires in a parallel execution context.

**Returns**

- `RBXScriptConnection` — A connection object that can be used to disconnect the listener from the event.

### RBXScriptSignal:Once

Connects the given function to the event (for a single invocation) and
returns an [`Datatype.RBXScriptConnection`](RBXScriptConnection.md) that represents it.

Establishes a function to be called when the event fires. Returns an
[`Datatype.RBXScriptConnection`](RBXScriptConnection.md) object associated with the connection. The
behavior of `Once` is similar to `Connect`. However, instead of allowing
multiple events to be received by the specified function, only the first
event will be delivered. Using `Once` also ensures that the connection to
the function will be automatically disconnected prior the function being
called.

**Parameters**

- `func` (`function`) — The callback function to invoke the next time the event fires, after which it is automatically disconnected.

**Returns**

- `RBXScriptConnection` — A connection object that can be used to disconnect the listener before it fires.

### RBXScriptSignal:Wait

Yields the current thread until the signal fires and returns the arguments
provided by the signal.

Yields the current thread until the signal fires and returns the arguments
provided by the signal.

**Returns**

- `Variant` — The arguments passed by the signal when it fires.
