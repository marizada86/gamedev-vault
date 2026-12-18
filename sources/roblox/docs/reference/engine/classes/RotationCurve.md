---
title: "RotationCurve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RotationCurve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RotationCurve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RotationCurve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0d59ff6f4b6073b6455bbe73bceee9d154585ad63f6339ff0abe1f119687ab59
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RotationCurve

Represents a sequence of rotations and the interpolation curve between them.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

This class holds a sorted list of
[`RotationCurveKeys`](../datatypes/RotationCurveKey.md) that represent a sequence of
rotations. The shape of the interpolation curve between two keys is determined
by the [`Datatype.RotationCurveKey.Interpolation`](../datatypes/RotationCurveKey.md) type.

## Properties

### RotationCurve.Length

Number of rotation keys in this curve.

Number of rotation keys in this curve.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

## Methods

### RotationCurve:GetKeyAtIndex

Returns a copy of a key at a given index.

Returns a copy of a key at a given index.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `index` (`int`) — Index of the key to return.

**Returns**

- `RotationCurveKey` — Copy of the [`Datatype.RotationCurveKey`](../datatypes/RotationCurveKey.md) stored at `index`.

### RotationCurve:GetKeyIndicesAtTime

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

- `time` (`float`) — Time to look up within the curve.

**Returns**

- `Array` — Array with the indices of the keys that bracket `time`.

### RotationCurve:GetKeys

Returns a copy of all the keys in the rotation curve as a Luau array of
[`RotationCurveKeys`](../datatypes/RotationCurveKey.md).

Returns a copy of all the keys in the rotation curve as a Luau array of
[`RotationCurveKeys`](../datatypes/RotationCurveKey.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Array` — Array of [`RotationCurveKeys`](../datatypes/RotationCurveKey.md).

### RotationCurve:GetValueAtTime

Samples the rotation curve at a given time and returns the corresponding
rotation as a [`Datatype.CFrame`](../datatypes/CFrame.md).

Samples the rotation curve at a given time and returns the corresponding
rotation as a [`Datatype.CFrame`](../datatypes/CFrame.md). Empty rotation curves are evaluated as
[`Datatype.CFrame.identity`](../datatypes/CFrame.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time at which to sample the curve.

**Returns**

- `CFrame?` — Value of the curve at the requested `time`.

### RotationCurve:InsertKey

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

- `key` (`RotationCurveKey`) — [`Datatype.RotationCurveKey`](../datatypes/RotationCurveKey.md) to insert.

**Returns**

- `Array` — (see description) .

### RotationCurve:RemoveKeyAtIndex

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

### RotationCurve:SetKeys

Resets this curve's keys using the [`Datatype.RotationCurveKey`](../datatypes/RotationCurveKey.md) array
passed as an argument.

Resets this curve's keys using the [`Datatype.RotationCurveKey`](../datatypes/RotationCurveKey.md) array
passed as an argument. Keys in the `keys` array are sorted in ascending
time order before insertion, and keys at duplicated times are removed in a
stable manner.

Returns the number of keys actually inserted. Keys previously stored in
this curve are removed before the keys passed as arguments are added.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `keys` (`Array`) — Array of [`RotationCurveKeys`](../datatypes/RotationCurveKey.md).

**Returns**

- `int` — Number of keys inserted.
