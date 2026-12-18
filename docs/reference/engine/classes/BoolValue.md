---
title: "BoolValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BoolValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BoolValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BoolValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ccd84e7568083d6219da91caadc37d872f299bc5db09621058848e1f1b48f9b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BoolValue

A container object for a single boolean value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase

## Description

Stores a single boolean value. The value can be used for many things,
including to communicate between scripts.

Like all [`Class.ValueBase`](ValueBase.md) objects, this single value is stored in the
[`Value`](BoolValue.md) property. The `Changed` event fires with the new
value being stored in the object, instead of a string representing the
property being changed.

## Properties

### BoolValue.Value

Used to hold a boolean value.

Used to hold a boolean value.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### BoolValue.Changed

Fires whenever the [`Class.BoolValue.Value`](BoolValue.md) is changed.

Fires whenever the [`Class.BoolValue.Value`](BoolValue.md) changes. It runs with the new
value being stored in the argument object, instead of a string
representing the property being changed.

Listening for the `Changed` signal can be useful in games that use
`BoolValues` to track switch or enabled states.

- **Code samples:** BoolValue-Changed1
- **security:** None

**Parameters**

- `value` (`boolean`) — The new value after the change.

### BoolValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of [`Class.BoolValue.Changed`](BoolValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`boolean`)
