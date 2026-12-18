---
title: "ValueCurve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ValueCurve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ValueCurve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ValueCurve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: beea16b22837b0f93dc7b94584af24565d8115c14d409f6b69ce65961494f05e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ValueCurve

A sorted list of time-value pairs that define a curve. Used to animate any
type of value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

An instance representing a 1D value curve encoded via a sorted list of
[`ValueCurveKeys`](../datatypes/ValueCurveKey.md). The shape of the interpolation curve
between two keys is determined by the [`Datatype.ValueCurveKey.Interpolation`](../datatypes/ValueCurveKey.md)
type.

Not all value types (for example, strings and other non-numerical types) may
perform [`Linear`](../enums/KeyInterpolationMode.md) or
[`Cubic`](../enums/KeyInterpolationMode.md) interpolation. These types will revert
to [`Constant`](../enums/KeyInterpolationMode.md) interpolation if necessary.

## Properties

### ValueCurve.Length

Number of keys in the value curve.

Number of keys in the value curve.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

### ValueCurve.ValueType

Read-only value indicating the type held in this curve.

Read-only value indicating the type held in this curve, or the string
`"Nil"` if there are no keys.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

## Methods

### ValueCurve:GetKeyAtIndex

Returns a copy of a key at a given index.

Returns a copy of a key at a given index.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `index` (`int`) — The index in the existing set of keys held by this [`Class.ValueCurve`](ValueCurve.md).

**Returns**

- `ValueCurveKey` — A copy of the [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md) stored at the given `index`.

### ValueCurve:GetKeyIndicesAtTime

Returns the index of the last and first key of a period of time.

The first item in the returned array is the index of the last key with
time less than or equal to `time` (or the lesser of either `1` or the
curve length if no key was found). The second item in the returned array
is the index of the first key with time greater than or equal to `time`
(or the curve length if no key was found satisfying the inequality).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — A time during the animation. Inputs will be clamped between `0` and the time of the last key held by this [`Class.ValueCurve`](ValueCurve.md).

**Returns**

- `Array` — An array of two indices bracketing `time`: the index of the last key at or before `time`, and the index of the first key at or after `time`.

### ValueCurve:GetKeys

Returns a copy of all the keys in the ValueCurve as a Luau array of
[`ValueCurveKeys`](../datatypes/ValueCurveKey.md).

Returns a copy of all the keys in the [`Class.ValueCurve`](ValueCurve.md) as a Luau array
of [`ValueCurveKeys`](../datatypes/ValueCurveKey.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Array` — Array of [`ValueCurveKeys`](../datatypes/ValueCurveKey.md).

### ValueCurve:GetValueAtTime

Samples the value curve at a given time passed as argument.

Samples the value curve at a given time passed as argument.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time at which to sample the curve.

**Returns**

- `Variant?` — Value of the curve at the requested `time`.

### ValueCurve:InsertKey

Adds the key passed as an argument to this curve. If a key at the same
time is found, it will be replaced.

Adds the key passed as an argument to this curve. If a key at the same
time is found, it will be replaced. In the returned array, the first value
is `true` if a key was added or `false` if a previous key was replaced;
the second value is the index at which the marker was added.

If there are not yet any keys, then the key may be added. If keys exist,
the type of the value must match those of existing keys; otherwise a
message is printed and `{false, -1}` is returned.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `key` (`ValueCurveKey`) — [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md) to insert.

**Returns**

- `Array` — (see description)

### ValueCurve:InsertKeyValue

Creates a key for the given value and inserts it at the given time. If a
key at the same time is found, it will be replaced.

Creates a [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md) from the given arguments and inserts it
in this curve. If a key at the same time is found, it will be replaced. In
the returned array, the first value is `true` if a key was added or
`false` if a previous key was replaced; the second value is the index at
which the marker was added.

If there are not yet any keys, then the key may be added. If keys exist,
the type of the value must match those of existing keys; otherwise a
message is printed and `{false, -1}` is returned.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time at which to insert the new [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md).
- `value` (`Variant`) — Value of the inserted [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md).
- `Interpolation` (`KeyInterpolationMode`) — Interpolation mode of the inserted [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md).

**Returns**

- `Array` — (see description)

### ValueCurve:RemoveKeyAtIndex

Removes a given number of keys starting from a given index.

Removes a given number (`count`) of keys starting from the `startingIndex`
index and returns the number of keys that were removed.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `startingIndex` (`int`) — Starting index from which to remove keys.
- `count` (`int`, default `1`) — Number of keys to remove.

**Returns**

- `int` — Number of keys removed.

### ValueCurve:SetKeys

Resets this curve's keys using the [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md) array passed
as an argument.

Resets this curve's keys using the [`Datatype.ValueCurveKey`](../datatypes/ValueCurveKey.md) array passed
as an argument. Keys in the `keys` array are sorted in ascending time
order before insertion, and keys at duplicated times are removed in a
stable manner.

Returns the number of keys actually inserted. Keys previously stored in
this curve are removed before the keys passed as arguments are added.

The keys must all contain values of the same type. And that type must
match any existing keys. Otherwise a message is printed, the keys are not
added, and `0` is returned.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `keys` (`Array`) — Array of [`ValueCurveKeys`](../datatypes/ValueCurveKey.md).

**Returns**

- `int` — Number of keys inserted.
