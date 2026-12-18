---
title: "Vector2i"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vector2i.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vector2i.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vector2i.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c6b8d68322f263dad5637b0f3f40b278bd8966a78382ad86411cddf4527c1ca2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Vector2i

A 2D vector using integer coordinates.

## Description

A 2-element structure that can be used to represent 2D grid coordinates or any other pair of integers.

It uses integer coordinates and is therefore preferable to [Vector2](class_vector2.md) when exact precision is required. Note that the values are limited to 32 bits, and unlike [Vector2](class_vector2.md) this cannot be configured with an engine build option. Use [int](class_int.md) or [PackedInt64Array](class_packedint64array.md) if 64-bit values are needed.

**Note:** In a boolean context, a Vector2i will evaluate to `false` if it's equal to `Vector2i(0, 0)`. Otherwise, a Vector2i will always evaluate to `true`.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Vector math](../tutorials/math/vector_math.md)

- [3Blue1Brown Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)

## Properties

| [int](class_int.md) | [x](class_vector2i.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [y](class_vector2i.md) | `0` |

## Constructors

| [Vector2i](class_vector2i.md) | [Vector2i](class_vector2i.md)() |
| --- | --- |
| [Vector2i](class_vector2i.md) | [Vector2i](class_vector2i.md)(from\: [Vector2i](class_vector2i.md)) |
| [Vector2i](class_vector2i.md) | [Vector2i](class_vector2i.md)(from\: [Vector2](class_vector2.md)) |
| [Vector2i](class_vector2i.md) | [Vector2i](class_vector2i.md)(x\: [int](class_int.md), y\: [int](class_int.md)) |

## Methods

| [Vector2i](class_vector2i.md) | [abs](class_vector2i.md)() \|const\| |
| --- | --- |
| [float](class_float.md) | [aspect](class_vector2i.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [clamp](class_vector2i.md)(min\: [Vector2i](class_vector2i.md), max\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [clampi](class_vector2i.md)(min\: [int](class_int.md), max\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [distance_squared_to](class_vector2i.md)(to\: [Vector2i](class_vector2i.md)) \|const\| |
| [float](class_float.md) | [distance_to](class_vector2i.md)(to\: [Vector2i](class_vector2i.md)) \|const\| |
| [float](class_float.md) | [length](class_vector2i.md)() \|const\| |
| [int](class_int.md) | [length_squared](class_vector2i.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [max](class_vector2i.md)(with\: [Vector2i](class_vector2i.md)) \|const\| |
| [int](class_int.md) | [max_axis_index](class_vector2i.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [maxi](class_vector2i.md)(with\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [min](class_vector2i.md)(with\: [Vector2i](class_vector2i.md)) \|const\| |
| [int](class_int.md) | [min_axis_index](class_vector2i.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [mini](class_vector2i.md)(with\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [sign](class_vector2i.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [snapped](class_vector2i.md)(step\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [snappedi](class_vector2i.md)(step\: [int](class_int.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| --- | --- |
| [Vector2i](class_vector2i.md) | [operator %](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector2i](class_vector2i.md) | [operator %](class_vector2i.md)(right\: [int](class_int.md)) |
| [Vector2i](class_vector2i.md) | [operator *](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector2](class_vector2.md) | [operator *](class_vector2i.md)(right\: [float](class_float.md)) |
| [Vector2i](class_vector2i.md) | [operator *](class_vector2i.md)(right\: [int](class_int.md)) |
| [Vector2i](class_vector2i.md) | [operator +](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector2i](class_vector2i.md) | [operator -](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector2i](class_vector2i.md) | [operator /](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector2](class_vector2.md) | [operator /](class_vector2i.md)(right\: [float](class_float.md)) |
| [Vector2i](class_vector2i.md) | [operator /](class_vector2i.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector2i](class_vector2i.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector2i](class_vector2i.md)) |
| [bool](class_bool.md) | [operator ==](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [bool](class_bool.md) | [operator >](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [bool](class_bool.md) | [operator >=](class_vector2i.md)(right\: [Vector2i](class_vector2i.md)) |
| [int](class_int.md) | [operator []](class_vector2i.md)(index\: [int](class_int.md)) |
| [Vector2i](class_vector2i.md) | [operator unary+](class_vector2i.md)() |
| [Vector2i](class_vector2i.md) | [operator unary-](class_vector2i.md)() |

----

## Enumerations

enum **Axis**: [🔗](class_vector2i.md)

[Axis](class_vector2i.md) **AXIS_X** = `0`

Enumerated value for the X axis. Returned by [max_axis_index()](class_vector2i.md) and [min_axis_index()](class_vector2i.md).

[Axis](class_vector2i.md) **AXIS_Y** = `1`

Enumerated value for the Y axis. Returned by [max_axis_index()](class_vector2i.md) and [min_axis_index()](class_vector2i.md).

----

## Constants

**ZERO** = `Vector2i(0, 0)` [🔗](class_vector2i.md)

Zero vector, a vector with all components set to `0`.

**ONE** = `Vector2i(1, 1)` [🔗](class_vector2i.md)

One vector, a vector with all components set to `1`.

**MIN** = `Vector2i(-2147483648, -2147483648)` [🔗](class_vector2i.md)

Min vector, a vector with all components equal to `INT32_MIN`. Can be used as a negative integer equivalent of [Vector2.INF](class_vector2.md).

**MAX** = `Vector2i(2147483647, 2147483647)` [🔗](class_vector2i.md)

Max vector, a vector with all components equal to `INT32_MAX`. Can be used as an integer equivalent of [Vector2.INF](class_vector2.md).

**LEFT** = `Vector2i(-1, 0)` [🔗](class_vector2i.md)

Left unit vector. Represents the direction of left.

**RIGHT** = `Vector2i(1, 0)` [🔗](class_vector2i.md)

Right unit vector. Represents the direction of right.

**UP** = `Vector2i(0, -1)` [🔗](class_vector2i.md)

Up unit vector. Y is down in 2D, so this vector points -Y.

**DOWN** = `Vector2i(0, 1)` [🔗](class_vector2i.md)

Down unit vector. Y is down in 2D, so this vector points +Y.

----

## Property Descriptions

[int](class_int.md) **x** = `0` [🔗](class_vector2i.md)

The vector's X component. Also accessible by using the index position `[0]`.

----

[int](class_int.md) **y** = `0` [🔗](class_vector2i.md)

The vector's Y component. Also accessible by using the index position `[1]`.

----

## Constructor Descriptions

[Vector2i](class_vector2i.md) **Vector2i**() [🔗](class_vector2i.md)

Constructs a default-initialized **Vector2i** with all components set to `0`.

----

[Vector2i](class_vector2i.md) **Vector2i**(from\: [Vector2i](class_vector2i.md))

Constructs a **Vector2i** as a copy of the given **Vector2i**.

----

[Vector2i](class_vector2i.md) **Vector2i**(from\: [Vector2](class_vector2.md))

Constructs a new **Vector2i** from the given [Vector2](class_vector2.md) by truncating components' fractional parts (rounding towards zero). For a different behavior consider passing the result of [Vector2.ceil()](class_vector2.md), [Vector2.floor()](class_vector2.md) or [Vector2.round()](class_vector2.md) to this constructor instead.

----

[Vector2i](class_vector2i.md) **Vector2i**(x\: [int](class_int.md), y\: [int](class_int.md))

Constructs a new **Vector2i** from the given `x` and `y`.

----

## Method Descriptions

[Vector2i](class_vector2i.md) **abs**() |const| [🔗](class_vector2i.md)

Returns a new vector with all components in absolute values (i.e. positive).

----

[float](class_float.md) **aspect**() |const| [🔗](class_vector2i.md)

Returns the aspect ratio of this vector, the ratio of [x](class_vector2i.md) to [y](class_vector2i.md).

----

[Vector2i](class_vector2i.md) **clamp**(min\: [Vector2i](class_vector2i.md), max\: [Vector2i](class_vector2i.md)) |const| [🔗](class_vector2i.md)

Returns a new vector with all components clamped between the components of `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector2i](class_vector2i.md) **clampi**(min\: [int](class_int.md), max\: [int](class_int.md)) |const| [🔗](class_vector2i.md)

Returns a new vector with all components clamped between `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[int](class_int.md) **distance_squared_to**(to\: [Vector2i](class_vector2i.md)) |const| [🔗](class_vector2i.md)

Returns the squared [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

This method runs faster than [distance_to()](class_vector2i.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[float](class_float.md) **distance_to**(to\: [Vector2i](class_vector2i.md)) |const| [🔗](class_vector2i.md)

Returns the [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

----

[float](class_float.md) **length**() |const| [🔗](class_vector2i.md)

Returns the length (magnitude) of this vector.

----

[int](class_int.md) **length_squared**() |const| [🔗](class_vector2i.md)

Returns the squared length (squared magnitude) of this vector.

This method runs faster than [length()](class_vector2i.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[Vector2i](class_vector2i.md) **max**(with\: [Vector2i](class_vector2i.md)) |const| [🔗](class_vector2i.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector2i(maxi(x, with.x), maxi(y, with.y))`.

----

[int](class_int.md) **max_axis_index**() |const| [🔗](class_vector2i.md)

Returns the axis of the vector's highest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_X](class_vector2i.md).

----

[Vector2i](class_vector2i.md) **maxi**(with\: [int](class_int.md)) |const| [🔗](class_vector2i.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector2i(maxi(x, with), maxi(y, with))`.

----

[Vector2i](class_vector2i.md) **min**(with\: [Vector2i](class_vector2i.md)) |const| [🔗](class_vector2i.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector2i(mini(x, with.x), mini(y, with.y))`.

----

[int](class_int.md) **min_axis_index**() |const| [🔗](class_vector2i.md)

Returns the axis of the vector's lowest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_Y](class_vector2i.md).

----

[Vector2i](class_vector2i.md) **mini**(with\: [int](class_int.md)) |const| [🔗](class_vector2i.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector2i(mini(x, with), mini(y, with))`.

----

[Vector2i](class_vector2i.md) **sign**() |const| [🔗](class_vector2i.md)

Returns a new vector with each component set to `1` if it's positive, `-1` if it's negative, and `0` if it's zero. The result is identical to calling [@GlobalScope.sign()](class_@globalscope.md) on each component.

----

[Vector2i](class_vector2i.md) **snapped**(step\: [Vector2i](class_vector2i.md)) |const| [🔗](class_vector2i.md)

Returns a new vector with each component snapped to the closest multiple of the corresponding component in `step`.

----

[Vector2i](class_vector2i.md) **snappedi**(step\: [int](class_int.md)) |const| [🔗](class_vector2i.md)

Returns a new vector with each component snapped to the closest multiple of `step`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Returns `true` if the vectors are not equal.

----

[Vector2i](class_vector2i.md) **operator %**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Gets the remainder of each component of the **Vector2i** with the components of the given **Vector2i**. This operation uses truncated division, which is often not desired as it does not work well with negative numbers. Consider using [@GlobalScope.posmod()](class_@globalscope.md) instead if you want to handle negative numbers.

```
print(Vector2i(10, -20) % Vector2i(7, 8)) # Prints (3, -4)
```

----

[Vector2i](class_vector2i.md) **operator %**(right\: [int](class_int.md)) [🔗](class_vector2i.md)

Gets the remainder of each component of the **Vector2i** with the given [int](class_int.md). This operation uses truncated division, which is often not desired as it does not work well with negative numbers. Consider using [@GlobalScope.posmod()](class_@globalscope.md) instead if you want to handle negative numbers.

```
print(Vector2i(10, -20) % 7) # Prints (3, -6)
```

----

[Vector2i](class_vector2i.md) **operator ***(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Multiplies each component of the **Vector2i** by the components of the given **Vector2i**.

```
print(Vector2i(10, 20) * Vector2i(3, 4)) # Prints (30, 80)
```

----

[Vector2](class_vector2.md) **operator ***(right\: [float](class_float.md)) [🔗](class_vector2i.md)

Multiplies each component of the **Vector2i** by the given [float](class_float.md). Returns a [Vector2](class_vector2.md).

```
print(Vector2i(10, 15) * 0.9) # Prints (9.0, 13.5)
```

----

[Vector2i](class_vector2i.md) **operator ***(right\: [int](class_int.md)) [🔗](class_vector2i.md)

Multiplies each component of the **Vector2i** by the given [int](class_int.md).

----

[Vector2i](class_vector2i.md) **operator +**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Adds each component of the **Vector2i** by the components of the given **Vector2i**.

```
print(Vector2i(10, 20) + Vector2i(3, 4)) # Prints (13, 24)
```

----

[Vector2i](class_vector2i.md) **operator -**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Subtracts each component of the **Vector2i** by the components of the given **Vector2i**.

```
print(Vector2i(10, 20) - Vector2i(3, 4)) # Prints (7, 16)
```

----

[Vector2i](class_vector2i.md) **operator /**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Divides each component of the **Vector2i** by the components of the given **Vector2i**.

```
print(Vector2i(10, 20) / Vector2i(2, 5)) # Prints (5, 4)
```

----

[Vector2](class_vector2.md) **operator /**(right\: [float](class_float.md)) [🔗](class_vector2i.md)

Divides each component of the **Vector2i** by the given [float](class_float.md). Returns a [Vector2](class_vector2.md).

```
print(Vector2i(1, 2) / 2.5) # Prints (0.4, 0.8)
```

----

[Vector2i](class_vector2i.md) **operator /**(right\: [int](class_int.md)) [🔗](class_vector2i.md)

Divides each component of the **Vector2i** by the given [int](class_int.md).

----

[bool](class_bool.md) **operator <**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Compares two **Vector2i** vectors by first checking if the X value of the left vector is less than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator <=**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Compares two **Vector2i** vectors by first checking if the X value of the left vector is less than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator ==**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Returns `true` if the vectors are equal.

----

[bool](class_bool.md) **operator >**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Compares two **Vector2i** vectors by first checking if the X value of the left vector is greater than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator >=**(right\: [Vector2i](class_vector2i.md)) [🔗](class_vector2i.md)

Compares two **Vector2i** vectors by first checking if the X value of the left vector is greater than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors. This operator is useful for sorting vectors.

----

[int](class_int.md) **operator []**(index\: [int](class_int.md)) [🔗](class_vector2i.md)

Access vector components using their `index`. `v[0]` is equivalent to `v.x`, and `v[1]` is equivalent to `v.y`.

----

[Vector2i](class_vector2i.md) **operator unary+**() [🔗](class_vector2i.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Vector2i](class_vector2i.md) **operator unary-**() [🔗](class_vector2i.md)

Returns the negative value of the **Vector2i**. This is the same as writing `Vector2i(-v.x, -v.y)`. This operation flips the direction of the vector while keeping the same magnitude.
