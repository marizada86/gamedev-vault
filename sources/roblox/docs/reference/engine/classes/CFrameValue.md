---
title: "CFrameValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CFrameValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CFrameValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CFrameValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eed68da8b59d045137e559748ed44e13d2accdbb6aa3c029c922eff6d8a5c27e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CFrameValue

A container object for a single CFrame value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** Store-the-Camera-s-CFrame

## Description

A container object for a single [`Datatype.CFrame`](../datatypes/CFrame.md) value.

## Properties

### CFrameValue.Value

Used to hold a [`Datatype.CFrame`](../datatypes/CFrame.md) value.

Used to hold a [`Datatype.CFrame`](../datatypes/CFrame.md) value.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### CFrameValue.Changed

Fired whenever the [`Class.CFrameValue.Value`](CFrameValue.md) of the CFrameValue is
changed.

Fired whenever the [`Class.CFrameValue.Value`](CFrameValue.md) of the [`Class.CFrameValue`](CFrameValue.md) is
changed. It will run with the new value being stored in the argument
object, instead of a string representing the property being changed.

This event, like other changed events, can be used to track when an
CFrameValue changes and to track the different values that it may change
to.

For instance, this even may be useful in games that rely on CFrameValues
to track game object [`Datatype.CFrame`](../datatypes/CFrame.md) positions and movements.

Equivalent changed events exist for similar objects, such as
[`Class.NumberValue`](NumberValue.md) and [`Class.StringValue`](StringValue.md), depending on what object type
best suits the need.

- **Code samples:** CFrameValue-Changed1
- **security:** None

**Parameters**

- `value` (`CFrame`) — The new value after the change.

### CFrameValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of [`Class.CFrameValue.Changed`](CFrameValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`CFrame`)
