---
title: "NumberValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NumberValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NumberValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NumberValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f15d27320b8d15a94212b06557f838b872a8536a0b675eacec8a09bc6371faed
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NumberValue

A container object for a single double-precision floating point number.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase
- **Code samples:** Changed-Event

## Description

Store a single [Luau number](https://luau.org/syntax#number-literals), defined
to be
[double-precision floating point number](https://en.wikipedia.org/wiki/Double-precision_floating-point_format),
or more commonly known as a **double**. This stores a number in 64 bits (8
bytes) using the IEEE 754 representation (1 sign bit, 11 exponent bits and 52
fractional bits). Maximum and minimum values are
&PlusMinus;1.7976931348623157e+308, with a range of &PlusMinus;2^53 for exact
integer representations.

Like all [`Class.ValueBase`](ValueBase.md) objects, this single value is stored in the
[`Value`](NumberValue.md) property. The `Changed` event fires with the
new value being stored in the object, instead of a string representing the
property being changed.

## Properties

### NumberValue.Value

Used to hold a double value.

Used to hold a double value.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### NumberValue.Changed

Fires whenever the [`Class.NumberValue.Value`](NumberValue.md) is changed.

Fires whenever the [`Class.NumberValue.Value`](NumberValue.md) changes. It runs with the new
value being stored in the argument object, instead of a string
representing the property being changed.

Listening for the `Changed` signal can be useful in games that use
`NumberValues` to track values like leaderboard statistics or item prices.

- **Code samples:** NumberValue-Changed1
- **security:** None

**Parameters**

- `value` (`double`) — The new value after the change.

### NumberValue.changed

- **Tags:** Deprecated
- **Deprecated:** This event is a deprecated variant of [`Class.NumberValue.Changed`](NumberValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`double`)
