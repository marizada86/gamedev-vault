---
title: "BrickColorValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BrickColorValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BrickColorValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BrickColorValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a81a1090dbd506153fa887073e60ba1b6bfa41a9197027d79c236434301cff93
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BrickColorValue

A container object for a single BrickColor value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase

## Description

An instance which is used to store a BrickColor value.

## Properties

### BrickColorValue.Value

Used to hold a [`Datatype.BrickColor`](../datatypes/BrickColor.md) value.

Used to hold a [`Datatype.BrickColor`](../datatypes/BrickColor.md) value.

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### BrickColorValue.Changed

Fired whenever the [`Class.BrickColorValue.Value`](BrickColorValue.md) of the BrickColorValue is
changed.

Fired whenever the [`Class.BrickColorValue.Value`](BrickColorValue.md) of the
[`Class.BrickColorValue`](BrickColorValue.md) is changed. It will run with the new value being
stored in the argument object, instead of a string representing the
property being changed.

This event, like other changed events, can be used to track when an
BrickColorValue changes and to track the different values that it may
change to.

Equivalent changed events exist for similar objects, such as
[`Class.NumberValue`](NumberValue.md) and [`Class.StringValue`](StringValue.md), depending on what object type
best suits the need.

- **Code samples:** BrickColorValue-Changed1
- **security:** None

**Parameters**

- `value` (`BrickColor`) — The new value after the change.

### BrickColorValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of [`Class.BrickColorValue.Changed`](BrickColorValue.md)
which should be used instead.
- **security:** None

**Parameters**

- `value` (`BrickColor`)
