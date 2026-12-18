---
title: "int"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_int.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_int.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_int.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ef00377e6e675c77a2c85e906623a9e8d2e1433cb132dccec9646793d666c149
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# int

A built-in type for integers.

## Description

Signed 64-bit integer type. This means that it can take values from `-2^63` to `2^63 - 1`, i.e. from `-9223372036854775808` to `9223372036854775807`. When it exceeds these bounds, it will wrap around.

**int**s can be automatically converted to [float](class_float.md)s when necessary, for example when passing them as arguments in functions. The [float](class_float.md) will be as close to the original integer as possible.

Likewise, [float](class_float.md)s can be automatically converted into **int**s. This will truncate the [float](class_float.md), discarding anything after the floating-point.

**Note:** In a boolean context, an **int** will evaluate to `false` if it equals `0`, and to `true` otherwise.

```gdscript
var x: int = 1 # x is 1
x = 4.2 # x is 4, because 4.2 gets truncated
var max_int = 9223372036854775807 # Biggest value an int can store
max_int += 1 # max_int is -9223372036854775808, because it wrapped around
```

```csharp
int x = 1; // x is 1
x = (int)4.2; // x is 4, because 4.2 gets truncated
// We use long below, because GDScript's int is 64-bit while C#'s int is 32-bit.
long maxLong = 9223372036854775807; // Biggest value a long can store
maxLong++; // maxLong is now -9223372036854775808, because it wrapped around.

// Alternatively with C#'s 32-bit int type, which has a smaller maximum value.
int maxInt = 2147483647; // Biggest value an int can store
maxInt++; // maxInt is now -2147483648, because it wrapped around
```

You can use the `0b` literal for binary representation, the `0x` literal for hexadecimal representation, and the `_` symbol to separate long numbers and improve readability.

```gdscript
var x = 0b1001 # x is 9
var y = 0xF5 # y is 245
var z = 10_000_000 # z is 10000000
```

```csharp
int x = 0b1001; // x is 9
int y = 0xF5; // y is 245
int z = 10_000_000; // z is 10000000
```

## Constructors

| [int](class_int.md) | [int](class_int.md)() |
| --- | --- |
| [int](class_int.md) | [int](class_int.md)(from\: [int](class_int.md)) |
| [int](class_int.md) | [int](class_int.md)(from\: [String](class_string.md)) |
| [int](class_int.md) | [int](class_int.md)(from\: [bool](class_bool.md)) |
| [int](class_int.md) | [int](class_int.md)(from\: [float](class_float.md)) |

## Operators

| [bool](class_bool.md) | [operator !=](class_int.md)(right\: [float](class_float.md)) |
| --- | --- |
| [bool](class_bool.md) | [operator !=](class_int.md)(right\: [int](class_int.md)) |
| [int](class_int.md) | [operator %](class_int.md)(right\: [int](class_int.md)) |
| [int](class_int.md) | [operator &](class_int.md)(right\: [int](class_int.md)) |
| [Color](class_color.md) | [operator *](class_int.md)(right\: [Color](class_color.md)) |
| [Quaternion](class_quaternion.md) | [operator *](class_int.md)(right\: [Quaternion](class_quaternion.md)) |
| [Vector2](class_vector2.md) | [operator *](class_int.md)(right\: [Vector2](class_vector2.md)) |
| [Vector2i](class_vector2i.md) | [operator *](class_int.md)(right\: [Vector2i](class_vector2i.md)) |
| [Vector3](class_vector3.md) | [operator *](class_int.md)(right\: [Vector3](class_vector3.md)) |
| [Vector3i](class_vector3i.md) | [operator *](class_int.md)(right\: [Vector3i](class_vector3i.md)) |
| [Vector4](class_vector4.md) | [operator *](class_int.md)(right\: [Vector4](class_vector4.md)) |
| [Vector4i](class_vector4i.md) | [operator *](class_int.md)(right\: [Vector4i](class_vector4i.md)) |
| [float](class_float.md) | [operator *](class_int.md)(right\: [float](class_float.md)) |
| [int](class_int.md) | [operator *](class_int.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator **](class_int.md)(right\: [float](class_float.md)) |
| [int](class_int.md) | [operator **](class_int.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator +](class_int.md)(right\: [float](class_float.md)) |
| [int](class_int.md) | [operator +](class_int.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator -](class_int.md)(right\: [float](class_float.md)) |
| [int](class_int.md) | [operator -](class_int.md)(right\: [int](class_int.md)) |
| [float](class_float.md) | [operator /](class_int.md)(right\: [float](class_float.md)) |
| [int](class_int.md) | [operator /](class_int.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [float](class_float.md)) |
| [bool](class_bool.md) | `operator \`(right\: [int](class_int.md)) |
| [int](class_int.md) | `operator \`(right\: [int](class_int.md)) |
| [bool](class_bool.md) | `operator \`(right\: [float](class_float.md)) |
| [bool](class_bool.md) | `operator \`(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator ==](class_int.md)(right\: [float](class_float.md)) |
| [bool](class_bool.md) | [operator ==](class_int.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator >](class_int.md)(right\: [float](class_float.md)) |
| [bool](class_bool.md) | [operator >](class_int.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator >=](class_int.md)(right\: [float](class_float.md)) |
| [bool](class_bool.md) | [operator >=](class_int.md)(right\: [int](class_int.md)) |
| [int](class_int.md) | [operator >>](class_int.md)(right\: [int](class_int.md)) |
| [int](class_int.md) | [operator ^](class_int.md)(right\: [int](class_int.md)) |
| [int](class_int.md) | [operator unary+](class_int.md)() |
| [int](class_int.md) | [operator unary-](class_int.md)() |
| [int](class_int.md) | [operator \|](class_int.md)(right\: [int](class_int.md)) |
| [int](class_int.md) | [operator ~](class_int.md)() |

----

## Constructor Descriptions

[int](class_int.md) **int**() [🔗](class_int.md)

Constructs an **int** set to `0`.

----

[int](class_int.md) **int**(from\: [int](class_int.md))

Constructs an **int** as a copy of the given **int**.

----

[int](class_int.md) **int**(from\: [String](class_string.md))

Constructs a new **int** from a [String](class_string.md), following the same rules as [String.to_int()](class_string.md).

----

[int](class_int.md) **int**(from\: [bool](class_bool.md))

Constructs a new **int** from a [bool](class_bool.md). `true` is converted to `1` and `false` is converted to `0`.

----

[int](class_int.md) **int**(from\: [float](class_float.md))

Constructs a new **int** from a [float](class_float.md). This will truncate the [float](class_float.md), discarding anything after the floating point.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [float](class_float.md)) [🔗](class_int.md)

Returns `true` if the **int** is not equivalent to the [float](class_float.md).

----

[bool](class_bool.md) **operator !=**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns `true` if the **int**s are not equal.

----

[int](class_int.md) **operator %**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns the remainder after dividing two **int**s. Uses truncated division, which returns a negative number if the dividend is negative. If this is not desired, consider using [@GlobalScope.posmod()](class_@globalscope.md).

```
print(6 % 2) # Prints 0
print(11 % 4) # Prints 3
print(-5 % 3) # Prints -2
```

----

[int](class_int.md) **operator &**(right\: [int](class_int.md)) [🔗](class_int.md)

Performs the bitwise `AND` operation.

```
print(0b1100 & 0b1010) # Prints 8 (binary 1000)
```

This is useful for retrieving binary flags from a variable.

```
var flags = 0b101
# Check if the first or second bit are enabled.
if flags & 0b011:
    do_stuff() # This line will run.
```

----

[Color](class_color.md) **operator ***(right\: [Color](class_color.md)) [🔗](class_int.md)

Multiplies each component of the [Color](class_color.md) by the **int**.

----

[Quaternion](class_quaternion.md) **operator ***(right\: [Quaternion](class_quaternion.md)) [🔗](class_int.md)

Multiplies each component of the [Quaternion](class_quaternion.md) by the **int**. This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[Vector2](class_vector2.md) **operator ***(right\: [Vector2](class_vector2.md)) [🔗](class_int.md)

Multiplies each component of the [Vector2](class_vector2.md) by the **int**.

```
print(2 * Vector2(1, 4)) # Prints (2, 8)
```

----

[Vector2i](class_vector2i.md) **operator ***(right\: [Vector2i](class_vector2i.md)) [🔗](class_int.md)

Multiplies each component of the [Vector2i](class_vector2i.md) by the **int**.

----

[Vector3](class_vector3.md) **operator ***(right\: [Vector3](class_vector3.md)) [🔗](class_int.md)

Multiplies each component of the [Vector3](class_vector3.md) by the **int**.

----

[Vector3i](class_vector3i.md) **operator ***(right\: [Vector3i](class_vector3i.md)) [🔗](class_int.md)

Multiplies each component of the [Vector3i](class_vector3i.md) by the **int**.

----

[Vector4](class_vector4.md) **operator ***(right\: [Vector4](class_vector4.md)) [🔗](class_int.md)

Multiplies each component of the [Vector4](class_vector4.md) by the **int**.

----

[Vector4i](class_vector4i.md) **operator ***(right\: [Vector4i](class_vector4i.md)) [🔗](class_int.md)

Multiplies each component of the [Vector4i](class_vector4i.md) by the **int**.

----

[float](class_float.md) **operator ***(right\: [float](class_float.md)) [🔗](class_int.md)

Multiplies the [float](class_float.md) by the **int**. The result is a [float](class_float.md).

----

[int](class_int.md) **operator ***(right\: [int](class_int.md)) [🔗](class_int.md)

Multiplies the two **int**s.

----

[float](class_float.md) **operator ****(right\: [float](class_float.md)) [🔗](class_int.md)

Raises an **int** to a power of a [float](class_float.md). The result is a [float](class_float.md).

```
print(2 ** 0.5) # Prints 1.4142135623731
```

----

[int](class_int.md) **operator ****(right\: [int](class_int.md)) [🔗](class_int.md)

Raises the left **int** to a power of the right **int**.

```
print(3 ** 4) # Prints 81
```

----

[float](class_float.md) **operator +**(right\: [float](class_float.md)) [🔗](class_int.md)

Adds the **int** and the [float](class_float.md). The result is a [float](class_float.md).

----

[int](class_int.md) **operator +**(right\: [int](class_int.md)) [🔗](class_int.md)

Adds the two **int**s.

----

[float](class_float.md) **operator -**(right\: [float](class_float.md)) [🔗](class_int.md)

Subtracts the [float](class_float.md) from the **int**. The result is a [float](class_float.md).

----

[int](class_int.md) **operator -**(right\: [int](class_int.md)) [🔗](class_int.md)

Subtracts the two **int**s.

----

[float](class_float.md) **operator /**(right\: [float](class_float.md)) [🔗](class_int.md)

Divides the **int** by the [float](class_float.md). The result is a [float](class_float.md).

```
print(10 / 3.0) # Prints 3.33333333333333
```

----

[int](class_int.md) **operator /**(right\: [int](class_int.md)) [🔗](class_int.md)

Divides the two **int**s. The result is an **int**. This will truncate the [float](class_float.md), discarding anything after the floating point.

```
print(6 / 2) # Prints 3
print(5 / 3) # Prints 1
```

----

[bool](class_bool.md) **operator <**(right\: [float](class_float.md)) [🔗](class_int.md)

Returns `true` if the **int** is less than the [float](class_float.md).

----

[bool](class_bool.md) **operator <**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns `true` if the left **int** is less than the right **int**.

----

[int](class_int.md) **operator <<**(right\: [int](class_int.md)) [🔗](class_int.md)

Performs the bitwise shift left operation. Effectively the same as multiplying by a power of 2.

```
print(0b1010 << 1) # Prints 20 (binary 10100)
print(0b1010 << 3) # Prints 80 (binary 1010000)
```

----

[bool](class_bool.md) **operator <=**(right\: [float](class_float.md)) [🔗](class_int.md)

Returns `true` if the **int** is less than or equal to the [float](class_float.md).

----

[bool](class_bool.md) **operator <=**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns `true` if the left **int** is less than or equal to the right **int**.

----

[bool](class_bool.md) **operator ==**(right\: [float](class_float.md)) [🔗](class_int.md)

Returns `true` if the **int** is equal to the [float](class_float.md).

----

[bool](class_bool.md) **operator ==**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns `true` if the two **int**s are equal.

----

[bool](class_bool.md) **operator >**(right\: [float](class_float.md)) [🔗](class_int.md)

Returns `true` if the **int** is greater than the [float](class_float.md).

----

[bool](class_bool.md) **operator >**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns `true` if the left **int** is greater than the right **int**.

----

[bool](class_bool.md) **operator >=**(right\: [float](class_float.md)) [🔗](class_int.md)

Returns `true` if the **int** is greater than or equal to the [float](class_float.md).

----

[bool](class_bool.md) **operator >=**(right\: [int](class_int.md)) [🔗](class_int.md)

Returns `true` if the left **int** is greater than or equal to the right **int**.

----

[int](class_int.md) **operator >>**(right\: [int](class_int.md)) [🔗](class_int.md)

Performs the bitwise shift right operation. Effectively the same as dividing by a power of 2.

```
print(0b1010 >> 1) # Prints 5 (binary 101)
print(0b1010 >> 2) # Prints 2 (binary 10)
```

----

[int](class_int.md) **operator ^**(right\: [int](class_int.md)) [🔗](class_int.md)

Performs the bitwise `XOR` operation.

```
print(0b1100 ^ 0b1010) # Prints 6 (binary 110)
```

----

[int](class_int.md) **operator unary+**() [🔗](class_int.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[int](class_int.md) **operator unary-**() [🔗](class_int.md)

Returns the negated value of the **int**. If positive, turns the number negative. If negative, turns the number positive. If zero, does nothing.

----

[int](class_int.md) **operator |**(right\: [int](class_int.md)) [🔗](class_int.md)

Performs the bitwise `OR` operation.

```
print(0b1100 | 0b1010) # Prints 14 (binary 1110)
```

This is useful for storing binary flags in a variable.

```
var flags = 0
flags |= 0b101 # Turn the first and third bits on.
```

----

[int](class_int.md) **operator ~**() [🔗](class_int.md)

Performs the bitwise `NOT` operation on the **int**. Due to [2's complement](https://en.wikipedia.org/wiki/Two%27s_complement), it's effectively equal to `-(int + 1)`.

```
print(~4) # Prints -5
print(~(-7)) # Prints 6
```
