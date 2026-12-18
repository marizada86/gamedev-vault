---
title: "Vector3i"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vector3i.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vector3i.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vector3i.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fe756f6a4cc2b8376ea42c58e3f8e6a6d985d4519ddc003e0a849f58e199c257
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Vector3i

A 3D vector using integer coordinates.

## Description

A 3-element structure that can be used to represent 3D grid coordinates or any other triplet of integers.

It uses integer coordinates and is therefore preferable to [Vector3](class_vector3.md) when exact precision is required. Note that the values are limited to 32 bits, and unlike [Vector3](class_vector3.md) this cannot be configured with an engine build option. Use [int](class_int.md) or [PackedInt64Array](class_packedint64array.md) if 64-bit values are needed.

**Note:** In a boolean context, a Vector3i will evaluate to `false` if it's equal to `Vector3i(0, 0, 0)`. Otherwise, a Vector3i will always evaluate to `true`.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Vector math](../tutorials/math/vector_math.md)

- [3Blue1Brown Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)

## Properties

| [int](class_int.md) | [x](class_vector3i.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [y](class_vector3i.md) | `0` |
| [int](class_int.md) | [z](class_vector3i.md) | `0` |

## Constructors

| [Vector3i](class_vector3i.md) | [Vector3i](class_vector3i.md)() |
| --- | --- |
| [Vector3i](class_vector3i.md) | [Vector3i](class_vector3i.md)(from\: [Vector3i](class_vector3i.md)) |
| [Vector3i](class_vector3i.md) | [Vector3i](class_vector3i.md)(from\: [Vector3](class_vector3.md)) |
| [Vector3i](class_vector3i.md) | [Vector3i](class_vector3i.md)(x\: [int](class_int.md), y\: [int](class_int.md), z\: [int](class_int.md)) |

## Methods

| [Vector3i](class_vector3i.md) | [abs](class_vector3i.md)() \|const\| |
| --- | --- |
| [Vector3i](class_vector3i.md) | [clamp](class_vector3i.md)(min\: [Vector3i](class_vector3i.md), max\: [Vector3i](class_vector3i.md)) \|const\| |
| [Vector3i](class_vector3i.md) | [clampi](class_vector3i.md)(min\: [int](class_int.md), max\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [distance_squared_to](class_vector3i.md)(to\: [Vector3i](class_vector3i.md)) \|const\| |
| [float](class_float.md) | [distance_to](class_vector3i.md)(to\: [Vector3i](class_vector3i.md)) \|const\| |
| [float](class_float.md) | [length](class_vector3i.md)() \|const\| |
| [int](class_int.md) | [length_squared](class_vector3i.md)() \|const\| |
| [Vector3i](class_vector3i.md) | [max](class_vector3i.md)(with\: [Vector3i](class_vector3i.md)) \|const\| |
| [int](class_int.md) | [max_axis_index](class_vector3i.md)() \|const\| |
| [Vector3i](class_vector3i.md) | [maxi](class_vector3i.md)(with\: [int](class_int.md)) \|const\| |
| [Vector3i](class_vector3i.md) | [min](class_vector3i.md)(with\: [Vector3i](class_vector3i.md)) \|const\| |
| [int](class_int.md) | [min_axis_index](class_vector3i.md)() \|const\| |
| [Vector3i](class_vector3i.md) | [mini](class_vector3i.md)(with\: [int](class_int.md)) \|const\| |
| [Vector3i](class_vector3i.md) | [sign](class_vector3i.md)() \|const\| |
| [Vector3i](class_vector3i.md) | [snapped](class_vector3i.md)(step\: [Vector3i](class_vector3i.md)) \|const\| |
| [Vector3i](class_vector3i.md) | [snappedi](class_vector3i.md)(step\: [int](class_int.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| --- | --- |
| [Vector3i](class_vector3i.md) | [operator %](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector3i](class_vector3i.md) | [operator %](class_vector3i.md)(right\: [int](class_int.md)) |
| [Vector3i](class_vector3i.md) | [operator *](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector3](class_vector3.md) | [operator *](class_vector3i.md)(right\: [float](class_float.md)) |
| [Vector3i](class_vector3i.md) | [operator *](class_vector3i.md)(right\: [int](class_int.md)) |
| [Vector3i](class_vector3i.md) | [operator +](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector3i](class_vector3i.md) | [operator -](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector3i](class_vector3i.md) | [operator /](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector3](class_vector3.md) | [operator /](class_vector3i.md)(right\: [float](class_float.md)) |
| [Vector3i](class_vector3i.md) | [operator /](class_vector3i.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector3i](class_vector3i.md)) |
| [bool](class_bool.md) | `operator \`(right\: [Vector3i](class_vector3i.md)) |
| [bool](class_bool.md) | [operator ==](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [bool](class_bool.md) | [operator >](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [bool](class_bool.md) | [operator >=](class_vector3i.md)(right\: [Vector3i](class_vector3i.md)) |
| [int](class_int.md) | [operator []](class_vector3i.md)(index\: [int](class_int.md)) |
| [Vector3i](class_vector3i.md) | [operator unary+](class_vector3i.md)() |
| [Vector3i](class_vector3i.md) | [operator unary-](class_vector3i.md)() |

----

## Enumerations

enum **Axis**: [🔗](class_vector3i.md)

[Axis](class_vector3i.md) **AXIS_X** = `0`

Enumerated value for the X axis. Returned by [max_axis_index()](class_vector3i.md) and [min_axis_index()](class_vector3i.md).

[Axis](class_vector3i.md) **AXIS_Y** = `1`

Enumerated value for the Y axis. Returned by [max_axis_index()](class_vector3i.md) and [min_axis_index()](class_vector3i.md).

[Axis](class_vector3i.md) **AXIS_Z** = `2`

Enumerated value for the Z axis. Returned by [max_axis_index()](class_vector3i.md) and [min_axis_index()](class_vector3i.md).

----

## Constants

**ZERO** = `Vector3i(0, 0, 0)` [🔗](class_vector3i.md)

Zero vector, a vector with all components set to `0`.

**ONE** = `Vector3i(1, 1, 1)` [🔗](class_vector3i.md)

One vector, a vector with all components set to `1`.

**MIN** = `Vector3i(-2147483648, -2147483648, -2147483648)` [🔗](class_vector3i.md)

Min vector, a vector with all components equal to `INT32_MIN`. Can be used as a negative integer equivalent of [Vector3.INF](class_vector3.md).

**MAX** = `Vector3i(2147483647, 2147483647, 2147483647)` [🔗](class_vector3i.md)

Max vector, a vector with all components equal to `INT32_MAX`. Can be used as an integer equivalent of [Vector3.INF](class_vector3.md).

**LEFT** = `Vector3i(-1, 0, 0)` [🔗](class_vector3i.md)

Left unit vector. Represents the local direction of left, and the global direction of west.

**RIGHT** = `Vector3i(1, 0, 0)` [🔗](class_vector3i.md)

Right unit vector. Represents the local direction of right, and the global direction of east.

**UP** = `Vector3i(0, 1, 0)` [🔗](class_vector3i.md)

Up unit vector.

**DOWN** = `Vector3i(0, -1, 0)` [🔗](class_vector3i.md)

Down unit vector.

**FORWARD** = `Vector3i(0, 0, -1)` [🔗](class_vector3i.md)

Forward unit vector. Represents the local direction of forward, and the global direction of north.

**BACK** = `Vector3i(0, 0, 1)` [🔗](class_vector3i.md)

Back unit vector. Represents the local direction of back, and the global direction of south.

----

## Property Descriptions

[int](class_int.md) **x** = `0` [🔗](class_vector3i.md)

The vector's X component. Also accessible by using the index position `[0]`.

----

[int](class_int.md) **y** = `0` [🔗](class_vector3i.md)

The vector's Y component. Also accessible by using the index position `[1]`.

----

[int](class_int.md) **z** = `0` [🔗](class_vector3i.md)

The vector's Z component. Also accessible by using the index position `[2]`.

----

## Constructor Descriptions

[Vector3i](class_vector3i.md) **Vector3i**() [🔗](class_vector3i.md)

Constructs a default-initialized **Vector3i** with all components set to `0`.

----

[Vector3i](class_vector3i.md) **Vector3i**(from\: [Vector3i](class_vector3i.md))

Constructs a **Vector3i** as a copy of the given **Vector3i**.

----

[Vector3i](class_vector3i.md) **Vector3i**(from\: [Vector3](class_vector3.md))

Constructs a new **Vector3i** from the given [Vector3](class_vector3.md) by truncating components' fractional parts (rounding towards zero). For a different behavior consider passing the result of [Vector3.ceil()](class_vector3.md), [Vector3.floor()](class_vector3.md) or [Vector3.round()](class_vector3.md) to this constructor instead.

----

[Vector3i](class_vector3i.md) **Vector3i**(x\: [int](class_int.md), y\: [int](class_int.md), z\: [int](class_int.md))

Returns a **Vector3i** with the given components.

----

## Method Descriptions

[Vector3i](class_vector3i.md) **abs**() |const| [🔗](class_vector3i.md)

Returns a new vector with all components in absolute values (i.e. positive).

----

[Vector3i](class_vector3i.md) **clamp**(min\: [Vector3i](class_vector3i.md), max\: [Vector3i](class_vector3i.md)) |const| [🔗](class_vector3i.md)

Returns a new vector with all components clamped between the components of `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Vector3i](class_vector3i.md) **clampi**(min\: [int](class_int.md), max\: [int](class_int.md)) |const| [🔗](class_vector3i.md)

Returns a new vector with all components clamped between `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[int](class_int.md) **distance_squared_to**(to\: [Vector3i](class_vector3i.md)) |const| [🔗](class_vector3i.md)

Returns the squared [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

This method runs faster than [distance_to()](class_vector3i.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[float](class_float.md) **distance_to**(to\: [Vector3i](class_vector3i.md)) |const| [🔗](class_vector3i.md)

Returns the [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance) between this vector and `to`.

----

[float](class_float.md) **length**() |const| [🔗](class_vector3i.md)

Returns the length (magnitude) of this vector.

----

[int](class_int.md) **length_squared**() |const| [🔗](class_vector3i.md)

Returns the squared length (squared magnitude) of this vector.

This method runs faster than [length()](class_vector3i.md), so prefer it if you need to compare vectors or need the squared distance for some formula.

----

[Vector3i](class_vector3i.md) **max**(with\: [Vector3i](class_vector3i.md)) |const| [🔗](class_vector3i.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector3i(maxi(x, with.x), maxi(y, with.y), maxi(z, with.z))`.

----

[int](class_int.md) **max_axis_index**() |const| [🔗](class_vector3i.md)

Returns the axis of the vector's highest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_X](class_vector3i.md).

----

[Vector3i](class_vector3i.md) **maxi**(with\: [int](class_int.md)) |const| [🔗](class_vector3i.md)

Returns the component-wise maximum of this and `with`, equivalent to `Vector3i(maxi(x, with), maxi(y, with), maxi(z, with))`.

----

[Vector3i](class_vector3i.md) **min**(with\: [Vector3i](class_vector3i.md)) |const| [🔗](class_vector3i.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector3i(mini(x, with.x), mini(y, with.y), mini(z, with.z))`.

----

[int](class_int.md) **min_axis_index**() |const| [🔗](class_vector3i.md)

Returns the axis of the vector's lowest value. See `AXIS_*` constants. If all components are equal, this method returns [AXIS_Z](class_vector3i.md).

----

[Vector3i](class_vector3i.md) **mini**(with\: [int](class_int.md)) |const| [🔗](class_vector3i.md)

Returns the component-wise minimum of this and `with`, equivalent to `Vector3i(mini(x, with), mini(y, with), mini(z, with))`.

----

[Vector3i](class_vector3i.md) **sign**() |const| [🔗](class_vector3i.md)

Returns a new vector with each component set to `1` if it's positive, `-1` if it's negative, and `0` if it's zero. The result is identical to calling [@GlobalScope.sign()](class_@globalscope.md) on each component.

----

[Vector3i](class_vector3i.md) **snapped**(step\: [Vector3i](class_vector3i.md)) |const| [🔗](class_vector3i.md)

Returns a new vector with each component snapped to the closest multiple of the corresponding component in `step`.

----

[Vector3i](class_vector3i.md) **snappedi**(step\: [int](class_int.md)) |const| [🔗](class_vector3i.md)

Returns a new vector with each component snapped to the closest multiple of `step`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Returns `true` if the vectors are not equal.

----

[Vector3i](class_vector3i.md) **operator %**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Gets the remainder of each component of the **Vector3i** with the components of the given **Vector3i**. This operation uses truncated division, which is often not desired as it does not work well with negative numbers. Consider using [@GlobalScope.posmod()](class_@globalscope.md) instead if you want to handle negative numbers.

```
print(Vector3i(10, -20, 30) % Vector3i(7, 8, 9)) # Prints (3, -4, 3)
```

----

[Vector3i](class_vector3i.md) **operator %**(right\: [int](class_int.md)) [🔗](class_vector3i.md)

Gets the remainder of each component of the **Vector3i** with the given [int](class_int.md). This operation uses truncated division, which is often not desired as it does not work well with negative numbers. Consider using [@GlobalScope.posmod()](class_@globalscope.md) instead if you want to handle negative numbers.

```
print(Vector3i(10, -20, 30) % 7) # Prints (3, -6, 2)
```

----

[Vector3i](class_vector3i.md) **operator ***(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Multiplies each component of the **Vector3i** by the components of the given **Vector3i**.

```
print(Vector3i(10, 20, 30) * Vector3i(3, 4, 5)) # Prints (30, 80, 150)
```

----

[Vector3](class_vector3.md) **operator ***(right\: [float](class_float.md)) [🔗](class_vector3i.md)

Multiplies each component of the **Vector3i** by the given [float](class_float.md). Returns a [Vector3](class_vector3.md).

```
print(Vector3i(10, 15, 20) * 0.9) # Prints (9.0, 13.5, 18.0)
```

----

[Vector3i](class_vector3i.md) **operator ***(right\: [int](class_int.md)) [🔗](class_vector3i.md)

Multiplies each component of the **Vector3i** by the given [int](class_int.md).

----

[Vector3i](class_vector3i.md) **operator +**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Adds each component of the **Vector3i** by the components of the given **Vector3i**.

```
print(Vector3i(10, 20, 30) + Vector3i(3, 4, 5)) # Prints (13, 24, 35)
```

----

[Vector3i](class_vector3i.md) **operator -**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Subtracts each component of the **Vector3i** by the components of the given **Vector3i**.

```
print(Vector3i(10, 20, 30) - Vector3i(3, 4, 5)) # Prints (7, 16, 25)
```

----

[Vector3i](class_vector3i.md) **operator /**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Divides each component of the **Vector3i** by the components of the given **Vector3i**.

```
print(Vector3i(10, 20, 30) / Vector3i(2, 5, 3)) # Prints (5, 4, 10)
```

----

[Vector3](class_vector3.md) **operator /**(right\: [float](class_float.md)) [🔗](class_vector3i.md)

Divides each component of the **Vector3i** by the given [float](class_float.md). Returns a [Vector3](class_vector3.md).

```
print(Vector3i(1, 2, 3) / 2.5) # Prints (0.4, 0.8, 1.2)
```

----

[Vector3i](class_vector3i.md) **operator /**(right\: [int](class_int.md)) [🔗](class_vector3i.md)

Divides each component of the **Vector3i** by the given [int](class_int.md).

----

[bool](class_bool.md) **operator <**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Compares two **Vector3i** vectors by first checking if the X value of the left vector is less than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator <=**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Compares two **Vector3i** vectors by first checking if the X value of the left vector is less than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator ==**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Returns `true` if the vectors are equal.

----

[bool](class_bool.md) **operator >**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Compares two **Vector3i** vectors by first checking if the X value of the left vector is greater than the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

----

[bool](class_bool.md) **operator >=**(right\: [Vector3i](class_vector3i.md)) [🔗](class_vector3i.md)

Compares two **Vector3i** vectors by first checking if the X value of the left vector is greater than or equal to the X value of the `right` vector. If the X values are exactly equal, then it repeats this check with the Y values of the two vectors, and then with the Z values. This operator is useful for sorting vectors.

----

[int](class_int.md) **operator []**(index\: [int](class_int.md)) [🔗](class_vector3i.md)

Access vector components using their `index`. `v[0]` is equivalent to `v.x`, `v[1]` is equivalent to `v.y`, and `v[2]` is equivalent to `v.z`.

----

[Vector3i](class_vector3i.md) **operator unary+**() [🔗](class_vector3i.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Vector3i](class_vector3i.md) **operator unary-**() [🔗](class_vector3i.md)

Returns the negative value of the **Vector3i**. This is the same as writing `Vector3i(-v.x, -v.y, -v.z)`. This operation flips the direction of the vector while keeping the same magnitude.
