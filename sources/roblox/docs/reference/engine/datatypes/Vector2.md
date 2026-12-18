---
title: "Vector2"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Vector2.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Vector2.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Vector2
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8ce95f613b903ac22a725408f91d26a504d52c0edaf647d312e69cbdafede9d3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Vector2

Represents a 2D value with direction and magnitude.

- **Kind:** datatype
- **constants:** `[{"name":"Vector2.zero","type":"Vector2","summary":"A [`Datatype.Vector2`](Vector2.md) with a magnitude of zero.\n","description":"A [`Datatype.Vector2`](Vector2.md) with a magnitude of zero.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector2`](Vector2.md) global as opposed to an individual [`Datatype.Vector2`](Vector2.md)\nobject.\n","code_samples":["datatype-Vector2-zero"],"tags":[],"deprecation_message":""},{"name":"Vector2.one","type":"Vector2","summary":"A [`Datatype.Vector2`](Vector2.md) with a value of 1 on every axis.\n","description":"A [`Datatype.Vector2`](Vector2.md) with a value of 1 on every axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector2`](Vector2.md) global as opposed to an individual [`Datatype.Vector2`](Vector2.md)\nobject.\n","code_samples":["datatype-Vector2-one"],"tags":[],"deprecation_message":""},{"name":"Vector2.xAxis","type":"Vector2","summary":"A [`Datatype.Vector2`](Vector2.md) with a value of 1 on the X axis.\n","description":"A [`Datatype.Vector2`](Vector2.md) with a value of 1 on the X axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector2`](Vector2.md) global as opposed to an individual [`Datatype.Vector2`](Vector2.md)\nobject.\n","code_samples":["datatype-Vector2-xAxis"],"tags":[],"deprecation_message":""},{"name":"Vector2.yAxis","type":"Vector2","summary":"A [`Datatype.Vector2`](Vector2.md) with a value of 1 on the Y axis.\n","description":"A [`Datatype.Vector2`](Vector2.md) with a value of 1 on the Y axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector2`](Vector2.md) global as opposed to an individual [`Datatype.Vector2`](Vector2.md)\nobject.\n","code_samples":["datatype-Vector2-yAxis"],"tags":[],"deprecation_message":""}]`

## Description

The [`Datatype.Vector2`](Vector2.md) data type represents a 2D value with direction and
magnitude. Some applications include GUI elements and 2D mouse positions.

###### Math Operations

The following math operations are valid for the [`Datatype.Vector2`](Vector2.md) data type:

<table>
  <thead>
    <tr>
      <td>Operation</td>
      <td>Description</td>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Datatype.Vector2</code>&nbsp;<code>+</code>&nbsp;<code>Datatype.Vector2</code></td>
      <td>Produces a <code>Datatype.Vector2</code> with each component of the second added to the corresponding component of the first.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector2</code>&nbsp;<code>-</code>&nbsp;<code>Datatype.Vector2</code></td>
      <td>Produces a <code>Datatype.Vector2</code> with each component of the second subtracted from the corresponding component of the first.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector2</code>&nbsp;<code>*</code>&nbsp;<code>Datatype.Vector2</code></td>
      <td>Produces a <code>Datatype.Vector2</code> with each component of the second multiplied by the corresponding component of the first.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector2</code>&nbsp;<code>/</code>&nbsp;<code>Datatype.Vector2</code></td>
      <td>Produces a <code>Datatype.Vector2</code> with each component of the first divided by the corresponding component of the second.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector2</code>&nbsp;<code>*</code>&nbsp;<code>number</code></td>
      <td>Produces a <code>Datatype.Vector2</code> with each component multiplied by the number.</td>
    </tr>
    <tr>
      <td><code>Datatype.Vector2</code>&nbsp;<code>/</code>&nbsp;<code>number</code></td>
      <td>Produces a <code>Datatype.Vector2</code> with each component divided by the number.</td>
    </tr>
  </tbody>
</table>

## Constructors

### Vector2.new

Returns a [`Datatype.Vector2`](Vector2.md) from the given x and y components.

Returns a [`Datatype.Vector2`](Vector2.md) from the given `x` and `y` components.

- **Code samples:** datatype-Vector2-new

**Parameters**

- `x` (`number`, default `0`) — The `x`-coordinate of the new vector.
- `y` (`number`, default `0`) — The `y`-coordinate of the new vector.

## Properties

### Vector2.X

The x-coordinate of the [`Datatype.Vector2`](Vector2.md).

The x-coordinate of the [`Datatype.Vector2`](Vector2.md), corresponding to the first
argument passed to [`Datatype.Vector2.new()`](Vector2.md). This property is read-only.

- **Type:** `number`
- **Code samples:** datatype-Vector2-X

### Vector2.Y

The y-coordinate of the [`Datatype.Vector2`](Vector2.md).

The y-coordinate of the [`Datatype.Vector2`](Vector2.md), corresponding to the second
argument passed to [`Datatype.Vector2.new()`](Vector2.md). This property is read-only.

- **Type:** `number`
- **Code samples:** datatype-Vector2-Y

### Vector2.Magnitude

The length of the [`Datatype.Vector2`](Vector2.md).

The length (magnitude) of the [`Datatype.Vector2`](Vector2.md), computed as
`math.sqrt(X^2 + Y^2)`. This property is read-only.

- **Type:** `number`
- **Code samples:** datatype-Vector2-Magnitude

### Vector2.Unit

A normalized copy of the [`Datatype.Vector2`](Vector2.md).

A normalized copy of the [`Datatype.Vector2`](Vector2.md) — one that has the same
direction as the original but a magnitude of 1. If the vector has zero
magnitude the result is undefined (contains `nan` values). This property
is read-only.

- **Type:** `Vector2`
- **Code samples:** datatype-Vector2-Unit

### Vector2.x

The x-coordinate of the [`Datatype.Vector2`](Vector2.md).

The x-coordinate of the [`Datatype.Vector2`](Vector2.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector2.X`](Vector2.md).

### Vector2.y

The y-coordinate of the [`Datatype.Vector2`](Vector2.md).

The y-coordinate of the [`Datatype.Vector2`](Vector2.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector2.Y`](Vector2.md).

### Vector2.magnitude

The length of the [`Datatype.Vector2`](Vector2.md).

The length of the [`Datatype.Vector2`](Vector2.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector2.Magnitude`](Vector2.md).

### Vector2.unit

A normalized copy of the [`Datatype.Vector2`](Vector2.md).

A normalized copy of the [`Datatype.Vector2`](Vector2.md). This property is read-only.

- **Type:** `Vector2`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector2.Unit`](Vector2.md).

## Methods

### Vector2:Cross

Returns the cross product of the two vectors.

Returns the 2D cross product of this vector with `other`, computed as
`self.X * other.Y - self.Y * other.X`. Unlike [`Datatype.Vector3:Cross()`](Vector3.md)
which returns a vector, the 2D cross product returns a scalar representing
the signed magnitude of the perpendicular (Z) component. The result is
positive when `other` is counter-clockwise from `self`, negative when
clockwise, and zero when the vectors are parallel.

- **Code samples:** datatype-Vector2-Cross

**Parameters**

- `other` (`Vector2`) — The vector to compute the cross product against.

**Returns**

- `number` — The signed scalar magnitude of the perpendicular component, computed as `self.X * other.Y - self.Y * other.X`.

### Vector2:Abs

Returns a new vector from the absolute values of the original's
components.

Returns a new vector from the absolute values of the original's
components. For example, a vector of `(-2, 4)` returns a vector of
`(2, 4)`.

- **Code samples:** datatype-Vector2-Abs

**Returns**

- `Vector2` — A new vector whose components are the absolute values of the original's components.

### Vector2:Ceil

Returns a new vector from the ceiling of the original's components.

Returns a new vector from the ceiling of the original's components. For
example, a vector of `(-2.6, 5.1)` returns a vector of `(-2, 6)`.

- **Code samples:** datatype-Vector2-Ceil

**Returns**

- `Vector2` — A new vector whose components are the ceiling (rounded up) of the original's components.

### Vector2:Floor

Returns a new vector from the floor of the original's components.

Returns a new vector from the floor of the original's components. For
example, a vector of `(-2.6, 5.1)` returns a vector of `(-3, 5)`.

- **Code samples:** datatype-Vector2-Floor

**Returns**

- `Vector2` — A new vector whose components are the floor (rounded down) of the original's components.

### Vector2:Sign

Returns a new vector from the sign (-1, 0, or 1) of the original's
components.

Returns a new vector from the sign (-1, 0, or 1) of the original's
components. For example, a vector of `(-2.6, 5.1)` returns a vector of
`(-1, 1)`.

- **Code samples:** datatype-Vector2-Sign

**Returns**

- `Vector2` — A new vector whose components are the sign (-1, 0, or 1) of the original's components.

### Vector2:Angle

Returns the angle in radians between the two vectors.

Returns the angle in radians between the two vectors. Specify `true` for
the optional `isSigned` boolean if you want a signed angle. By default,
the method returns the absolute value. Signed angles are a negative when
going clockwise. Values are in the range `[0, pi]` for absolute angles and
`[-pi, pi]` for signed angles.

- **Code samples:** datatype-Vector2-Angle

**Parameters**

- `other` (`Vector2`) — The vector to measure the angle to.
- `isSigned` (`boolean`, default `false`) — Whether to return a signed angle (negative when clockwise) instead of the absolute value.

**Returns**

- `number` — The angle in radians between the two vectors, in the range [0, pi] for unsigned or [-pi, pi] for signed.

### Vector2:Dot

Returns a scalar dot product of the two vectors.

Returns the scalar dot product of this vector and `v`, computed as
`self.X * v.X + self.Y * v.Y`. The result equals the product of the two
magnitudes multiplied by the cosine of the angle between them. A positive
value means the vectors point in roughly the same direction; zero means
they are perpendicular; negative means they point in roughly opposite
directions.

- **Code samples:** datatype-Vector2-Dot

**Parameters**

- `v` (`Vector2`) — The vector to compute the dot product with.

**Returns**

- `number` — The scalar dot product of the two vectors, equal to `self.X * v.X + self.Y * v.Y`.

### Vector2:Lerp

Returns a [`Datatype.Vector2`](Vector2.md) linearly interpolated between this
[`Datatype.Vector2`](Vector2.md) and the given goal by the given alpha.

Returns a [`Datatype.Vector2`](Vector2.md) linearly interpolated between this
[`Datatype.Vector2`](Vector2.md) and the given goal `v` by the fraction `alpha`, using
the formula `self + (v - self) * alpha`. An `alpha` of 0 returns `self`,
an `alpha` of 1 returns `v`, and values between 0 and 1 return a point in
between. Note that `alpha` is **not** clamped to `[0, 1]` — values outside
that range extrapolate beyond the two endpoints.

- **Code samples:** datatype-Vector2-Lerp

**Parameters**

- `v` (`Vector2`) — The goal vector to interpolate toward.
- `alpha` (`number`) — The interpolation fraction, where 0 returns this vector and 1 returns `v`.

**Returns**

- `Vector2` — A vector linearly interpolated between this vector and `v` by the fraction `alpha`.

### Vector2:Max

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

- **Code samples:** datatype-Vector2-Max

**Parameters**

- `others...` (`Tuple<Vector2>`) — One or more [`Datatype.Vector2`](Vector2.md) objects to compare against.

**Returns**

- `Vector2` — A vector whose each component is the highest value found among this vector and all provided vectors.

### Vector2:Min

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

- **Code samples:** datatype-Vector2-Min

**Parameters**

- `others...` (`Tuple<Vector2>`) — One or more [`Datatype.Vector2`](Vector2.md) objects to compare against.

**Returns**

- `Vector2` — A vector whose each component is the lowest value found among this vector and all provided vectors.

### Vector2:FuzzyEq

Returns `true` if the X and Y components of the other [`Datatype.Vector2`](Vector2.md)
are within epsilon units of each corresponding component of this
[`Datatype.Vector2`](Vector2.md).

Returns `true` if the X and Y components of the other [`Datatype.Vector2`](Vector2.md)
are within `epsilon` units of each corresponding component of this
[`Datatype.Vector2`](Vector2.md). The comparison is per-component: both
`math.abs(self.X - other.X)` and `math.abs(self.Y - other.Y)` must be less
than or equal to `epsilon`. The optional `epsilon` parameter defaults to
`1e-5` (0.00001) and must be a positive value no greater than `0.1`.

- **Code samples:** datatype-Vector2-FuzzyEq

**Parameters**

- `other` (`Vector2`) — The vector to compare against.
- `epsilon` (`number`, default `0.00001 (1e-5)`) — The maximum difference allowed for each component to still be considered equal.

**Returns**

- `bool` — `true` if every component of this vector is within `epsilon` of the corresponding component of `other`.

### Vector2:lerp

Returns a [`Datatype.Vector2`](Vector2.md) linearly interpolated between this
[`Datatype.Vector2`](Vector2.md) and the given goal by the given alpha.

Returns a [`Datatype.Vector2`](Vector2.md) linearly interpolated between this
[`Datatype.Vector2`](Vector2.md) and the given goal by the given alpha.

- **Deprecated:** This method is functionally equivalent to [`Datatype.Vector2:Lerp()`](Vector2.md).

**Parameters**

- `v` (`Vector2`) — The goal vector to interpolate toward.
- `alpha` (`number`) — The interpolation fraction, where 0 returns this vector and 1 returns `v`.

**Returns**

- `Vector2` — A vector linearly interpolated between this vector and `v` by the fraction `alpha`.

## Functions

### Vector2.max

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

- **Deprecated:** This function is functionally equivalent to [`Datatype.Vector2:Max()`](Vector2.md).

**Parameters**

- `...` (`Tuple<Vector2>`) — One or more [`Datatype.Vector2`](Vector2.md) objects to compare.

**Returns**

- `Vector2` — A vector whose each component is the highest value found among all provided vectors.

### Vector2.min

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

Returns a [`Datatype.Vector2`](Vector2.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector2`](Vector2.md) objects.

- **Deprecated:** This function is functionally equivalent to [`Datatype.Vector2:Min()`](Vector2.md).

**Parameters**

- `...` (`Tuple<Vector2>`) — One or more [`Datatype.Vector2`](Vector2.md) objects to compare.

**Returns**

- `Vector2` — A vector whose each component is the lowest value found among all provided vectors.

## Math operations

### +

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the second added to
the corresponding component of the first.

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the second added to
the corresponding component of the first.

- **Code samples:** datatype-Vector2-Add
- **operation:** +
- **type_a:** Vector2
- **type_b:** Vector2
- **return_type:** Vector2

### -

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the second subtracted
from the corresponding component of the first.

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the second subtracted
from the corresponding component of the first.

- **Code samples:** datatype-Vector2-Subtract
- **operation:** -
- **type_a:** Vector2
- **type_b:** Vector2
- **return_type:** Vector2

### *

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the second multiplied
by the corresponding component of the first.

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the second multiplied
by the corresponding component of the first (component-wise
multiplication, not a dot or cross product).

- **Code samples:** datatype-Vector2-Multiply
- **operation:** *
- **type_a:** Vector2
- **type_b:** Vector2
- **return_type:** Vector2

### /

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the first divided by
the corresponding component of the second.

Produces a [`Datatype.Vector2`](Vector2.md) with each component of the first divided by
the corresponding component of the second (component-wise division).

- **Code samples:** datatype-Vector2-Divide
- **operation:** /
- **type_a:** Vector2
- **type_b:** Vector2
- **return_type:** Vector2

### *

Produces a [`Datatype.Vector2`](Vector2.md) with each component multiplied by the
number.

Produces a [`Datatype.Vector2`](Vector2.md) with each component multiplied by the number
(scalar multiplication).

- **Code samples:** datatype-Vector2-MultiplyNumber
- **operation:** *
- **type_a:** Vector2
- **type_b:** number
- **return_type:** Vector2

### /

Produces a [`Datatype.Vector2`](Vector2.md) with each component divided by the number.

Produces a [`Datatype.Vector2`](Vector2.md) with each component divided by the number
(scalar division).

- **Code samples:** datatype-Vector2-DivideNumber
- **operation:** /
- **type_a:** Vector2
- **type_b:** number
- **return_type:** Vector2
