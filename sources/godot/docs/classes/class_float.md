---
title: "float"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_float.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_float.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_float.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a482c7e5a1fb1685b745f52b0b7b59d65bb855e58f8a7b50edcd6109634467e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# float

A built-in type for floating-point numbers.

## Description

The **float** built-in type is a 64-bit double-precision floating-point number, equivalent to `double` in C++. This type has 14 reliable decimal digits of precision. The maximum value of **float** is approximately `1.79769e308`, and the minimum is approximately `-1.79769e308`.

Many methods and properties in the engine use 32-bit single-precision floating-point numbers instead, equivalent to `float` in C++, which have 6 reliable decimal digits of precision. For data structures such as [Vector2](class_vector2.md) and [Vector3](class_vector3.md), Godot uses 32-bit floating-point numbers by default, but it can be changed to use 64-bit doubles if Godot is compiled with the `precision=double` option.

Math done using the **float** type is not guaranteed to be exact and will often result in small errors. You should usually use the [@GlobalScope.is_equal_approx()](class_@globalscope.md) and [@GlobalScope.is_zero_approx()](class_@globalscope.md) methods instead of `==` to compare **float** values for equality.

**Note:** In a boolean context, a **float** will evaluate to `false` if it's exactly equal to `0.0`, and to `true` otherwise.

## Tutorials

- [Wikipedia: Double-precision floating-point format](https://en.wikipedia.org/wiki/Double-precision_floating-point_format)

- [Wikipedia: Single-precision floating-point format](https://en.wikipedia.org/wiki/Single-precision_floating-point_format)

## Constructors

| [float](class_float.md) | [float](class_float.md)() |
| --- | --- |
| [float](class_float.md) | [float](class_float.md)(from\: [float](class_float.md)) |
| [float](class_float.md) | [float](class_float.md)(from\: [String](class_string.md)) |
| [float](class_float.md) | [float](class_float.md)(from\: [bool](class_bool.md)) |
| [float](class_float.md) | [float](class_float.md)(from\: [int](class_int.md)) |

## Operators

| [bool](class_bool.md) | [operator !=](class_float.md)(right\: [float](class_float.md)) |
| --- | --- |
| [bool](class_bool.md) | [operator !=](class_float.md)(right\: [int](class_int.md)) |
| [Color](class_color.md) | [operator *](class_float.md)(right\: [Color](class_color.md)) |
| [Quaternion](class_quaternion.md) | [operator *](class_float.md)(right\: [Quaternion](class_quaternion.md)) |
| [Vector2](class_vector2.md) | [operator *](class_float.md)(right\: [Vector2](class_vector2.md)) |
| [Vector2](class_vector2.md) | [operator *](class_float.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector3](class_vector3.md) | [operator *](class_float.md)(right\: [Vector3](class_vector3.md)) |
| [Vector3](class_vector3.md) | [operator *](class_float.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector4](class_vector4.md) | [operator *](class_float.md)(right\: [Vector4](class_vector4.md)) |
| [Vector4](class_vector4.md) | [operator *](class_float.md)(right\: [Vector4i](class_vector4i.md)) |
| [float](class_float.md) | [operator *](class_float.md)(right\: [float](class_float.md)) |
| [float](class_float.md) | [operator *](class_float.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator **](class_float.md)(right\: [float](class_float.md)) |
| [float](class_float.md) | [operator **](class_float.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator +](class_float.md)(right\: [float](class_float.md)) |
| [float](class_float.md) | [operator +](class_float.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator -](class_float.md)(right\: [float](class_float.md)) |
| [float](class_float.md) | [operator -](class_float.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator /](class_float.md)(right\: [float](class_float.md)) |
| [float](class_float.md) | [operator /](class_float.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [float](class_float.md)) |
| [bool](class_bool.md) | `operator \`(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [float](class_float.md)) |
| [bool](class_bool.md) | `operator \`(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator ==](class_float.md)(right\: [float](class_float.md)) |
| [bool](class_bool.md) | [operator ==](class_float.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator >](class_float.md)(right\: [float](class_float.md)) |
| [bool](class_bool.md) | [operator >](class_float.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator >=](class_float.md)(right\: [float](class_float.md)) |
| [bool](class_bool.md) | [operator >=](class_float.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator unary+](class_float.md)() |
| [float](class_float.md) | [operator unary-](class_float.md)() |

----

## Constructor Descriptions

[float](class_float.md) **float**() [🔗](class_float.md)

Constructs a default-initialized **float** set to `0.0`.

----

[float](class_float.md) **float**(from\: [float](class_float.md))

Constructs a **float** as a copy of the given **float**.

----

[float](class_float.md) **float**(from\: [String](class_string.md))

Converts a [String](class_string.md) to a **float**, following the same rules as [String.to_float()](class_string.md).

----

[float](class_float.md) **float**(from\: [bool](class_bool.md))

Cast a [bool](class_bool.md) value to a floating-point value, `float(true)` will be equal to 1.0 and `float(false)` will be equal to 0.0.

----

[float](class_float.md) **float**(from\: [int](class_int.md))

Cast an [int](class_int.md) value to a floating-point value, `float(1)` will be equal to `1.0`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [float](class_float.md)) [🔗](class_float.md)

Returns `true` if two floats are different from each other.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator !=**(right\: [int](class_int.md)) [🔗](class_float.md)

Returns `true` if the integer has different value than the float.

----

[Color](class_color.md) **operator ***(right\: [Color](class_color.md)) [🔗](class_float.md)

Multiplies each component of the [Color](class_color.md), including the alpha, by the given **float**.

```
print(1.5 * Color(0.5, 0.5, 0.5)) # Prints (0.75, 0.75, 0.75, 1.5)
```

----

[Quaternion](class_quaternion.md) **operator ***(right\: [Quaternion](class_quaternion.md)) [🔗](class_float.md)

Multiplies each component of the [Quaternion](class_quaternion.md) by the given **float**. This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[Vector2](class_vector2.md) **operator ***(right\: [Vector2](class_vector2.md)) [🔗](class_float.md)

Multiplies each component of the [Vector2](class_vector2.md) by the given **float**.

```
print(2.5 * Vector2(1, 3)) # Prints (2.5, 7.5)
```

----

[Vector2](class_vector2.md) **operator ***(right\: [Vector2i](class_vector2i.md)) [🔗](class_float.md)

Multiplies each component of the [Vector2i](class_vector2i.md) by the given **float**. Returns a [Vector2](class_vector2.md).

```
print(0.9 * Vector2i(10, 15)) # Prints (9.0, 13.5)
```

----

[Vector3](class_vector3.md) **operator ***(right\: [Vector3](class_vector3.md)) [🔗](class_float.md)

Multiplies each component of the [Vector3](class_vector3.md) by the given **float**.

----

[Vector3](class_vector3.md) **operator ***(right\: [Vector3i](class_vector3i.md)) [🔗](class_float.md)

Multiplies each component of the [Vector3i](class_vector3i.md) by the given **float**. Returns a [Vector3](class_vector3.md).

```
print(0.9 * Vector3i(10, 15, 20)) # Prints (9.0, 13.5, 18.0)
```

----

[Vector4](class_vector4.md) **operator ***(right\: [Vector4](class_vector4.md)) [🔗](class_float.md)

Multiplies each component of the [Vector4](class_vector4.md) by the given **float**.

----

[Vector4](class_vector4.md) **operator ***(right\: [Vector4i](class_vector4i.md)) [🔗](class_float.md)

Multiplies each component of the [Vector4i](class_vector4i.md) by the given **float**. Returns a [Vector4](class_vector4.md).

```
print(0.9 * Vector4i(10, 15, 20, -10)) # Prints (9.0, 13.5, 18.0, -9.0)
```

----

[float](class_float.md) **operator ***(right\: [float](class_float.md)) [🔗](class_float.md)

Multiplies two **float**s.

----

[float](class_float.md) **operator ***(right\: [int](class_int.md)) [🔗](class_float.md)

Multiplies a **float** and an [int](class_int.md). The result is a **float**.

----

[float](class_float.md) **operator ****(right\: [float](class_float.md)) [🔗](class_float.md)

Raises a **float** to a power of a **float**.

```
print(39.0625**0.25) # 2.5
```

----

[float](class_float.md) **operator ****(right\: [int](class_int.md)) [🔗](class_float.md)

Raises a **float** to a power of an [int](class_int.md). The result is a **float**.

```
print(0.9**3) # 0.729
```

----

[float](class_float.md) **operator +**(right\: [float](class_float.md)) [🔗](class_float.md)

Adds two floats.

----

[float](class_float.md) **operator +**(right\: [int](class_int.md)) [🔗](class_float.md)

Adds a **float** and an [int](class_int.md). The result is a **float**.

----

[float](class_float.md) **operator -**(right\: [float](class_float.md)) [🔗](class_float.md)

Subtracts a float from a float.

----

[float](class_float.md) **operator -**(right\: [int](class_int.md)) [🔗](class_float.md)

Subtracts an [int](class_int.md) from a **float**. The result is a **float**.

----

[float](class_float.md) **operator /**(right\: [float](class_float.md)) [🔗](class_float.md)

Divides two floats.

----

[float](class_float.md) **operator /**(right\: [int](class_int.md)) [🔗](class_float.md)

Divides a **float** by an [int](class_int.md). The result is a **float**.

----

[bool](class_bool.md) **operator <**(right\: [float](class_float.md)) [🔗](class_float.md)

Returns `true` if the left float is less than the right one.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator <**(right\: [int](class_int.md)) [🔗](class_float.md)

Returns `true` if this **float** is less than the given [int](class_int.md).

----

[bool](class_bool.md) **operator <=**(right\: [float](class_float.md)) [🔗](class_float.md)

Returns `true` if the left float is less than or equal to the right one.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator <=**(right\: [int](class_int.md)) [🔗](class_float.md)

Returns `true` if this **float** is less than or equal to the given [int](class_int.md).

----

[bool](class_bool.md) **operator ==**(right\: [float](class_float.md)) [🔗](class_float.md)

Returns `true` if both floats are exactly equal.

**Note:** Due to floating-point precision errors, consider using [@GlobalScope.is_equal_approx()](class_@globalscope.md) or [@GlobalScope.is_zero_approx()](class_@globalscope.md) instead, which are more reliable.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator ==**(right\: [int](class_int.md)) [🔗](class_float.md)

Returns `true` if the **float** and the given [int](class_int.md) are equal.

----

[bool](class_bool.md) **operator >**(right\: [float](class_float.md)) [🔗](class_float.md)

Returns `true` if the left float is greater than the right one.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator >**(right\: [int](class_int.md)) [🔗](class_float.md)

Returns `true` if this **float** is greater than the given [int](class_int.md).

----

[bool](class_bool.md) **operator >=**(right\: [float](class_float.md)) [🔗](class_float.md)

Returns `true` if the left float is greater than or equal to the right one.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this operator may not be accurate if NaNs are included.

----

[bool](class_bool.md) **operator >=**(right\: [int](class_int.md)) [🔗](class_float.md)

Returns `true` if this **float** is greater than or equal to the given [int](class_int.md).

----

[float](class_float.md) **operator unary+**() [🔗](class_float.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[float](class_float.md) **operator unary-**() [🔗](class_float.md)

Returns the negative value of the **float**. If positive, turns the number negative. If negative, turns the number positive. With floats, the number zero can be either positive or negative.
