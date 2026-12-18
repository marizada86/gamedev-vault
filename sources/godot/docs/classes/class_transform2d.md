---
title: "Transform2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_transform2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_transform2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_transform2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1e36b0ec4056ee7b645599c344e11b008ec499bd1eff59438979a4ac99684937
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Transform2D

A 2×3 matrix representing a 2D transformation.

## Description

The **Transform2D** built-in [Variant](class_variant.md) type is a 2×3 [matrix](https://en.wikipedia.org/wiki/Matrix_(mathematics)) representing a transformation in 2D space. It contains three [Vector2](class_vector2.md) values: [x](class_transform2d.md), [y](class_transform2d.md), and [origin](class_transform2d.md). Together, they can represent translation, rotation, scale, and skew.

The [x](class_transform2d.md) and [y](class_transform2d.md) axes form a 2×2 matrix, known as the transform's **basis**. The length of each axis ([Vector2.length()](class_vector2.md)) influences the transform's scale, while the direction of all axes influence the rotation. Usually, both axes are perpendicular to one another. However, when you rotate one axis individually, the transform becomes skewed. Applying a skewed transform to a 2D sprite will make the sprite appear distorted.

For a general introduction, see the [Matrices and transforms](../tutorials/math/matrices_and_transforms.md) tutorial.

**Note:** Unlike [Transform3D](class_transform3d.md), there is no 2D equivalent to the [Basis](class_basis.md) type. All mentions of "basis" refer to the [x](class_transform2d.md) and [y](class_transform2d.md) components of **Transform2D**.

**Note:** In a boolean context, a Transform2D will evaluate to `false` if it's equal to [IDENTITY](class_transform2d.md). Otherwise, a Transform2D will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Matrices and transforms](../tutorials/math/matrices_and_transforms.md)

- [Matrix Transform Demo](https://store.godotengine.org/asset/godot-foundation/matrix-transform-demo/)

- [2.5D Game Demo](https://store.godotengine.org/asset/godot-foundation/project-with-gdscript-2-5d-demo/)

## Properties

| [Vector2](class_vector2.md) | [origin](class_transform2d.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [x](class_transform2d.md) | `Vector2(1, 0)` |
| [Vector2](class_vector2.md) | [y](class_transform2d.md) | `Vector2(0, 1)` |

## Constructors

| [Transform2D](class_transform2d.md) | [Transform2D](class_transform2d.md)() |
| --- | --- |
| [Transform2D](class_transform2d.md) | [Transform2D](class_transform2d.md)(from\: [Transform2D](class_transform2d.md)) |
| [Transform2D](class_transform2d.md) | [Transform2D](class_transform2d.md)(rotation\: [float](class_float.md), position\: [Vector2](class_vector2.md)) |
| [Transform2D](class_transform2d.md) | [Transform2D](class_transform2d.md)(rotation\: [float](class_float.md), scale\: [Vector2](class_vector2.md), skew\: [float](class_float.md), position\: [Vector2](class_vector2.md)) |
| [Transform2D](class_transform2d.md) | [Transform2D](class_transform2d.md)(x_axis\: [Vector2](class_vector2.md), y_axis\: [Vector2](class_vector2.md), origin\: [Vector2](class_vector2.md)) |

## Methods

| [Transform2D](class_transform2d.md) | [affine_inverse](class_transform2d.md)() \|const\| |
| --- | --- |
| [Vector2](class_vector2.md) | [basis_xform](class_transform2d.md)(v\: [Vector2](class_vector2.md)) \|const\| |
| [Vector2](class_vector2.md) | [basis_xform_inv](class_transform2d.md)(v\: [Vector2](class_vector2.md)) \|const\| |
| [float](class_float.md) | [determinant](class_transform2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_origin](class_transform2d.md)() \|const\| |
| [float](class_float.md) | [get_rotation](class_transform2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_scale](class_transform2d.md)() \|const\| |
| [float](class_float.md) | [get_skew](class_transform2d.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [interpolate_with](class_transform2d.md)(xform\: [Transform2D](class_transform2d.md), weight\: [float](class_float.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [inverse](class_transform2d.md)() \|const\| |
| [bool](class_bool.md) | [is_conformal](class_transform2d.md)() \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_transform2d.md)(xform\: [Transform2D](class_transform2d.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_transform2d.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [looking_at](class_transform2d.md)(target\: [Vector2](class_vector2.md) = Vector2(0, 0)) \|const\| |
| [Transform2D](class_transform2d.md) | [orthonormalized](class_transform2d.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [rotated](class_transform2d.md)(angle\: [float](class_float.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [rotated_local](class_transform2d.md)(angle\: [float](class_float.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [scaled](class_transform2d.md)(scale\: [Vector2](class_vector2.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [scaled_local](class_transform2d.md)(scale\: [Vector2](class_vector2.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [translated](class_transform2d.md)(offset\: [Vector2](class_vector2.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [translated_local](class_transform2d.md)(offset\: [Vector2](class_vector2.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_transform2d.md)(right\: [Transform2D](class_transform2d.md)) |
| --- | --- |
| [PackedVector2Array](class_packedvector2array.md) | [operator *](class_transform2d.md)(right\: [PackedVector2Array](class_packedvector2array.md)) |
| [Rect2](class_rect2.md) | [operator *](class_transform2d.md)(right\: [Rect2](class_rect2.md)) |
| [Transform2D](class_transform2d.md) | [operator *](class_transform2d.md)(right\: [Transform2D](class_transform2d.md)) |
| [Vector2](class_vector2.md) | [operator *](class_transform2d.md)(right\: [Vector2](class_vector2.md)) |
| [Transform2D](class_transform2d.md) | [operator *](class_transform2d.md)(right\: [float](class_float.md)) |
| [Transform2D](class_transform2d.md) | [operator *](class_transform2d.md)(right\: [int](class_int.md)) |
| [Transform2D](class_transform2d.md) | [operator /](class_transform2d.md)(right\: [float](class_float.md)) |
| [Transform2D](class_transform2d.md) | [operator /](class_transform2d.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator ==](class_transform2d.md)(right\: [Transform2D](class_transform2d.md)) |
| [Vector2](class_vector2.md) | [operator []](class_transform2d.md)(index\: [int](class_int.md)) |

----

## Constants

**IDENTITY** = `Transform2D(1, 0, 0, 1, 0, 0)` [🔗](class_transform2d.md)

The identity **Transform2D**. This is a transform with no translation, no rotation, and a scale of [Vector2.ONE](class_vector2.md). This also means that:

- The [x](class_transform2d.md) points right ([Vector2.RIGHT](class_vector2.md));

- The [y](class_transform2d.md) points down ([Vector2.DOWN](class_vector2.md)).

```
var transform = Transform2D.IDENTITY
print("| X | Y | Origin")
print("| %.f | %.f | %.f" % [transform.x.x, transform.y.x, transform.origin.x])
print("| %.f | %.f | %.f" % [transform.x.y, transform.y.y, transform.origin.y])
# Prints:
# | X | Y | Origin
# | 1 | 0 | 0
# | 0 | 1 | 0
```

If a [Vector2](class_vector2.md), a [Rect2](class_rect2.md), a [PackedVector2Array](class_packedvector2array.md), or another **Transform2D** is transformed (multiplied) by this constant, no transformation occurs.

**Note:** In GDScript, this constant is equivalent to creating a [Transform2D](class_transform2d.md) without any arguments. It can be used to make your code clearer, and for consistency with C#.

**FLIP_X** = `Transform2D(-1, 0, 0, 1, 0, 0)` [🔗](class_transform2d.md)

When any transform is multiplied by [FLIP_X](class_transform2d.md), it negates all components of the [x](class_transform2d.md) axis (the X column).

When [FLIP_X](class_transform2d.md) is multiplied by any transform, it negates the [Vector2.x](class_vector2.md) component of all axes (the X row).

**FLIP_Y** = `Transform2D(1, 0, 0, -1, 0, 0)` [🔗](class_transform2d.md)

When any transform is multiplied by [FLIP_Y](class_transform2d.md), it negates all components of the [y](class_transform2d.md) axis (the Y column).

When [FLIP_Y](class_transform2d.md) is multiplied by any transform, it negates the [Vector2.y](class_vector2.md) component of all axes (the Y row).

----

## Property Descriptions

[Vector2](class_vector2.md) **origin** = `Vector2(0, 0)` [🔗](class_transform2d.md)

The translation offset of this transform, and the column `2` of the matrix. In 2D space, this can be seen as the position.

----

[Vector2](class_vector2.md) **x** = `Vector2(1, 0)` [🔗](class_transform2d.md)

The transform basis's X axis, and the column `0` of the matrix. Combined with [y](class_transform2d.md), this represents the transform's rotation, scale, and skew.

On the identity transform, this vector points right ([Vector2.RIGHT](class_vector2.md)).

----

[Vector2](class_vector2.md) **y** = `Vector2(0, 1)` [🔗](class_transform2d.md)

The transform basis's Y axis, and the column `1` of the matrix. Combined with [x](class_transform2d.md), this represents the transform's rotation, scale, and skew.

On the identity transform, this vector points down ([Vector2.DOWN](class_vector2.md)).

----

## Constructor Descriptions

[Transform2D](class_transform2d.md) **Transform2D**() [🔗](class_transform2d.md)

Constructs a **Transform2D** identical to [IDENTITY](class_transform2d.md).

**Note:** In C#, this constructs a **Transform2D** with all of its components set to [Vector2.ZERO](class_vector2.md).

----

[Transform2D](class_transform2d.md) **Transform2D**(from\: [Transform2D](class_transform2d.md))

Constructs a **Transform2D** as a copy of the given **Transform2D**.

----

[Transform2D](class_transform2d.md) **Transform2D**(rotation\: [float](class_float.md), position\: [Vector2](class_vector2.md))

Constructs a **Transform2D** from a given angle (in radians) and position.

----

[Transform2D](class_transform2d.md) **Transform2D**(rotation\: [float](class_float.md), scale\: [Vector2](class_vector2.md), skew\: [float](class_float.md), position\: [Vector2](class_vector2.md))

Constructs a **Transform2D** from a given angle (in radians), scale, skew (in radians), and position.

----

[Transform2D](class_transform2d.md) **Transform2D**(x_axis\: [Vector2](class_vector2.md), y_axis\: [Vector2](class_vector2.md), origin\: [Vector2](class_vector2.md))

Constructs a **Transform2D** from 3 [Vector2](class_vector2.md) values representing [x](class_transform2d.md), [y](class_transform2d.md), and the [origin](class_transform2d.md) (the three matrix columns).

----

## Method Descriptions

[Transform2D](class_transform2d.md) **affine_inverse**() |const| [🔗](class_transform2d.md)

Returns the inverted version of this transform. Unlike [inverse()](class_transform2d.md), this method works with almost any basis, including non-uniform ones, but is slower.

**Note:** For this method to return correctly, the transform's basis needs to have a determinant that is not exactly `0.0` (see [determinant()](class_transform2d.md)).

----

[Vector2](class_vector2.md) **basis_xform**(v\: [Vector2](class_vector2.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the `v` vector, transformed (multiplied) by the transform basis's matrix. Unlike the multiplication operator (`*`), this method ignores the [origin](class_transform2d.md).

----

[Vector2](class_vector2.md) **basis_xform_inv**(v\: [Vector2](class_vector2.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the `v` vector, transformed (multiplied) by the inverse transform basis's matrix (see [inverse()](class_transform2d.md)). This method ignores the [origin](class_transform2d.md).

**Note:** This method assumes that this transform's basis is *orthonormal* (see [orthonormalized()](class_transform2d.md)). If the basis is not orthonormal, `transform.affine_inverse().basis_xform(vector)` should be used instead (see [affine_inverse()](class_transform2d.md)).

----

[float](class_float.md) **determinant**() |const| [🔗](class_transform2d.md)

Returns the [determinant](https://en.wikipedia.org/wiki/Determinant) of this transform basis's matrix. For advanced math, this number can be used to determine a few attributes:

- If the determinant is exactly `0.0`, the basis is not invertible (see [inverse()](class_transform2d.md)).

- If the determinant is a negative number, the basis represents a negative scale.

**Note:** If the basis's scale is the same for every axis, its determinant is always that scale by the power of 2.

----

[Vector2](class_vector2.md) **get_origin**() |const| [🔗](class_transform2d.md)

Returns this transform's translation. Equivalent to [origin](class_transform2d.md).

----

[float](class_float.md) **get_rotation**() |const| [🔗](class_transform2d.md)

Returns this transform's rotation (in radians). This is equivalent to [x](class_transform2d.md)'s angle (see [Vector2.angle()](class_vector2.md)).

----

[Vector2](class_vector2.md) **get_scale**() |const| [🔗](class_transform2d.md)

Returns the length of both [x](class_transform2d.md) and [y](class_transform2d.md), as a [Vector2](class_vector2.md). If this transform's basis is not skewed, this value is the scaling factor. It is not affected by rotation.

```gdscript
var my_transform = Transform2D(
    Vector2(2, 0),
    Vector2(0, 4),
    Vector2(0, 0)
)
# Rotating the Transform2D in any way preserves its scale.
my_transform = my_transform.rotated(TAU / 2)

print(my_transform.get_scale()) # Prints (2.0, 4.0)
```

```csharp
var myTransform = new Transform2D(
    Vector3(2.0f, 0.0f),
    Vector3(0.0f, 4.0f),
    Vector3(0.0f, 0.0f)
);
// Rotating the Transform2D in any way preserves its scale.
myTransform = myTransform.Rotated(Mathf.Tau / 2.0f);

GD.Print(myTransform.GetScale()); // Prints (2, 4)
```

**Note:** If the value returned by [determinant()](class_transform2d.md) is negative, the scale is also negative.

----

[float](class_float.md) **get_skew**() |const| [🔗](class_transform2d.md)

Returns this transform's skew (in radians).

----

[Transform2D](class_transform2d.md) **interpolate_with**(xform\: [Transform2D](class_transform2d.md), weight\: [float](class_float.md)) |const| [🔗](class_transform2d.md)

Returns the result of the linear interpolation between this transform and `xform` by the given `weight`.

The `weight` should be between `0.0` and `1.0` (inclusive). Values outside this range are allowed and can be used to perform *extrapolation* instead.

----

[Transform2D](class_transform2d.md) **inverse**() |const| [🔗](class_transform2d.md)

Returns the [inverted version of this transform](https://en.wikipedia.org/wiki/Invertible_matrix).

**Note:** For this method to return correctly, the transform's basis needs to be *orthonormal* (see [orthonormalized()](class_transform2d.md)). That means the basis should only represent a rotation. If it does not, use [affine_inverse()](class_transform2d.md) instead.

----

[bool](class_bool.md) **is_conformal**() |const| [🔗](class_transform2d.md)

Returns `true` if this transform's basis is conformal. A conformal basis is both *orthogonal* (the axes are perpendicular to each other) and *uniform* (the axes share the same length). This method can be especially useful during physics calculations.

----

[bool](class_bool.md) **is_equal_approx**(xform\: [Transform2D](class_transform2d.md)) |const| [🔗](class_transform2d.md)

Returns `true` if this transform and `xform` are approximately equal, by running [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_transform2d.md)

Returns `true` if this transform is finite, by calling [@GlobalScope.is_finite()](class_@globalscope.md) on each component.

----

[Transform2D](class_transform2d.md) **looking_at**(target\: [Vector2](class_vector2.md) = Vector2(0, 0)) |const| [🔗](class_transform2d.md)

Returns a copy of the transform rotated such that the rotated X-axis points towards the `target` position, in global space.

----

[Transform2D](class_transform2d.md) **orthonormalized**() |const| [🔗](class_transform2d.md)

Returns a copy of this transform with its basis orthonormalized. An orthonormal basis is both *orthogonal* (the axes are perpendicular to each other) and *normalized* (the axes have a length of `1.0`), which also means it can only represent a rotation.

----

[Transform2D](class_transform2d.md) **rotated**(angle\: [float](class_float.md)) |const| [🔗](class_transform2d.md)

Returns a copy of this transform rotated by the given `angle` (in radians).

If `angle` is positive, the transform is rotated clockwise.

This method is an optimized version of multiplying the given transform `X` with a corresponding rotation transform `R` from the left, i.e., `R * X`.

This can be seen as transforming with respect to the global/parent frame.

----

[Transform2D](class_transform2d.md) **rotated_local**(angle\: [float](class_float.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the transform rotated by the given `angle` (in radians).

This method is an optimized version of multiplying the given transform `X` with a corresponding rotation transform `R` from the right, i.e., `X * R`.

This can be seen as transforming with respect to the local frame.

----

[Transform2D](class_transform2d.md) **scaled**(scale\: [Vector2](class_vector2.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the transform scaled by the given `scale` factor.

This method is an optimized version of multiplying the given transform `X` with a corresponding scaling transform `S` from the left, i.e., `S * X`.

This can be seen as transforming with respect to the global/parent frame.

----

[Transform2D](class_transform2d.md) **scaled_local**(scale\: [Vector2](class_vector2.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the transform scaled by the given `scale` factor.

This method is an optimized version of multiplying the given transform `X` with a corresponding scaling transform `S` from the right, i.e., `X * S`.

This can be seen as transforming with respect to the local frame.

----

[Transform2D](class_transform2d.md) **translated**(offset\: [Vector2](class_vector2.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the transform translated by the given `offset`.

This method is an optimized version of multiplying the given transform `X` with a corresponding translation transform `T` from the left, i.e., `T * X`.

This can be seen as transforming with respect to the global/parent frame.

----

[Transform2D](class_transform2d.md) **translated_local**(offset\: [Vector2](class_vector2.md)) |const| [🔗](class_transform2d.md)

Returns a copy of the transform translated by the given `offset`.

This method is an optimized version of multiplying the given transform `X` with a corresponding translation transform `T` from the right, i.e., `X * T`.

This can be seen as transforming with respect to the local frame.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Transform2D](class_transform2d.md)) [🔗](class_transform2d.md)

Returns `true` if the components of both transforms are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_transform2d.md) instead, which is more reliable.

----

[PackedVector2Array](class_packedvector2array.md) **operator ***(right\: [PackedVector2Array](class_packedvector2array.md)) [🔗](class_transform2d.md)

Transforms (multiplies) every [Vector2](class_vector2.md) element of the given [PackedVector2Array](class_packedvector2array.md) by this transformation matrix.

On larger arrays, this operation is much faster than transforming each [Vector2](class_vector2.md) individually.

----

[Rect2](class_rect2.md) **operator ***(right\: [Rect2](class_rect2.md)) [🔗](class_transform2d.md)

Transforms (multiplies) the [Rect2](class_rect2.md) by this transformation matrix.

----

[Transform2D](class_transform2d.md) **operator ***(right\: [Transform2D](class_transform2d.md)) [🔗](class_transform2d.md)

Transforms (multiplies) this transform by the `right` transform.

This is the operation performed between parent and child [CanvasItem](class_canvasitem.md) nodes.

**Note:** If you need to only modify one attribute of this transform, consider using one of the following methods, instead:

- For translation, see [translated()](class_transform2d.md) or [translated_local()](class_transform2d.md).

- For rotation, see [rotated()](class_transform2d.md) or [rotated_local()](class_transform2d.md).

- For scale, see [scaled()](class_transform2d.md) or [scaled_local()](class_transform2d.md).

----

[Vector2](class_vector2.md) **operator ***(right\: [Vector2](class_vector2.md)) [🔗](class_transform2d.md)

Transforms (multiplies) the [Vector2](class_vector2.md) by this transformation matrix.

----

[Transform2D](class_transform2d.md) **operator ***(right\: [float](class_float.md)) [🔗](class_transform2d.md)

Multiplies all components of the **Transform2D** by the given [float](class_float.md), including the [origin](class_transform2d.md). This affects the transform's scale uniformly.

----

[Transform2D](class_transform2d.md) **operator ***(right\: [int](class_int.md)) [🔗](class_transform2d.md)

Multiplies all components of the **Transform2D** by the given [int](class_int.md), including the [origin](class_transform2d.md). This affects the transform's scale uniformly.

----

[Transform2D](class_transform2d.md) **operator /**(right\: [float](class_float.md)) [🔗](class_transform2d.md)

Divides all components of the **Transform2D** by the given [float](class_float.md), including the [origin](class_transform2d.md). This affects the transform's scale uniformly.

----

[Transform2D](class_transform2d.md) **operator /**(right\: [int](class_int.md)) [🔗](class_transform2d.md)

Divides all components of the **Transform2D** by the given [int](class_int.md), including the [origin](class_transform2d.md). This affects the transform's scale uniformly.

----

[bool](class_bool.md) **operator ==**(right\: [Transform2D](class_transform2d.md)) [🔗](class_transform2d.md)

Returns `true` if the components of both transforms are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_transform2d.md) instead, which is more reliable.

----

[Vector2](class_vector2.md) **operator []**(index\: [int](class_int.md)) [🔗](class_transform2d.md)

Accesses each axis (column) of this transform by their index. Index `0` is the same as [x](class_transform2d.md), index `1` is the same as [y](class_transform2d.md), and index `2` is the same as [origin](class_transform2d.md).
