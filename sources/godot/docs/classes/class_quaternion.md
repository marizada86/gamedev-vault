---
title: "Quaternion"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_quaternion.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_quaternion.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_quaternion.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fca386be52a1538cd8e392bfd303f0eb8993e947da9b9e1007bdbb757b6bbf5b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Quaternion

A unit quaternion used for representing 3D rotations.

## Description

The **Quaternion** built-in [Variant](class_variant.md) type is a 4D data structure that represents rotation in the form of a [Hamilton convention quaternion](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation). Compared to the [Basis](class_basis.md) type which can store both rotation and scale, quaternions can *only* store rotation.

A **Quaternion** is composed by 4 floating-point components: [w](class_quaternion.md), [x](class_quaternion.md), [y](class_quaternion.md), and [z](class_quaternion.md). These components are very compact in memory, and because of this some operations are more efficient and less likely to cause floating-point errors. Methods such as [get_angle()](class_quaternion.md), [get_axis()](class_quaternion.md), and [slerp()](class_quaternion.md) are faster than their [Basis](class_basis.md) counterparts.

For a great introduction to quaternions, see [this video by 3Blue1Brown](https://www.youtube.com/watch?v=d4EgbgTm0Bg). You do not need to know the math behind quaternions, as Godot provides several helper methods that handle it for you. These include [slerp()](class_quaternion.md) and [spherical_cubic_interpolate()](class_quaternion.md), as well as the `*` operator.

**Note:** Quaternions must be normalized before being used for rotation (see [normalized()](class_quaternion.md)).

**Note:** Similarly to [Vector2](class_vector2.md) and [Vector3](class_vector3.md), the components of a quaternion use 32-bit precision by default, unlike [float](class_float.md) which is always 64-bit. If double precision is needed, compile the engine with the option `precision=double`.

**Note:** In a boolean context, a quaternion will evaluate to `false` if it's equal to [IDENTITY](class_quaternion.md). Otherwise, a quaternion will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [3Blue1Brown's video on Quaternions](https://www.youtube.com/watch?v=d4EgbgTm0Bg)

- [Online Quaternion Visualization](https://quaternions.online/)

- [Using 3D transforms](../tutorials/3d/using_transforms.html#interpolating-with-quaternions)

- [Third Person Shooter (TPS) Demo](https://store.godotengine.org/asset/godot-foundation/third-person-shooter-demo/)

- [Advanced Quaternion Visualization](https://iwatake2222.github.io/rotation_master/rotation_master.html)

## Properties

| [float](class_float.md) | [w](class_quaternion.md) | `1.0` |
| --- | --- | --- |
| [float](class_float.md) | [x](class_quaternion.md) | `0.0` |
| [float](class_float.md) | [y](class_quaternion.md) | `0.0` |
| [float](class_float.md) | [z](class_quaternion.md) | `0.0` |

## Constructors

| [Quaternion](class_quaternion.md) | [Quaternion](class_quaternion.md)() |
| --- | --- |
| [Quaternion](class_quaternion.md) | [Quaternion](class_quaternion.md)(from\: [Quaternion](class_quaternion.md)) |
| [Quaternion](class_quaternion.md) | [Quaternion](class_quaternion.md)(arc_from\: [Vector3](class_vector3.md), arc_to\: [Vector3](class_vector3.md)) |
| [Quaternion](class_quaternion.md) | [Quaternion](class_quaternion.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |
| [Quaternion](class_quaternion.md) | [Quaternion](class_quaternion.md)(from\: [Basis](class_basis.md)) |
| [Quaternion](class_quaternion.md) | [Quaternion](class_quaternion.md)(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md), w\: [float](class_float.md)) |

## Methods

| [float](class_float.md) | [angle_to](class_quaternion.md)(to\: [Quaternion](class_quaternion.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [dot](class_quaternion.md)(with\: [Quaternion](class_quaternion.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [exp](class_quaternion.md)() \|const\| |
| [Quaternion](class_quaternion.md) | [from_euler](class_quaternion.md)(euler\: [Vector3](class_vector3.md)) \|static\| |
| [float](class_float.md) | [get_angle](class_quaternion.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_axis](class_quaternion.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_euler](class_quaternion.md)(order\: [int](class_int.md) = 2) \|const\| |
| [Quaternion](class_quaternion.md) | [inverse](class_quaternion.md)() \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_quaternion.md)(to\: [Quaternion](class_quaternion.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_quaternion.md)() \|const\| |
| [bool](class_bool.md) | [is_normalized](class_quaternion.md)() \|const\| |
| [float](class_float.md) | [length](class_quaternion.md)() \|const\| |
| [float](class_float.md) | [length_squared](class_quaternion.md)() \|const\| |
| [Quaternion](class_quaternion.md) | [log](class_quaternion.md)() \|const\| |
| [Quaternion](class_quaternion.md) | [normalized](class_quaternion.md)() \|const\| |
| [Quaternion](class_quaternion.md) | [slerp](class_quaternion.md)(to\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [slerpni](class_quaternion.md)(to\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [spherical_cubic_interpolate](class_quaternion.md)(b\: [Quaternion](class_quaternion.md), pre_a\: [Quaternion](class_quaternion.md), post_b\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md)) \|const\| |
| [Quaternion](class_quaternion.md) | [spherical_cubic_interpolate_in_time](class_quaternion.md)(b\: [Quaternion](class_quaternion.md), pre_a\: [Quaternion](class_quaternion.md), post_b\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md), b_t\: [float](class_float.md), pre_a_t\: [float](class_float.md), post_b_t\: [float](class_float.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_quaternion.md)(right\: [Quaternion](class_quaternion.md)) |
| --- | --- |
| [Quaternion](class_quaternion.md) | [operator *](class_quaternion.md)(right\: [Quaternion](class_quaternion.md)) |
| [Vector3](class_vector3.md) | [operator *](class_quaternion.md)(right\: [Vector3](class_vector3.md)) |
| [Quaternion](class_quaternion.md) | [operator *](class_quaternion.md)(right\: [float](class_float.md)) |
| [Quaternion](class_quaternion.md) | [operator *](class_quaternion.md)(right\: [int](class_int.md)) |
| [Quaternion](class_quaternion.md) | [operator +](class_quaternion.md)(right\: [Quaternion](class_quaternion.md)) |
| [Quaternion](class_quaternion.md) | [operator -](class_quaternion.md)(right\: [Quaternion](class_quaternion.md)) |
| [Quaternion](class_quaternion.md) | [operator /](class_quaternion.md)(right\: [float](class_float.md)) |
| [Quaternion](class_quaternion.md) | [operator /](class_quaternion.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator ==](class_quaternion.md)(right\: [Quaternion](class_quaternion.md)) |
| [float](class_float.md) | [operator []](class_quaternion.md)(index\: [int](class_int.md)) |
| [Quaternion](class_quaternion.md) | [operator unary+](class_quaternion.md)() |
| [Quaternion](class_quaternion.md) | [operator unary-](class_quaternion.md)() |

----

## Constants

**IDENTITY** = `Quaternion(0, 0, 0, 1)` [🔗](class_quaternion.md)

The identity quaternion, representing no rotation. This has the same rotation as [Basis.IDENTITY](class_basis.md).

If a [Vector3](class_vector3.md) is rotated (multiplied) by this quaternion, it does not change.

**Note:** In GDScript, this constant is equivalent to creating a [Quaternion](class_quaternion.md) without any arguments. It can be used to make your code clearer, and for consistency with C#.

----

## Property Descriptions

[float](class_float.md) **w** = `1.0` [🔗](class_quaternion.md)

W component of the quaternion. This is the "real" part.

**Note:** Quaternion components should usually not be manipulated directly.

----

[float](class_float.md) **x** = `0.0` [🔗](class_quaternion.md)

X component of the quaternion. This is the value along the "imaginary" `i` axis.

**Note:** Quaternion components should usually not be manipulated directly.

----

[float](class_float.md) **y** = `0.0` [🔗](class_quaternion.md)

Y component of the quaternion. This is the value along the "imaginary" `j` axis.

**Note:** Quaternion components should usually not be manipulated directly.

----

[float](class_float.md) **z** = `0.0` [🔗](class_quaternion.md)

Z component of the quaternion. This is the value along the "imaginary" `k` axis.

**Note:** Quaternion components should usually not be manipulated directly.

----

## Constructor Descriptions

[Quaternion](class_quaternion.md) **Quaternion**() [🔗](class_quaternion.md)

Constructs a **Quaternion** identical to [IDENTITY](class_quaternion.md).

**Note:** In C#, this constructs a **Quaternion** with all of its components set to `0.0`.

----

[Quaternion](class_quaternion.md) **Quaternion**(from\: [Quaternion](class_quaternion.md))

Constructs a **Quaternion** as a copy of the given **Quaternion**.

----

[Quaternion](class_quaternion.md) **Quaternion**(arc_from\: [Vector3](class_vector3.md), arc_to\: [Vector3](class_vector3.md))

Constructs a **Quaternion** representing the shortest arc between `arc_from` and `arc_to`. These can be imagined as two points intersecting a sphere's surface, with a radius of `1.0`.

----

[Quaternion](class_quaternion.md) **Quaternion**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md))

Constructs a **Quaternion** representing rotation around the `axis` by the given `angle`, in radians. The axis must be a normalized vector.

----

[Quaternion](class_quaternion.md) **Quaternion**(from\: [Basis](class_basis.md))

Constructs a **Quaternion** from the given rotation [Basis](class_basis.md).

This constructor is faster than [Basis.get_rotation_quaternion()](class_basis.md), but the given basis must be *orthonormalized* (see [Basis.orthonormalized()](class_basis.md)). Otherwise, the constructor fails and returns [IDENTITY](class_quaternion.md).

----

[Quaternion](class_quaternion.md) **Quaternion**(x\: [float](class_float.md), y\: [float](class_float.md), z\: [float](class_float.md), w\: [float](class_float.md))

Constructs a **Quaternion** defined by the given values.

**Note:** Only normalized quaternions represent rotation; if these values are not normalized, the new **Quaternion** will not be a valid rotation.

----

## Method Descriptions

[float](class_float.md) **angle_to**(to\: [Quaternion](class_quaternion.md)) |const| [🔗](class_quaternion.md)

Returns the angle between this quaternion and `to`. This is the magnitude of the angle you would need to rotate by to get from one to the other.

**Note:** The magnitude of the floating-point error for this method is abnormally high, so methods such as `is_zero_approx` will not work reliably.

----

[float](class_float.md) **dot**(with\: [Quaternion](class_quaternion.md)) |const| [🔗](class_quaternion.md)

Returns the dot product between this quaternion and `with`.

This is equivalent to `(quat.x * with.x) + (quat.y * with.y) + (quat.z * with.z) + (quat.w * with.w)`.

----

[Quaternion](class_quaternion.md) **exp**() |const| [🔗](class_quaternion.md)

Returns the exponential of this quaternion. The rotation axis of the result is the normalized rotation axis of this quaternion, the angle of the result is the length of the vector part of this quaternion.

----

[Quaternion](class_quaternion.md) **from_euler**(euler\: [Vector3](class_vector3.md)) |static| [🔗](class_quaternion.md)

Constructs a new **Quaternion** from the given [Vector3](class_vector3.md) of [Euler angles](https://en.wikipedia.org/wiki/Euler_angles), in radians. In Godot, Euler angles always use intrinsic order. This method always uses the intrinsic YXZ convention ([@GlobalScope.EULER_ORDER_YXZ](class_@globalscope.md)).

----

[float](class_float.md) **get_angle**() |const| [🔗](class_quaternion.md)

Returns the angle of the rotation represented by this quaternion.

**Note:** The quaternion must be normalized.

----

[Vector3](class_vector3.md) **get_axis**() |const| [🔗](class_quaternion.md)

Returns the rotation axis of the rotation represented by this quaternion.

----

[Vector3](class_vector3.md) **get_euler**(order\: [int](class_int.md) = 2) |const| [🔗](class_quaternion.md)

Returns this quaternion's rotation as a [Vector3](class_vector3.md) of [Euler angles](https://en.wikipedia.org/wiki/Euler_angles), in radians.

The order of each consecutive rotation can be changed with `order` (see [EulerOrder](class_@globalscope.md) constants). In Godot, Euler angles always use intrinsic order. By default, the intrinsic YXZ convention is used ([@GlobalScope.EULER_ORDER_YXZ](class_@globalscope.md)): since we are decomposing, local Z (roll) is calculated first, then local X (pitch), and lastly local Y (yaw). When using the opposite method [from_euler()](class_quaternion.md) to compose a rotation, this order is reversed.

----

[Quaternion](class_quaternion.md) **inverse**() |const| [🔗](class_quaternion.md)

Returns the inverse version of this quaternion, inverting the sign of every component except [w](class_quaternion.md).

----

[bool](class_bool.md) **is_equal_approx**(to\: [Quaternion](class_quaternion.md)) |const| [🔗](class_quaternion.md)

Returns `true` if this quaternion and `to` are approximately equal, by calling [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_quaternion.md)

Returns `true` if this quaternion is finite, by calling [@GlobalScope.is_finite()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_normalized**() |const| [🔗](class_quaternion.md)

Returns `true` if this quaternion is normalized. See also [normalized()](class_quaternion.md).

----

[float](class_float.md) **length**() |const| [🔗](class_quaternion.md)

Returns this quaternion's length, also called magnitude.

----

[float](class_float.md) **length_squared**() |const| [🔗](class_quaternion.md)

Returns this quaternion's length, squared.

**Note:** This method is faster than [length()](class_quaternion.md), so prefer it if you only need to compare quaternion lengths.

----

[Quaternion](class_quaternion.md) **log**() |const| [🔗](class_quaternion.md)

Returns the logarithm of this quaternion. Multiplies this quaternion's rotation axis by its rotation angle, and stores the result in the returned quaternion's vector part ([x](class_quaternion.md), [y](class_quaternion.md), and [z](class_quaternion.md)). The returned quaternion's real part ([w](class_quaternion.md)) is always `0.0`.

----

[Quaternion](class_quaternion.md) **normalized**() |const| [🔗](class_quaternion.md)

Returns a copy of this quaternion, normalized so that its length is `1.0`. See also [is_normalized()](class_quaternion.md).

----

[Quaternion](class_quaternion.md) **slerp**(to\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md)) |const| [🔗](class_quaternion.md)

Performs a spherical-linear interpolation with the `to` quaternion, given a `weight` and returns the result. Both this quaternion and `to` must be normalized.

----

[Quaternion](class_quaternion.md) **slerpni**(to\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md)) |const| [🔗](class_quaternion.md)

Performs a spherical-linear interpolation with the `to` quaternion, given a `weight` and returns the result. Unlike [slerp()](class_quaternion.md), this method does not check if the rotation path is smaller than 90 degrees. Both this quaternion and `to` must be normalized.

----

[Quaternion](class_quaternion.md) **spherical_cubic_interpolate**(b\: [Quaternion](class_quaternion.md), pre_a\: [Quaternion](class_quaternion.md), post_b\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md)) |const| [🔗](class_quaternion.md)

Performs a spherical cubic interpolation between quaternions `pre_a`, this quaternion, `b`, and `post_b`, by the given amount `weight`.

----

[Quaternion](class_quaternion.md) **spherical_cubic_interpolate_in_time**(b\: [Quaternion](class_quaternion.md), pre_a\: [Quaternion](class_quaternion.md), post_b\: [Quaternion](class_quaternion.md), weight\: [float](class_float.md), b_t\: [float](class_float.md), pre_a_t\: [float](class_float.md), post_b_t\: [float](class_float.md)) |const| [🔗](class_quaternion.md)

Performs a spherical cubic interpolation between quaternions `pre_a`, this quaternion, `b`, and `post_b`, by the given amount `weight`.

It can perform smoother interpolation than [spherical_cubic_interpolate()](class_quaternion.md) by the time values.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Quaternion](class_quaternion.md)) [🔗](class_quaternion.md)

Returns `true` if the components of both quaternions are not exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_quaternion.md) instead, which is more reliable.

----

[Quaternion](class_quaternion.md) **operator ***(right\: [Quaternion](class_quaternion.md)) [🔗](class_quaternion.md)

Composes (multiplies) two quaternions. This rotates the `right` quaternion (the child) by this quaternion (the parent).

----

[Vector3](class_vector3.md) **operator ***(right\: [Vector3](class_vector3.md)) [🔗](class_quaternion.md)

Rotates (multiplies) the `right` vector by this quaternion, returning a [Vector3](class_vector3.md).

----

[Quaternion](class_quaternion.md) **operator ***(right\: [float](class_float.md)) [🔗](class_quaternion.md)

Multiplies each component of the **Quaternion** by the right [float](class_float.md) value.

This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[Quaternion](class_quaternion.md) **operator ***(right\: [int](class_int.md)) [🔗](class_quaternion.md)

Multiplies each component of the **Quaternion** by the right [int](class_int.md) value.

This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[Quaternion](class_quaternion.md) **operator +**(right\: [Quaternion](class_quaternion.md)) [🔗](class_quaternion.md)

Adds each component of the left **Quaternion** to the right **Quaternion**.

This operation is not meaningful on its own, but it can be used as a part of a larger expression, such as approximating an intermediate rotation between two nearby rotations.

----

[Quaternion](class_quaternion.md) **operator -**(right\: [Quaternion](class_quaternion.md)) [🔗](class_quaternion.md)

Subtracts each component of the left **Quaternion** by the right **Quaternion**.

This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[Quaternion](class_quaternion.md) **operator /**(right\: [float](class_float.md)) [🔗](class_quaternion.md)

Divides each component of the **Quaternion** by the right [float](class_float.md) value.

This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[Quaternion](class_quaternion.md) **operator /**(right\: [int](class_int.md)) [🔗](class_quaternion.md)

Divides each component of the **Quaternion** by the right [int](class_int.md) value.

This operation is not meaningful on its own, but it can be used as a part of a larger expression.

----

[bool](class_bool.md) **operator ==**(right\: [Quaternion](class_quaternion.md)) [🔗](class_quaternion.md)

Returns `true` if the components of both quaternions are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_quaternion.md) instead, which is more reliable.

----

[float](class_float.md) **operator []**(index\: [int](class_int.md)) [🔗](class_quaternion.md)

Accesses each component of this quaternion by their index.

Index `0` is the same as [x](class_quaternion.md), index `1` is the same as [y](class_quaternion.md), index `2` is the same as [z](class_quaternion.md), and index `3` is the same as [w](class_quaternion.md).

----

[Quaternion](class_quaternion.md) **operator unary+**() [🔗](class_quaternion.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Quaternion](class_quaternion.md) **operator unary-**() [🔗](class_quaternion.md)

Returns the negative value of the **Quaternion**. This is the same as multiplying all components by `-1`. This operation results in a quaternion that represents the same rotation.
