---
title: "ValueCurveKey"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/ValueCurveKey.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/ValueCurveKey.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/ValueCurveKey
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b210c681b2ee377aacde8a216bb26a794c7efaa7afea0f997cdf7b69f2ff4780
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ValueCurveKey

A time-value pair used with [`Class.ValueCurve`](../classes/ValueCurve.md) instances.

- **Kind:** datatype

## Description

A time-value pair used with [`Class.ValueCurve`](../classes/ValueCurve.md) instances.

The [`Interpolation`](ValueCurveKey.md) property dictates the
interpolation mode for the segment started by this key and ended by the next
key on the curve. Each segment may use a different interpolation mode.

The [`LeftTangent`](ValueCurveKey.md) and
[`RightTangent`](ValueCurveKey.md) properties apply to the
cubic interpolation mode and define the desired tangent (slope) at the key.
Different left and right values can be used to encode discontinuities in slope
at the key. Attempting to set a
[`RightTangent`](ValueCurveKey.md) value on a key that doesn't
use the cubic interpolation mode will result in a runtime error. It is
possible to set the [`LeftTangent`](ValueCurveKey.md) property
on any key, as it will be used should the preceding segment use cubic
interpolation.

## Constructors

### ValueCurveKey.new

Returns a new [`Datatype.ValueCurveKey`](ValueCurveKey.md) from the given time and value.

Creates a new [`Datatype.ValueCurveKey`](ValueCurveKey.md) at a given time and value.
[`LeftTangent`](ValueCurveKey.md) and
[`RightTangent`](ValueCurveKey.md) are left uninitialized
and, if not initialized, tangent values of '0' will be used when
evaluating the curve.

- **Code samples:** datatype-ValueCurveKey-new

**Parameters**

- `time` (`number`) — Time at which to create the new [`Datatype.ValueCurveKey`](ValueCurveKey.md).
- `value` (`any`) — Value of the new [`Datatype.ValueCurveKey`](ValueCurveKey.md).
- `Interpolation` (`KeyInterpolationMode`, default [`Enum.KeyInterpolationMode.Constant`](../enums/KeyInterpolationMode.md)) — The interpolation mode for the curve segment starting at this key.

## Properties

### ValueCurveKey.Interpolation

The key interpolation mode for the segment started by this
[`Datatype.ValueCurveKey`](ValueCurveKey.md).

Specifies the interpolation mode used for the curve segment that begins at
this key and ends at the next key on the [`Class.ValueCurve`](../classes/ValueCurve.md). Each segment
of the curve can use a different interpolation mode. The default value is
[`Enum.KeyInterpolationMode.Constant`](../enums/KeyInterpolationMode.md).

The available modes are:

- **Constant** — the segment holds the value of this key until the next
  key.
- **Linear** — the segment linearly interpolates between this key's value
  and the next key's value.
- **Cubic** — the segment uses a cubic Hermite spline defined by this
  key's [`RightTangent`](ValueCurveKey.md) and the next
  key's [`LeftTangent`](ValueCurveKey.md).

Not all value types support Linear or Cubic interpolation. Non-numerical
types such as strings, booleans, and enums revert to Constant
interpolation regardless of this setting.

Changing this property to a non-cubic mode automatically clears the
[`RightTangent`](ValueCurveKey.md) of this key, because
only cubic segments use a right tangent.

- **Type:** `KeyInterpolationMode`

### ValueCurveKey.Time

The time position of this [`Datatype.ValueCurveKey`](ValueCurveKey.md).

The time position of this [`Datatype.ValueCurveKey`](ValueCurveKey.md) along the curve.
Defaults to `0`. Keys within a [`Class.ValueCurve`](../classes/ValueCurve.md) are stored sorted by
their time values; the time determines where in the animation timeline
this key's value applies.

- **Type:** `number`

### ValueCurveKey.Value

The value of this [`Datatype.ValueCurveKey`](ValueCurveKey.md).

The value stored in this [`Datatype.ValueCurveKey`](ValueCurveKey.md). Defaults to `nil`. Can
hold any supported Luau type, including numbers, booleans, strings,
[`Datatype.Vector2`](Vector2.md), [`Datatype.Vector3`](Vector3.md), [`Datatype.CFrame`](CFrame.md),
[`Datatype.UDim`](UDim.md), [`Datatype.UDim2`](UDim2.md), [`Datatype.NumberRange`](NumberRange.md),
[`Datatype.NumberSequence`](NumberSequence.md), [`Datatype.ColorSequence`](ColorSequence.md), and enums. All keys
on a single [`Class.ValueCurve`](../classes/ValueCurve.md) must hold values of the same type;
attempting to insert a key whose value type differs from existing keys
produces an error.

- **Type:** `any`

### ValueCurveKey.RightTangent

The tangent to the right of this [`Datatype.ValueCurveKey`](ValueCurveKey.md).

The outgoing tangent (slope) at this key, used when the
[`Interpolation`](ValueCurveKey.md) is
[`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md). Defaults to `nil` (unset); when unset,
an effective tangent of `0` is used during curve evaluation. Attempting to
set this property on a key whose interpolation mode is not Cubic throws a
runtime error. This property is automatically cleared when
[`Interpolation`](ValueCurveKey.md) is changed to a
non-cubic mode.

- **Type:** `number`

### ValueCurveKey.LeftTangent

The tangent to the left of this [`Datatype.ValueCurveKey`](ValueCurveKey.md).

The incoming tangent (slope) at this key, used when the preceding segment
uses [`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md) interpolation. Defaults to `nil`
(unset); when unset, an effective tangent of `0` is used during curve
evaluation. Unlike [`RightTangent`](ValueCurveKey.md),
this property can be set on any key regardless of its own interpolation
mode, because it defines the slope at the endpoint of the preceding cubic
segment.

- **Type:** `number`
