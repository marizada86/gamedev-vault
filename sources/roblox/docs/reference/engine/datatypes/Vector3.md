---
title: "Vector3"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Vector3.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Vector3.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Vector3
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d30d50222aa8e2ce69985f606576afc8a4c90401e288443cbe34d488816d48c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Vector3

Represents a 3D value with a direction and magnitude.

- **Kind:** datatype
- **constants:** `[{"name":"Vector3.zero","type":"Vector3","summary":"A [`Datatype.Vector3`](Vector3.md) with a magnitude of `0`.\n","description":"A [`Datatype.Vector3`](Vector3.md) with a magnitude of `0`.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector3`](Vector3.md) global as opposed to an individual [`Datatype.Vector3`](Vector3.md)\nobject.\n","code_samples":["datatype-Vector3-zero"],"tags":[],"deprecation_message":""},{"name":"Vector3.one","type":"Vector3","summary":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on every axis.\n","description":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on every axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector3`](Vector3.md) global as opposed to an individual [`Datatype.Vector3`](Vector3.md)\nobject.\n","code_samples":["datatype-Vector3-one"],"tags":[],"deprecation_message":""},{"name":"Vector3.xAxis","type":"Vector3","summary":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on the **X** axis.\n","description":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on the **X** axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector3`](Vector3.md) global as opposed to an individual [`Datatype.Vector3`](Vector3.md)\nobject.\n","code_samples":["datatype-Vector3-xAxis"],"tags":[],"deprecation_message":""},{"name":"Vector3.yAxis","type":"Vector3","summary":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on the **Y** axis.\n","description":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on the **Y** axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector3`](Vector3.md) global as opposed to an individual [`Datatype.Vector3`](Vector3.md)\nobject.\n","code_samples":["datatype-Vector3-yAxis"],"tags":[],"deprecation_message":""},{"name":"Vector3.zAxis","type":"Vector3","summary":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on the **Z** axis.\n","description":"A [`Datatype.Vector3`](Vector3.md) with a value of `1` on the **Z** axis.\n\nThis API member is a **constant**, and must be accessed through the\n[`Datatype.Vector3`](Vector3.md) global as opposed to an individual [`Datatype.Vector3`](Vector3.md)\nobject.\n","code_samples":["datatype-Vector3-zAxis"],"tags":[],"deprecation_message":""}]`

## Description

The [`Datatype.Vector3`](Vector3.md) data type represents a vector in 3D space, typically
used as a point in 3D space or the dimensions of a rectangular prism.
[`Datatype.Vector3`](Vector3.md) supports basic component-based arithmetic operations (sum,
difference, product, and quotient) and these operations can be applied on the
left or right hand side to either another [`Datatype.Vector3`](Vector3.md) or a number. It
also features methods for common vector operations, such as
[`Cross()`](Vector3.md) and [`Dot()`](Vector3.md).

Alternatively to [`Datatype.Vector3`](Vector3.md), consider using the methods and properties
of the [`Library.vector`](../libraries/vector.md) library.

Some example usages of [`Datatype.Vector3`](Vector3.md) are the
[`Position`](../classes/BasePart.md), [`Rotation`](../classes/BasePart.md), and
[`Size`](../classes/BasePart.md) of parts.

[`Datatype.Vector3`](Vector3.md) is also commonly used when constructing more complex 3D
data types such as [`Datatype.CFrame`](CFrame.md). Many of these data types' methods will
use a [`Datatype.Vector3`](Vector3.md) within their parameters, such as
[`Datatype.CFrame:PointToObjectSpace()`](CFrame.md).

## Constructors

### Vector3.new

Returns a new [`Datatype.Vector3`](Vector3.md) from the given `x`, `y`, and `z`
components.

Returns a new [`Datatype.Vector3`](Vector3.md) using the given `x`, `y`, and `z`
components.

- **Code samples:** datatype-Vector3-new

**Parameters**

- `x` (`number`, default `0`) — The x-axis component of the vector.
- `y` (`number`, default `0`) — The y-axis component of the vector.
- `z` (`number`, default `0`) — The z-axis component of the vector.

### Vector3.FromNormalId

Returns a new [`Datatype.Vector3`](Vector3.md) in the given direction.

Returns a unit [`Datatype.Vector3`](Vector3.md) pointing in the direction of the given
[`Enum.NormalId`](../enums/NormalId.md). For example, [`Enum.NormalId.Top`](../enums/NormalId.md) returns `(0, 1, 0)` and
[`Enum.NormalId.Front`](../enums/NormalId.md) returns `(0, 0, -1)`.

- **Code samples:** datatype-Vector3-FromNormalId

**Parameters**

- `normal` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) specifying the face direction to convert into a unit vector.

### Vector3.FromAxis

Returns a new [`Datatype.Vector3`](Vector3.md) for the given axis.

Returns a unit [`Datatype.Vector3`](Vector3.md) for the given [`Enum.Axis`](../enums/Axis.md). The mapping
is [`Enum.Axis.X`](../enums/Axis.md) to `(1, 0, 0)`, [`Enum.Axis.Y`](../enums/Axis.md) to `(0, 1, 0)`, and
[`Enum.Axis.Z`](../enums/Axis.md) to `(0, 0, 1)`.

- **Code samples:** datatype-Vector3-FromAxis

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) specifying which coordinate axis to convert into a unit vector.

### Vector3.fromNormalId

Returns a new [`Datatype.Vector3`](Vector3.md) in the given direction.

Returns a unit [`Datatype.Vector3`](Vector3.md) pointing in the direction of the given
[`Enum.NormalId`](../enums/NormalId.md).

- **Deprecated:** This function is functionally equivalent to
[`Datatype.Vector3.FromNormalId()`](Vector3.md).

**Parameters**

- `normal` (`NormalId`) — The [`Enum.NormalId`](../enums/NormalId.md) specifying the face direction to convert into a unit vector.

### Vector3.fromAxis

Returns a new [`Datatype.Vector3`](Vector3.md) for the given axis.

Returns a unit [`Datatype.Vector3`](Vector3.md) for the given [`Enum.Axis`](../enums/Axis.md).

- **Deprecated:** This function is functionally equivalent to [`Datatype.Vector3.FromAxis()`](Vector3.md).

**Parameters**

- `axis` (`Axis`) — The [`Enum.Axis`](../enums/Axis.md) specifying which coordinate axis to convert into a unit vector.

## Properties

### Vector3.X

The **X** coordinate of the [`Datatype.Vector3`](Vector3.md).

The **X** coordinate of the [`Datatype.Vector3`](Vector3.md). In world space, this axis
corresponds to the left-right (east-west) direction.

- **Type:** `number`
- **Code samples:** datatype-Vector3-X

### Vector3.Y

The **Y** coordinate of the [`Datatype.Vector3`](Vector3.md).

The **Y** coordinate of the [`Datatype.Vector3`](Vector3.md). In world space, this axis
corresponds to the up-down (vertical) direction.

- **Type:** `number`
- **Code samples:** datatype-Vector3-Y

### Vector3.Z

The **Z** coordinate of the [`Datatype.Vector3`](Vector3.md).

The **Z** coordinate of the [`Datatype.Vector3`](Vector3.md). In world space, this axis
corresponds to the north-south (forward-back) direction.

- **Type:** `number`
- **Code samples:** datatype-Vector3-Z

### Vector3.Magnitude

The length of the [`Datatype.Vector3`](Vector3.md).

The length (magnitude) of the [`Datatype.Vector3`](Vector3.md), computed as
`math.sqrt(X^2 + Y^2 + Z^2)`. This is useful for comparing distances or
determining how far a point is from the origin.

- **Type:** `number`
- **Code samples:** datatype-Vector3-Magnitude

### Vector3.Unit

A normalized copy of the [`Datatype.Vector3`](Vector3.md) - one that has the same
direction as the original but a magnitude of `1`.

A normalized copy of the [`Datatype.Vector3`](Vector3.md) — one that has the same
direction as the original but a magnitude of `1`. This is useful when you
need only the direction of a vector without its length, for example to get
a movement direction regardless of speed.

If the vector has a magnitude of `0` (i.e. all components are zero), the
resulting `Unit` vector will have `NaN` components. Check
[`Magnitude`](Vector3.md) before using `Unit` when the vector
may be zero-length.

- **Type:** `Vector3`
- **Code samples:** datatype-Vector3-Unit

### Vector3.x

The **X** coordinate of the [`Datatype.Vector3`](Vector3.md).

The x-coordinate of the [`Datatype.Vector3`](Vector3.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3.X`](Vector3.md).

### Vector3.y

The **Y** coordinate of the [`Datatype.Vector3`](Vector3.md).

The y-coordinate of the [`Datatype.Vector3`](Vector3.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3.Y`](Vector3.md).

### Vector3.z

The **Z** coordinate of the [`Datatype.Vector3`](Vector3.md).

The z-coordinate of the [`Datatype.Vector3`](Vector3.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3.Z`](Vector3.md).

### Vector3.magnitude

The length of the [`Datatype.Vector3`](Vector3.md).

The length of the [`Datatype.Vector3`](Vector3.md). This property is read-only.

- **Type:** `number`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3.Magnitude`](Vector3.md).

### Vector3.unit

A normalized copy of the [`Datatype.Vector3`](Vector3.md) - one that has the same
direction as the original but a magnitude of `1`.

A normalized copy of the [`Datatype.Vector3`](Vector3.md). This property is read-only.

- **Type:** `Vector3`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Vector3.Unit`](Vector3.md).

## Methods

### Vector3:Abs

Returns a new vector from the absolute values of the original's
components.

Returns a new vector from the absolute values of the original's
components. For example, a vector of `(-2, 4, -6)` returns a vector of
`(2, 4, 6)`.

- **Code samples:** datatype-Vector3-Abs

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) whose components are the absolute values of the original's components.

### Vector3:Ceil

Returns a new vector from the ceiling of the original's components.

Returns a new vector from the ceiling of the original's components. For
example, a vector of `(-2.6, 5.1, 8.8)` returns a vector of `(-2, 6, 9)`.

- **Code samples:** datatype-Vector3-Ceil

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) whose components are the ceiling (rounded up) of the original's components.

### Vector3:Floor

Returns a new vector from the floor of the original's components.

Returns a new vector from the floor of the original's components. For
example, a vector of `(-2.6, 5.1, 8.8)` returns a vector of `(-3, 5, 8)`.

- **Code samples:** datatype-Vector3-Floor

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) whose components are the floor (rounded down) of the original's components.

### Vector3:Sign

Returns a new vector from the sign (-1, 0, or 1) of the original's
components.

Returns a new vector from the sign (-1, 0, or 1) of the original's
components. For example, a vector of `(-2.6, 5.1, 0)` returns a vector of
`(-1, 1, 0)`.

- **Code samples:** datatype-Vector3-Sign

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) whose components are the sign (-1, 0, or 1) of the original's components.

### Vector3:Cross

Returns the cross product of the two vectors.

Returns the cross product of this vector and `other`. The resulting vector
is perpendicular to both input vectors and has a magnitude equal to the
area of the parallelogram they span. The direction follows the right-hand
rule: if you curl the fingers of your right hand from `self` toward
`other`, your thumb points in the direction of the result.

The cross product is commonly used to find normals to surfaces, determine
the axis of rotation between two directions, and test whether two vectors
are parallel (cross product of parallel vectors is the zero vector).

- **Code samples:** datatype-Vector3-Cross

**Parameters**

- `other` (`Vector3`) — The other [`Datatype.Vector3`](Vector3.md) to compute the cross product with.

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) perpendicular to both input vectors with magnitude equal to the area of the parallelogram they span.

### Vector3:Angle

Returns the angle in radians between the two vectors. If you provide an
axis, it determines the sign of the angle.

Returns the angle in radians between this vector and `other`. The input
vectors do not need to be unit vectors. Without an `axis` argument, the
returned angle is always in the range `[0, math.pi]` (unsigned).

If you provide an `axis` [`Datatype.Vector3`](Vector3.md), the returned angle is signed:
positive when the rotation from `self` to `other` follows the right-hand
rule around `axis`, and negative otherwise. The signed result is in the
range `[-math.pi, math.pi]`. The `axis` is used only to determine the
sign; the plane of rotation is still defined by `self` and `other`.

- **Code samples:** datatype-Vector3-Angle

**Parameters**

- `other` (`Vector3`) — The [`Datatype.Vector3`](Vector3.md) to measure the angle to.
- `axis` (`Vector3`, default `nil`) — An optional [`Datatype.Vector3`](Vector3.md) used to determine the sign of the angle via the right-hand rule.

**Returns**

- `number` — The angle in radians between the two vectors; unsigned `[0, pi]` without an axis, or signed `[-pi, pi]` when an axis is provided.

### Vector3:Dot

Returns a scalar dot product of the two vectors.

Returns the scalar dot product of this vector and `other`, computed as
`self.X * other.X + self.Y * other.Y + self.Z * other.Z`.

The dot product is useful for determining the relationship between two
directions: it equals the product of their magnitudes multiplied by the
cosine of the angle between them. For unit vectors, a result of `1` means
they point in the same direction, `0` means they are perpendicular, and
`-1` means they point in opposite directions.

- **Code samples:** datatype-Vector3-Dot

**Parameters**

- `other` (`Vector3`) — The [`Datatype.Vector3`](Vector3.md) to compute the dot product with.

**Returns**

- `number` — The scalar dot product of the two vectors.

### Vector3:FuzzyEq

Returns `true` if the difference between the squared magnitude of the two
vectors is within `epsilon`. `epsilon` is scaled relative to the
magnitude, rather than an absolute epsilon.

Returns `true` if the two vectors are approximately equal within the
tolerance defined by `epsilon`. The comparison is performed per-component
using a hybrid epsilon that scales relative to the magnitude of each
component, making it suitable for both small and large values. The default
`epsilon` of `0.00001` (1e-5) works well for most cases.

- **Code samples:** datatype-Vector3-FuzzyEq

**Parameters**

- `other` (`Vector3`) — The [`Datatype.Vector3`](Vector3.md) to compare against.
- `epsilon` (`number`, default `0.00001 aka 1e-5`) — The tolerance threshold for the comparison, scaled relative to the component magnitudes.

**Returns**

- `bool` — `true` if the two vectors are approximately equal within the given tolerance, `false` otherwise.

### Vector3:Lerp

Returns a [`Datatype.Vector3`](Vector3.md) linearly interpolated between this
[`Datatype.Vector3`](Vector3.md) and the given goal by the given alpha.

Returns a [`Datatype.Vector3`](Vector3.md) linearly interpolated between this
[`Datatype.Vector3`](Vector3.md) and the given `goal` [`Datatype.Vector3`](Vector3.md) by the fraction
`alpha`. Note that `alpha` is **not** limited to the range `[0, 1]`.

- **Code samples:** datatype-Vector3-Lerp

**Parameters**

- `goal` (`Vector3`) — The target [`Datatype.Vector3`](Vector3.md) to interpolate toward.
- `alpha` (`number`) — The interpolation fraction, typically between 0 (returns self) and 1 (returns goal), but not clamped.

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) at the interpolated position between self and goal.

### Vector3:Max

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

- **Code samples:** datatype-Vector3-Max

**Parameters**

- `others...` (`Tuple<Vector3>`) — One or more [`Datatype.Vector3`](Vector3.md) objects to compare against.

**Returns**

- `Vector3` — A vector whose each component is the highest value found among this vector and all provided vectors.

### Vector3:Min

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

- **Code samples:** datatype-Vector3-Min

**Parameters**

- `others...` (`Tuple<Vector3>`) — One or more [`Datatype.Vector3`](Vector3.md) objects to compare against.

**Returns**

- `Vector3` — A vector whose each component is the lowest value found among this vector and all provided vectors.

### Vector3:lerp

Returns a [`Datatype.Vector3`](Vector3.md) linearly interpolated between this
[`Datatype.Vector3`](Vector3.md) and the given goal by the given alpha.

Returns a [`Datatype.Vector3`](Vector3.md) linearly interpolated between this
[`Datatype.Vector3`](Vector3.md) and the given goal by the given alpha.

- **Deprecated:** This method is functionally equivalent to [`Datatype.Vector3:Lerp()`](Vector3.md).

**Parameters**

- `goal` (`Vector3`) — The target [`Datatype.Vector3`](Vector3.md) to interpolate toward.
- `alpha` (`number`) — The interpolation fraction, typically between 0 (returns self) and 1 (returns goal), but not clamped.

**Returns**

- `Vector3` — A [`Datatype.Vector3`](Vector3.md) at the interpolated position between self and goal.

### Vector3:isClose

Returns `true` if the difference between the squared magnitude of the two
vectors is within `epsilon`. `epsilon` is scaled relative to the
magnitude, rather than an absolute epsilon.

Returns `true` if the two vectors are within `epsilon` of each other.

- **Deprecated:** This method is functionally equivalent to [`Datatype.Vector3:FuzzyEq()`](Vector3.md).

**Parameters**

- `other` (`Vector3`) — The [`Datatype.Vector3`](Vector3.md) to compare against.
- `epsilon` (`number`, default `0.00001 aka 1e-5`) — The tolerance threshold for the comparison, scaled relative to the component magnitudes.

**Returns**

- `bool` — `true` if the two vectors are approximately equal within the given tolerance, `false` otherwise.

## Functions

### Vector3.max

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the highest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

- **Deprecated:** This function is functionally equivalent to [`Datatype.Vector3:Max()`](Vector3.md).

**Parameters**

- `...` (`Tuple<Vector3>`) — One or more [`Datatype.Vector3`](Vector3.md) objects to compare.

**Returns**

- `Vector3` — A vector whose each component is the highest value found among all provided vectors.

### Vector3.min

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

Returns a [`Datatype.Vector3`](Vector3.md) with each component as the lowest among the
respective components of the provided [`Datatype.Vector3`](Vector3.md) objects.

- **Deprecated:** This function is functionally equivalent to [`Datatype.Vector3:Min()`](Vector3.md).

**Parameters**

- `...` (`Tuple<Vector3>`) — One or more [`Datatype.Vector3`](Vector3.md) objects to compare.

**Returns**

- `Vector3` — A vector whose each component is the lowest value found among all provided vectors.

## Math operations

### +

Produces a [`Datatype.Vector3`](Vector3.md) by adding each component of the first vector
to the corresponding component of the second.

Produces a [`Datatype.Vector3`](Vector3.md) by adding each component of the first vector
to the corresponding component of the second.

- **Code samples:** datatype-Vector3-Add
- **operation:** +
- **type_a:** Vector3
- **type_b:** Vector3
- **return_type:** Vector3

### -

Produces a [`Datatype.Vector3`](Vector3.md) by subtracting each component of the second
vector from the corresponding component of the first.

Produces a [`Datatype.Vector3`](Vector3.md) by subtracting each component of the second
vector from the corresponding component of the first.

- **Code samples:** datatype-Vector3-Subtract
- **operation:** -
- **type_a:** Vector3
- **type_b:** Vector3
- **return_type:** Vector3

### *

Produces a [`Datatype.Vector3`](Vector3.md) by multiplying each component of the first
vector by the corresponding component of the second.

Produces a [`Datatype.Vector3`](Vector3.md) by multiplying each component of the first
vector by the corresponding component of the second.

- **Code samples:** datatype-Vector3-Multiply
- **operation:** *
- **type_a:** Vector3
- **type_b:** Vector3
- **return_type:** Vector3

### /

Produces a [`Datatype.Vector3`](Vector3.md) by dividing each component of the first
vector by the corresponding component of the second.

Produces a [`Datatype.Vector3`](Vector3.md) by dividing each component of the first
vector by the corresponding component of the second.

- **Code samples:** datatype-Vector3-Divide
- **operation:** /
- **type_a:** Vector3
- **type_b:** Vector3
- **return_type:** Vector3

### //

Produces a [`Datatype.Vector3`](Vector3.md) by **floor dividing** each component of the
first vector by the corresponding component of the second.

Produces a [`Datatype.Vector3`](Vector3.md) by **floor dividing** each component of the
first vector by the corresponding component of the second.

- **Code samples:** datatype-Vector3-FloorDivide
- **operation:** //
- **type_a:** Vector3
- **type_b:** Vector3
- **return_type:** Vector3

### *

Produces a [`Datatype.Vector3`](Vector3.md) by multiplying each component of the
provided vector by the number.

Produces a [`Datatype.Vector3`](Vector3.md) by multiplying each component of the
provided vector by the number.

- **Code samples:** datatype-Vector3-MultiplyNumber
- **operation:** *
- **type_a:** Vector3
- **type_b:** number
- **return_type:** Vector3

### /

Produces a [`Datatype.Vector3`](Vector3.md) by dividing each component of the provided
vector by the number.

Produces a [`Datatype.Vector3`](Vector3.md) by dividing each component of the provided
vector by the number.

- **Code samples:** datatype-Vector3-DivideNumber
- **operation:** /
- **type_a:** Vector3
- **type_b:** number
- **return_type:** Vector3

### //

Produces a [`Datatype.Vector3`](Vector3.md) by **floor dividing** each component of the
provided vector by the number.

Produces a [`Datatype.Vector3`](Vector3.md) by **floor dividing** each component of the
provided vector by the number.

- **Code samples:** datatype-Vector3-FloorDivideNumber
- **operation:** //
- **type_a:** Vector3
- **type_b:** number
- **return_type:** Vector3
