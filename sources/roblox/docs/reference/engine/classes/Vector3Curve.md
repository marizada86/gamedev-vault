---
title: "Vector3Curve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Vector3Curve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Vector3Curve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Vector3Curve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 875291983f7aa5c05ce6552d5b77890e387e96891f8dfc06bf1b58885d79a6e9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Vector3Curve

Represents a 3D vector curve, grouping three [`Class.FloatCurve`](FloatCurve.md) instances.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** creating-a-vector3curve

## Description

Represents a 3D vector curve, grouping three [`Class.FloatCurve`](FloatCurve.md) instances.
Each child [`Class.FloatCurve`](FloatCurve.md) can be accessed via the
[`Class.Vector3Curve:X()`](Vector3Curve.md), [`Class.Vector3Curve:Y()`](Vector3Curve.md), and
[`Class.Vector3Curve:Z()`](Vector3Curve.md) methods. The three axes can be sampled simultaneously
via the method [`Class.Vector3Curve:GetValueAtTime()`](Vector3Curve.md).

## Methods

### Vector3Curve:GetValueAtTime

Returns the three [`FloatCurves`](FloatCurve.md) (X, Y, Z) at the passed
time argument.

Returns the three [`FloatCurves`](FloatCurve.md) (X, Y, Z) at the passed
time argument as an array of three numbers. If a channel curve is missing
or no key is found in the curve, the channel is evaluated as `nil`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time at which to get the value.

**Returns**

- `Array` — The three [`FloatCurves`](FloatCurve.md) (X, Y, Z) at the passed time argument.

### Vector3Curve:X

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the X channel (the first child
instance of type [`Class.FloatCurve`](FloatCurve.md) named `X`).

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the X channel (the first child
instance of type [`Class.FloatCurve`](FloatCurve.md) named `X`). If none is found, an empty
[`Class.FloatCurve`](FloatCurve.md) is created.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `FloatCurve` — The [`Class.FloatCurve`](FloatCurve.md) controlling the X channel, or a newly created empty [`Class.FloatCurve`](FloatCurve.md) if none exists yet.

### Vector3Curve:Y

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the Y channel (the first child
instance of type [`Class.FloatCurve`](FloatCurve.md) named `Y`).

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the Y channel (the first child
instance of type [`Class.FloatCurve`](FloatCurve.md) named `Y`). If none is found, an empty
[`Class.FloatCurve`](FloatCurve.md) is created.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `FloatCurve` — The [`Class.FloatCurve`](FloatCurve.md) controlling the Y channel, or a newly created empty [`Class.FloatCurve`](FloatCurve.md) if none exists yet.

### Vector3Curve:Z

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the Z channel (the first child
instance of type [`Class.FloatCurve`](FloatCurve.md) named `Z`).

Returns the [`Class.FloatCurve`](FloatCurve.md) controlling the Z channel (the first child
instance of type [`Class.FloatCurve`](FloatCurve.md) named `Z`). If none is found, an empty
[`Class.FloatCurve`](FloatCurve.md) is created.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `FloatCurve` — The [`Class.FloatCurve`](FloatCurve.md) controlling the Z channel, or a newly created empty [`Class.FloatCurve`](FloatCurve.md) if none exists yet.
