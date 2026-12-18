---
title: "Plane"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_plane.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_plane.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_plane.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba4ebf3ae56a9456497d3ec14093250b4e461fb05d8e2094bac821ac1f4533df
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Plane

A plane in Hessian normal form.

## Description

Represents a normalized plane equation. [normal](class_plane.md) is the normal of the plane (a, b, c normalized), and [d](class_plane.md) is the distance from the origin to the plane (in the direction of "normal"). "Over" or "Above" the plane is considered the side of the plane towards where the normal is pointing.

**Note:** In a boolean context, a plane will evaluate to `false` if all its components equal `0`. Otherwise, a plane will always evaluate to `true`.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

## Properties

| [float](class_float.md) | [d](class_plane.md) | `0.0` |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [normal](class_plane.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [x](class_plane.md) | `0.0` |
| [float](class_float.md) | [y](class_plane.md) | `0.0` |
| [float](class_float.md) | [z](class_plane.md) | `0.0` |

## Constructors

| [Plane](class_plane.md) | [Plane](class_plane.md)() |
| --- | --- |
| [Plane](class_plane.md) | [Plane](class_plane.md)(from\: [Plane](class_plane.md)) |
| [Plane](class_plane.md) | [Plane](class_plane.md)(a\: [float](class_float.md), b\: [float](class_float.md), c\: [float](class_float.md), d\: [float](class_float.md)) |
| [Plane](class_plane.md) | [Plane](class_plane.md)(normal\: [Vector3](class_vector3.md)) |
| [Plane](class_plane.md) | [Plane](class_plane.md)(normal\: [Vector3](class_vector3.md), d\: [float](class_float.md)) |
| [Plane](class_plane.md) | [Plane](class_plane.md)(normal\: [Vector3](class_vector3.md), point\: [Vector3](class_vector3.md)) |
| [Plane](class_plane.md) | [Plane](class_plane.md)(point1\: [Vector3](class_vector3.md), point2\: [Vector3](class_vector3.md), point3\: [Vector3](class_vector3.md)) |

## Methods

| [float](class_float.md) | [distance_to](class_plane.md)(point\: [Vector3](class_vector3.md)) \|const\| |
| --- | --- |
| [Vector3](class_vector3.md) | [get_center](class_plane.md)() \|const\| |
| [bool](class_bool.md) | [has_point](class_plane.md)(point\: [Vector3](class_vector3.md), tolerance\: [float](class_float.md) = 1e-05) \|const\| |
| [Variant](class_variant.md) | [intersect_3](class_plane.md)(b\: [Plane](class_plane.md), c\: [Plane](class_plane.md)) \|const\| |
| [Variant](class_variant.md) | [intersects_ray](class_plane.md)(from\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md)) \|const\| |
| [Variant](class_variant.md) | [intersects_segment](class_plane.md)(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md)) \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_plane.md)(to_plane\: [Plane](class_plane.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_plane.md)() \|const\| |
| [bool](class_bool.md) | [is_point_over](class_plane.md)(point\: [Vector3](class_vector3.md)) \|const\| |
| [Plane](class_plane.md) | [normalized](class_plane.md)() \|const\| |
| [Vector3](class_vector3.md) | [project](class_plane.md)(point\: [Vector3](class_vector3.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_plane.md)(right\: [Plane](class_plane.md)) |
| --- | --- |
| [Plane](class_plane.md) | [operator *](class_plane.md)(right\: [Transform3D](class_transform3d.md)) |
| [bool](class_bool.md) | [operator ==](class_plane.md)(right\: [Plane](class_plane.md)) |
| [Plane](class_plane.md) | [operator unary+](class_plane.md)() |
| [Plane](class_plane.md) | [operator unary-](class_plane.md)() |

----

## Constants

**PLANE_YZ** = `Plane(1, 0, 0, 0)` [🔗](class_plane.md)

A plane that extends in the Y and Z axes (normal vector points +X).

**PLANE_XZ** = `Plane(0, 1, 0, 0)` [🔗](class_plane.md)

A plane that extends in the X and Z axes (normal vector points +Y).

**PLANE_XY** = `Plane(0, 0, 1, 0)` [🔗](class_plane.md)

A plane that extends in the X and Y axes (normal vector points +Z).

----

## Property Descriptions

[float](class_float.md) **d** = `0.0` [🔗](class_plane.md)

The distance from the origin to the plane, expressed in terms of [normal](class_plane.md) (according to its direction and magnitude). Actual absolute distance from the origin to the plane can be calculated as `abs(d) / normal.length()` (if [normal](class_plane.md) has zero length then this **Plane** does not represent a valid plane).

In the scalar equation of the plane `ax + by + cz = d`, this is `d`, while the `(a, b, c)` coordinates are represented by the [normal](class_plane.md) property.

----

[Vector3](class_vector3.md) **normal** = `Vector3(0, 0, 0)` [🔗](class_plane.md)

The normal of the plane, typically a unit vector. Shouldn't be a zero vector as **Plane** with such [normal](class_plane.md) does not represent a valid plane.

In the scalar equation of the plane `ax + by + cz = d`, this is the vector `(a, b, c)`, where `d` is the [d](class_plane.md) property.

----

[float](class_float.md) **x** = `0.0` [🔗](class_plane.md)

The X component of the plane's [normal](class_plane.md) vector.

----

[float](class_float.md) **y** = `0.0` [🔗](class_plane.md)

The Y component of the plane's [normal](class_plane.md) vector.

----

[float](class_float.md) **z** = `0.0` [🔗](class_plane.md)

The Z component of the plane's [normal](class_plane.md) vector.

----

## Constructor Descriptions

[Plane](class_plane.md) **Plane**() [🔗](class_plane.md)

Constructs a default-initialized **Plane** with all components set to `0`.

----

[Plane](class_plane.md) **Plane**(from\: [Plane](class_plane.md))

Constructs a **Plane** as a copy of the given **Plane**.

----

[Plane](class_plane.md) **Plane**(a\: [float](class_float.md), b\: [float](class_float.md), c\: [float](class_float.md), d\: [float](class_float.md))

Creates a plane from the four parameters. The three components of the resulting plane's [normal](class_plane.md) are `a`, `b` and `c`, and the plane has a distance of `d` from the origin.

----

[Plane](class_plane.md) **Plane**(normal\: [Vector3](class_vector3.md))

Creates a plane from the normal vector. The plane will intersect the origin.

The `normal` of the plane must be a unit vector.

----

[Plane](class_plane.md) **Plane**(normal\: [Vector3](class_vector3.md), d\: [float](class_float.md))

Creates a plane from the normal vector and the plane's distance from the origin.

The `normal` of the plane must be a unit vector.

----

[Plane](class_plane.md) **Plane**(normal\: [Vector3](class_vector3.md), point\: [Vector3](class_vector3.md))

Creates a plane from the normal vector and a point on the plane.

The `normal` of the plane must be a unit vector.

----

[Plane](class_plane.md) **Plane**(point1\: [Vector3](class_vector3.md), point2\: [Vector3](class_vector3.md), point3\: [Vector3](class_vector3.md))

Creates a plane from the three points, given in clockwise order.

----

## Method Descriptions

[float](class_float.md) **distance_to**(point\: [Vector3](class_vector3.md)) |const| [🔗](class_plane.md)

Returns the shortest distance from the plane to the position `point`. If the point is above the plane, the distance will be positive. If below, the distance will be negative.

----

[Vector3](class_vector3.md) **get_center**() |const| [🔗](class_plane.md)

Returns the center of the plane.

----

[bool](class_bool.md) **has_point**(point\: [Vector3](class_vector3.md), tolerance\: [float](class_float.md) = 1e-05) |const| [🔗](class_plane.md)

Returns `true` if `point` is inside the plane. Comparison uses a custom minimum `tolerance` threshold.

----

[Variant](class_variant.md) **intersect_3**(b\: [Plane](class_plane.md), c\: [Plane](class_plane.md)) |const| [🔗](class_plane.md)

Returns the intersection point of the three planes `b`, `c` and this plane. If no intersection is found, `null` is returned.

----

[Variant](class_variant.md) **intersects_ray**(from\: [Vector3](class_vector3.md), dir\: [Vector3](class_vector3.md)) |const| [🔗](class_plane.md)

Returns the intersection point of a ray consisting of the position `from` and the direction normal `dir` with this plane. If no intersection is found, `null` is returned.

----

[Variant](class_variant.md) **intersects_segment**(from\: [Vector3](class_vector3.md), to\: [Vector3](class_vector3.md)) |const| [🔗](class_plane.md)

Returns the intersection point of a segment from position `from` to position `to` with this plane. If no intersection is found, `null` is returned.

----

[bool](class_bool.md) **is_equal_approx**(to_plane\: [Plane](class_plane.md)) |const| [🔗](class_plane.md)

Returns `true` if this plane and `to_plane` are approximately equal, by running [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_plane.md)

Returns `true` if this plane is finite, by calling [@GlobalScope.is_finite()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_point_over**(point\: [Vector3](class_vector3.md)) |const| [🔗](class_plane.md)

Returns `true` if `point` is located above the plane.

----

[Plane](class_plane.md) **normalized**() |const| [🔗](class_plane.md)

Returns a copy of the plane, with normalized [normal](class_plane.md) (so it's a unit vector). Returns `Plane(0, 0, 0, 0)` if [normal](class_plane.md) can't be normalized (it has zero length).

----

[Vector3](class_vector3.md) **project**(point\: [Vector3](class_vector3.md)) |const| [🔗](class_plane.md)

Returns the orthogonal projection of `point` into a point in the plane.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Plane](class_plane.md)) [🔗](class_plane.md)

Returns `true` if the planes are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_plane.md) instead, which is more reliable.

----

[Plane](class_plane.md) **operator ***(right\: [Transform3D](class_transform3d.md)) [🔗](class_plane.md)

Inversely transforms (multiplies) the **Plane** by the given [Transform3D](class_transform3d.md) transformation matrix.

`plane * transform` is equivalent to `transform.affine_inverse() * plane`. See [Transform3D.affine_inverse()](class_transform3d.md).

----

[bool](class_bool.md) **operator ==**(right\: [Plane](class_plane.md)) [🔗](class_plane.md)

Returns `true` if the planes are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_plane.md) instead, which is more reliable.

----

[Plane](class_plane.md) **operator unary+**() [🔗](class_plane.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Plane](class_plane.md) **operator unary-**() [🔗](class_plane.md)

Returns the negative value of the **Plane**. This is the same as writing `Plane(-p.normal, -p.d)`. This operation flips the direction of the normal vector and also flips the distance value, resulting in a Plane that is in the same place, but facing the opposite direction.
