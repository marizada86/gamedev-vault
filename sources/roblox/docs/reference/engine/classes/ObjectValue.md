---
title: "ObjectValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ObjectValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ObjectValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ObjectValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a66b3b8747a98fa75fe84d3013cdb139f553adf452a60eb5056325ec937bc924
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ObjectValue

A container object for a reference to another instance.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** ObjectValue-Example

## Description

Stores a single reference to another object. If this object is duplicated
within Studio and the value refers to an object also being copied, then the
new `ObjectValue` points to the copied object instead of the original.
Otherwise, the same value is kept. Copying and pasting this object clears the
value field.

Like all [`Class.ValueBase`](ValueBase.md) objects, this single value is stored in the
[`Value`](ObjectValue.md) property. The `Changed` event fires with the
new value being stored in the object, instead of a string representing the
property being changed.

If [streaming](../../../workspace/streaming/index.md) is enabled, the `Value`
property is nil until the referenced object streams in, at which point the
`Changed` event fires.

## Properties

### ObjectValue.Value

Holds a reference to an instance.

Holds a reference to an instance.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### ObjectValue.Changed

Fires whenever the [`Class.ObjectValue.Value`](ObjectValue.md) is changed.

Fires whenever the [`Class.ObjectValue.Value`](ObjectValue.md) changes. It runs with the new
value being stored in the argument object, instead of a string
representing the property being changed.

Listening for the `Changed` signal can be useful in games that use
`ObjectValues` to track game state, such as an RPG targeting system.

- **Code samples:** ObjectValue-Changed1
- **security:** None

**Parameters**

- `value` (`Instance`) — The new value after the change.

### ObjectValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of [`Class.ObjectValue.Changed`](ObjectValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`Instance`)
