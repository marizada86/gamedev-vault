---
title: "AABB"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_aabb.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_aabb.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_aabb.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5710e3d5ddd2c02868dd9b036d8b01856b45214d2769edaa21b921e058655da4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AABB

A 3D axis-aligned bounding box.

## Description

The **AABB** built-in [Variant](class_variant.md) type represents an axis-aligned bounding box in a 3D space. It is defined by its [position](class_aabb.md) and [size](class_aabb.md), which are [Vector3](class_vector3.md). It is frequently used for fast overlap tests (see [intersects()](class_aabb.md)). Although **AABB** itself is axis-aligned, it can be combined with [Transform3D](class_transform3d.md) to represent a rotated or skewed bounding box.

It uses floating-point coordinates. The 2D counterpart to **AABB** is [Rect2](class_rect2.md). There is no version of **AABB** that uses integer coordinates.

**Note:** Negative values for [size](class_aabb.md) are not supported. With negative size, most **AABB** methods do not work correctly. Use [abs()](class_aabb.md) to get an equivalent **AABB** with a non-negative size.

**Note:** In a boolean context, an **AABB** evaluates to `false` if both [position](class_aabb.md) and [size](class_aabb.md) are zero (equal to [Vector3.ZERO](class_vector3.md)). Otherwise, it always evaluates to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Vector math](../tutorials/math/vector_math.md)

- [Advanced vector math](../tutorials/math/vectors_advanced.md)

## Properties

| [Vector3](class_vector3.md) | [end](class_aabb.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [position](class_aabb.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [size](class_aabb.md) | `Vector3(0, 0, 0)` |

## Constructors

| [AABB](class_aabb.md) | [AABB](class_aabb.md)() |
| --- | --- |
| [AABB](class_aabb.md) | [AABB](class_aabb.md)(from\: [AABB](class_aabb.md)) |
| [AABB](class_aabb.md) | [AABB](class_aabb.md)(position\: [Vector3](class_vector3.md), size\: [Vector3](class_vector3.md)) |

## Methods

| [AABB](class_aabb.md) | [abs](class_aabb.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [encloses](class_aabb.md)(with\: [AABB](class_aabb.md)) \|const\| |
| [AABB](class_aabb.md) | [expand](class_aabb.md)(to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_center](class_aabb.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_endpoint](class_aabb.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_longest_axis](class_aabb.md)() \|const\| |
| [int](class_int.md) | [get_longest_axis_index](class_aabb.md)() \|const\| |
| [float](class_float.md) | [get_longest_axis_size](class_aabb.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_shortest_axis](class_aabb.md)() \|const\| |
| [int](class_int.md) | [get_shortest_axis_index](class_aabb.md)() \|const\| |
| [float](class_float.md) | [get_shortest_axis_size](class_aabb.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_support](class_aabb.md)(direction\: [Vector3](class_vector3.md)) \|const\| |
| [float](class_float.md) | [get_volume](class_aabb.md)() \|const\| |
| [AABB](class_aabb.md) | [grow](class_aabb.md)(by\: [float](class_float.md)) \|const\| |
| [bool](class_bool.md) | [has_point](class_aabb.md)(point\: [Vector3](class_vector3.md)) \|const\| |
| [bool](class_bool.md) | [has_surface](class_aabb.md)() \|const\| |
| [bool](class_bool.md) | [has_volume](class_aabb.md)() \|const\| |
| [AABB](class_aabb.md) | [intersection](class_aabb.md)(with\: [AABB](class_aabb.md)) \|const\| |
| [bool](class_bool.md) | [intersects](class_aabb.md)(with\: [AABB](class_aabb.md)) \|const\| |
| [bool](class_bool.md) | [intersects_plane](class_aabb.md)(plane\: [Plane](class_plane.md)) \|const\| |
| [Variant](class_variant.md) | [intersects_ray](class_aabb.md)(from\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md)) \|const\| |
| [Variant](class_variant.md) | [intersects_segment](class_aabb.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md)) \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_aabb.md)(aabb\: [AABB](class_aabb.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_aabb.md)() \|const\| |
| [AABB](class_aabb.md) | [merge](class_aabb.md)(with\: [AABB](class_aabb.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_aabb.md)(right\: [AABB](class_aabb.md)) |
| --- | --- |
| [AABB](class_aabb.md) | [operator *](class_aabb.md)(right\: [Transform3D](class_transform3d.md)) |
| [bool](class_bool.md) | [operator ==](class_aabb.md)(right\: [AABB](class_aabb.md)) |

----

## Property Descriptions

[Vector3](class_vector3.md) **end** = `Vector3(0, 0, 0)` [🔗](class_aabb.md)

The ending point. This is usually the corner on the top-right and back of the bounding box, and is equivalent to `position + size`. Setting this point affects the [size](class_aabb.md).

----

[Vector3](class_vector3.md) **position** = `Vector3(0, 0, 0)` [🔗](class_aabb.md)

The origin point. This is usually the corner on the bottom-left and forward of the bounding box.

----

[Vector3](class_vector3.md) **size** = `Vector3(0, 0, 0)` [🔗](class_aabb.md)

The bounding box's width, height, and depth starting from [position](class_aabb.md). Setting this value also affects the [end](class_aabb.md) point.

**Note:** It's recommended setting the width, height, and depth to non-negative values. This is because most methods in Godot assume that the [position](class_aabb.md) is the bottom-left-forward corner, and the [end](class_aabb.md) is the top-right-back corner. To get an equivalent bounding box with non-negative size, use [abs()](class_aabb.md).

----

## Constructor Descriptions

[AABB](class_aabb.md) **AABB**() [🔗](class_aabb.md)

Constructs an **AABB** with its [position](class_aabb.md) and [size](class_aabb.md) set to [Vector3.ZERO](class_vector3.md).

----

[AABB](class_aabb.md) **AABB**(from\: [AABB](class_aabb.md))

Constructs an **AABB** as a copy of the given **AABB**.

----

[AABB](class_aabb.md) **AABB**(position\: [Vector3](class_vector3.md), size\: [Vector3](class_vector3.md))

Constructs an **AABB** by `position` and `size`.

----

## Method Descriptions

[AABB](class_aabb.md) **abs**() |const| [🔗](class_aabb.md)

Returns an **AABB** equivalent to this bounding box, with its width, height, and depth modified to be non-negative values.

```gdscript
var box = AABB(Vector3(5, 0, 5), Vector3(-20, -10, -5))
var absolute = box.abs()
print(absolute.position) # Prints (-15.0, -10.0, 0.0)
print(absolute.size)     # Prints (20.0, 10.0, 5.0)
```

```csharp
var box = new Aabb(new Vector3(5, 0, 5), new Vector3(-20, -10, -5));
var absolute = box.Abs();
GD.Print(absolute.Position); // Prints (-15, -10, 0)
GD.Print(absolute.Size);     // Prints (20, 10, 5)
```

**Note:** It's recommended to use this method when [size](class_aabb.md) is negative, as most other methods in Godot assume that the [size](class_aabb.md)'s components are greater than `0`.

----

[bool](class_bool.md) **encloses**(with\: [AABB](class_aabb.md)) |const| [🔗](class_aabb.md)

Returns `true` if this bounding box *completely* encloses the `with` box. The edges of both boxes are included.

```gdscript
var a = AABB(Vector3(0, 0, 0), Vector3(4, 4, 4))
var b = AABB(Vector3(1, 1, 1), Vector3(3, 3, 3))
var c = AABB(Vector3(2, 2, 2), Vector3(8, 8, 8))

print(a.encloses(a)) # Prints true
print(a.encloses(b)) # Prints true
print(a.encloses(c)) # Prints false
```

```csharp
var a = new Aabb(new Vector3(0, 0, 0), new Vector3(4, 4, 4));
var b = new Aabb(new Vector3(1, 1, 1), new Vector3(3, 3, 3));
var c = new Aabb(new Vector3(2, 2, 2), new Vector3(8, 8, 8));

GD.Print(a.Encloses(a)); // Prints True
GD.Print(a.Encloses(b)); // Prints True
GD.Print(a.Encloses(c)); // Prints False
```

----

[AABB](class_aabb.md) **expand**(to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_aabb.md)

Returns a copy of this bounding box expanded to align the edges with the given `to_point`, if necessary.

```gdscript
var box = AABB(Vector3(0, 0, 0), Vector3(5, 2, 5))

box = box.expand(Vector3(10, 0, 0))
print(box.position) # Prints (0.0, 0.0, 0.0)
print(box.size)     # Prints (10.0, 2.0, 5.0)

box = box.expand(Vector3(-5, 0, 5))
print(box.position) # Prints (-5.0, 0.0, 0.0)
print(box.size)     # Prints (15.0, 2.0, 5.0)
```

```csharp
var box = new Aabb(new Vector3(0, 0, 0), new Vector3(5, 2, 5));

box = box.Expand(new Vector3(10, 0, 0));
GD.Print(box.Position); // Prints (0, 0, 0)
GD.Print(box.Size);     // Prints (10, 2, 5)

box = box.Expand(new Vector3(-5, 0, 5));
GD.Print(box.Position); // Prints (-5, 0, 0)
GD.Print(box.Size);     // Prints (15, 2, 5)
```

----

[Vector3](class_vector3.md) **get_center**() |const| [🔗](class_aabb.md)

Returns the center point of the bounding box. This is the same as `position + (size / 2.0)`.

----

[Vector3](class_vector3.md) **get_endpoint**(idx\: [int](class_int.md)) |const| [🔗](class_aabb.md)

Returns the position of one of the 8 vertices that compose this bounding box. With an `idx` of `0` this is the same as [position](class_aabb.md), and an `idx` of `7` is the same as [end](class_aabb.md).

----

[Vector3](class_vector3.md) **get_longest_axis**() |const| [🔗](class_aabb.md)

Returns the longest normalized axis of this bounding box's [size](class_aabb.md), as a [Vector3](class_vector3.md) ([Vector3.RIGHT](class_vector3.md), [Vector3.UP](class_vector3.md), or [Vector3.BACK](class_vector3.md)).

```gdscript
var box = AABB(Vector3(0, 0, 0), Vector3(2, 4, 8))

print(box.get_longest_axis())       # Prints (0.0, 0.0, 1.0)
print(box.get_longest_axis_index()) # Prints 2
print(box.get_longest_axis_size())  # Prints 8.0
```

```csharp
var box = new Aabb(new Vector3(0, 0, 0), new Vector3(2, 4, 8));

GD.Print(box.GetLongestAxis());      // Prints (0, 0, 1)
GD.Print(box.GetLongestAxisIndex()); // Prints Z
GD.Print(box.GetLongestAxisSize());  // Prints 8
```

See also [get_longest_axis_index()](class_aabb.md) and [get_longest_axis_size()](class_aabb.md).

----

[int](class_int.md) **get_longest_axis_index**() |const| [🔗](class_aabb.md)

Returns the index to the longest axis of this bounding box's [size](class_aabb.md) (see [Vector3.AXIS_X](class_vector3.md), [Vector3.AXIS_Y](class_vector3.md), and [Vector3.AXIS_Z](class_vector3.md)).

For an example, see [get_longest_axis()](class_aabb.md).

----

[float](class_float.md) **get_longest_axis_size**() |const| [🔗](class_aabb.md)

Returns the longest dimension of this bounding box's [size](class_aabb.md).

For an example, see [get_longest_axis()](class_aabb.md).

----

[Vector3](class_vector3.md) **get_shortest_axis**() |const| [🔗](class_aabb.md)

Returns the shortest normalized axis of this bounding box's [size](class_aabb.md), as a [Vector3](class_vector3.md) ([Vector3.RIGHT](class_vector3.md), [Vector3.UP](class_vector3.md), or [Vector3.BACK](class_vector3.md)).

```gdscript
var box = AABB(Vector3(0, 0, 0), Vector3(2, 4, 8))

print(box.get_shortest_axis())       # Prints (1.0, 0.0, 0.0)
print(box.get_shortest_axis_index()) # Prints 0
print(box.get_shortest_axis_size())  # Prints 2.0
```

```csharp
var box = new Aabb(new Vector3(0, 0, 0), new Vector3(2, 4, 8));

GD.Print(box.GetShortestAxis());      // Prints (1, 0, 0)
GD.Print(box.GetShortestAxisIndex()); // Prints X
GD.Print(box.GetShortestAxisSize());  // Prints 2
```

See also [get_shortest_axis_index()](class_aabb.md) and [get_shortest_axis_size()](class_aabb.md).

----

[int](class_int.md) **get_shortest_axis_index**() |const| [🔗](class_aabb.md)

Returns the index to the shortest axis of this bounding box's [size](class_aabb.md) (see [Vector3.AXIS_X](class_vector3.md), [Vector3.AXIS_Y](class_vector3.md), and [Vector3.AXIS_Z](class_vector3.md)).

For an example, see [get_shortest_axis()](class_aabb.md).

----

[float](class_float.md) **get_shortest_axis_size**() |const| [🔗](class_aabb.md)

Returns the shortest dimension of this bounding box's [size](class_aabb.md).

For an example, see [get_shortest_axis()](class_aabb.md).

----

[Vector3](class_vector3.md) **get_support**(direction\: [Vector3](class_vector3.md)) |const| [🔗](class_aabb.md)

Returns the vertex's position of this bounding box that's the farthest in the given direction. This point is commonly known as the support point in collision detection algorithms.

----

[float](class_float.md) **get_volume**() |const| [🔗](class_aabb.md)

Returns the bounding box's volume. This is equivalent to `size.x * size.y * size.z`. See also [has_volume()](class_aabb.md).

----

[AABB](class_aabb.md) **grow**(by\: [float](class_float.md)) |const| [🔗](class_aabb.md)

Returns a copy of this bounding box extended on all sides by the given amount `by`. A negative amount shrinks the box instead.

```gdscript
var a = AABB(Vector3(4, 4, 4), Vector3(8, 8, 8)).grow(4)
print(a.position) # Prints (0.0, 0.0, 0.0)
print(a.size)     # Prints (16.0, 16.0, 16.0)

var b = AABB(Vector3(0, 0, 0), Vector3(8, 4, 2)).grow(2)
print(b.position) # Prints (-2.0, -2.0, -2.0)
print(b.size)     # Prints (12.0, 8.0, 6.0)
```

```csharp
var a = new Aabb(new Vector3(4, 4, 4), new Vector3(8, 8, 8)).Grow(4);
GD.Print(a.Position); // Prints (0, 0, 0)
GD.Print(a.Size);     // Prints (16, 16, 16)

var b = new Aabb(new Vector3(0, 0, 0), new Vector3(8, 4, 2)).Grow(2);
GD.Print(b.Position); // Prints (-2, -2, -2)
GD.Print(b.Size);     // Prints (12, 8, 6)
```

----

[bool](class_bool.md) **has_point**(point\: [Vector3](class_vector3.md)) |const| [🔗](class_aabb.md)

Returns `true` if the bounding box contains the given `point`. By convention, points exactly on the right, top, and front sides are **not** included.

**Note:** This method is not reliable for **AABB** with a *negative* [size](class_aabb.md). Use [abs()](class_aabb.md) first to get a valid bounding box.

----

[bool](class_bool.md) **has_surface**() |const| [🔗](class_aabb.md)

Returns `true` if this bounding box has a surface or a length, that is, at least one component of [size](class_aabb.md) is greater than `0`. Otherwise, returns `false`.

----

[bool](class_bool.md) **has_volume**() |const| [🔗](class_aabb.md)

Returns `true` if this bounding box's width, height, and depth are all positive. See also [get_volume()](class_aabb.md).

----

[AABB](class_aabb.md) **intersection**(with\: [AABB](class_aabb.md)) |const| [🔗](class_aabb.md)

Returns the intersection between this bounding box and `with`. If the boxes do not intersect, returns an empty **AABB**. If the boxes intersect at the edge, returns a flat **AABB** with no volume (see [has_surface()](class_aabb.md) and [has_volume()](class_aabb.md)).

```gdscript
var box1 = AABB(Vector3(0, 0, 0), Vector3(5, 2, 8))
var box2 = AABB(Vector3(2, 0, 2), Vector3(8, 4, 4))

var intersection = box1.intersection(box2)
print(intersection.position) # Prints (2.0, 0.0, 2.0)
print(intersection.size)     # Prints (3.0, 2.0, 4.0)
```

```csharp
var box1 = new Aabb(new Vector3(0, 0, 0), new Vector3(5, 2, 8));
var box2 = new Aabb(new Vector3(2, 0, 2), new Vector3(8, 4, 4));

var intersection = box1.Intersection(box2);
GD.Print(intersection.Position); // Prints (2, 0, 2)
GD.Print(intersection.Size);     // Prints (3, 2, 4)
```

**Note:** If you only need to know whether two bounding boxes are intersecting, use [intersects()](class_aabb.md), instead.

----

[bool](class_bool.md) **intersects**(with\: [AABB](class_aabb.md)) |const| [🔗](class_aabb.md)

Returns `true` if this bounding box overlaps with the box `with`. The edges of both boxes are *always* excluded.

----

[bool](class_bool.md) **intersects_plane**(plane\: [Plane](class_plane.md)) |const| [🔗](class_aabb.md)

Returns `true` if this bounding box is on both sides of the given `plane`.

----

[Variant](class_variant.md) **intersects_ray**(from\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md)) |const| [🔗](class_aabb.md)

Returns the first point where this bounding box and the given ray intersect, as a [Vector3](class_vector3.md). If no intersection occurs, returns `null`.

The ray begin at `from`, faces `dir` and extends towards infinity.

----

[Variant](class_variant.md) **intersects_segment**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md)) |const| [🔗](class_aabb.md)

Returns the first point where this bounding box and the given segment intersect, as a [Vector3](class_vector3.md). If no intersection occurs, returns `null`.

The segment begins at `from` and ends at `to`.

----

[bool](class_bool.md) **is_equal_approx**(aabb\: [AABB](class_aabb.md)) |const| [🔗](class_aabb.md)

Returns `true` if this bounding box and `aabb` are approximately equal, by calling [Vector3.is_equal_approx()](class_vector3.md) on the [position](class_aabb.md) and the [size](class_aabb.md).

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_aabb.md)

Returns `true` if this bounding box's values are finite, by calling [Vector3.is_finite()](class_vector3.md) on the [position](class_aabb.md) and the [size](class_aabb.md).

----

[AABB](class_aabb.md) **merge**(with\: [AABB](class_aabb.md)) |const| [🔗](class_aabb.md)

Returns an **AABB** that encloses both this bounding box and `with` around the edges. See also [encloses()](class_aabb.md).

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [AABB](class_aabb.md)) [🔗](class_aabb.md)

Returns `true` if the [position](class_aabb.md) or [size](class_aabb.md) of both bounding boxes are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_aabb.md) instead, which is more reliable.

----

[AABB](class_aabb.md) **operator ***(right\: [Transform3D](class_transform3d.md)) [🔗](class_aabb.md)

Inversely transforms (multiplies) the **AABB** by the given [Transform3D](class_transform3d.md) transformation matrix, under the assumption that the transformation basis is orthonormal (i.e. rotation/reflection is fine, scaling/skew is not).

`aabb * transform` is equivalent to `transform.inverse() * aabb`. See [Transform3D.inverse()](class_transform3d.md).

For transforming by inverse of an affine transformation (e.g. with scaling) `transform.affine_inverse() * aabb` can be used instead. See [Transform3D.affine_inverse()](class_transform3d.md).

----

[bool](class_bool.md) **operator ==**(right\: [AABB](class_aabb.md)) [🔗](class_aabb.md)

Returns `true` if both [position](class_aabb.md) and [size](class_aabb.md) of the bounding boxes are exactly equal, respectively.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_aabb.md) instead, which is more reliable.
