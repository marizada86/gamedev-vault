---
title: "FloatCurveKey"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/FloatCurveKey.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/FloatCurveKey.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/FloatCurveKey
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a00fd7769a4aab1e1e8adf3cadc7737f15df03e7f7a8bad7db2fcc8633121fce
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FloatCurveKey

A time-value pair used with [`Class.FloatCurve`](../classes/FloatCurve.md) instances.

- **Kind:** datatype

## Description

A time-value pair used with [`Class.FloatCurve`](../classes/FloatCurve.md) instances.

The [`Interpolation`](FloatCurveKey.md) property dictates the
interpolation mode for the segment started by this key and ended by the next
key on the curve. Each segment may use a different interpolation mode.

The [`LeftTangent`](FloatCurveKey.md) and
[`RightTangent`](FloatCurveKey.md) properties apply to the
cubic interpolation mode and define the desired tangent (slope) at the key.
Different left and right values can be used to encode discontinuities in slope
at the key. Attempting to set a
[`RightTangent`](FloatCurveKey.md) value on a key that doesn't
use the cubic interpolation mode will result in a runtime error. It is
possible to set the [`LeftTangent`](FloatCurveKey.md) property
on any key, as it will be used should the preceding segment use cubic
interpolation.

## Constructors

### FloatCurveKey.new

Returns a new [`Datatype.FloatCurveKey`](FloatCurveKey.md) from the given time and value.

Creates a new [`Datatype.FloatCurveKey`](FloatCurveKey.md) at a given time and value.
[`LeftTangent`](FloatCurveKey.md) and
[`RightTangent`](FloatCurveKey.md) are left uninitialized
and, if not initialized, tangent values of 0 will be used when evaluating
the curve.

- **Code samples:** datatype-FloatCurveKey-new

**Parameters**

- `time` (`number`) — Time at which to create the new [`Datatype.FloatCurveKey`](FloatCurveKey.md).
- `value` (`number`) — Value of the new [`Datatype.FloatCurveKey`](FloatCurveKey.md).
- `Interpolation` (`KeyInterpolationMode`, default [`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md)) — The interpolation mode for the curve segment starting at this key.

## Properties

### FloatCurveKey.Interpolation

The key interpolation mode for the segment started by this
[`Datatype.FloatCurveKey`](FloatCurveKey.md).

Specifies the interpolation mode used for the curve segment that begins at
this key and ends at the next key on the [`Class.FloatCurve`](../classes/FloatCurve.md). Each segment
of the curve can use a different interpolation mode. The default value is
[`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md).

The available modes are:

- **Constant** — the segment holds the value of this key until the next
  key.
- **Linear** — the segment linearly interpolates between this key's value
  and the next key's value.
- **Cubic** — the segment uses a cubic Hermite spline defined by this
  key's [`RightTangent`](FloatCurveKey.md) and the next
  key's [`LeftTangent`](FloatCurveKey.md).

Changing this property to a non-cubic mode automatically clears the
[`RightTangent`](FloatCurveKey.md) of this key, because
only cubic segments use a right tangent.

- **Type:** `KeyInterpolationMode`

### FloatCurveKey.Time

The time position of this [`Datatype.FloatCurveKey`](FloatCurveKey.md).

The time position of this [`Datatype.FloatCurveKey`](FloatCurveKey.md) along the curve's
timeline. The default value is `0`. Keys within a [`Class.FloatCurve`](../classes/FloatCurve.md) are
kept sorted in ascending time order; if you insert a key at a time that
already exists on the curve, the existing key at that time is replaced.

- **Type:** `number`

### FloatCurveKey.Value

The value of this [`Datatype.FloatCurveKey`](FloatCurveKey.md).

The numerical output value at this key's position on the curve. The
default value is `0`. When a [`Class.FloatCurve`](../classes/FloatCurve.md) is sampled at this key's
[`Time`](FloatCurveKey.md), the curve evaluates to this value
(subject to any interpolation with neighboring keys depending on the
sampling time).

- **Type:** `number`

### FloatCurveKey.RightTangent

The tangent to the right of this [`Datatype.FloatCurveKey`](FloatCurveKey.md).

The slope of the curve leaving this key toward the next key. The default
value is `nil`, which means the tangent is automatically computed (an
effective value of `0` is used during evaluation). This property can only
be set when [`Interpolation`](FloatCurveKey.md) is
[`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md); attempting to set it on a key with
Constant or Linear interpolation raises a runtime error. Pairing a
different RightTangent value on this key with a different
[`LeftTangent`](FloatCurveKey.md) value on the next key
creates a discontinuity in slope (a "corner") at the next key.

- **Type:** `number`

### FloatCurveKey.LeftTangent

The tangent to the left of this [`Datatype.FloatCurveKey`](FloatCurveKey.md).

The slope of the curve arriving at this key from the previous key. The
default value is `nil`, which means the tangent is automatically computed
(an effective value of `0` is used during evaluation). Unlike
[`RightTangent`](FloatCurveKey.md), this property can be
set on a key with any interpolation mode, because the preceding segment
may itself use cubic interpolation and therefore needs a defined left
tangent at this endpoint.

- **Type:** `number`
