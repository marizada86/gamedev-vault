---
title: "Rect2i"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rect2i.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rect2i.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rect2i.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c5bca2bf8ada642b3deb136ccf314e81bb22a8705b1c2896a82b438163827ce2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Rect2i

A 2D axis-aligned bounding box using integer coordinates.

## Description

The **Rect2i** built-in [Variant](class_variant.md) type represents an axis-aligned rectangle in a 2D space, using integer coordinates. It is defined by its [position](class_rect2i.md) and [size](class_rect2i.md), which are [Vector2i](class_vector2i.md). Because it does not rotate, it is frequently used for fast overlap tests (see [intersects()](class_rect2i.md)).

For floating-point coordinates, see [Rect2](class_rect2.md).

**Note:** Negative values for [size](class_rect2i.md) are not supported. With negative size, most **Rect2i** methods do not work correctly. Use [abs()](class_rect2i.md) to get an equivalent **Rect2i** with a non-negative size.

**Note:** In a boolean context, a **Rect2i** evaluates to `false` if both [position](class_rect2i.md) and [size](class_rect2i.md) are zero (equal to [Vector2i.ZERO](class_vector2i.md)). Otherwise, it always evaluates to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Vector math](../tutorials/math/vector_math.md)

## Properties

| [Vector2i](class_vector2i.md) | [end](class_rect2i.md) | `Vector2i(0, 0)` |
| --- | --- | --- |
| [Vector2i](class_vector2i.md) | [position](class_rect2i.md) | `Vector2i(0, 0)` |
| [Vector2i](class_vector2i.md) | [size](class_rect2i.md) | `Vector2i(0, 0)` |

## Constructors

| [Rect2i](class_rect2i.md) | [Rect2i](class_rect2i.md)() |
| --- | --- |
| [Rect2i](class_rect2i.md) | [Rect2i](class_rect2i.md)(from\: [Rect2i](class_rect2i.md)) |
| [Rect2i](class_rect2i.md) | [Rect2i](class_rect2i.md)(from\: [Rect2](class_rect2.md)) |
| [Rect2i](class_rect2i.md) | [Rect2i](class_rect2i.md)(position\: [Vector2i](class_vector2i.md), size\: [Vector2i](class_vector2i.md)) |
| [Rect2i](class_rect2i.md) | [Rect2i](class_rect2i.md)(x\: [int](class_int.md), y\: [int](class_int.md), width\: [int](class_int.md), height\: [int](class_int.md)) |

## Methods

| [Rect2i](class_rect2i.md) | [abs](class_rect2i.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [encloses](class_rect2i.md)(b\: [Rect2i](class_rect2i.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [expand](class_rect2i.md)(to\: [Vector2i](class_vector2i.md)) \|const\| |
| [int](class_int.md) | [get_area](class_rect2i.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [get_center](class_rect2i.md)() \|const\| |
| [Rect2i](class_rect2i.md) | [grow](class_rect2i.md)(amount\: [int](class_int.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [grow_individual](class_rect2i.md)(left\: [int](class_int.md), top\: [int](class_int.md), right\: [int](class_int.md), bottom\: [int](class_int.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [grow_side](class_rect2i.md)(side\: [int](class_int.md), amount\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_area](class_rect2i.md)() \|const\| |
| [bool](class_bool.md) | [has_point](class_rect2i.md)(point\: [Vector2i](class_vector2i.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [intersection](class_rect2i.md)(b\: [Rect2i](class_rect2i.md)) \|const\| |
| [bool](class_bool.md) | [intersects](class_rect2i.md)(b\: [Rect2i](class_rect2i.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [merge](class_rect2i.md)(b\: [Rect2i](class_rect2i.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_rect2i.md)(right\: [Rect2i](class_rect2i.md)) |
| --- | --- |
| [bool](class_bool.md) | [operator ==](class_rect2i.md)(right\: [Rect2i](class_rect2i.md)) |

----

## Property Descriptions

[Vector2i](class_vector2i.md) **end** = `Vector2i(0, 0)` [🔗](class_rect2i.md)

The ending point. This is usually the bottom-right corner of the rectangle, and is equivalent to `position + size`. Setting this point affects the [size](class_rect2i.md).

----

[Vector2i](class_vector2i.md) **position** = `Vector2i(0, 0)` [🔗](class_rect2i.md)

The origin point. This is usually the top-left corner of the rectangle.

----

[Vector2i](class_vector2i.md) **size** = `Vector2i(0, 0)` [🔗](class_rect2i.md)

The rectangle's width and height, starting from [position](class_rect2i.md). Setting this value also affects the [end](class_rect2i.md) point.

**Note:** It's recommended setting the width and height to non-negative values, as most methods in Godot assume that the [position](class_rect2i.md) is the top-left corner, and the [end](class_rect2i.md) is the bottom-right corner. To get an equivalent rectangle with non-negative size, use [abs()](class_rect2i.md).

----

## Constructor Descriptions

[Rect2i](class_rect2i.md) **Rect2i**() [🔗](class_rect2i.md)

Constructs a **Rect2i** with its [position](class_rect2i.md) and [size](class_rect2i.md) set to [Vector2i.ZERO](class_vector2i.md).

----

[Rect2i](class_rect2i.md) **Rect2i**(from\: [Rect2i](class_rect2i.md))

Constructs a **Rect2i** as a copy of the given **Rect2i**.

----

[Rect2i](class_rect2i.md) **Rect2i**(from\: [Rect2](class_rect2.md))

Constructs a **Rect2i** from a [Rect2](class_rect2.md). The floating-point coordinates are truncated.

----

[Rect2i](class_rect2i.md) **Rect2i**(position\: [Vector2i](class_vector2i.md), size\: [Vector2i](class_vector2i.md))

Constructs a **Rect2i** by `position` and `size`.

----

[Rect2i](class_rect2i.md) **Rect2i**(x\: [int](class_int.md), y\: [int](class_int.md), width\: [int](class_int.md), height\: [int](class_int.md))

Constructs a **Rect2i** by setting its [position](class_rect2i.md) to (`x`, `y`), and its [size](class_rect2i.md) to (`width`, `height`).

----

## Method Descriptions

[Rect2i](class_rect2i.md) **abs**() |const| [🔗](class_rect2i.md)

Returns a **Rect2i** equivalent to this rectangle, with its width and height modified to be non-negative values, and with its [position](class_rect2i.md) being the top-left corner of the rectangle.

```gdscript
var rect = Rect2i(25, 25, -100, -50)
var absolute = rect.abs() # absolute is Rect2i(-75, -25, 100, 50)
```

```csharp
var rect = new Rect2I(25, 25, -100, -50);
var absolute = rect.Abs(); // absolute is Rect2I(-75, -25, 100, 50)
```

**Note:** It's recommended to use this method when [size](class_rect2i.md) is negative, as most other methods in Godot assume that the [position](class_rect2i.md) is the top-left corner, and the [end](class_rect2i.md) is the bottom-right corner.

----

[bool](class_bool.md) **encloses**(b\: [Rect2i](class_rect2i.md)) |const| [🔗](class_rect2i.md)

Returns `true` if this **Rect2i** completely encloses another one.

----

[Rect2i](class_rect2i.md) **expand**(to\: [Vector2i](class_vector2i.md)) |const| [🔗](class_rect2i.md)

Returns a copy of this rectangle expanded to align the edges with the given `to` point, if necessary.

```gdscript
var rect = Rect2i(0, 0, 5, 2)

rect = rect.expand(Vector2i(10, 0)) # rect is Rect2i(0, 0, 10, 2)
rect = rect.expand(Vector2i(-5, 5)) # rect is Rect2i(-5, 0, 15, 5)
```

```csharp
var rect = new Rect2I(0, 0, 5, 2);

rect = rect.Expand(new Vector2I(10, 0)); // rect is Rect2I(0, 0, 10, 2)
rect = rect.Expand(new Vector2I(-5, 5)); // rect is Rect2I(-5, 0, 15, 5)
```

----

[int](class_int.md) **get_area**() |const| [🔗](class_rect2i.md)

Returns the rectangle's area. This is equivalent to `size.x * size.y`. See also [has_area()](class_rect2i.md).

----

[Vector2i](class_vector2i.md) **get_center**() |const| [🔗](class_rect2i.md)

Returns the center point of the rectangle. This is the same as `position + (size / 2)`.

**Note:** If the [size](class_rect2i.md) is odd, the result will be rounded towards [position](class_rect2i.md).

----

[Rect2i](class_rect2i.md) **grow**(amount\: [int](class_int.md)) |const| [🔗](class_rect2i.md)

Returns a copy of this rectangle extended on all sides by the given `amount`. A negative `amount` shrinks the rectangle instead. See also [grow_individual()](class_rect2i.md) and [grow_side()](class_rect2i.md).

```gdscript
var a = Rect2i(4, 4, 8, 8).grow(4) # a is Rect2i(0, 0, 16, 16)
var b = Rect2i(0, 0, 8, 4).grow(2) # b is Rect2i(-2, -2, 12, 8)
```

```csharp
var a = new Rect2I(4, 4, 8, 8).Grow(4); // a is Rect2I(0, 0, 16, 16)
var b = new Rect2I(0, 0, 8, 4).Grow(2); // b is Rect2I(-2, -2, 12, 8)
```

----

[Rect2i](class_rect2i.md) **grow_individual**(left\: [int](class_int.md), top\: [int](class_int.md), right\: [int](class_int.md), bottom\: [int](class_int.md)) |const| [🔗](class_rect2i.md)

Returns a copy of this rectangle with its `left`, `top`, `right`, and `bottom` sides extended by the given amounts. Negative values shrink the sides, instead. See also [grow()](class_rect2i.md) and [grow_side()](class_rect2i.md).

----

[Rect2i](class_rect2i.md) **grow_side**(side\: [int](class_int.md), amount\: [int](class_int.md)) |const| [🔗](class_rect2i.md)

Returns a copy of this rectangle with its `side` extended by the given `amount` (see [Side](class_@globalscope.md) constants). A negative `amount` shrinks the rectangle, instead. See also [grow()](class_rect2i.md) and [grow_individual()](class_rect2i.md).

----

[bool](class_bool.md) **has_area**() |const| [🔗](class_rect2i.md)

Returns `true` if this rectangle has positive width and height. See also [get_area()](class_rect2i.md).

----

[bool](class_bool.md) **has_point**(point\: [Vector2i](class_vector2i.md)) |const| [🔗](class_rect2i.md)

Returns `true` if the rectangle contains the given `point`. By convention, points on the right and bottom edges are **not** included.

**Note:** This method is not reliable for **Rect2i** with a *negative* [size](class_rect2i.md). Use [abs()](class_rect2i.md) first to get a valid rectangle.

----

[Rect2i](class_rect2i.md) **intersection**(b\: [Rect2i](class_rect2i.md)) |const| [🔗](class_rect2i.md)

Returns the intersection between this rectangle and `b`. If the rectangles do not intersect, returns an empty **Rect2i**.

```gdscript
var a = Rect2i(0, 0, 5, 10)
var b = Rect2i(2, 0, 8, 4)

var c = a.intersection(b) # c is Rect2i(2, 0, 3, 4)
```

```csharp
var a = new Rect2I(0, 0, 5, 10);
var b = new Rect2I(2, 0, 8, 4);

var c = rect1.Intersection(rect2); // c is Rect2I(2, 0, 3, 4)
```

**Note:** If you only need to know whether two rectangles are overlapping, use [intersects()](class_rect2i.md), instead.

----

[bool](class_bool.md) **intersects**(b\: [Rect2i](class_rect2i.md)) |const| [🔗](class_rect2i.md)

Returns `true` if this rectangle overlaps with the `b` rectangle. The edges of both rectangles are excluded.

----

[Rect2i](class_rect2i.md) **merge**(b\: [Rect2i](class_rect2i.md)) |const| [🔗](class_rect2i.md)

Returns a **Rect2i** that encloses both this rectangle and `b` around the edges. See also [encloses()](class_rect2i.md).

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Rect2i](class_rect2i.md)) [🔗](class_rect2i.md)

Returns `true` if the [position](class_rect2i.md) or [size](class_rect2i.md) of both rectangles are not equal.

----

[bool](class_bool.md) **operator ==**(right\: [Rect2i](class_rect2i.md)) [🔗](class_rect2i.md)

Returns `true` if both [position](class_rect2i.md) and [size](class_rect2i.md) of the rectangles are equal, respectively.
