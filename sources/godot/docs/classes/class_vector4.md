---
title: "Vector4"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vector4.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vector4.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vector4.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 83b868e756546580cc3906b932fcbf7f030cc852f3f8fed5a05696916648f60a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Vector4

A 4D vector using floating-point coordinates.

## Description

A 4-element structure that can be used to represent 4D coordinates or any other quadruplet of numeric values.

It uses floating-point coordinates. By default, these floating-point values use 32-bit precision, unlike [float](class_float.md) which is always 64-bit. If double precision is needed, compile the engine with the option `precision=double`.

See [Vector4i](class_vector4i.md) for its integer counterpart.

**Note:** In a boolean context, a Vector4 will evaluate to `false` if it's equal to `Vector4(0, 0, 0, 0)`. Otherwise, a Vector4 will always evaluate to `true`.

## Properties

| [float](class_float.md) | [w](class_vector4.md) | `0.0` |
| --- | --- | --- |
| [float](class_float.md) | [x](class_vector4.md) | `0.0` |
| [float](class_float.md) | [y](class_vector4.md) | `0.0` |
| [float](class_float.md) | [z](class_vector4.md) | `0.0` |

## Constructors

| [Vector4](class_vector4.md) | [Vector4](class_vector4.md)() |
| --- | --- |
| [Vector4](class_vector4.md) | [Vector4](class_vector4.md)(from\: [Vector4](class_vector4.md)) |
| [Vector4](class_vector4.md) | [Vector4](class_vector4.md)(from\: [Vector4i](class_vector4i.md)) |
| [Vector4](class_vector4.md) | [Vector4](class_vector4.md)(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md), w\: [float](class_float.md)) |

## Methods

| [Vector4](class_vector4.md) | [abs](class_vector4.md)() \|const\| |
| --- | --- |
| [Vector4](class_vector4.md) | [ceil](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [clamp](class_vector4.md)(min\: [Vector4](class_vector4.md), max\: [Vector4](class_vector4.md)) \|const\| |
| [Vector4](class_vector4.md) | [clampf](class_vector4.md)(min\: [float](class_float.md), max\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [cubic_interpolate](class_vector4.md)(b\: [Vector4](class_vector4.md), pre_a\: [Vector4](class_vector4.md), post_b\: [Vector4](class_vector4.md), weight\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [cubic_interpolate_in_time](class_vector4.md)(b\: [Vector4](class_vector4.md), pre_a\: [Vector4](class_vector4.md), post_b\: [Vector4](class_vector4.md), weight\: [float](class_float.md), b_t\: [float](class_float.md), pre_a_t\: [float](class_float.md), post_b_t\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [direction_to](class_vector4.md)(to\: [Vector4](class_vector4.md)) \|const\| |
| [float](class_float.md) | [distance_squared_to](class_vector4.md)(to\: [Vector4](class_vector4.md)) \|const\| |
| [float](class_float.md) | [distance_to](class_vector4.md)(to\: [Vector4](class_vector4.md)) \|const\| |
| [float](class_float.md) | [dot](class_vector4.md)(with\: [Vector4](class_vector4.md)) \|const\| |
| [Vector4](class_vector4.md) | [floor](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [inverse](class_vector4.md)() \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_vector4.md)(to\: [Vector4](class_vector4.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_vector4.md)() \|const\| |
| [bool](class_bool.md) | [is_normalized](class_vector4.md)() \|const\| |
| [bool](class_bool.md) | [is_zero_approx](class_vector4.md)() \|const\| |
| [float](class_float.md) | [length](class_vector4.md)() \|const\| |
| [float](class_float.md) | [length_squared](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [lerp](class_vector4.md)(to\: [Vector4](class_vector4.md), weight\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [max](class_vector4.md)(with\: [Vector4](class_vector4.md)) \|const\| |
| [int](class_int.md) | [max_axis_index](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [maxf](class_vector4.md)(with\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [min](class_vector4.md)(with\: [Vector4](class_vector4.md)) \|const\| |
| [int](class_int.md) | [min_axis_index](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [minf](class_vector4.md)(with\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [normalized](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [posmod](class_vector4.md)(mod\: [float](class_float.md)) \|const\| |
| [Vector4](class_vector4.md) | [posmodv](class_vector4.md)(modv\: [Vector4](class_vector4.md)) \|const\| |
| [Vector4](class_vector4.md) | [round](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [sign](class_vector4.md)() \|const\| |
| [Vector4](class_vector4.md) | [snapped](class_vector4.md)(step\: [Vector4](class_vector4.md)) \|const\| |
| [Vector4](class_vector4.md) | [snappedf](class_vector4.md)(step\: [float](class_float.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| --- | --- |
| [Vector4](class_vector4.md) | [operator *](class_vector4.md)(right\: [Projection](class_projection.md)) |
| [Vector4](class_vector4.md) | [operator *](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [Vector4](class_vector4.md) | [operator *](class_vector4.md)(right\: [float](class_float.md)) |
| [Vector4](class_vector4.md) | [operator *](class_vector4.md)(right\: [int](class_int.md)) |
| [Vector4](class_vector4.md) | [operator +](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [Vector4](class_vector4.md) | [operator -](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [Vector4](class_vector4.md) | [operator /](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [Vector4](class_vector4.md) | [operator /](class_vector4.md)(right\: [float](class_float.md)) |
| [Vector4](class_vector4.md) | [operator /](class_vector4.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector4](class_vector4.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector4](class_vector4.md)) |
| [bool](class_bool.md) | [operator ==](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [bool](class_bool.md) | [operator >](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [bool](class_bool.md) | [operator >=](class_vector4.md)(right\: [Vector4](class_vector4.md)) |
| [float](class_float.md) | [operator []](class_vector4.md)(index\: [int](class_int.md)) |
| [Vector4](class_vector4.md) | [operator unary+](class_vector4.md)() |
| [Vector4](class_vector4.md) | [operator unary-](class_vector4.md)() |

----

## Enumerations

enum **Axis**: [🔗](class_vector4.md)

[Axis](class_vector4.md) **AXIS_X** = `0`

Enumerated value for the X axis. Returned by [max_axis_index()](class_vector4.md) and [min_axis_index()](class_vector4.md).

[Axis](class_vector4.md) **AXIS_Y** = `1`

Enumerated value for the Y axis. Returned by [max_axis_index()](class_vector4.md) and [min_axis_index()](class_vector4.md).

[Axis](class_vector4.md) **AXIS_Z** = `2`

Enumerated value for the Z axis. Returned by [max_axis_index()](class_vector4.md) and [min_axis_index()](class_vector4.md).

[Axis](class_vector4.md) **AXIS_W** = `3`

Enumerated value for the W axis. Returned by [max_axis_index()](class_vector4.md) and [min_axis_index()](class_vector4.md).

----

## Constants

**ZERO** = `Vector4(0, 0, 0, 0)` [🔗](class_vector4.md)

Zero vector, a vector with all components set to `0`.

**ONE** = `Vector4(1, 1, 1, 1)` [🔗](class_vector4.md)

One vector, a vector with all components set to `1`.

**INF** = `Vector4(inf, inf, inf, inf)` [🔗](class_vector4.md)

Infinity vector, a vector with all components set to [@GDScript.INF](class_@gdscript.md).

----

## Property Descriptions

[float](class_float.md) **w** = `0.0` [🔗](class_vector4.md)

The vector's W component. Also accessible by using the index position `[3]`.

----

[float](class_float.md) **x** = `0.0` [🔗](class_vector4.md)

The vector's X component. Also accessible by using the index position `[0]`.

----

[float](class_float.md) **y** = `0.0` [🔗](class_vector4.md)

The vector's Y component. Also accessible by using the index position `[1]`.

----

[float](class_float.md) **z** = `0.0` [🔗](class_vector4.md)

The vector's Z component. Also accessible by using the index position `[2]`.

----

## Constructor Descriptions

[Vector4](class_vector4.md) **Vector4**() [🔗](class_vector4.md)

Constructs a default-initialized **Vector4** with all components set to `0`.

----

[Vector4](class_vector4.md) **Vector4**(from\: [Vector4](class_vector4.md))

Constructs a **Vector4** as a copy of the given **Vector4**.

----

[Vector4](class_vector4.md) **Vector4**(from\: [Vector4i](class_vector4i.md))

Constructs a new **Vector4** from the given [Vector4i](class_vector4i.md).

----

[Vector4](class_vector4.md) **Vector4**(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md), w\: [float](class_float.md))

Returns a **Vector4** with the given components.

----

## Method Descriptions

[Vector4](class_vector4.md) **abs**() |const| [🔗](class_vector4.md)

Returns a new vector with all components in absolute values (i.e. positive).

----

[Vector4](class_vector4.md) **ceil**() |const| [🔗](class_vector4.md)

Returns a new vector with all components rounded up (towards positive infinity).

----

[Vector4](class_vector4.md) **clamp**(min\: [Vector4](class_vector4.md), max\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns a new vector with all components clamped between the components of `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector4](class_vector4.md) **clampf**(min\: [float](class_float.md), max\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Returns a new vector with all components clamped between `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector4](class_vector4.md) **cubic_interpolate**(b\: [Vector4](class_vector4.md), pre_a\: [Vector4](class_vector4.md), post_b\: [Vector4](class_vector4.md), weight\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Performs a cubic interpolation between this vector and `b` using `pre_a` and `post_b` as handles, and returns the result at position `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.

----

[Vector4](class_vector4.md) **cubic_interpolate_in_time**(b\: [Vector4](class_vector4.md), pre_a\: [Vector4](class_vector4.md), post_b\: [Vector4](class_vector4.md), weight\: [float](class_float.md), b_t\: [float](class_float.md), pre_a_t\: [float](class_float.md), post_b_t\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Performs a cubic interpolation between this vector and `b` using `pre_a` and `post_b` as handles, and returns the result at position `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.

It can perform smoother interpolation than [cubic_interpolate()](class_vector4.md) by the time values.

----

[Vector4](class_vector4.md) **direction_to**(to\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns the normalized vector pointing from this vector to `to`.

`a.direction_to(b)` is equivalent to `(b - a).normalized()`. See also [normalized()](class_vector4.md).

----

[float](class_float.md) **distance_squared_to**(to\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns the squared [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

This method runs faster than [distance_to()](class_vector4.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[float](class_float.md) **distance_to**(to\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns the [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

----

[float](class_float.md) **dot**(with\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns the dot product of this vector and `with`.

----

[Vector4](class_vector4.md) **floor**() |const| [🔗](class_vector4.md)

Returns a new vector with all components rounded down (towards negative infinity).

----

[Vector4](class_vector4.md) **inverse**() |const| [🔗](class_vector4.md)

Returns the inverse of the vector. This is the same as `Vector4(1.0 / v.x, 1.0 / v.y, 1.0 / v.z, 1.0 / v.w)`.

----

[bool](class_bool.md) **is_equal_approx**(to\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns `true` if this vector and `to` are approximately equal, by running [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_vector4.md)

Returns `true` if this vector is finite, by calling [@GlobalScope.is_finite()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_normalized**() |const| [🔗](class_vector4.md)

Returns `true` if the vector is normalized, i.e. its length is approximately equal to 1.

----

[bool](class_bool.md) **is_zero_approx**() |const| [🔗](class_vector4.md)

Returns `true` if this vector's values are approximately zero, by running [@GlobalScope.is_zero_approx()](class_@globalscope.md) on each component.

This method is faster than using [is_equal_approx()](class_vector4.md) with one value as a zero vector.

----

[float](class_float.md) **length**() |const| [🔗](class_vector4.md)

Returns the length (magnitude) of this vector.

----

[float](class_float.md) **length_squared**() |const| [🔗](class_vector4.md)

Returns the squared length (squared magnitude) of this vector.

This method runs faster than [length()](class_vector4.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[Vector4](class_vector4.md) **lerp**(to\: [Vector4](class_vector4.md), weight\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Returns the result of the linear interpolation between this vector and `to` by amount `weight`. `weight` is on the range of `0.0` to `1.0`, representing the amount of interpolation.

----

[Vector4](class_vector4.md) **max**(with\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector4(maxf(x, with.x), maxf(y, with.y), maxf(z, with.z), maxf(w, with.w))`.

----

[int](class_int.md) **max_axis_index**() |const| [🔗](class_vector4.md)

Returns the axis of the vector's highest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_X](class_vector4.md).

----

[Vector4](class_vector4.md) **maxf**(with\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector4(maxf(x, with), maxf(y, with), maxf(z, with), maxf(w, with))`.

----

[Vector4](class_vector4.md) **min**(with\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector4(minf(x, with.x), minf(y, with.y), minf(z, with.z), minf(w, with.w))`.

----

[int](class_int.md) **min_axis_index**() |const| [🔗](class_vector4.md)

Returns the axis of the vector's lowest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_W](class_vector4.md).

----

[Vector4](class_vector4.md) **minf**(with\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector4(minf(x, with), minf(y, with), minf(z, with), minf(w, with))`.

----

[Vector4](class_vector4.md) **normalized**() |const| [🔗](class_vector4.md)

Returns the result of scaling the vector to unit length. Equivalent to `v / v.length()`. Returns `(0, 0, 0, 0)` if `v.length() == 0`. See also [is_normalized()](class_vector4.md).

**Note:** This function may return incorrect values if the input vector length is near zero.

----

[Vector4](class_vector4.md) **posmod**(mod\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Returns a vector composed of the [@GlobalScope.fposmod()](class_@globalscope.md) of this vector's components and `mod`.

----

[Vector4](class_vector4.md) **posmodv**(modv\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns a vector composed of the [@GlobalScope.fposmod()](class_@globalscope.md) of this vector's components and `modv`'s components.

----

[Vector4](class_vector4.md) **round**() |const| [🔗](class_vector4.md)

Returns a new vector with all components rounded to the nearest integer, with halfway cases rounded away from zero.

----

[Vector4](class_vector4.md) **sign**() |const| [🔗](class_vector4.md)

Returns a new vector with each component set to `1.0` if it's positive, `-1.0` if it's negative, and `0.0` if it's zero. The result is identical to calling [@GlobalScope.sign()](class_@globalscope.md) on each component.

----

[Vector4](class_vector4.md) **snapped**(step\: [Vector4](class_vector4.md)) |const| [🔗](class_vector4.md)

Returns a new vector with each component snapped to the nearest multiple of the corresponding component in `step`. This can also be used to round the components to an arbitrary number of decimals.

----

[Vector4](class_vector4.md) **snappedf**(step\: [float](class_float.md)) |const| [🔗](class_vector4.md)

Returns a new vector with each component snapped to the nearest multiple of `step`. This can also be used to round the components to an arbitrary number of decimals.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Returns `true` if the vectors are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_vector4.md) instead, which is more reliable.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[Vector4](class_vector4.md) **operator ***(right\: [Projection](class_projection.md)) [🔗](class_vector4.md)

Transforms (multiplies) the **Vector4** by the transpose of the given [Projection](class_projection.md) matrix.

For transforming by inverse of a projection `projection.inverse() * vector` can be used instead. See [Projection.inverse()](class_projection.md).

----

[Vector4](class_vector4.md) **operator ***(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Multiplies each component of the **Vector4** by the components of the given **Vector4**.

```
print(Vector4(10, 20, 30, 40) * Vector4(3, 4, 5, 6)) # Prints (30.0, 80.0, 150.0, 240.0)
```

----

[Vector4](class_vector4.md) **operator ***(right\: [float](class_float.md)) [🔗](class_vector4.md)

Multiplies each component of the **Vector4** by the given [float](class_float.md).

```
print(Vector4(10, 20, 30, 40) * 2) # Prints (20.0, 40.0, 60.0, 80.0)
```

----

[Vector4](class_vector4.md) **operator ***(right\: [int](class_int.md)) [🔗](class_vector4.md)

Multiplies each component of the **Vector4** by the given [int](class_int.md).

----

[Vector4](class_vector4.md) **operator +**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Adds each component of the **Vector4** by the components of the given **Vector4**.

```
print(Vector4(10, 20, 30, 40) + Vector4(3, 4, 5, 6)) # Prints (13.0, 24.0, 35.0, 46.0)
```

----

[Vector4](class_vector4.md) **operator -**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Subtracts each component of the **Vector4** by the components of the given **Vector4**.

```
print(Vector4(10, 20, 30, 40) - Vector4(3, 4, 5, 6)) # Prints (7.0, 16.0, 25.0, 34.0)
```

----

[Vector4](class_vector4.md) **operator /**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Divides each component of the **Vector4** by the components of the given **Vector4**.

```
print(Vector4(10, 20, 30, 40) / Vector4(2, 5, 3, 4)) # Prints (5.0, 4.0, 10.0, 10.0)
```

----

[Vector4](class_vector4.md) **operator /**(right\: [float](class_float.md)) [🔗](class_vector4.md)

Divides each component of the **Vector4** by the given [float](class_float.md).

```
print(Vector4(10, 20, 30, 40) / 2) # Prints (5.0, 10.0, 15.0, 20.0)
```

----

[Vector4](class_vector4.md) **operator /**(right\: [int](class_int.md)) [🔗](class_vector4.md)

Divides each component of the **Vector4** by the given [int](class_int.md).

----

[bool](class_bool.md) **operator <**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Compares two **Vector4** vectors by first checking if the X value of the left vector is less than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator <=**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Compares two **Vector4** vectors by first checking if the X value of the left vector is less than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator ==**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Returns `true` if the vectors are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_vector4.md) instead, which is more reliable.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator >**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Compares two **Vector4** vectors by first checking if the X value of the left vector is greater than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator >=**(right\: [Vector4](class_vector4.md)) [🔗](class_vector4.md)

Compares two **Vector4** vectors by first checking if the X value of the left vector is greater than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[float](class_float.md) **operator []**(index\: [int](class_int.md)) [🔗](class_vector4.md)

Access vector components using their `index`. `v[0]` is equivalent to `v.x`, `v[1]` is equivalent to `v.y`, `v[2]` is equivalent to `v.z`, and `v[3]` is equivalent to `v.w`.

----

[Vector4](class_vector4.md) **operator unary+**() [🔗](class_vector4.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Vector4](class_vector4.md) **operator unary-**() [🔗](class_vector4.md)

Returns the negative value of the **Vector4**. This is the same as writing `Vector4(-v.x, -v.y, -v.z, -v.w)`. This operation flips the direction of the vector while keeping the same magnitude. With floats, the number zero can be either positive or negative.
