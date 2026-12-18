---
title: "IntValue"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/IntValue.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/IntValue.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/IntValue
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: abd87cf8dfa20c08d736f6cd84664007b412d1f90c4fb500b7893b64fc87f469
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IntValue

A container object for a single integer.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ValueBase

## Description

Stores a single signed [64-bit integer](../../../luau/numbers.md#int64). The
highest allowed value is 2^63-1 or around 9.2 quintillion (9.2^18). Attempting
to store larger numbers causes an
[integer overflow](https://en.wikipedia.org/wiki/Integer_overflow). The lowest
allowed value is -2^63. Practically, however, working with integers larger
than 2^53 (9^15) causes loss of precision since Luau uses double-precision
floating-point to store numbers.

It's possible to store values between 2^53 and 2^63-1 using the
[Properties](../../../studio/properties.md) window since it uses strings to
pass data to the engine, but manipulating large values via Luau scripts
results in loss of precision and rounding as mentioned above.

The main advantage of using **IntValue** lies in its rounding of values to the
nearest integer, with halfway cases rounded away from 0. For values outside of
this range, use [`Class.NumberValue`](NumberValue.md) instead.

Like all [`Class.ValueBase`](ValueBase.md) objects, this single value is stored in the
[`Value`](IntValue.md) property. The `Changed` event fires with the new
value being stored in the object, instead of a string representing the
property being changed.

## Properties

### IntValue.Value

Used to hold an integer.

Used to hold an integer.

- **Type:** `int64`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Events

### IntValue.Changed

Fires whenever the [`Class.IntValue.Value`](IntValue.md) is changed.

Fires whenever the [`Class.IntValue.Value`](IntValue.md) changes. It runs with the new
value being stored in the argument object, instead of a string
representing the property being changed.

Listening for the `Changed` signal can be useful in games that use
`IntValues` to track values like leaderboard statistics or item prices.

- **Code samples:** IntValue-Changed1
- **security:** None

**Parameters**

- `value` (`int64`) — The new value after the change.

### IntValue.changed

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.IntValue.Changed`](IntValue.md) which
should be used instead.
- **security:** None

**Parameters**

- `value` (`int64`)
