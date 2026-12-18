---
title: "CustomEventReceiver"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CustomEventReceiver.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CustomEventReceiver.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CustomEventReceiver
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e310eb18110b3080800e9564fe5bad84d4c71ba6d03ba6c6f2379ea014408a2b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CustomEventReceiver

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** Deprecated
- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.

## Properties

### CustomEventReceiver.Source

Attaches the [`Class.CustomEventReceiver`](CustomEventReceiver.md) object to a [`Class.CustomEvent`](CustomEvent.md).

This property attaches the [`Class.CustomEventReceiver`](CustomEventReceiver.md) object to a
[`Class.CustomEvent`](CustomEvent.md).

- **Type:** `Instance`
- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### CustomEventReceiver:GetCurrentValue

Returns the current value of the receiver's
[`Class.CustomEventReceiver.Source`](CustomEventReceiver.md) property.

This function returns the current value of the receiver's
[`Class.CustomEventReceiver.Source`](CustomEventReceiver.md) property.

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `float`

## Events

### CustomEventReceiver.EventConnected

Fires when the receiver is attached to a different [`Class.CustomEvent`](CustomEvent.md),
when the [`Class.CustomEventReceiver.Source`](CustomEventReceiver.md) property is changed.

This event fires when the receiver is attached to a different
[`Class.CustomEvent`](CustomEvent.md), when the [`Class.CustomEventReceiver.Source`](CustomEventReceiver.md) property
is changed.

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None

**Parameters**

- `event` (`Instance`)

### CustomEventReceiver.EventDisconnected

Fires when the receiver is attached to a different [`Class.CustomEvent`](CustomEvent.md)
instance when the [`Class.CustomEventReceiver.Source`](CustomEventReceiver.md) property is changed.

This event fires when the receiver is attached to a different
[`Class.CustomEvent`](CustomEvent.md), when the [`Class.CustomEventReceiver.Source`](CustomEventReceiver.md) property
is changed.

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None

**Parameters**

- `event` (`Instance`)

### CustomEventReceiver.SourceValueChanged

Fires when the value of the CustomEvent's source is changed, passing the
CustomEvent's new value.

Fires when the value of the CustomEvent's source is changed, passing the
CustomEvent's new value.

- **Deprecated:** [`CustomEvents`](CustomEvent.md) have been superseded by
[`BindableEvents`](BindableEvent.md) and should not be used in new work.
- **security:** None

**Parameters**

- `newValue` (`float`)
