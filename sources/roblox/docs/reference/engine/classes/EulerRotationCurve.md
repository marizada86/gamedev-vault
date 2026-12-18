---
title: "EulerRotationCurve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/EulerRotationCurve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/EulerRotationCurve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/EulerRotationCurve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ab54f754e0f091c794af7b4468c2946024932a0a37358153780205250d620ed5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EulerRotationCurve

Represents a 3D rotation curve through a group of three
[`FloatCurves`](FloatCurve.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

A **EulerRotationCurve** represents a 3D rotation curve through a group of
three [`FloatCurves`](FloatCurve.md). The rotation is decomposed in three
Euler angles channels that can be accessed via [`Class.EulerRotationCurve:X()`](EulerRotationCurve.md),
[`Class.EulerRotationCurve:Y()`](EulerRotationCurve.md), and [`Class.EulerRotationCurve:Z()`](EulerRotationCurve.md). The three
axes can be sampled simultaneously via
[`Class.EulerRotationCurve:GetAnglesAtTime()`](EulerRotationCurve.md), returning the three Euler angles
as a [`Datatype.Vector3`](../datatypes/Vector3.md). Similarly,
[`Class.EulerRotationCurve:GetRotationAtTime()`](EulerRotationCurve.md) samples all channels
simultaneously but returns a [`Datatype.CFrame`](../datatypes/CFrame.md) rotated by `X`, `Y`, and `Z`
according to the specified rotation order.

## Properties

### EulerRotationCurve.RotationOrder

Euler angles rotation order.

Euler angles rotation order

- **Type:** `RotationOrder`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### EulerRotationCurve:GetAnglesAtTime

Samples the three [`FloatCurves`](FloatCurve.md) (`X`, `Y`, `Z`) at the
passed `time` argument and returns the result as three Euler angles.

Samples the three [`FloatCurves`](FloatCurve.md) (`X`, `Y`, `Z`) at the
passed `time` argument and returns the result as three Euler angles. If a
channel curve is missing or no key is found in the curve, the channel is
evaluated as `nil`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — The time, in seconds, at which to sample the three channel curves.

**Returns**

- `Array` — An array of three values holding the sampled `X`, `Y`, and `Z` Euler angles; any channel whose curve is missing or has no key at `time` is returned as `nil`.

### EulerRotationCurve:GetRotationAtTime

Samples the [`Class.EulerRotationCurve`](EulerRotationCurve.md) at a given `time` and returns the
corresponding rotation.

Samples the [`Class.EulerRotationCurve`](EulerRotationCurve.md) at a given `time` and returns the
corresponding rotation. Empty Euler angles channels are interpreted as
zero.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — The time, in seconds, at which to sample the curve.

**Returns**

- `CFrame` — A [`Datatype.CFrame`](../datatypes/CFrame.md) whose rotation is composed from the `X`, `Y`, and `Z` Euler angles sampled at `time`, applied in the order given by [`Class.EulerRotationCurve.RotationOrder`](EulerRotationCurve.md); empty channels are treated as zero.

### EulerRotationCurve:X

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the `X` Euler angle channel.

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the `X` Euler angle channel. It
is the first child instance of type [`Class.FloatCurve`](FloatCurve.md) named `X`. If none
is found, an empty [`Class.FloatCurve`](FloatCurve.md) is created.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `FloatCurve` — The [`Class.FloatCurve`](FloatCurve.md) controlling the `X` Euler angle channel.

### EulerRotationCurve:Y

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the `Y` Euler angle channel.

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the `Y` Euler angle channel. It
is the first child instance of type [`Class.FloatCurve`](FloatCurve.md) named `Y`. If none
is found, an empty [`Class.FloatCurve`](FloatCurve.md) is created.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `FloatCurve` — The [`Class.FloatCurve`](FloatCurve.md) controlling the `Y` Euler angle channel.

### EulerRotationCurve:Z

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the `Z` Euler angle channel.

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the `Z` Euler angle channel. It
is the first child instance of type [`Class.FloatCurve`](FloatCurve.md) named `Z`. If none
is found, an empty [`Class.FloatCurve`](FloatCurve.md) is created.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `FloatCurve` — The [`Class.FloatCurve`](FloatCurve.md) controlling the `Z` Euler angle channel.
