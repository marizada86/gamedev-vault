---
title: "BindableEvent"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BindableEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BindableEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BindableEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea18f3980218f8c85432c69268b07306195be8b55e6116211519319cee6f470d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BindableEvent

An object which enables custom events through asynchronous one-way
communication between scripts on the same side of the client-server boundary.
Scripts firing a [`Class.BindableEvent`](BindableEvent.md) do not yield.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The **BindableEvent** object enables custom events through asynchronous
one-way communication between scripts on the same side of the
[client-server](../../../projects/client-server.md) boundary. When you fire a
[`Class.BindableEvent`](BindableEvent.md) through the [`Class.BindableEvent:Fire()`](BindableEvent.md) method, the
firing script does **not** yield and the target function receives the passed
arguments with certain [limitations](#argument-limitations).
[`BindableEvents`](BindableEvent.md) create threads of each connected
function, so even if one firing errors, others continue.

As an alternative for two-way communication between two scripts on the same
side of the client-server boundary, consider [`Class.BindableFunction`](BindableFunction.md).

As stated, [`BindableEvents`](BindableEvent.md) do not allow for communication
between the server and clients. If you are looking for this functionality, use
a [`Class.RemoteEvent`](RemoteEvent.md) as outlined in
[Remote Events and Callbacks](../../../scripting/events/remote.md).

See [Bindable events and callbacks](../../../scripting/events/bindable.md) for
code samples and further details on [`Class.BindableEvent`](BindableEvent.md).

###### Parameter Limitations

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter when a [`Class.BindableEvent`](BindableEvent.md) is fired, as
well as Luau types such as numbers, strings, and booleans, although you should
carefully explore the
[limitations](../../../scripting/events/bindable.md#argument-limitations).

## Methods

### BindableEvent:Fire

Fires the [`Class.BindableEvent`](BindableEvent.md) which in turn fires the
[`Event`](BindableEvent.md) event.

Fires the [`Class.BindableEvent`](BindableEvent.md) which in turn fires the
[`Event`](BindableEvent.md) event. This method does not yield, even
if no script has connected to the event, and even if a connected function
yields.

Any type of Roblox object such as an [`Datatype.Enum`](../datatypes/Enum.md), [`Class.Instance`](Instance.md), or
others can be passed as a parameter to
[`Fire()`](BindableEvent.md), as well as Luau types such as
numbers, strings, and booleans, although you should carefully explore the
[limitations](../../../scripting/events/bindable.md#argument-limitations).

See [Bindable events and callbacks](../../../scripting/events/bindable.md)
for code samples and further details on
[`Fire()`](BindableEvent.md).

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `arguments` (`Tuple`) — Values to pass to [`Event`](BindableEvent.md) events connected to the same [`Class.BindableEvent`](BindableEvent.md).

**Returns**

- `()`

## Events

### BindableEvent.Event

Fires when any script calls the [`Fire()`](BindableEvent.md) method
on the same [`Class.BindableEvent`](BindableEvent.md) instance.

Fires when any script calls the [`Fire()`](BindableEvent.md) method
on the same [`Class.BindableEvent`](BindableEvent.md) instance, using the same arguments as
parameters.

See [Bindable events and callbacks](../../../scripting/events/bindable.md)
for code samples and further details on [`Event`](BindableEvent.md).

- **security:** None

**Parameters**

- `arguments` (`Tuple`) — The parameters sent through [`Fire()`](BindableEvent.md).
