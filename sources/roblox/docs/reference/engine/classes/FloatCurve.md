---
title: "FloatCurve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FloatCurve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FloatCurve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FloatCurve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f38abe4f742ced566e53e465a1644e6a7ce418c3fac1363b3cf51499f86f5e72
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FloatCurve

A sorted list of time-value pairs that define a curve. Used to animate a
single numerical value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

An instance representing a 1D float curve encoded via a sorted list of
[`FloatCurveKeys`](../datatypes/FloatCurveKey.md). The shape of the interpolation curve
between two keys is determined by the [`Datatype.FloatCurveKey.Interpolation`](../datatypes/FloatCurveKey.md)
type.

## Properties

### FloatCurve.Length

Number of keys in the float curve.

Number of keys in the float curve.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

## Methods

### FloatCurve:GetKeyAtIndex

Returns a copy of a key at a given index.

Returns a copy of a key at a given index.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `index` (`int`) — One-based index of the key to retrieve.

**Returns**

- `FloatCurveKey` — Copy of the [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) stored at `index`.

### FloatCurve:GetKeyIndicesAtTime

Returns the index of the last and first key of a period of time.

The first item in the returned array is the index of the last key with
time less than or equal to `time` (or the lesser of either 1 or the curve
length if no key was found). The second item in the returned array is the
index of the first key with time greater than or equal to `time` (or the
curve length if no key was found satisfying the inequality).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time value to locate within the curve's sorted keys.

**Returns**

- `Array` — Array of two one-based indices that bracket `time`: the last key at or before `time` and the first key at or after it.

### FloatCurve:GetKeys

Returns a copy of all the keys in the FloatCurve as a Luau array of
[`FloatCurveKeys`](../datatypes/FloatCurveKey.md).

Returns a copy of all the keys in the FloatCurve as a Luau array of
[`FloatCurveKeys`](../datatypes/FloatCurveKey.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Array` — Array of [`FloatCurveKeys`](../datatypes/FloatCurveKey.md).

### FloatCurve:GetValueAtTime

Samples the float curve at a given time passed as argument.

Samples the float curve at a given time passed as argument.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time at which to sample the curve.

**Returns**

- `float?` — Value of the curve at the requested `time`.

### FloatCurve:InsertKey

Adds the key passed as an argument to this curve. If a key at the same
time is found, it will be replaced.

Adds the key passed as an argument to this curve. If a key at the same
time is found, it will be replaced. In the returned array, the first value
is `true` if a key was added or `false` if a previous key was replaced;
the second value is the index at which the marker was added.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `key` (`FloatCurveKey`) — [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) to insert.

**Returns**

- `Array` — (see description) .

### FloatCurve:RemoveKeyAtIndex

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

### FloatCurve:SetKeys

Resets this curve's keys using the [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) array passed
as an argument.

Resets this curve's keys using the [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) array passed
as an argument. Keys in the `keys` array are sorted in ascending time
order before insertion, and keys at duplicated times are removed in a
stable manner.

Returns the number of keys actually inserted. Keys previously stored in
this curve are removed before the keys passed as arguments are added.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `keys` (`Array`) — Array of [`FloatCurveKeys`](../datatypes/FloatCurveKey.md).

**Returns**

- `int` — Number of keys inserted.
