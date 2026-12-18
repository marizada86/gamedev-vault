---
title: "BindableFunction"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BindableFunction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BindableFunction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BindableFunction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b67d11d8c293b019835d596a48299f0d8f7fc9e429474b61fb9f50cca75a0cfe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BindableFunction

An object which allows for synchronous two-way communication between scripts
on the same side of the client-server boundary. Scripts invoking a
[`Class.BindableFunction`](BindableFunction.md) yield until the corresponding callback is found.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The **BindableFunction** object allows for synchronous two-way communication
between scripts on the same side of the
[client-server](../../../projects/client-server.md) boundary. You can use it
to define a custom callback function and invoke it manually by calling
[`Class.BindableFunction:Invoke()`](BindableFunction.md). The code invoking the function **yields**
until the corresponding callback is found, and the callback receives the
arguments that you passed to [`Invoke()`](BindableFunction.md). If
the callback was never set, the script that invokes it will not resume
execution.

As an alternative for one-way communication between two scripts on the same
side of the client-server boundary, consider [`Class.BindableEvent`](BindableEvent.md) which does
**not** yield for a return.

As stated, [`BindableFunctions`](BindableFunction.md) do not allow for
communication between the server and clients. If you are looking for this
functionality, use a [`Class.RemoteFunction`](RemoteFunction.md) as outlined in
[Remote events and callbacks](../../../scripting/events/remote.md).

See [Bindable events and callbacks](../../../scripting/events/bindable.md) for
code samples and further details on [`Class.BindableFunction`](BindableFunction.md).

###### Parameter Limitations

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter when a [`Class.BindableFunction`](BindableFunction.md) is
invoked, as well as Luau types such as numbers, strings, and booleans,
although you should carefully explore the
[limitations](../../../scripting/events/bindable.md#argument-limitations).

## Methods

### BindableFunction:Invoke

Invokes the [`Class.BindableFunction`](BindableFunction.md) which in turn calls the
[`OnInvoke`](BindableFunction.md) callback, returning any values
returned by the callback.

Invokes the [`Class.BindableFunction`](BindableFunction.md) which in turn calls the
[`OnInvoke`](BindableFunction.md) callback, returning any values
returned by the callback. Invocations yield until the corresponding
callback is found, and if the callback was never set, the script that
invokes it will not resume execution.

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter to
[`Invoke()`](BindableFunction.md), as well as Luau types such as
numbers, strings, and booleans, although you should carefully explore the
[limitations](../../../scripting/events/bindable.md#argument-limitations).

Only one function can be bound to
[`Invoke()`](BindableFunction.md) at a time. If you assign
multiple functions, only the last one assigned will be used.

See [Bindable events and callbacks](../../../scripting/events/bindable.md)
for code samples and further details on
[`Invoke()`](BindableFunction.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `arguments` (`Tuple`) — Values to pass to the [`OnInvoke`](BindableFunction.md) callback.

**Returns**

- `Tuple` — Values returned from the [`OnInvoke`](BindableFunction.md) callback.

## Callbacks

### BindableFunction.OnInvoke

Callback for when the [`Class.BindableFunction`](BindableFunction.md) is invoked with
[`Invoke()`](BindableFunction.md).

This callback is called when the [`Class.BindableFunction`](BindableFunction.md) is invoked with
[`Invoke()`](BindableFunction.md). It can be set multiple times
but cannot be called directly. Invocations will yield until this callback
is found and, if it is never set, the script that invoked it will not
resume execution.

See [Bindable events and callbacks](../../../scripting/events/bindable.md)
for code samples and further details on
[`OnInvoke`](BindableFunction.md).

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `arguments` (`Tuple`) — The parameters sent through [`Invoke()`](BindableFunction.md).

**Returns**

- `Tuple` — Values returned by the callback function.
