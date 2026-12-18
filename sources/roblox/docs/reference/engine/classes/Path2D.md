---
title: "Path2D"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Path2D.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Path2D.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Path2D
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b0394274e6fb7bae16d29896d4ce5d75e7a44bd101f62aa5263e0a74a1764e49
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Path2D

Represents a 2D cubic spline path that renders a stroked curve under any
[`Class.GuiObject`](GuiObject.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase

## Description

`Path2D` is a UI instance that represents a 2D spline. It can be placed under
any [`Class.GuiObject`](GuiObject.md) and be edited directly in the viewport using built‑in
tooling. `Path2D` stores control points and exposes methods to sample
positions along the curve, enabling curved UI layouts, path‑based animations,
and interactive tools like graph editors and visual effects.

See the [2D paths](../../../ui/2D-paths.md) guide for more information and
usage examples.

## Properties

### Path2D.Closed

Connects the first and last control points when enabled.

When set to `true`, the path forms a closed loop by connecting the last
control point back to the first. The closure only takes effect when the
path has at least 3 control points. Defaults to `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Path2D.Color3

Determines the color of the [`Class.Path2D`](Path2D.md).

Determines the stroke color used to render the [`Class.Path2D`](Path2D.md). Defaults to
`[0, 0, 0]` (black). A child [`Class.UIGradient`](UIGradient.md) can override the solid
color with a gradient fill.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Path2D.SelectedControlPoint

Index of the currently selected [`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md).

The 1-based index of the currently selected control point. Defaults to `1`
and is clamped to the range [1, number of control points]. Changing this
value updates [`Class.Path2D.SelectedControlPointData`](Path2D.md) to reflect the
control point at the new index.

- **Type:** `int`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Control Points
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### Path2D.SelectedControlPointData

[`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) data type representing the currently
selected control point.

A read-only computed property that returns the
[`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) at the index specified by
[`Class.Path2D.SelectedControlPoint`](Path2D.md). If the path has no control points,
returns a default-constructed [`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) (position and
tangents all at `{0, 0, 0, 0}`).

- **Type:** `Path2DControlPoint`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Control Points
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### Path2D.Thickness

Determines how thick the [`Class.Path2D`](Path2D.md) path is.

Determines the stroke width of the [`Class.Path2D`](Path2D.md) in pixels. Defaults to
`1` and is clamped to the range [0, 100].

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Path2D.Visible

Determines if the [`Class.Path2D`](Path2D.md) path is rendered or not.

Determines if the [`Class.Path2D`](Path2D.md) path is rendered or not. When `false`,
the path will not render. However, any modifications to the control points
will update correctly, ensuring that querying data will have the correct
info.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### Path2D.ZIndex

Determines the order in which a [`Class.Path2D`](Path2D.md) path renders relative to
other GUIs.

Determines the order in which a [`Class.Path2D`](Path2D.md) path renders relative to
other GUIs. Works the same as [`Class.GuiObject.ZIndex`](GuiObject.md) but does not
interact with layout order in any way.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### Path2D:GetBoundingRect

Returns the bounding size for the [`Class.Path2D`](Path2D.md).

Returns the [`Datatype.Rect`](../datatypes/Rect.md) bounding size for the [`Class.Path2D`](Path2D.md). This is
computed based on the control points and is not modifiable outside of
changing the control point data.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Rect` — The [`Datatype.Rect`](../datatypes/Rect.md) bounding box that encloses the path, expanded by its rendered thickness.

### Path2D:GetControlPoint

Returns the [`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) for a given index.

Returns the [`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) for a given index. If the index
is out of bounds, this method will throw an error.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `index` (`int`) — The 1-based index of the control point to return.

**Returns**

- `Path2DControlPoint` — The control point at the given index.

### Path2D:GetControlPoints

Returns all the [`Path2DControlPoints`](../datatypes/Path2DControlPoint.md) for the
[`Class.Path2D`](Path2D.md).

Returns a table of all the
[`Path2DControlPoints`](../datatypes/Path2DControlPoint.md) for the [`Class.Path2D`](Path2D.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Array` — Table of all the [`Path2DControlPoints`](../datatypes/Path2DControlPoint.md).

### Path2D:GetLength

Returns the length of the [`Class.Path2D`](Path2D.md).

Returns the length of the [`Class.Path2D`](Path2D.md). This function can be expensive
if called too frequently.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `float` — The total length of the path.

### Path2D:GetMaxControlPoints

Returns the maximum allowed number of control points.

Returns `100`, the hard upper limit on the number of control points a
[`Class.Path2D`](Path2D.md) can contain. Attempting to add points beyond this limit via
[`Class.Path2D:InsertControlPoint()`](Path2D.md) or [`Class.Path2D:SetControlPoints()`](Path2D.md)
throws an error.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `int` — The maximum number of control points a [`Class.Path2D`](Path2D.md) supports.

### Path2D:GetPositionOnCurve

Returns the position at a given value in parameter space.

Returns the 2D [`Datatype.UDim2`](../datatypes/UDim2.md) position at a given `t` value between `0`
and `1` (inclusive), representing the parameter space result of querying
the spline. The values will be more tightly packed near bends and wider
apart in straighter segments; see
[`GetPositionOnCurveArcLength()`](Path2D.md)
for even spacing results.

Throws an error if the [`Class.Path2D`](Path2D.md) has less than two control points.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `t` (`float`) — The value to query the [`Class.Path2D`](Path2D.md) at.

**Returns**

- `UDim2` — The position in parameter space.

### Path2D:GetPositionOnCurveArcLength

Returns the position at a given value in arc length space.

Returns the 2D [`Datatype.UDim2`](../datatypes/UDim2.md) position at a given `t` value between `0`
and `1` (inclusive), representing the arc length space result of querying
the spline. The values will be evenly spaced along the spline; see
[`GetPositionOnCurve()`](Path2D.md) for parameter
spacing results.

Throws an error if the [`Class.Path2D`](Path2D.md) has less than two control points.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `t` (`float`) — The value to query the Path2D at.

**Returns**

- `UDim2` — The position in arc length space.

### Path2D:GetTangentOnCurve

Returns the tangent at a given value in parameter space.

Returns the tangent at a given `t` value in parameter space where `t` is a
value between `0` and `1` (inclusive). Throws an error if the
[`Class.Path2D`](Path2D.md) has less than two control points.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `t` (`float`) — The value to query the [`Class.Path2D`](Path2D.md) at.

**Returns**

- `Vector2` — The tangent in parameter space.

### Path2D:GetTangentOnCurveArcLength

Returns the tangent at a given value in arc length space.

Returns the tangent at a given `t` value in arc length space where `t` is
a value between `0` and `1` (inclusive). Throws an error if the
[`Class.Path2D`](Path2D.md) has less than two control points.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `t` (`float`) — The value to query the [`Class.Path2D`](Path2D.md) at.

**Returns**

- `Vector2` — The tangent in arc length space.

### Path2D:InsertControlPoint

Inserts a new control point at a given index.

Inserts a new [`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) at a given index. Throws a
warning if the index is out of bounds or if you're trying to add control
points past the limit of 50.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `index` (`int`) — The index to insert at.
- `point` (`Path2DControlPoint`) — The control point to insert.

**Returns**

- `()`

### Path2D:RemoveControlPoint

Removes a control at the given index.

Removes a control point at the given index. Throws a warning if the index
is out of bounds.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `index` (`int`) — The index to remove at.

**Returns**

- `()`

### Path2D:SetControlPoints

Sets all the control points to the specified array, replacing all existing
points with new ones.

Sets all the control points to the specified array, replacing all existing
points with new ones. Throws a warning if there are more than 50 points in
the `controlPoints` array.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `controlPoints` (`Array`) — The new list of control points to set.

**Returns**

- `()`

### Path2D:UpdateControlPoint

Updates a control point at the given index.

Updates the control point at the given index. Throws a warning if the
index is out of range.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `index` (`int`) — The control point index to update.
- `point` (`Path2DControlPoint`) — The new [`Datatype.Path2DControlPoint`](../datatypes/Path2DControlPoint.md) value to store at the index.

**Returns**

- `()`

## Events

### Path2D.ControlPointChanged

Fires any time control points change.

Fires whenever the path's control-point data is mutated. This includes
calls to [`Class.Path2D:SetControlPoints()`](Path2D.md),
[`Class.Path2D:InsertControlPoint()`](Path2D.md), [`Class.Path2D:UpdateControlPoint()`](Path2D.md),
and [`Class.Path2D:RemoveControlPoint()`](Path2D.md). Does not fire for changes to
visual properties such as [`Class.Path2D.Color3`](Path2D.md) or
[`Class.Path2D.Thickness`](Path2D.md).

- **security:** None
- **capabilities:** UI
