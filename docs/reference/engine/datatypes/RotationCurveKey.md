---
title: "RotationCurveKey"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/RotationCurveKey.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/RotationCurveKey.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/RotationCurveKey
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1d5389d9dcd74f1d6eae2be19f50e47e5ae47fa2874475934e3cb428f8fc5bf8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RotationCurveKey

A time-value pair used with [`Class.RotationCurve`](../classes/RotationCurve.md) instances.

- **Kind:** datatype

## Description

A time-value pair used with [`Class.RotationCurve`](../classes/RotationCurve.md) instances.

The [`Interpolation`](RotationCurveKey.md) property dictates
the interpolation mode for the segment started by this key and ended by the
next key on the curve. Each segment may use a different interpolation mode.

The [`LeftTangent`](RotationCurveKey.md) and
[`RightTangent`](RotationCurveKey.md) properties apply to the
cubic interpolation mode and define the desired tangent (slope) at the key.
Different left and right values can be used to encode discontinuities in slope
at the key. Attempting to set a
[`RightTangent`](RotationCurveKey.md) value on a key that
doesn't use the cubic interpolation mode will result in a runtime error. It is
possible to set the [`LeftTangent`](RotationCurveKey.md)
property on any key, as it will be used should the preceding segment use cubic
interpolation.

## Constructors

### RotationCurveKey.new

Returns a new [`Datatype.RotationCurveKey`](RotationCurveKey.md) at a given time with a given
[`Datatype.CFrame`](CFrame.md).

Creates a new [`Datatype.RotationCurveKey`](RotationCurveKey.md) at a given time with a given
[`Datatype.CFrame`](CFrame.md). [`LeftTangent`](RotationCurveKey.md) and
[`RightTangent`](RotationCurveKey.md) are left
uninitialized and, if not initialized, tangent values of 0 will be used
when evaluating the curve.

- **Code samples:** datatype-RotationCurveKey-new

**Parameters**

- `time` (`number`) — Time at which to create the new [`Datatype.RotationCurveKey`](RotationCurveKey.md).
- `cframe` (`CFrame`) — [`Datatype.CFrame`](CFrame.md) of the new [`Datatype.RotationCurveKey`](RotationCurveKey.md).
- `Interpolation` (`KeyInterpolationMode`, default [`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md)) — The interpolation mode for the segment started by this key.

## Properties

### RotationCurveKey.Interpolation

The key interpolation mode for the segment started by this
[`Datatype.RotationCurveKey`](RotationCurveKey.md).

Defines the interpolation mode used for the curve segment that begins at
this key and ends at the next key. Possible values are
[`Enum.KeyInterpolationMode.Constant`](../enums/KeyInterpolationMode.md) (holds the key's value until the next
key), [`Enum.KeyInterpolationMode.Linear`](../enums/KeyInterpolationMode.md) (linearly interpolates between
this key and the next using spherical linear interpolation), and
[`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md) (uses a cubic hermite spline shaped by
[`RightTangent`](RotationCurveKey.md) and the next key's
[`LeftTangent`](RotationCurveKey.md)). Defaults to
[`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md).

Setting this property to a non-cubic mode automatically clears
[`RightTangent`](RotationCurveKey.md) (because tangent
slope is only meaningful in cubic segments).

- **Type:** `KeyInterpolationMode`

### RotationCurveKey.Time

The time position of this [`Datatype.RotationCurveKey`](RotationCurveKey.md).

The time position of this [`Datatype.RotationCurveKey`](RotationCurveKey.md) along the curve's
timeline, in seconds. Keys within a [`Class.RotationCurve`](../classes/RotationCurve.md) are kept sorted
by ascending time; inserting a key at the same time as an existing key
replaces the existing key. Defaults to `0`.

- **Type:** `number`

### RotationCurveKey.Value

The [`Datatype.CFrame`](CFrame.md) value of this [`Datatype.RotationCurveKey`](RotationCurveKey.md).

The rotation stored at this key, represented as a [`Datatype.CFrame`](CFrame.md). Only
the rotational component of the CFrame is used; the positional component
is ignored. Defaults to [`Datatype.CFrame.identity`](CFrame.md).

- **Type:** `CFrame`

### RotationCurveKey.RightTangent

The tangent to the right of this [`Datatype.RotationCurveKey`](RotationCurveKey.md).

The outgoing tangent (slope) at this key, controlling the shape of the
cubic segment that extends toward the next key. Defaults to `0`. This
property can only be set when
[`Interpolation`](RotationCurveKey.md) is
[`Enum.KeyInterpolationMode.Cubic`](../enums/KeyInterpolationMode.md); attempting to set it on a key with a
different interpolation mode raises a runtime error. Returns `nil` if the
tangent has not been explicitly assigned.

- **Type:** `number`

### RotationCurveKey.LeftTangent

The tangent to the left of this [`Datatype.RotationCurveKey`](RotationCurveKey.md).

The incoming tangent (slope) at this key, controlling the shape of the
cubic segment arriving from the previous key. Defaults to `0`. Unlike
[`RightTangent`](RotationCurveKey.md), this property can
be set on a key regardless of its own interpolation mode, because the
preceding segment may use cubic interpolation and needs a defined slope at
its endpoint. Returns `nil` if the tangent has not been explicitly
assigned.

- **Type:** `number`
