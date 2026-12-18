---
title: "UDim2"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/UDim2.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/UDim2.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/UDim2
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c15dde24481ef35ca306520f86d67355e32a0ae78a462039245958b725f94276
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UDim2

Represents a two-dimensional value where each dimension is composed of a
relative scale and an absolute offset.

- **Kind:** datatype

## Description

The [`Datatype.UDim2`](UDim2.md) data type represents a two-dimensional value where each
dimension is composed of a relative scale and an absolute offset in logical
pixels. It is a combination of two [`Datatype.UDim`](UDim.md) data types representing the
**X** and **Y** dimensions. The most common usages for [`Datatype.UDim2`](UDim2.md) are
setting the [`Size`](../classes/GuiObject.md) and
[`Position`](../classes/GuiObject.md) of [`GuiObjects`](../classes/GuiObject.md).

## Constructors

### UDim2.new

Returns a new [`Datatype.UDim2`](UDim2.md) with the coordinates of two zero
[`Datatype.UDim`](UDim.md) components representing each axis.

Returns a new [`Datatype.UDim2`](UDim2.md) with both dimensions set to zero —
equivalent to `UDim2.new(0, 0, 0, 0)`. All four components (X scale, X
offset, Y scale, Y offset) default to `0`.

- **Code samples:** datatype-UDim2-new-Empty

### UDim2.new

Returns a new [`Datatype.UDim2`](UDim2.md) given the coordinates of the two
[`Datatype.UDim`](UDim.md) components representing each axis.

Returns a new [`Datatype.UDim2`](UDim2.md) from four numbers that define both axes.
Each pair of arguments defines one dimension: `xScale` and `xOffset` for
the horizontal (**X**) axis, then `yScale` and `yOffset` for the vertical
(**Y**) axis. Scale is a relative fraction of the parent container's size
(typically between `0` and `1`), while offset is an absolute logical pixel
value added after scaling. All parameters default to `0`.

- **Code samples:** datatype-UDim2-new-Numbers

**Parameters**

- `xScale` (`number`, default `0`) — The **X** dimension scale.
- `xOffset` (`number`, default `0`) — The **X** dimension offset.
- `yScale` (`number`, default `0`) — The **Y** dimension scale.
- `yOffset` (`number`, default `0`) — The **Y** dimension offset.

### UDim2.new

Returns a new [`Datatype.UDim2`](UDim2.md) from the given [`Datatype.UDim`](UDim.md) objects
representing the **X** and **Y** dimensions, respectively.

Constructs a [`Datatype.UDim2`](UDim2.md) by composing two [`Datatype.UDim`](UDim.md) values
directly. The first argument becomes the horizontal dimension (accessible
via `.X` or `.Width`) and the second becomes the vertical dimension
(accessible via `.Y` or `.Height`).

- **Code samples:** datatype-UDim2-new-UDims

**Parameters**

- `x` (`UDim`) — The [`Datatype.UDim`](UDim.md) for the horizontal (**X**) axis.
- `y` (`UDim`) — The [`Datatype.UDim`](UDim.md) for the vertical (**Y**) axis.

### UDim2.fromScale

Returns a new [`Datatype.UDim2`](UDim2.md) with the given scale components and no
offsets.

Returns a new [`Datatype.UDim2`](UDim2.md) with the given scalar coordinates and no
offsets. Equivalent to `UDim2.new(xScale, 0, yScale, 0)`.

- **Code samples:** datatype-UDim2-fromScale

**Parameters**

- `xScale` (`number`, default `0`) — The relative scale for the horizontal (**X**) axis.
- `yScale` (`number`, default `0`) — The relative scale for the vertical (**Y**) axis.

### UDim2.fromOffset

Returns a new [`Datatype.UDim2`](UDim2.md) with the given offset components and no
scaling.

Returns a new [`Datatype.UDim2`](UDim2.md) with the given offset coordinates and no
scaling. Equivalent to `UDim2.new(0, xOffset, 0, yOffset)`.

- **Code samples:** datatype-UDim2-fromOffset

**Parameters**

- `xOffset` (`number`, default `0`) — The absolute logical pixel offset for the horizontal (**X**) axis.
- `yOffset` (`number`, default `0`) — The absolute logical pixel offset for the vertical (**Y**) axis.

## Properties

### UDim2.X

The **X** dimension scale and offset of the [`Datatype.UDim2`](UDim2.md).

The [`Datatype.UDim`](UDim.md) component for the horizontal axis. The returned
[`Datatype.UDim`](UDim.md) has a `.Scale` (relative fraction) and `.Offset` (absolute
logical pixels). This property is equivalent to [`Datatype.UDim2.Width`](UDim2.md).

- **Type:** `UDim`
- **Code samples:** datatype-UDim2-X

### UDim2.Y

The **Y** dimension scale and offset of the [`Datatype.UDim2`](UDim2.md).

The [`Datatype.UDim`](UDim.md) component for the vertical axis. The returned
[`Datatype.UDim`](UDim.md) has a `.Scale` (relative fraction) and `.Offset` (absolute
logical pixels). This property is equivalent to [`Datatype.UDim2.Height`](UDim2.md).

- **Type:** `UDim`
- **Code samples:** datatype-UDim2-Y

### UDim2.Width

The **X** dimension scale and offset of the [`Datatype.UDim2`](UDim2.md).

A synonym for [`Datatype.UDim2.X`](UDim2.md). Returns the [`Datatype.UDim`](UDim.md) component
for the horizontal axis, containing both `.Scale` and `.Offset`.

- **Type:** `UDim`
- **Code samples:** datatype-UDim2-Width

### UDim2.Height

The **Y** dimension scale and offset of the [`Datatype.UDim2`](UDim2.md).

A synonym for [`Datatype.UDim2.Y`](UDim2.md). Returns the [`Datatype.UDim`](UDim.md) component
for the vertical axis, containing both `.Scale` and `.Offset`.

- **Type:** `UDim`
- **Code samples:** datatype-UDim2-Height

## Methods

### UDim2:Lerp

Returns a [`Datatype.UDim2`](UDim2.md) interpolated linearly between the value and the
given goal.

Returns a [`Datatype.UDim2`](UDim2.md) interpolated linearly between this
[`Datatype.UDim2`](UDim2.md) and the given `goal`. The `alpha` value should be a
number between `0` and `1`.

- **Code samples:** datatype-UDim2-Lerp

**Parameters**

- `goal` (`UDim2`) — The target [`Datatype.UDim2`](UDim2.md) to interpolate toward.
- `alpha` (`number`) — A value between `0` (returns this UDim2) and `1` (returns `goal`) controlling the interpolation.

**Returns**

- `UDim2` — A [`Datatype.UDim2`](UDim2.md) where each axis is independently interpolated between this value and `goal` by the fraction `alpha`.

### UDim2:lerp

Returns a [`Datatype.UDim2`](UDim2.md) interpolated linearly between the value and the
given goal.

Returns a [`Datatype.UDim2`](UDim2.md) interpolated linearly between the value and the
given goal.

- **Deprecated:** This method is functionally equivalent to [`Datatype.UDim2:Lerp()`](UDim2.md).

**Parameters**

- `goal` (`UDim2`) — The target [`Datatype.UDim2`](UDim2.md) to interpolate toward.
- `alpha` (`number`) — A value between `0` (returns this UDim2) and `1` (returns `goal`) controlling the interpolation.

**Returns**

- `UDim2` — A [`Datatype.UDim2`](UDim2.md) where each axis is independently interpolated between this value and `goal` by the fraction `alpha`.

## Math operations

### +

Produces a [`Datatype.UDim2`](UDim2.md) with components that are the sum of the
respective components of the two [`Datatype.UDim2`](UDim2.md) objects.

Adds both the scale and offset of each axis independently: the result's X
scale is the sum of both X scales, the result's X offset is the sum of
both X offsets, and likewise for Y.

- **Code samples:** datatype-UDim2-Add
- **operation:** +
- **type_a:** UDim2
- **type_b:** UDim2
- **return_type:** UDim2

### -

Produces a [`Datatype.UDim2`](UDim2.md) with components that are the difference of the
respective components of the two [`Datatype.UDim2`](UDim2.md) objects.

Subtracts both the scale and offset of each axis independently: the
result's X scale is the first X scale minus the second, the result's X
offset is the first X offset minus the second, and likewise for Y.

- **Code samples:** datatype-UDim2-Subtract
- **operation:** -
- **type_a:** UDim2
- **type_b:** UDim2
- **return_type:** UDim2
