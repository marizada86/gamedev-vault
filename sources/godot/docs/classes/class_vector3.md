---
title: "Vector3"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vector3.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vector3.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vector3.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5c73e5b927775b4f69d392e12f477957c675b60ffd58026615b6eb9e8ba6fb3c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Vector3

A 3D vector using floating-point coordinates.

## Description

A 3-element structure that can be used to represent 3D coordinates or any other triplet of numeric values.

It uses floating-point coordinates. By default, these floating-point values use 32-bit precision, unlike [float](class_float.md) which is always 64-bit. If double precision is needed, compile the engine with the option `precision=double`.

See [Vector3i](class_vector3i.md) for its integer counterpart.

**Note:** In a boolean context, a Vector3 will evaluate to `false` if it's equal to `Vector3(0, 0, 0)`. Otherwise, a Vector3 will always evaluate to `true`.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Vector math](../tutorials/math/vector_math.md)

- [Advanced vector math](../tutorials/math/vectors_advanced.md)

- [3Blue1Brown Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)

- [Matrix Transform Demo](https://store.godotengine.org/asset/godot-foundation/matrix-transform-demo/)

- [All 3D Demos](https://github.com/godotengine/godot-demo-projects/tree/master/3d)

## Properties

| [float](class_float.md) | [x](class_vector3.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [y](class_vector3.md) | `0.0` |
| [float](class_float.md) | [z](class_vector3.md) | `0.0` |

## Constructors

| [Vector3](class_vector3.md) | [Vector3](class_vector3.md)() |
| --- | --- |
| [Vector3](class_vector3.md) | [Vector3](class_vector3.md)(from\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [Vector3](class_vector3.md)(from\: [Vector3i](class_vector3i.md)) |
| [Vector3](class_vector3.md) | [Vector3](class_vector3.md)(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md)) |

## Methods

| [Vector3](class_vector3.md) | [abs](class_vector3.md)() \|const\| |
| --- | --- |
| [float](class_float.md) | [angle_to](class_vector3.md)(to\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [bezier_derivative](class_vector3.md)(control_1\: [Vector3](class_vector3.md), control_2\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), t\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [bezier_interpolate](class_vector3.md)(control_1\: [Vector3](class_vector3.md), control_2\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), t\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [bounce](class_vector3.md)(n\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [ceil](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [clamp](class_vector3.md)(min\: [Vector3](class_vector3.md), max\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [clampf](class_vector3.md)(min\: [float](class_float.md), max\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [cross](class_vector3.md)(with\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [cubic_interpolate](class_vector3.md)(b\: [Vector3](class_vector3.md), pre_a\: [Vector3](class_vector3.md), post_b\: [Vector3](class_vector3.md), weight\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [cubic_interpolate_in_time](class_vector3.md)(b\: [Vector3](class_vector3.md), pre_a\: [Vector3](class_vector3.md), post_b\: [Vector3](class_vector3.md), weight\: [float](class_float.md), b_t\: [float](class_float.md), pre_a_t\: [float](class_float.md), post_b_t\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [direction_to](class_vector3.md)(to\: [Vector3](class_vector3.md)) \|const\| |
| [float](class_float.md) | [distance_squared_to](class_vector3.md)(to\: [Vector3](class_vector3.md)) \|const\| |
| [float](class_float.md) | [distance_to](class_vector3.md)(to\: [Vector3](class_vector3.md)) \|const\| |
| [float](class_float.md) | [dot](class_vector3.md)(with\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [floor](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [inverse](class_vector3.md)() \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_vector3.md)(to\: [Vector3](class_vector3.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_vector3.md)() \|const\| |
| [bool](class_bool.md) | [is_normalized](class_vector3.md)() \|const\| |
| [bool](class_bool.md) | [is_zero_approx](class_vector3.md)() \|const\| |
| [float](class_float.md) | [length](class_vector3.md)() \|const\| |
| [float](class_float.md) | [length_squared](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [lerp](class_vector3.md)(to\: [Vector3](class_vector3.md), weight\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [limit_length](class_vector3.md)(length\: [float](class_float.md) = 1.0) \|const\| |
| [Vector3](class_vector3.md) | [max](class_vector3.md)(with\: [Vector3](class_vector3.md)) \|const\| |
| [int](class_int.md) | [max_axis_index](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [maxf](class_vector3.md)(with\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [min](class_vector3.md)(with\: [Vector3](class_vector3.md)) \|const\| |
| [int](class_int.md) | [min_axis_index](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [minf](class_vector3.md)(with\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [move_toward](class_vector3.md)(to\: [Vector3](class_vector3.md), delta\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [normalized](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [octahedron_decode](class_vector3.md)(uv\: [Vector2](class_vector2.md)) \|static\| |
| [Vector2](class_vector2.md) | [octahedron_encode](class_vector3.md)() \|const\| |
| [Basis](class_basis.md) | [outer](class_vector3.md)(with\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [posmod](class_vector3.md)(mod\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [posmodv](class_vector3.md)(modv\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [project](class_vector3.md)(b\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [reflect](class_vector3.md)(n\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [rotated](class_vector3.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [round](class_vector3.md)() \|const\| |
| [Vector3](class_vector3.md) | [sign](class_vector3.md)() \|const\| |
| [float](class_float.md) | [signed_angle_to](class_vector3.md)(to\: [Vector3](class_vector3.md), axis\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [slerp](class_vector3.md)(to\: [Vector3](class_vector3.md), weight\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [slide](class_vector3.md)(n\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [snapped](class_vector3.md)(step\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [snappedf](class_vector3.md)(step\: [float](class_float.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| --- | --- |
| [Vector3](class_vector3.md) | [operator *](class_vector3.md)(right\: [Basis](class_basis.md)) |
| [Vector3](class_vector3.md) | [operator *](class_vector3.md)(right\: [Quaternion](class_quaternion.md)) |
| [Vector3](class_vector3.md) | [operator *](class_vector3.md)(right\: [Transform3D](class_transform3d.md)) |
| [Vector3](class_vector3.md) | [operator *](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [operator *](class_vector3.md)(right\: [float](class_float.md)) |
| [Vector3](class_vector3.md) | [operator *](class_vector3.md)(right\: [int](class_int.md)) |
| [Vector3](class_vector3.md) | [operator +](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [operator -](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [operator /](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [operator /](class_vector3.md)(right\: [float](class_float.md)) |
| [Vector3](class_vector3.md) | [operator /](class_vector3.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector3](class_vector3.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector3](class_vector3.md)) |
| [bool](class_bool.md) | [operator ==](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [bool](class_bool.md) | [operator >](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [bool](class_bool.md) | [operator >=](class_vector3.md)(right\: [Vector3](class_vector3.md)) |
| [float](class_float.md) | [operator []](class_vector3.md)(index\: [int](class_int.md)) |
| [Vector3](class_vector3.md) | [operator unary+](class_vector3.md)() |
| [Vector3](class_vector3.md) | [operator unary-](class_vector3.md)() |

----

## Enumerations

enum **Axis**: [🔗](class_vector3.md)

[Axis](class_vector3.md) **AXIS_X** = `0`

Enumerated value for the X axis. Returned by [max_axis_index()](class_vector3.md) and [min_axis_index()](class_vector3.md).

[Axis](class_vector3.md) **AXIS_Y** = `1`

Enumerated value for the Y axis. Returned by [max_axis_index()](class_vector3.md) and [min_axis_index()](class_vector3.md).

[Axis](class_vector3.md) **AXIS_Z** = `2`

Enumerated value for the Z axis. Returned by [max_axis_index()](class_vector3.md) and [min_axis_index()](class_vector3.md).

----

## Constants

**ZERO** = `Vector3(0, 0, 0)` [🔗](class_vector3.md)

Zero vector, a vector with all components set to `0`.

**ONE** = `Vector3(1, 1, 1)` [🔗](class_vector3.md)

One vector, a vector with all components set to `1`.

**INF** = `Vector3(inf, inf, inf)` [🔗](class_vector3.md)

Infinity vector, a vector with all components set to [@GDScript.INF](class_@gdscript.md).

**LEFT** = `Vector3(-1, 0, 0)` [🔗](class_vector3.md)

Left unit vector. Represents the local direction of left, and the global direction of west.

**RIGHT** = `Vector3(1, 0, 0)` [🔗](class_vector3.md)

Right unit vector. Represents the local direction of right, and the global direction of east.

**UP** = `Vector3(0, 1, 0)` [🔗](class_vector3.md)

Up unit vector.

**DOWN** = `Vector3(0, -1, 0)` [🔗](class_vector3.md)

Down unit vector.

**FORWARD** = `Vector3(0, 0, -1)` [🔗](class_vector3.md)

Forward unit vector. Represents the local direction of forward, and the global direction of north. Keep in mind that the forward direction for lights, cameras, etc is different from 3D assets like characters, which face towards the camera by convention. Use [MODEL_FRONT](class_vector3.md) and similar constants when working in 3D asset space.

**BACK** = `Vector3(0, 0, 1)` [🔗](class_vector3.md)

Back unit vector. Represents the local direction of back, and the global direction of south.

**MODEL_LEFT** = `Vector3(1, 0, 0)` [🔗](class_vector3.md)

Unit vector pointing towards the left side of imported 3D assets.

**MODEL_RIGHT** = `Vector3(-1, 0, 0)` [🔗](class_vector3.md)

Unit vector pointing towards the right side of imported 3D assets.

**MODEL_TOP** = `Vector3(0, 1, 0)` [🔗](class_vector3.md)

Unit vector pointing towards the top side (up) of imported 3D assets.

**MODEL_BOTTOM** = `Vector3(0, -1, 0)` [🔗](class_vector3.md)

Unit vector pointing towards the bottom side (down) of imported 3D assets.

**MODEL_FRONT** = `Vector3(0, 0, 1)` [🔗](class_vector3.md)

Unit vector pointing towards the front side (facing forward) of imported 3D assets.

**MODEL_REAR** = `Vector3(0, 0, -1)` [🔗](class_vector3.md)

Unit vector pointing towards the rear side (back) of imported 3D assets.

----

## Property Descriptions

[float](class_float.md) **x** = `0.0` [🔗](class_vector3.md)

The vector's X component. Also accessible by using the index position `[0]`.

----

[float](class_float.md) **y** = `0.0` [🔗](class_vector3.md)

The vector's Y component. Also accessible by using the index position `[1]`.

----

[float](class_float.md) **z** = `0.0` [🔗](class_vector3.md)

The vector's Z component. Also accessible by using the index position `[2]`.

----

## Constructor Descriptions

[Vector3](class_vector3.md) **Vector3**() [🔗](class_vector3.md)

Constructs a default-initialized **Vector3** with all components set to `0`.

----

[Vector3](class_vector3.md) **Vector3**(from\: [Vector3](class_vector3.md))

Constructs a **Vector3** as a copy of the given **Vector3**.

----

[Vector3](class_vector3.md) **Vector3**(from\: [Vector3i](class_vector3i.md))

Constructs a new **Vector3** from [Vector3i](class_vector3i.md).

----

[Vector3](class_vector3.md) **Vector3**(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md))

Returns a **Vector3** with the given components.

----

## Method Descriptions

[Vector3](class_vector3.md) **abs**() |const| [🔗](class_vector3.md)

Returns a new vector with all components in absolute values (i.e. positive).

----

[float](class_float.md) **angle_to**(to\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the unsigned minimum angle to the given vector, in radians.

----

[Vector3](class_vector3.md) **bezier_derivative**(control_1\: [Vector3](class_vector3.md), control_2\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), t\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the derivative at the given `t` on the [Bézier curve](https://en.wikipedia.org/wiki/B%C3%A9zier_curve) defined by this vector and the given `control_1`, `control_2`, and `end` points.

----

[Vector3](class_vector3.md) **bezier_interpolate**(control_1\: [Vector3](class_vector3.md), control_2\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), t\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the point at the given `t` on the [Bézier curve](https://en.wikipedia.org/wiki/B%C3%A9zier_curve) defined by this vector and the given `control_1`, `control_2`, and `end` points.

----

[Vector3](class_vector3.md) **bounce**(n\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the vector "bounced off" from a plane defined by the given normal `n`.

**Note:** [bounce()](class_vector3.md) performs the operation that most engines and frameworks call `reflect()`.

----

[Vector3](class_vector3.md) **ceil**() |const| [🔗](class_vector3.md)

Returns a new vector with all components rounded up (towards positive infinity).

----

[Vector3](class_vector3.md) **clamp**(min\: [Vector3](class_vector3.md), max\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns a new vector with all components clamped between the components of `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector3](class_vector3.md) **clampf**(min\: [float](class_float.md), max\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns a new vector with all components clamped between `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector3](class_vector3.md) **cross**(with\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the cross product of this vector and `with`.

This returns a vector perpendicular to both this and `with`, which would be the normal vector of the plane defined by the two vectors. As there are two such vectors, in opposite directions, this method returns the vector defined by a right-handed coordinate system. If the two vectors are parallel this returns an empty vector, making it useful for testing if two vectors are parallel.

----

[Vector3](class_vector3.md) **cubic_interpolate**(b\: [Vector3](class_vector3.md), pre_a\: [Vector3](class_vector3.md), post_b\: [Vector3](class_vector3.md), weight\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Performs a cubic interpolation between this vector and `b` using `pre_a` and `post_b` as handles, and returns the result at position `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.

----

[Vector3](class_vector3.md) **cubic_interpolate_in_time**(b\: [Vector3](class_vector3.md), pre_a\: [Vector3](class_vector3.md), post_b\: [Vector3](class_vector3.md), weight\: [float](class_float.md), b_t\: [float](class_float.md), pre_a_t\: [float](class_float.md), post_b_t\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Performs a cubic interpolation between this vector and `b` using `pre_a` and `post_b` as handles, and returns the result at position `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.

It can perform smoother interpolation than [cubic_interpolate()](class_vector3.md) by the time values.

----

[Vector3](class_vector3.md) **direction_to**(to\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the normalized vector pointing from this vector to `to`.

`a.direction_to(b)` is equivalent to `(b - a).normalized()`. See also [normalized()](class_vector3.md).

----

[float](class_float.md) **distance_squared_to**(to\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the squared [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

This method runs faster than [distance_to()](class_vector3.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[float](class_float.md) **distance_to**(to\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

----

[float](class_float.md) **dot**(with\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the dot product of this vector and `with`. This can be used to compare the angle between two vectors. For example, this can be used to determine whether an enemy is facing the player.

The dot product will be `0` for a right angle (90 degrees), greater than 0 for angles narrower than 90 degrees and lower than 0 for angles wider than 90 degrees.

When using unit (normalized) vectors, the result will always be between `-1.0` (180 degree angle) when the vectors are facing opposite directions, and `1.0` (0 degree angle) when the vectors are aligned.

**Note:** `a.dot(b)` is equivalent to `b.dot(a)`.

----

[Vector3](class_vector3.md) **floor**() |const| [🔗](class_vector3.md)

Returns a new vector with all components rounded down (towards negative infinity).

----

[Vector3](class_vector3.md) **inverse**() |const| [🔗](class_vector3.md)

Returns the inverse of the vector. This is the same as `Vector3(1.0 / v.x, 1.0 / v.y, 1.0 / v.z)`.

----

[bool](class_bool.md) **is_equal_approx**(to\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns `true` if this vector and `to` are approximately equal, by running [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_vector3.md)

Returns `true` if this vector is finite, by calling [@GlobalScope.is_finite()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_normalized**() |const| [🔗](class_vector3.md)

Returns `true` if the vector is normalized, i.e. its length is approximately equal to 1.

----

[bool](class_bool.md) **is_zero_approx**() |const| [🔗](class_vector3.md)

Returns `true` if this vector's values are approximately zero, by running [@GlobalScope.is_zero_approx()](class_@globalscope.md) on each component.

This method is faster than using [is_equal_approx()](class_vector3.md) with one value as a zero vector.

----

[float](class_float.md) **length**() |const| [🔗](class_vector3.md)

Returns the length (magnitude) of this vector.

----

[float](class_float.md) **length_squared**() |const| [🔗](class_vector3.md)

Returns the squared length (squared magnitude) of this vector.

This method runs faster than [length()](class_vector3.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[Vector3](class_vector3.md) **lerp**(to\: [Vector3](class_vector3.md), weight\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the result of the linear interpolation between this vector and `to` by amount `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.

----

[Vector3](class_vector3.md) **limit_length**(length\: [float](class_float.md) = 1.0) |const| [🔗](class_vector3.md)

Returns the vector with a maximum length by limiting its length to `length`. If the vector is non-finite, the result is undefined.

----

[Vector3](class_vector3.md) **max**(with\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector3(maxf(x, with.x), maxf(y, with.y), maxf(z, with.z))`.

----

[int](class_int.md) **max_axis_index**() |const| [🔗](class_vector3.md)

Returns the axis of the vector's highest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_X](class_vector3.md).

----

[Vector3](class_vector3.md) **maxf**(with\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector3(maxf(x, with), maxf(y, with), maxf(z, with))`.

----

[Vector3](class_vector3.md) **min**(with\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector3(minf(x, with.x), minf(y, with.y), minf(z, with.z))`.

----

[int](class_int.md) **min_axis_index**() |const| [🔗](class_vector3.md)

Returns the axis of the vector's lowest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_Z](class_vector3.md).

----

[Vector3](class_vector3.md) **minf**(with\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector3(minf(x, with), minf(y, with), minf(z, with))`.

----

[Vector3](class_vector3.md) **move_toward**(to\: [Vector3](class_vector3.md), delta\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns a new vector moved toward `to` by the fixed `delta` amount. Will not go past the final value.

----

[Vector3](class_vector3.md) **normalized**() |const| [🔗](class_vector3.md)

Returns the result of scaling the vector to unit length. Equivalent to `v / v.length()`. Returns `(0, 0, 0)` if `v.length() == 0`. See also [is_normalized()](class_vector3.md).

**Note:** This function may return incorrect values if the input vector length is near zero.

----

[Vector3](class_vector3.md) **octahedron_decode**(uv\: [Vector2](class_vector2.md)) |static| [🔗](class_vector3.md)

Returns the **Vector3** from an octahedral-compressed form created using [octahedron_encode()](class_vector3.md) (stored as a [Vector2](class_vector2.md)).

----

[Vector2](class_vector2.md) **octahedron_encode**() |const| [🔗](class_vector3.md)

Returns the octahedral-encoded (oct32) form of this **Vector3** as a [Vector2](class_vector2.md). Since a [Vector2](class_vector2.md) occupies 1/3 less memory compared to **Vector3**, this form of compression can be used to pass greater amounts of [normalized()](class_vector3.md) **Vector3**s without increasing storage or memory requirements. See also [octahedron_decode()](class_vector3.md).

**Note:** [octahedron_encode()](class_vector3.md) can only be used for [normalized()](class_vector3.md) vectors. [octahedron_encode()](class_vector3.md) does *not* check whether this **Vector3** is normalized, and will return a value that does not decompress to the original value if the **Vector3** is not normalized.

**Note:** Octahedral compression is *lossy*, although visual differences are rarely perceptible in real world scenarios.

----

[Basis](class_basis.md) **outer**(with\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the outer product with `with`.

----

[Vector3](class_vector3.md) **posmod**(mod\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns a vector composed of the [@GlobalScope.fposmod()](class_@globalscope.md) of this vector's components and `mod`.

----

[Vector3](class_vector3.md) **posmodv**(modv\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns a vector composed of the [@GlobalScope.fposmod()](class_@globalscope.md) of this vector's components and `modv`'s components.

----

[Vector3](class_vector3.md) **project**(b\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns a new vector resulting from projecting this vector onto the given vector `b`. The resulting new vector is parallel to `b`. See also [slide()](class_vector3.md).

**Note:** If the vector `b` is a zero vector, the components of the resulting new vector will be [@GDScript.NAN](class_@gdscript.md).

----

[Vector3](class_vector3.md) **reflect**(n\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the result of reflecting the vector through a plane defined by the given normal vector `n`.

**Note:** [reflect()](class_vector3.md) differs from what other engines and frameworks call `reflect()`. In other engines, `reflect()` returns the result of the vector reflected by the given plane. The reflection thus passes through the given normal. While in Godot the reflection passes through the plane and can be thought of as bouncing off the normal. See also [bounce()](class_vector3.md) which does what most engines call `reflect()`.

----

[Vector3](class_vector3.md) **rotated**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the result of rotating this vector around a given axis by `angle` (in radians). The axis must be a normalized vector. See also [@GlobalScope.deg_to_rad()](class_@globalscope.md).

----

[Vector3](class_vector3.md) **round**() |const| [🔗](class_vector3.md)

Returns a new vector with all components rounded to the nearest integer, with halfway cases rounded away from zero.

----

[Vector3](class_vector3.md) **sign**() |const| [🔗](class_vector3.md)

Returns a new vector with each component set to `1.0` if it's positive, `-1.0` if it's negative, and `0.0` if it's zero. The result is identical to calling [@GlobalScope.sign()](class_@globalscope.md) on each component.

----

[float](class_float.md) **signed_angle_to**(to\: [Vector3](class_vector3.md), axis\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns the signed angle to the given vector, in radians. The sign of the angle is positive in a counter-clockwise direction and negative in a clockwise direction when viewed from the side specified by the `axis`.

----

[Vector3](class_vector3.md) **slerp**(to\: [Vector3](class_vector3.md), weight\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns the result of spherical linear interpolation between this vector and `to`, by amount `weight`. `weight` is on the range of 0.0 to 1.0, representing the amount of interpolation.

This method also handles interpolating the lengths if the input vectors have different lengths. For the special case of one or both input vectors having zero length, this method behaves like [lerp()](class_vector3.md).

----

[Vector3](class_vector3.md) **slide**(n\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns a new vector resulting from sliding this vector along a plane with normal `n`. The resulting new vector is perpendicular to `n`, and is equivalent to this vector minus its projection on `n`. See also [project()](class_vector3.md).

**Note:** The vector `n` must be normalized. See also [normalized()](class_vector3.md).

----

[Vector3](class_vector3.md) **snapped**(step\: [Vector3](class_vector3.md)) |const| [🔗](class_vector3.md)

Returns a new vector with each component snapped to the nearest multiple of the corresponding component in `step`. This can also be used to round the components to an arbitrary number of decimals.

----

[Vector3](class_vector3.md) **snappedf**(step\: [float](class_float.md)) |const| [🔗](class_vector3.md)

Returns a new vector with each component snapped to the nearest multiple of `step`. This can also be used to round the components to an arbitrary number of decimals.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Returns `true` if the vectors are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_vector3.md) instead, which is more reliable.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[Vector3](class_vector3.md) **operator ***(right\: [Basis](class_basis.md)) [🔗](class_vector3.md)

Inversely transforms (multiplies) the **Vector3** by the given [Basis](class_basis.md) matrix, under the assumption that the basis is orthonormal (i.e. rotation/reflection is fine, scaling/skew is not).

`vector * basis` is equivalent to `basis.transposed() * vector`. See [Basis.transposed()](class_basis.md).

For transforming by inverse of a non-orthonormal basis (e.g. with scaling) `basis.inverse() * vector` can be used instead. See [Basis.inverse()](class_basis.md).

----

[Vector3](class_vector3.md) **operator ***(right\: [Quaternion](class_quaternion.md)) [🔗](class_vector3.md)

Inversely transforms (multiplies) the **Vector3** by the given [Quaternion](class_quaternion.md).

`vector * quaternion` is equivalent to `quaternion.inverse() * vector`. See [Quaternion.inverse()](class_quaternion.md).

----

[Vector3](class_vector3.md) **operator ***(right\: [Transform3D](class_transform3d.md)) [🔗](class_vector3.md)

Inversely transforms (multiplies) the **Vector3** by the given [Transform3D](class_transform3d.md) transformation matrix, under the assumption that the transformation basis is orthonormal (i.e. rotation/reflection is fine, scaling/skew is not).

`vector * transform` is equivalent to `transform.inverse() * vector`. See [Transform3D.inverse()](class_transform3d.md).

For transforming by inverse of an affine transformation (e.g. with scaling) `transform.affine_inverse() * vector` can be used instead. See [Transform3D.affine_inverse()](class_transform3d.md).

----

[Vector3](class_vector3.md) **operator ***(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Multiplies each component of the **Vector3** by the components of the given **Vector3**.

```
print(Vector3(10, 20, 30) * Vector3(3, 4, 5)) # Prints (30.0, 80.0, 150.0)
```

----

[Vector3](class_vector3.md) **operator ***(right\: [float](class_float.md)) [🔗](class_vector3.md)

Multiplies each component of the **Vector3** by the given [float](class_float.md).

----

[Vector3](class_vector3.md) **operator ***(right\: [int](class_int.md)) [🔗](class_vector3.md)

Multiplies each component of the **Vector3** by the given [int](class_int.md).

----

[Vector3](class_vector3.md) **operator +**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Adds each component of the **Vector3** by the components of the given **Vector3**.

```
print(Vector3(10, 20, 30) + Vector3(3, 4, 5)) # Prints (13.0, 24.0, 35.0)
```

----

[Vector3](class_vector3.md) **operator -**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Subtracts each component of the **Vector3** by the components of the given **Vector3**.

```
print(Vector3(10, 20, 30) - Vector3(3, 4, 5)) # Prints (7.0, 16.0, 25.0)
```

----

[Vector3](class_vector3.md) **operator /**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Divides each component of the **Vector3** by the components of the given **Vector3**.

```
print(Vector3(10, 20, 30) / Vector3(2, 5, 3)) # Prints (5.0, 4.0, 10.0)
```

----

[Vector3](class_vector3.md) **operator /**(right\: [float](class_float.md)) [🔗](class_vector3.md)

Divides each component of the **Vector3** by the given [float](class_float.md).

----

[Vector3](class_vector3.md) **operator /**(right\: [int](class_int.md)) [🔗](class_vector3.md)

Divides each component of the **Vector3** by the given [int](class_int.md).

----

[bool](class_bool.md) **operator <**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Compares two **Vector3** vectors by first checking if the X value of the left vector is less than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator <=**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Compares two **Vector3** vectors by first checking if the X value of the left vector is less than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator ==**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Returns `true` if the vectors are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_vector3.md) instead, which is more reliable.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator >**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Compares two **Vector3** vectors by first checking if the X value of the left vector is greater than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator >=**(right\: [Vector3](class_vector3.md)) [🔗](class_vector3.md)

Compares two **Vector3** vectors by first checking if the X value of the left vector is greater than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[float](class_float.md) **operator []**(index\: [int](class_int.md)) [🔗](class_vector3.md)

Access vector components using their `index`. `v[0]` is equivalent to `v.x`, `v[1]` is equivalent to `v.y`, and `v[2]` is equivalent to `v.z`.

----

[Vector3](class_vector3.md) **operator unary+**() [🔗](class_vector3.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Vector3](class_vector3.md) **operator unary-**() [🔗](class_vector3.md)

Returns the negative value of the **Vector3**. This is the same as writing `Vector3(-v.x, -v.y, -v.z)`. This operation flips the direction of the vector while keeping the same magnitude. With floats, the number zero can be either positive or negative.
