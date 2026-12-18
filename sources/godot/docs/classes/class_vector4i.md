---
title: "Vector4i"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vector4i.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vector4i.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vector4i.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 576cef6bd1baa69942580b40bbf546c5d2eea32c684a6a87291b6be2c31d159d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Vector4i

A 4D vector using integer coordinates.

## Description

A 4-element structure that can be used to represent 4D grid coordinates or any other quadruplet of integers.

It uses integer coordinates and is therefore preferable to [Vector4](class_vector4.md) when exact precision is required. Note that the values are limited to 32 bits, and unlike [Vector4](class_vector4.md) this cannot be configured with an engine build option. Use [int](class_int.md) or [PackedInt64Array](class_packedint64array.md) if 64-bit values are needed.

**Note:** In a boolean context, a Vector4i will evaluate to `false` if it's equal to `Vector4i(0, 0, 0, 0)`. Otherwise, a Vector4i will always evaluate to `true`.

## Properties

| [int](class_int.md) | [w](class_vector4i.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [x](class_vector4i.md) | `0` |
| [int](class_int.md) | [y](class_vector4i.md) | `0` |
| [int](class_int.md) | [z](class_vector4i.md) | `0` |

## Constructors

| [Vector4i](class_vector4i.md) | [Vector4i](class_vector4i.md)() |
| --- | --- |
| [Vector4i](class_vector4i.md) | [Vector4i](class_vector4i.md)(from\: [Vector4i](class_vector4i.md)) |
| [Vector4i](class_vector4i.md) | [Vector4i](class_vector4i.md)(from\: [Vector4](class_vector4.md)) |
| [Vector4i](class_vector4i.md) | [Vector4i](class_vector4i.md)(x\: [int](class_int.md), y\: [int](class_int.md), z\: [int](class_int.md), w\: [int](class_int.md)) |

## Methods

| [Vector4i](class_vector4i.md) | [abs](class_vector4i.md)() \|const\| |
| --- | --- |
| [Vector4i](class_vector4i.md) | [clamp](class_vector4i.md)(min\: [Vector4i](class_vector4i.md), max\: [Vector4i](class_vector4i.md)) \|const\| |
| [Vector4i](class_vector4i.md) | [clampi](class_vector4i.md)(min\: [int](class_int.md), max\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [distance_squared_to](class_vector4i.md)(to\: [Vector4i](class_vector4i.md)) \|const\| |
| [float](class_float.md) | [distance_to](class_vector4i.md)(to\: [Vector4i](class_vector4i.md)) \|const\| |
| [float](class_float.md) | [length](class_vector4i.md)() \|const\| |
| [int](class_int.md) | [length_squared](class_vector4i.md)() \|const\| |
| [Vector4i](class_vector4i.md) | [max](class_vector4i.md)(with\: [Vector4i](class_vector4i.md)) \|const\| |
| [int](class_int.md) | [max_axis_index](class_vector4i.md)() \|const\| |
| [Vector4i](class_vector4i.md) | [maxi](class_vector4i.md)(with\: [int](class_int.md)) \|const\| |
| [Vector4i](class_vector4i.md) | [min](class_vector4i.md)(with\: [Vector4i](class_vector4i.md)) \|const\| |
| [int](class_int.md) | [min_axis_index](class_vector4i.md)() \|const\| |
| [Vector4i](class_vector4i.md) | [mini](class_vector4i.md)(with\: [int](class_int.md)) \|const\| |
| [Vector4i](class_vector4i.md) | [sign](class_vector4i.md)() \|const\| |
| [Vector4i](class_vector4i.md) | [snapped](class_vector4i.md)(step\: [Vector4i](class_vector4i.md)) \|const\| |
| [Vector4i](class_vector4i.md) | [snappedi](class_vector4i.md)(step\: [int](class_int.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| --- | --- |
| [Vector4i](class_vector4i.md) | [operator %](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [Vector4i](class_vector4i.md) | [operator %](class_vector4i.md)(right\: [int](class_int.md)) |
| [Vector4i](class_vector4i.md) | [operator *](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [Vector4](class_vector4.md) | [operator *](class_vector4i.md)(right\: [float](class_float.md)) |
| [Vector4i](class_vector4i.md) | [operator *](class_vector4i.md)(right\: [int](class_int.md)) |
| [Vector4i](class_vector4i.md) | [operator +](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [Vector4i](class_vector4i.md) | [operator -](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [Vector4i](class_vector4i.md) | [operator /](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [Vector4](class_vector4.md) | [operator /](class_vector4i.md)(right\: [float](class_float.md)) |
| [Vector4i](class_vector4i.md) | [operator /](class_vector4i.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector4i](class_vector4i.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector4i](class_vector4i.md)) |
| [bool](class_bool.md) | [operator ==](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [bool](class_bool.md) | [operator >](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [bool](class_bool.md) | [operator >=](class_vector4i.md)(right\: [Vector4i](class_vector4i.md)) |
| [int](class_int.md) | [operator []](class_vector4i.md)(index\: [int](class_int.md)) |
| [Vector4i](class_vector4i.md) | [operator unary+](class_vector4i.md)() |
| [Vector4i](class_vector4i.md) | [operator unary-](class_vector4i.md)() |

----

## Enumerations

enum **Axis**: [🔗](class_vector4i.md)

[Axis](class_vector4i.md) **AXIS_X** = `0`

Enumerated value for the X axis. Returned by [max_axis_index()](class_vector4i.md) and [min_axis_index()](class_vector4i.md).

[Axis](class_vector4i.md) **AXIS_Y** = `1`

Enumerated value for the Y axis. Returned by [max_axis_index()](class_vector4i.md) and [min_axis_index()](class_vector4i.md).

[Axis](class_vector4i.md) **AXIS_Z** = `2`

Enumerated value for the Z axis. Returned by [max_axis_index()](class_vector4i.md) and [min_axis_index()](class_vector4i.md).

[Axis](class_vector4i.md) **AXIS_W** = `3`

Enumerated value for the W axis. Returned by [max_axis_index()](class_vector4i.md) and [min_axis_index()](class_vector4i.md).

----

## Constants

**ZERO** = `Vector4i(0, 0, 0, 0)` [🔗](class_vector4i.md)

Zero vector, a vector with all components set to `0`.

**ONE** = `Vector4i(1, 1, 1, 1)` [🔗](class_vector4i.md)

One vector, a vector with all components set to `1`.

**MIN** = `Vector4i(-2147483648, -2147483648, -2147483648, -2147483648)` [🔗](class_vector4i.md)

Min vector, a vector with all components equal to `INT32_MIN`. Can be used as a negative integer equivalent of [Vector4.INF](class_vector4.md).

**MAX** = `Vector4i(2147483647, 2147483647, 2147483647, 2147483647)` [🔗](class_vector4i.md)

Max vector, a vector with all components equal to `INT32_MAX`. Can be used as an integer equivalent of [Vector4.INF](class_vector4.md).

----

## Property Descriptions

[int](class_int.md) **w** = `0` [🔗](class_vector4i.md)

The vector's W component. Also accessible by using the index position `[3]`.

----

[int](class_int.md) **x** = `0` [🔗](class_vector4i.md)

The vector's X component. Also accessible by using the index position `[0]`.

----

[int](class_int.md) **y** = `0` [🔗](class_vector4i.md)

The vector's Y component. Also accessible by using the index position `[1]`.

----

[int](class_int.md) **z** = `0` [🔗](class_vector4i.md)

The vector's Z component. Also accessible by using the index position `[2]`.

----

## Constructor Descriptions

[Vector4i](class_vector4i.md) **Vector4i**() [🔗](class_vector4i.md)

Constructs a default-initialized **Vector4i** with all components set to `0`.

----

[Vector4i](class_vector4i.md) **Vector4i**(from\: [Vector4i](class_vector4i.md))

Constructs a **Vector4i** as a copy of the given **Vector4i**.

----

[Vector4i](class_vector4i.md) **Vector4i**(from\: [Vector4](class_vector4.md))

Constructs a new **Vector4i** from the given [Vector4](class_vector4.md) by truncating components' fractional parts (rounding towards zero). For a different behavior consider passing the result of [Vector4.ceil()](class_vector4.md), [Vector4.floor()](class_vector4.md) or [Vector4.round()](class_vector4.md) to this constructor instead.

----

[Vector4i](class_vector4i.md) **Vector4i**(x\: [int](class_int.md), y\: [int](class_int.md), z\: [int](class_int.md), w\: [int](class_int.md))

Returns a **Vector4i** with the given components.

----

## Method Descriptions

[Vector4i](class_vector4i.md) **abs**() |const| [🔗](class_vector4i.md)

Returns a new vector with all components in absolute values (i.e. positive).

----

[Vector4i](class_vector4i.md) **clamp**(min\: [Vector4i](class_vector4i.md), max\: [Vector4i](class_vector4i.md)) |const| [🔗](class_vector4i.md)

Returns a new vector with all components clamped between the components of `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector4i](class_vector4i.md) **clampi**(min\: [int](class_int.md), max\: [int](class_int.md)) |const| [🔗](class_vector4i.md)

Returns a new vector with all components clamped between `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[int](class_int.md) **distance_squared_to**(to\: [Vector4i](class_vector4i.md)) |const| [🔗](class_vector4i.md)

Returns the squared [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

This method runs faster than [distance_to()](class_vector4i.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[float](class_float.md) **distance_to**(to\: [Vector4i](class_vector4i.md)) |const| [🔗](class_vector4i.md)

Returns the [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

----

[float](class_float.md) **length**() |const| [🔗](class_vector4i.md)

Returns the length (magnitude) of this vector.

----

[int](class_int.md) **length_squared**() |const| [🔗](class_vector4i.md)

Returns the squared length (squared magnitude) of this vector.

This method runs faster than [length()](class_vector4i.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[Vector4i](class_vector4i.md) **max**(with\: [Vector4i](class_vector4i.md)) |const| [🔗](class_vector4i.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector4i(maxi(x, with.x), maxi(y, with.y), maxi(z, with.z), maxi(w, with.w))`.

----

[int](class_int.md) **max_axis_index**() |const| [🔗](class_vector4i.md)

Returns the axis of the vector's highest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_X](class_vector4i.md).

----

[Vector4i](class_vector4i.md) **maxi**(with\: [int](class_int.md)) |const| [🔗](class_vector4i.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector4i(maxi(x, with), maxi(y, with), maxi(z, with), maxi(w, with))`.

----

[Vector4i](class_vector4i.md) **min**(with\: [Vector4i](class_vector4i.md)) |const| [🔗](class_vector4i.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector4i(mini(x, with.x), mini(y, with.y), mini(z, with.z), mini(w, with.w))`.

----

[int](class_int.md) **min_axis_index**() |const| [🔗](class_vector4i.md)

Returns the axis of the vector's lowest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_W](class_vector4i.md).

----

[Vector4i](class_vector4i.md) **mini**(with\: [int](class_int.md)) |const| [🔗](class_vector4i.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector4i(mini(x, with), mini(y, with), mini(z, with), mini(w, with))`.

----

[Vector4i](class_vector4i.md) **sign**() |const| [🔗](class_vector4i.md)

Returns a new vector with each component set to `1` if it's positive, `-1` if it's negative, and `0` if it's zero. The result is identical to calling [@GlobalScope.sign()](class_@globalscope.md) on each component.

----

[Vector4i](class_vector4i.md) **snapped**(step\: [Vector4i](class_vector4i.md)) |const| [🔗](class_vector4i.md)

Returns a new vector with each component snapped to the closest multiple of the corresponding component in `step`.

----

[Vector4i](class_vector4i.md) **snappedi**(step\: [int](class_int.md)) |const| [🔗](class_vector4i.md)

Returns a new vector with each component snapped to the closest multiple of `step`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Returns `true` if the vectors are not equal.

----

[Vector4i](class_vector4i.md) **operator %**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Gets the remainder of each component of the **Vector4i** with the components of the given **Vector4i**. This operation uses truncated division, which is often not desired as it does not work well with negative numbers. Consider using [@GlobalScope.posmod()](class_@globalscope.md) instead if you want to handle negative numbers.

```
print(Vector4i(10, -20, 30, -40) % Vector4i(7, 8, 9, 10)) # Prints (3, -4, 3, 0)
```

----

[Vector4i](class_vector4i.md) **operator %**(right\: [int](class_int.md)) [🔗](class_vector4i.md)

Gets the remainder of each component of the **Vector4i** with the given [int](class_int.md). This operation uses truncated division, which is often not desired as it does not work well with negative numbers. Consider using [@GlobalScope.posmod()](class_@globalscope.md) instead if you want to handle negative numbers.

```
print(Vector4i(10, -20, 30, -40) % 7) # Prints (3, -6, 2, -5)
```

----

[Vector4i](class_vector4i.md) **operator ***(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Multiplies each component of the **Vector4i** by the components of the given **Vector4i**.

```
print(Vector4i(10, 20, 30, 40) * Vector4i(3, 4, 5, 6)) # Prints (30, 80, 150, 240)
```

----

[Vector4](class_vector4.md) **operator ***(right\: [float](class_float.md)) [🔗](class_vector4i.md)

Multiplies each component of the **Vector4i** by the given [float](class_float.md).

Returns a Vector4 value due to floating-point operations.

```
print(Vector4i(10, 20, 30, 40) * 2) # Prints (20.0, 40.0, 60.0, 80.0)
```

----

[Vector4i](class_vector4i.md) **operator ***(right\: [int](class_int.md)) [🔗](class_vector4i.md)

Multiplies each component of the **Vector4i** by the given [int](class_int.md).

----

[Vector4i](class_vector4i.md) **operator +**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Adds each component of the **Vector4i** by the components of the given **Vector4i**.

```
print(Vector4i(10, 20, 30, 40) + Vector4i(3, 4, 5, 6)) # Prints (13, 24, 35, 46)
```

----

[Vector4i](class_vector4i.md) **operator -**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Subtracts each component of the **Vector4i** by the components of the given **Vector4i**.

```
print(Vector4i(10, 20, 30, 40) - Vector4i(3, 4, 5, 6)) # Prints (7, 16, 25, 34)
```

----

[Vector4i](class_vector4i.md) **operator /**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Divides each component of the **Vector4i** by the components of the given **Vector4i**.

```
print(Vector4i(10, 20, 30, 40) / Vector4i(2, 5, 3, 4)) # Prints (5, 4, 10, 10)
```

----

[Vector4](class_vector4.md) **operator /**(right\: [float](class_float.md)) [🔗](class_vector4i.md)

Divides each component of the **Vector4i** by the given [float](class_float.md).

Returns a Vector4 value due to floating-point operations.

```
print(Vector4i(1, 2, 3, 4) / 2.5) # Prints (0.4, 0.8, 1.2, 1.6)
```

----

[Vector4i](class_vector4i.md) **operator /**(right\: [int](class_int.md)) [🔗](class_vector4i.md)

Divides each component of the **Vector4i** by the given [int](class_int.md).

----

[bool](class_bool.md) **operator <**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Compares two **Vector4i** vectors by first checking if the X value of the left vector is less than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator <=**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Compares two **Vector4i** vectors by first checking if the X value of the left vector is less than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator ==**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Returns `true` if the vectors are exactly equal.

----

[bool](class_bool.md) **operator >**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Compares two **Vector4i** vectors by first checking if the X value of the left vector is greater than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator >=**(right\: [Vector4i](class_vector4i.md)) [🔗](class_vector4i.md)

Compares two **Vector4i** vectors by first checking if the X value of the left vector is greater than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, Z values of the two vectors, and then with the W values. This operator is useful for sorting vectors.

----

[int](class_int.md) **operator []**(index\: [int](class_int.md)) [🔗](class_vector4i.md)

Access vector components using their `index`. `v[0]` is equivalent to `v.x`, `v[1]` is equivalent to `v.y`, `v[2]` is equivalent to `v.z`, and `v[3]` is equivalent to `v.w`.

----

[Vector4i](class_vector4i.md) **operator unary+**() [🔗](class_vector4i.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Vector4i](class_vector4i.md) **operator unary-**() [🔗](class_vector4i.md)

Returns the negative value of the **Vector4i**. This is the same as writing `Vector4i(-v.x, -v.y, -v.z, -v.w)`. This operation flips the direction of the vector while keeping the same magnitude.
