---
title: "vector"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/vector.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/vector.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/vector
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e9ec48b29fbc6f45c25c33f3b80fa34984041b5e7d3a7855a86f8d7fe88846d7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# vector

A library of vector functions.

- **Kind:** library

## Description

This library implements functionality for the vector type in addition to the
built-in primitive operator support. It uses vectors with three components
(`x`, `y`, and `z`).

Individual vector components can be accessed using the fields `x` or `X`, `y`
or `Y`, `z` or `Z`. Since vector values are immutable, writing to individual
components is not supported.

## Properties

### vector.zero

Constant vector with all components set to `0`.

A pre-allocated constant equivalent to `vector.create(0, 0, 0)`. Useful as
a default value or additive identity in vector arithmetic without
allocating a new vector each time.

- **Type:** `vector`
- **Code samples:** vector-zero

### vector.one

Constant vector with all components set to `1`.

A pre-allocated constant equivalent to `vector.create(1, 1, 1)`. Useful as
a multiplicative identity or scale factor in vector arithmetic without
allocating a new vector each time.

- **Type:** `vector`
- **Code samples:** vector-one

## Functions

### vector.create

Creates a new vector with the given component values.

Creates a new vector with the given component values. The `z` parameter
defaults to `0` when omitted, so `vector.create(1, 2)` is equivalent to
`vector.create(1, 2, 0)`.

- **Code samples:** vector-create

**Parameters**

- `x` (`number`) — The x component of the new vector.
- `y` (`number`) — The y component of the new vector.
- `z` (`number`) — The z component of the new vector. Defaults to `0` when omitted.

**Returns**

- `vector` — A new vector with the specified x, y, and z component values.

### vector.magnitude

Calculates the magnitude of a given vector.

Returns the magnitude (Euclidean length) of the vector, computed as
`math.sqrt(vec.x^2 + vec.y^2 + vec.z^2)`.

- **Code samples:** vector-magnitude

**Parameters**

- `vec` (`vector`) — The vector whose magnitude is computed.

**Returns**

- `number` — The Euclidean length of the vector.

### vector.normalize

Computes the normalized version (unit vector) of a given vector.

Returns a unit vector (magnitude of 1) pointing in the same direction as
the input. Computed as `vec / vector.magnitude(vec)`. If the input vector
has zero magnitude, the result contains `nan` components.

- **Code samples:** vector-normalize

**Parameters**

- `vec` (`vector`) — The vector to normalize.

**Returns**

- `vector` — A unit vector pointing in the same direction as the input.

### vector.cross

Computes the cross product of two vectors.

Returns the cross product of two vectors, which is a vector perpendicular
to both inputs whose magnitude equals the area of the parallelogram they
span. The result is computed as
`vector.create(vec1.y*vec2.z - vec1.z*vec2.y, vec1.z*vec2.x - vec1.x*vec2.z, vec1.x*vec2.y - vec1.y*vec2.x)`.

- **Code samples:** vector-cross

**Parameters**

- `vec1` (`vector`) — The first operand vector.
- `vec2` (`vector`) — The second operand vector.

**Returns**

- `vector` — A vector perpendicular to both inputs whose magnitude equals the area of the parallelogram they span.

### vector.dot

Computes the dot product of two vectors.

Returns the dot product (scalar product) of two vectors, computed as
`vec1.x*vec2.x + vec1.y*vec2.y + vec1.z*vec2.z`. The result is a single
number equal to the product of the magnitudes of the two vectors times the
cosine of the angle between them.

- **Code samples:** vector-dot

**Parameters**

- `vec1` (`vector`) — The first operand vector.
- `vec2` (`vector`) — The second operand vector.

**Returns**

- `number` — The scalar dot product of the two vectors.

### vector.angle

Computes the angle between two vectors in radians.

Computes the angle between two vectors in radians. The axis, if specified,
is used to determine the sign of the angle.

- **Code samples:** vector-angle

**Parameters**

- `vec1` (`vector`) — The first vector.
- `vec2` (`vector`) — The second vector.
- `axis` (`vector?`) — An optional reference axis used to determine the sign of the returned angle.

**Returns**

- `number` — The angle between the two vectors in radians, signed if an axis is provided.

### vector.floor

Applies [`Library.math.floor()`](math.md) to every component of the input vector.

Returns a new vector with each component rounded down to the nearest
integer, equivalent to
`vector.create(math.floor(vec.x), math.floor(vec.y), math.floor(vec.z))`.

- **Code samples:** vector-floor

**Parameters**

- `vec` (`vector`) — The vector whose components are rounded down.

**Returns**

- `vector` — A new vector with each component rounded down to the nearest integer.

### vector.ceil

Applies [`Library.math.ceil()`](math.md) to every component of the input vector.

Returns a new vector with each component rounded up to the nearest
integer, equivalent to
`vector.create(math.ceil(vec.x), math.ceil(vec.y), math.ceil(vec.z))`.

- **Code samples:** vector-ceil

**Parameters**

- `vec` (`vector`) — The vector whose components are rounded up.

**Returns**

- `vector` — A new vector with each component rounded up to the nearest integer.

### vector.abs

Applies [`Library.math.abs()`](math.md) to every component of the input vector.

Returns a new vector with each component replaced by its absolute value,
equivalent to
`vector.create(math.abs(vec.x), math.abs(vec.y), math.abs(vec.z))`.

- **Code samples:** vector-abs

**Parameters**

- `vec` (`vector`) — The vector whose components are made absolute.

**Returns**

- `vector` — A new vector with each component replaced by its absolute value.

### vector.sign

Applies [`Library.math.sign()`](math.md) to every component of the input vector.

Returns a new vector where each component is `1` if the corresponding
input component is positive, `-1` if negative, or `0` if zero. Equivalent
to `vector.create(math.sign(vec.x), math.sign(vec.y), math.sign(vec.z))`.
The behavior for negative zero and `nan` is consistent with `math.sign`.

- **Code samples:** vector-sign

**Parameters**

- `vec` (`vector`) — The vector whose component signs are extracted.

**Returns**

- `vector` — A new vector where each component is the sign of the corresponding input component.

### vector.clamp

Applies [`Library.math.clamp()`](math.md) to every component of the input vector.

Returns a new vector with each component clamped between the corresponding
components of `min` and `max`. Each component of `max` must be greater
than or equal to the corresponding component of `min`; otherwise, an error
is raised.

- **Code samples:** vector-clamp

**Parameters**

- `vec` (`vector`) — The vector whose components are clamped.
- `min` (`vector`) — The vector of per-component minimum bounds.
- `max` (`vector`) — The vector of per-component maximum bounds. Each component must be greater than or equal to the corresponding component of `min`.

**Returns**

- `vector` — A new vector with each component clamped between the corresponding components of `min` and `max`.

### vector.lerp

Returns a vector linearly interpolated between two vectors by a fractional
alpha.

Returns a vector linearly interpolated between two vectors (`vec1`,
`vec2`) by the fraction `alpha`. Note that `alpha` is **not** limited to
the range `[0, 1]`.

- **Code samples:** vector-lerp

**Parameters**

- `vec1` (`vector`) — The starting vector (returned when `alpha` is `0`).
- `vec2` (`vector`) — The ending vector (returned when `alpha` is `1`).
- `alpha` (`number`) — The interpolation fraction. Not clamped to `[0, 1]`.

**Returns**

- `vector` — A vector interpolated component-wise between `vec1` and `vec2`.

### vector.max

Applies [`Library.math.max()`](math.md) to the corresponding components of the input
vectors.

Returns a new vector where each component is the maximum of the
corresponding components across all input vectors. Accepts a variadic
number of vectors (at least one). Components are compared from left to
right, as [`Library.math.max()`](math.md) and [`Library.math.min()`](math.md) do. When a
component is `nan` in the first vector, the result is `nan`. When it is
`nan` only in a later vector, the valid number is used.

- **Code samples:** vector-max

**Parameters**

- `...` (`vector`) — One or more vectors to compare component-wise.

**Returns**

- `vector` — A new vector where each component is the maximum of the corresponding components across all inputs.

### vector.min

Applies [`Library.math.min()`](math.md) to the corresponding components of the input
vectors.

Returns a new vector where each component is the minimum of the
corresponding components across all input vectors. Accepts a variadic
number of vectors (at least one). Components are compared from left to
right, as [`Library.math.max()`](math.md) and [`Library.math.min()`](math.md) do. When a
component is `nan` in the first vector, the result is `nan`. When it is
`nan` only in a later vector, the valid number is used.

- **Code samples:** vector-min

**Parameters**

- `...` (`vector`) — One or more vectors to compare component-wise.

**Returns**

- `vector` — A new vector where each component is the minimum of the corresponding components across all inputs.
