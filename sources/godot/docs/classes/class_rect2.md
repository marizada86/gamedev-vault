---
title: "Rect2"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rect2.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rect2.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rect2.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f7bb937ed644e9404c6f9fa42e9e96c430a5d829feecc602d363c1152ebcfee9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Rect2

A 2D axis-aligned bounding box using floating-point coordinates.

## Description

The **Rect2** built-in [Variant](class_variant.md) type represents an axis-aligned rectangle in a 2D space. It is defined by its [position](class_rect2.md) and [size](class_rect2.md), which are [Vector2](class_vector2.md). It is frequently used for fast overlap tests (see [intersects()](class_rect2.md)). Although **Rect2** itself is axis-aligned, it can be combined with [Transform2D](class_transform2d.md) to represent a rotated or skewed rectangle.

For integer coordinates, use [Rect2i](class_rect2i.md). The 3D equivalent to **Rect2** is [AABB](class_aabb.md).

**Note:** Negative values for [size](class_rect2.md) are not supported. With negative size, most **Rect2** methods do not work correctly. Use [abs()](class_rect2.md) to get an equivalent **Rect2** with a non-negative size.

**Note:** In a boolean context, a **Rect2** evaluates to `false` if both [position](class_rect2.md) and [size](class_rect2.md) are zero (equal to [Vector2.ZERO](class_vector2.md)). Otherwise, it always evaluates to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Vector math](../tutorials/math/vector_math.md)

- [Advanced vector math](../tutorials/math/vectors_advanced.md)

## Properties

| [Vector2](class_vector2.md) | [end](class_rect2.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [position](class_rect2.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [size](class_rect2.md) | `Vector2(0, 0)` |

## Constructors

| [Rect2](class_rect2.md) | [Rect2](class_rect2.md)() |
| --- | --- |
| [Rect2](class_rect2.md) | [Rect2](class_rect2.md)(from\: [Rect2](class_rect2.md)) |
| [Rect2](class_rect2.md) | [Rect2](class_rect2.md)(from\: [Rect2i](class_rect2i.md)) |
| [Rect2](class_rect2.md) | [Rect2](class_rect2.md)(position\: [Vector2](class_vector2.md), size\: [Vector2](class_vector2.md)) |
| [Rect2](class_rect2.md) | [Rect2](class_rect2.md)(x\: [float](class_float.md), y\: [float](class_float.md), width\: [float](class_float.md), height\: [float](class_float.md)) |

## Methods

| [Rect2](class_rect2.md) | [abs](class_rect2.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [encloses](class_rect2.md)(b\: [Rect2](class_rect2.md)) \|const\| |
| [Rect2](class_rect2.md) | [expand](class_rect2.md)(to\: [Vector2](class_vector2.md)) \|const\| |
| [float](class_float.md) | [get_area](class_rect2.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_center](class_rect2.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_support](class_rect2.md)(direction\: [Vector2](class_vector2.md)) \|const\| |
| [Rect2](class_rect2.md) | [grow](class_rect2.md)(amount\: [float](class_float.md)) \|const\| |
| [Rect2](class_rect2.md) | [grow_individual](class_rect2.md)(left\: [float](class_float.md), top\: [float](class_float.md), right\: [float](class_float.md), bottom\: [float](class_float.md)) \|const\| |
| [Rect2](class_rect2.md) | [grow_side](class_rect2.md)(side\: [int](class_int.md), amount\: [float](class_float.md)) \|const\| |
| [bool](class_bool.md) | [has_area](class_rect2.md)() \|const\| |
| [bool](class_bool.md) | [has_point](class_rect2.md)(point\: [Vector2](class_vector2.md)) \|const\| |
| [Rect2](class_rect2.md) | [intersection](class_rect2.md)(b\: [Rect2](class_rect2.md)) \|const\| |
| [bool](class_bool.md) | [intersects](class_rect2.md)(b\: [Rect2](class_rect2.md), include_borders\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_rect2.md)(rect\: [Rect2](class_rect2.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_rect2.md)() \|const\| |
| [Rect2](class_rect2.md) | [merge](class_rect2.md)(b\: [Rect2](class_rect2.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_rect2.md)(right\: [Rect2](class_rect2.md)) |
| --- | --- |
| [Rect2](class_rect2.md) | [operator *](class_rect2.md)(right\: [Transform2D](class_transform2d.md)) |
| [bool](class_bool.md) | [operator ==](class_rect2.md)(right\: [Rect2](class_rect2.md)) |

----

## Property Descriptions

[Vector2](class_vector2.md) **end** = `Vector2(0, 0)` [🔗](class_rect2.md)

The ending point. This is usually the bottom-right corner of the rectangle, and is equivalent to `position + size`. Setting this point affects the [size](class_rect2.md).

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_rect2.md)

The origin point. This is usually the top-left corner of the rectangle.

----

[Vector2](class_vector2.md) **size** = `Vector2(0, 0)` [🔗](class_rect2.md)

The rectangle's width and height, starting from [position](class_rect2.md). Setting this value also affects the [end](class_rect2.md) point.

**Note:** It's recommended setting the width and height to non-negative values, as most methods in Godot assume that the [position](class_rect2.md) is the top-left corner, and the [end](class_rect2.md) is the bottom-right corner. To get an equivalent rectangle with non-negative size, use [abs()](class_rect2.md).

----

## Constructor Descriptions

[Rect2](class_rect2.md) **Rect2**() [🔗](class_rect2.md)

Constructs a **Rect2** with its [position](class_rect2.md) and [size](class_rect2.md) set to [Vector2.ZERO](class_vector2.md).

----

[Rect2](class_rect2.md) **Rect2**(from\: [Rect2](class_rect2.md))

Constructs a **Rect2** as a copy of the given **Rect2**.

----

[Rect2](class_rect2.md) **Rect2**(from\: [Rect2i](class_rect2i.md))

Constructs a **Rect2** from a [Rect2i](class_rect2i.md).

----

[Rect2](class_rect2.md) **Rect2**(position\: [Vector2](class_vector2.md), size\: [Vector2](class_vector2.md))

Constructs a **Rect2** by `position` and `size`.

----

[Rect2](class_rect2.md) **Rect2**(x\: [float](class_float.md), y\: [float](class_float.md), width\: [float](class_float.md), height\: [float](class_float.md))

Constructs a **Rect2** by setting its [position](class_rect2.md) to (`x`, `y`), and its [size](class_rect2.md) to (`width`, `height`).

----

## Method Descriptions

[Rect2](class_rect2.md) **abs**() |const| [🔗](class_rect2.md)

Returns a **Rect2** equivalent to this rectangle, with its width and height modified to be non-negative values, and with its [position](class_rect2.md) being the top-left corner of the rectangle.

```gdscript
var rect = Rect2(25, 25, -100, -50)
var absolute = rect.abs() # absolute is Rect2(-75, -25, 100, 50)
```

```csharp
var rect = new Rect2(25, 25, -100, -50);
var absolute = rect.Abs(); // absolute is Rect2(-75, -25, 100, 50)
```

**Note:** It's recommended to use this method when [size](class_rect2.md) is negative, as most other methods in Godot assume that the [position](class_rect2.md) is the top-left corner, and the [end](class_rect2.md) is the bottom-right corner.

----

[bool](class_bool.md) **encloses**(b\: [Rect2](class_rect2.md)) |const| [🔗](class_rect2.md)

Returns `true` if this rectangle *completely* encloses the `b` rectangle.

----

[Rect2](class_rect2.md) **expand**(to\: [Vector2](class_vector2.md)) |const| [🔗](class_rect2.md)

Returns a copy of this rectangle expanded to align the edges with the given `to` point, if necessary.

```gdscript
var rect = Rect2(0, 0, 5, 2)

rect = rect.expand(Vector2(10, 0)) # rect is Rect2(0, 0, 10, 2)
rect = rect.expand(Vector2(-5, 5)) # rect is Rect2(-5, 0, 15, 5)
```

```csharp
var rect = new Rect2(0, 0, 5, 2);

rect = rect.Expand(new Vector2(10, 0)); // rect is Rect2(0, 0, 10, 2)
rect = rect.Expand(new Vector2(-5, 5)); // rect is Rect2(-5, 0, 15, 5)
```

----

[float](class_float.md) **get_area**() |const| [🔗](class_rect2.md)

Returns the rectangle's area. This is equivalent to `size.x * size.y`. See also [has_area()](class_rect2.md).

----

[Vector2](class_vector2.md) **get_center**() |const| [🔗](class_rect2.md)

Returns the center point of the rectangle. This is the same as `position + (size / 2.0)`.

----

[Vector2](class_vector2.md) **get_support**(direction\: [Vector2](class_vector2.md)) |const| [🔗](class_rect2.md)

Returns the vertex's position of this rect that's the farthest in the given direction. This point is commonly known as the support point in collision detection algorithms.

----

[Rect2](class_rect2.md) **grow**(amount\: [float](class_float.md)) |const| [🔗](class_rect2.md)

Returns a copy of this rectangle extended on all sides by the given `amount`. A negative `amount` shrinks the rectangle instead. See also [grow_individual()](class_rect2.md) and [grow_side()](class_rect2.md).

```gdscript
var a = Rect2(4, 4, 8, 8).grow(4) # a is Rect2(0, 0, 16, 16)
var b = Rect2(0, 0, 8, 4).grow(2) # b is Rect2(-2, -2, 12, 8)
```

```csharp
var a = new Rect2(4, 4, 8, 8).Grow(4); // a is Rect2(0, 0, 16, 16)
var b = new Rect2(0, 0, 8, 4).Grow(2); // b is Rect2(-2, -2, 12, 8)
```

----

[Rect2](class_rect2.md) **grow_individual**(left\: [float](class_float.md), top\: [float](class_float.md), right\: [float](class_float.md), bottom\: [float](class_float.md)) |const| [🔗](class_rect2.md)

Returns a copy of this rectangle with its `left`, `top`, `right`, and `bottom` sides extended by the given amounts. Negative values shrink the sides, instead. See also [grow()](class_rect2.md) and [grow_side()](class_rect2.md).

----

[Rect2](class_rect2.md) **grow_side**(side\: [int](class_int.md), amount\: [float](class_float.md)) |const| [🔗](class_rect2.md)

Returns a copy of this rectangle with its `side` extended by the given `amount` (see [Side](class_@globalscope.md) constants). A negative `amount` shrinks the rectangle, instead. See also [grow()](class_rect2.md) and [grow_individual()](class_rect2.md).

----

[bool](class_bool.md) **has_area**() |const| [🔗](class_rect2.md)

Returns `true` if this rectangle has positive width and height. See also [get_area()](class_rect2.md).

----

[bool](class_bool.md) **has_point**(point\: [Vector2](class_vector2.md)) |const| [🔗](class_rect2.md)

Returns `true` if the rectangle contains the given `point`. By convention, points on the right and bottom edges are **not** included.

**Note:** This method is not reliable for **Rect2** with a *negative* [size](class_rect2.md). Use [abs()](class_rect2.md) first to get a valid rectangle.

----

[Rect2](class_rect2.md) **intersection**(b\: [Rect2](class_rect2.md)) |const| [🔗](class_rect2.md)

Returns the intersection between this rectangle and `b`. If the rectangles do not intersect, returns an empty **Rect2**.

```gdscript
var rect1 = Rect2(0, 0, 5, 10)
var rect2 = Rect2(2, 0, 8, 4)

var a = rect1.intersection(rect2) # a is Rect2(2, 0, 3, 4)
```

```csharp
var rect1 = new Rect2(0, 0, 5, 10);
var rect2 = new Rect2(2, 0, 8, 4);

var a = rect1.Intersection(rect2); // a is Rect2(2, 0, 3, 4)
```

**Note:** If you only need to know whether two rectangles are overlapping, use [intersects()](class_rect2.md), instead.

----

[bool](class_bool.md) **intersects**(b\: [Rect2](class_rect2.md), include_borders\: [bool](class_bool.md) = false) |const| [🔗](class_rect2.md)

Returns `true` if this rectangle overlaps with the `b` rectangle. The edges of both rectangles are excluded, unless `include_borders` is `true`.

----

[bool](class_bool.md) **is_equal_approx**(rect\: [Rect2](class_rect2.md)) |const| [🔗](class_rect2.md)

Returns `true` if this rectangle and `rect` are approximately equal, by calling [Vector2.is_equal_approx()](class_vector2.md) on the [position](class_rect2.md) and the [size](class_rect2.md).

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_rect2.md)

Returns `true` if this rectangle's values are finite, by calling [Vector2.is_finite()](class_vector2.md) on the [position](class_rect2.md) and the [size](class_rect2.md).

----

[Rect2](class_rect2.md) **merge**(b\: [Rect2](class_rect2.md)) |const| [🔗](class_rect2.md)

Returns a **Rect2** that encloses both this rectangle and `b` around the edges. See also [encloses()](class_rect2.md).

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Rect2](class_rect2.md)) [🔗](class_rect2.md)

Returns `true` if the [position](class_rect2.md) or [size](class_rect2.md) of both rectangles are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_rect2.md) instead, which is more reliable.

----

[Rect2](class_rect2.md) **operator ***(right\: [Transform2D](class_transform2d.md)) [🔗](class_rect2.md)

Inversely transforms (multiplies) the **Rect2** by the given [Transform2D](class_transform2d.md) transformation matrix, under the assumption that the transformation basis is orthonormal (i.e. rotation/reflection is fine, scaling/skew is not).

`rect * transform` is equivalent to `transform.inverse() * rect`. See [Transform2D.inverse()](class_transform2d.md).

For transforming by inverse of an affine transformation (e.g. with scaling) `transform.affine_inverse() * rect` can be used instead. See [Transform2D.affine_inverse()](class_transform2d.md).

----

[bool](class_bool.md) **operator ==**(right\: [Rect2](class_rect2.md)) [🔗](class_rect2.md)

Returns `true` if both [position](class_rect2.md) and [size](class_rect2.md) of the rectangles are exactly equal, respectively.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_rect2.md) instead, which is more reliable.
