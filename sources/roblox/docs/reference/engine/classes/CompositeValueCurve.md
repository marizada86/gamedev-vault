---
title: "CompositeValueCurve"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CompositeValueCurve.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CompositeValueCurve.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CompositeValueCurve
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 85f3b4d70ed19c3415b5c034ef0b802c63880ac834a636a004a014e55a929af2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CompositeValueCurve

An animation curve that groups child [`FloatCurves`](FloatCurve.md) which each
animate a different component of a non-unary value.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

An animation curve that groups child [`FloatCurves`](FloatCurve.md) which each
animate a different component of a non-unary value. The
[`CurveType`](CompositeValueCurve.md) property specifies the type of
value to be animated and, depending on this value, differently named children
are used to drive the animation of the components of the value.

As follows are the names of the child curves that drive the animation for each
possible [`Enum.CompositeValueCurveType`](../enums/CompositeValueCurveType.md) value for
[`CurveType`](CompositeValueCurve.md):

- [`ColorRGB`](../enums/CompositeValueCurveType.md): { `"R"`, `"G"`, `"B"` }
- [`ColorHSV`](../enums/CompositeValueCurveType.md): { `"H"`, `"S"`, `"V"` }
- [`NumberRange`](../enums/CompositeValueCurveType.md): { `"Min"`, `"Max"` }
- [`Rect`](../enums/CompositeValueCurveType.md): { `"MinX"`, `"MaxX"`, `"MinY"`,
  `"MaxY"` }
- [`UDim`](../enums/CompositeValueCurveType.md): { `"Scale"`, `"Offset"` }
- [`UDim2`](../enums/CompositeValueCurveType.md): { `"ScaleX"`, `"OffsetX"`,
  `"ScaleY"`, `"OffsetY"` }
- [`Vector2`](../enums/CompositeValueCurveType.md): { `"X"`, `"Y"`}
- [`Vector3`](../enums/CompositeValueCurveType.md): { `"X"`, `"Y"`, `"Z"` }

The children that drive the animation can be accessed via the
[`GetComponentCurves()`](CompositeValueCurve.md) method
which returns an array of curves in the order specified above. The value of
the curve at a given time in the animation may be sampled by the
[`GetValueAtTime()`](CompositeValueCurve.md) method.

## Properties

### CompositeValueCurve.CurveType

The type of value animated by this [`Class.CompositeValueCurve`](CompositeValueCurve.md).

The type of value animated by this [`Class.CompositeValueCurve`](CompositeValueCurve.md). See
[`Enum.CompositeValueCurveType`](../enums/CompositeValueCurveType.md) for options.

- **Type:** `CompositeValueCurveType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### CompositeValueCurve:GetComponentCurves

Returns the child curves with the given names for the
[`CurveType`](CompositeValueCurve.md) of this
[`Class.CompositeValueCurve`](CompositeValueCurve.md).

This method returns the child curves with the given names for the
[`CurveType`](CompositeValueCurve.md) of this
[`Class.CompositeValueCurve`](CompositeValueCurve.md), in the order given by the list of child
curves outlined at the top of this page. Any curve that does not exist
prior to calling this method will be created and added as a child with the
appropriate name. That new curve will be an empty [`Class.FloatCurve`](FloatCurve.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `List<FloatCurve>` — An array of the child [`Class.FloatCurve`](FloatCurve.md) instances that drive the components of the animated value, in the order listed at the top of this page. Any expected child curve that does not yet exist is created as an empty [`Class.FloatCurve`](FloatCurve.md) and included in the result.

### CompositeValueCurve:GetValueAtTime

Returns the sampled animated value at the passed `time` argument.

This method returns the sampled animated value at the passed `time`
argument. The type of the returned value will match that specified by the
[`CurveType`](CompositeValueCurve.md) property.

If any child curve is missing from the children of the curve, the
corresponding value in the returned property will be `0`. For example, if
a curve has a [`CurveType`](CompositeValueCurve.md) of
[`Enum.CompositeValueCurveType.ColorRGB`](../enums/CompositeValueCurveType.md) but only one [`Class.FloatCurve`](FloatCurve.md)
child named `"G"`, then the returned [`Class.FloatCurve`](FloatCurve.md) will have values
of `0` for `"R"` and `"B"`, but the `"G"` value will be sampled from the
child curve.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `time` (`float`) — Time at which to get the value.

**Returns**

- `Variant` — The value of the curve at the passed time.
