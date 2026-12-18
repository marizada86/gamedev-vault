---
title: "BinaryStringValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BinaryStringValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BinaryStringValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BinaryStringValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 62bc1e0e9b6949a60cedcc1aba1a53862b9bc6a6d031f79f638a8b699bcd5483
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BinaryStringValue

An internal type of [`Class.StringValue`](StringValue.md) object, that stores a `BinaryString`
value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase

## Description

An internal type of [`Class.StringValue`](StringValue.md) object, that stores a `BinaryString`
value.

## Events

### BinaryStringValue.Changed

Fires if the BinaryStringValue's value is changed.

Fires if the [`Class.BinaryStringValue.Value`](BinaryStringValue.md) of the
[`Class.BinaryStringValue`](BinaryStringValue.md) is changed by the engine.

In practice, this object is stored out of reach from normal scripts, so
this event cannot be connected to. If a BinaryStringValue is created by a
script, the engine will not do anything with it, so the event will never
fire.

Equivalent changed events exist for similar objects, such as
[`Class.NumberValue`](NumberValue.md) and [`Class.StringValue`](StringValue.md), depending on what object type
best suits the need.

- **security:** None

**Parameters**

- `value` (`BinaryString`) — The new value after the change.
