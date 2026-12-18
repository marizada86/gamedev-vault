---
title: "CustomEvent"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CustomEvent.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CustomEvent.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CustomEvent
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0f0722fce784e595cf28c012b991ebb6f22e977d6b587402af1d64a7a748be4a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CustomEvent

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Deprecated
- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.

## Methods

### CustomEvent:GetAttachedReceivers

Returns the [`CustomEventReceivers`](CustomEventReceiver.md) that are
connected to the [`Class.CustomEvent`](CustomEvent.md).

This function returns the [`CustomEventReceivers`](CustomEventReceiver.md)
that are connected to the [`Class.CustomEvent`](CustomEvent.md).

- **Deprecated:** CustomEvents have been superseded by [`BindableEvents`](BindableEvent.md)
and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Instances`

### CustomEvent:SetValue

Sets the value of the [`Class.CustomEvent`](CustomEvent.md) and fires the
[`Class.CustomEventReceiver.SourceValueChanged`](CustomEventReceiver.md) event for all connected
`CustomEventReceiver|receivers`.

This function sets the value of the [`Class.CustomEvent`](CustomEvent.md) and fires the
[`Class.CustomEventReceiver.SourceValueChanged`](CustomEventReceiver.md) event for all connected
`CustomEventReceiver|receivers`.

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `newValue` (`float`)

**Returns**

- `()`

## Events

### CustomEvent.ReceiverConnected

Fires when a receiver is connected to the [`Class.CustomEvent`](CustomEvent.md).

This event fires when a receiver is connected to the [`Class.CustomEvent`](CustomEvent.md)

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None

**Parameters**

- `receiver` (`Instance`)

### CustomEvent.ReceiverDisconnected

Fires when a receiver is disconnected from the [`Class.CustomEvent`](CustomEvent.md).

This event fires when a receiver is disconnected from the
[`Class.CustomEvent`](CustomEvent.md).

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None

**Parameters**

- `receiver` (`Instance`)
