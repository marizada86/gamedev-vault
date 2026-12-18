---
title: "Vector3Value"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Vector3Value.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Vector3Value.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Vector3Value
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aff49790cfeac8b2b0ac8d911e6e80b48cf29fe3ae8da777c54f3500207d2d38
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Vector3Value

A container object for a single Vector3 value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** Teleporter-Part, Storing-Vector2-inside-Vector3Value

## Description

A Vector3Value simply holds a Vector3 as a value. This value can be used for
scripts to communicate, for objects to move to a preset location, etc.

## Properties

### Vector3Value.Value

The stored [`Datatype.Vector3`](../datatypes/Vector3.md).

The stored [`Datatype.Vector3`](../datatypes/Vector3.md).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### Vector3Value.Changed

Fired whenever [`Class.Vector3Value.Value`](Vector3Value.md) is changed.

Fired whenever the [`Class.Vector3Value.Value`](Vector3Value.md) of the [`Class.Vector3Value`](Vector3Value.md)
is changed. It will run with the new value being stored in the argument
object, instead of a string representing the property being changed.

This event, like other changed events, can be used to track when an
Vector3Value changes and to track the different values that it may change
to.

For instance, this may be useful in games that rely on Vector3Values to
track positions in the game world.

Equivalent changed events exist for similar objects, such as
[`Class.NumberValue`](NumberValue.md) and [`Class.StringValue`](StringValue.md), depending on what object type
best suits the need.

- **Code samples:** how-to-use-vector3value-changed
- **security:** None

**Parameters**

- `value` (`Vector3`) — The new value after the change.

### Vector3Value.changed

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.Vector3Value.Changed`](Vector3Value.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`Vector3`)
