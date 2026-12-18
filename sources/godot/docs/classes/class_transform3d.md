---
title: "Transform3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_transform3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_transform3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_transform3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6157a1ff9bb33965d29719a225c4292d622f3b3fc5f82073c1555c29b81eda5e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Transform3D

A 3×4 matrix representing a 3D transformation.

## Description

The **Transform3D** built-in [Variant](class_variant.md) type is a 3×4 matrix representing a transformation in 3D space. It contains a [Basis](class_basis.md), which on its own can represent rotation, scale, and shear. Additionally, combined with its own [origin](class_transform3d.md), the transform can also represent a translation.

For a general introduction, see the [Matrices and transforms](../tutorials/math/matrices_and_transforms.md) tutorial.

**Note:** Godot uses a [right-handed coordinate system](https://en.wikipedia.org/wiki/Right-hand_rule), which is a common standard. For directions, the convention for built-in types like [Camera3D](class_camera3d.md) is for -Z to point forward (+X is right, +Y is up, and +Z is back). Other objects may use different direction conventions. For more information, see the [3D asset direction conventions](../tutorials/assets_pipeline/importing_3d_scenes/model_export_considerations.html#d-asset-direction-conventions) tutorial.

**Note:** In a boolean context, a Transform3D will evaluate to `false` if it's equal to [IDENTITY](class_transform3d.md). Otherwise, a Transform3D will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [Math documentation index](../tutorials/math/index.md)

- [Matrices and transforms](../tutorials/math/matrices_and_transforms.md)

- [Using 3D transforms](../tutorials/3d/using_transforms.md)

- [Matrix Transform Demo](https://store.godotengine.org/asset/godot-foundation/matrix-transform-demo/)

- [3D Platformer Demo](https://store.godotengine.org/asset/godot-foundation/platformer-3d-demo/)

- [2.5D Game Demo](https://store.godotengine.org/asset/godot-foundation/project-with-gdscript-2-5d-demo/)

## Properties

| [Basis](class_basis.md) | [basis](class_transform3d.md) | `Basis(1, 0, 0, 0, 1, 0, 0, 0, 1)` |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [origin](class_transform3d.md) | `Vector3(0, 0, 0)` |

## Constructors

| [Transform3D](class_transform3d.md) | [Transform3D](class_transform3d.md)() |
| --- | --- |
| [Transform3D](class_transform3d.md) | [Transform3D](class_transform3d.md)(from\: [Transform3D](class_transform3d.md)) |
| [Transform3D](class_transform3d.md) | [Transform3D](class_transform3d.md)(basis\: [Basis](class_basis.md), origin\: [Vector3](class_vector3.md)) |
| [Transform3D](class_transform3d.md) | [Transform3D](class_transform3d.md)(from\: [Projection](class_projection.md)) |
| [Transform3D](class_transform3d.md) | [Transform3D](class_transform3d.md)(x_axis\: [Vector3](class_vector3.md), y_axis\: [Vector3](class_vector3.md), z_axis\: [Vector3](class_vector3.md), origin\: [Vector3](class_vector3.md)) |

## Methods

| [Transform3D](class_transform3d.md) | [affine_inverse](class_transform3d.md)() \|const\| |
| --- | --- |
| [Transform3D](class_transform3d.md) | [interpolate_with](class_transform3d.md)(xform\: [Transform3D](class_transform3d.md), weight\: [float](class_float.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [inverse](class_transform3d.md)() \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_transform3d.md)(xform\: [Transform3D](class_transform3d.md)) \|const\| |
| [bool](class_bool.md) | [is_finite](class_transform3d.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [looking_at](class_transform3d.md)(target\: [Vector3](class_vector3.md), up\: [Vector3](class_vector3.md) = Vector3(0, 1, 0), use_model_front\: [bool](class_bool.md) = false) \|const\| |
| [Transform3D](class_transform3d.md) | [orthonormalized](class_transform3d.md)() \|const\| |
| [Transform3D](class_transform3d.md) | [rotated](class_transform3d.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [rotated_local](class_transform3d.md)(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [scaled](class_transform3d.md)(scale\: [Vector3](class_vector3.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [scaled_local](class_transform3d.md)(scale\: [Vector3](class_vector3.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [translated](class_transform3d.md)(offset\: [Vector3](class_vector3.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [translated_local](class_transform3d.md)(offset\: [Vector3](class_vector3.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_transform3d.md)(right\: [Transform3D](class_transform3d.md)) |
| --- | --- |
| [AABB](class_aabb.md) | [operator *](class_transform3d.md)(right\: [AABB](class_aabb.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [operator *](class_transform3d.md)(right\: [PackedVector3Array](class_packedvector3array.md)) |
| [Plane](class_plane.md) | [operator *](class_transform3d.md)(right\: [Plane](class_plane.md)) |
| [Transform3D](class_transform3d.md) | [operator *](class_transform3d.md)(right\: [Transform3D](class_transform3d.md)) |
| [Vector3](class_vector3.md) | [operator *](class_transform3d.md)(right\: [Vector3](class_vector3.md)) |
| [Transform3D](class_transform3d.md) | [operator *](class_transform3d.md)(right\: [float](class_float.md)) |
| [Transform3D](class_transform3d.md) | [operator *](class_transform3d.md)(right\: [int](class_int.md)) |
| [Transform3D](class_transform3d.md) | [operator /](class_transform3d.md)(right\: [float](class_float.md)) |
| [Transform3D](class_transform3d.md) | [operator /](class_transform3d.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator ==](class_transform3d.md)(right\: [Transform3D](class_transform3d.md)) |

----

## Constants

**IDENTITY** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_transform3d.md)

The identity **Transform3D**. This is a transform with no translation, no rotation, and a scale of [Vector3.ONE](class_vector3.md). Its [basis](class_transform3d.md) is equal to [Basis.IDENTITY](class_basis.md). This also means that:

- Its [Basis.x](class_basis.md) points right ([Vector3.RIGHT](class_vector3.md));

- Its [Basis.y](class_basis.md) points up ([Vector3.UP](class_vector3.md));

- Its [Basis.z](class_basis.md) points back ([Vector3.BACK](class_vector3.md)).

```
var transform = Transform3D.IDENTITY
var basis = transform.basis
print("| X | Y | Z | Origin")
print("| %.f | %.f | %.f | %.f" % [basis.x.x, basis.y.x, basis.z.x, transform.origin.x])
print("| %.f | %.f | %.f | %.f" % [basis.x.y, basis.y.y, basis.z.y, transform.origin.y])
print("| %.f | %.f | %.f | %.f" % [basis.x.z, basis.y.z, basis.z.z, transform.origin.z])
# Prints:
# | X | Y | Z | Origin
# | 1 | 0 | 0 | 0
# | 0 | 1 | 0 | 0
# | 0 | 0 | 1 | 0
```

If a [Vector3](class_vector3.md), an [AABB](class_aabb.md), a [Plane](class_plane.md), a [PackedVector3Array](class_packedvector3array.md), or another **Transform3D** is transformed (multiplied) by this constant, no transformation occurs.

**Note:** In GDScript, this constant is equivalent to creating a [Transform3D](class_transform3d.md) without any arguments. It can be used to make your code clearer, and for consistency with C#.

**FLIP_X** = `Transform3D(-1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_transform3d.md)

**Transform3D** with mirroring applied perpendicular to the YZ plane. Its [basis](class_transform3d.md) is equal to [Basis.FLIP_X](class_basis.md).

**FLIP_Y** = `Transform3D(1, 0, 0, 0, -1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_transform3d.md)

**Transform3D** with mirroring applied perpendicular to the XZ plane. Its [basis](class_transform3d.md) is equal to [Basis.FLIP_Y](class_basis.md).

**FLIP_Z** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, -1, 0, 0, 0)` [🔗](class_transform3d.md)

**Transform3D** with mirroring applied perpendicular to the XY plane. Its [basis](class_transform3d.md) is equal to [Basis.FLIP_Z](class_basis.md).

----

## Property Descriptions

[Basis](class_basis.md) **basis** = `Basis(1, 0, 0, 0, 1, 0, 0, 0, 1)` [🔗](class_transform3d.md)

The [Basis](class_basis.md) of this transform. It is composed by 3 axes ([Basis.x](class_basis.md), [Basis.y](class_basis.md), and [Basis.z](class_basis.md)). Together, these represent the transform's rotation, scale, and shear.

----

[Vector3](class_vector3.md) **origin** = `Vector3(0, 0, 0)` [🔗](class_transform3d.md)

The translation offset of this transform. In 3D space, this can be seen as the position.

----

## Constructor Descriptions

[Transform3D](class_transform3d.md) **Transform3D**() [🔗](class_transform3d.md)

Constructs a **Transform3D** identical to [IDENTITY](class_transform3d.md).

**Note:** In C#, this constructs a **Transform3D** with its [origin](class_transform3d.md) and the components of its [basis](class_transform3d.md) set to [Vector3.ZERO](class_vector3.md).

----

[Transform3D](class_transform3d.md) **Transform3D**(from\: [Transform3D](class_transform3d.md))

Constructs a **Transform3D** as a copy of the given **Transform3D**.

----

[Transform3D](class_transform3d.md) **Transform3D**(basis\: [Basis](class_basis.md), origin\: [Vector3](class_vector3.md))

Constructs a **Transform3D** from a [Basis](class_basis.md) and [Vector3](class_vector3.md).

----

[Transform3D](class_transform3d.md) **Transform3D**(from\: [Projection](class_projection.md))

Constructs a **Transform3D** from a [Projection](class_projection.md). Because **Transform3D** is a 3×4 matrix and [Projection](class_projection.md) is a 4×4 matrix, this operation trims the last row of the projection matrix (`from.x.w`, `from.y.w`, `from.z.w`, and `from.w.w` are not included in the new transform).

----

[Transform3D](class_transform3d.md) **Transform3D**(x_axis\: [Vector3](class_vector3.md), y_axis\: [Vector3](class_vector3.md), z_axis\: [Vector3](class_vector3.md), origin\: [Vector3](class_vector3.md))

Constructs a **Transform3D** from four [Vector3](class_vector3.md) values (also called matrix columns).

The first three arguments are the [basis](class_transform3d.md)'s axes ([Basis.x](class_basis.md), [Basis.y](class_basis.md), and [Basis.z](class_basis.md)).

----

## Method Descriptions

[Transform3D](class_transform3d.md) **affine_inverse**() |const| [🔗](class_transform3d.md)

Returns the inverted version of this transform. Unlike [inverse()](class_transform3d.md), this method works with almost any [basis](class_transform3d.md), including non-uniform ones, but is slower. See also [Basis.inverse()](class_basis.md).

**Note:** For this method to return correctly, the transform's [basis](class_transform3d.md) needs to have a determinant that is not exactly `0.0` (see [Basis.determinant()](class_basis.md)).

----

[Transform3D](class_transform3d.md) **interpolate_with**(xform\: [Transform3D](class_transform3d.md), weight\: [float](class_float.md)) |const| [🔗](class_transform3d.md)

Returns the result of the linear interpolation between this transform and `xform` by the given `weight`.

The `weight` should be between `0.0` and `1.0` (inclusive). Values outside this range are allowed and can be used to perform *extrapolation* instead.

----

[Transform3D](class_transform3d.md) **inverse**() |const| [🔗](class_transform3d.md)

Returns the [inverted version of this transform](https://en.wikipedia.org/wiki/Invertible_matrix). See also [Basis.inverse()](class_basis.md).

**Note:** For this method to return correctly, the transform's [basis](class_transform3d.md) needs to be *orthonormal* (see [orthonormalized()](class_transform3d.md)). That means the basis should only represent a rotation. If it does not, use [affine_inverse()](class_transform3d.md) instead.

----

[bool](class_bool.md) **is_equal_approx**(xform\: [Transform3D](class_transform3d.md)) |const| [🔗](class_transform3d.md)

Returns `true` if this transform and `xform` are approximately equal, by running [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[bool](class_bool.md) **is_finite**() |const| [🔗](class_transform3d.md)

Returns `true` if this transform is finite, by calling [@GlobalScope.is_finite()](class_@globalscope.md) on each component.

----

[Transform3D](class_transform3d.md) **looking_at**(target\: [Vector3](class_vector3.md), up\: [Vector3](class_vector3.md) = Vector3(0, 1, 0), use_model_front\: [bool](class_bool.md) = false) |const| [🔗](class_transform3d.md)

Returns a copy of this transform rotated so that the forward axis (-Z) points towards the `target` position.

The up axis (+Y) points as close to the `up` vector as possible while staying perpendicular to the forward axis. The resulting transform is orthonormalized. The existing rotation, scale, and skew information from the original transform is discarded. The `target` and `up` vectors cannot be zero, cannot be parallel to each other, and are defined in global/parent space.

If `use_model_front` is `true`, the +Z axis (asset front) is treated as forward (implies +X is left) and points toward the `target` position. By default, the -Z axis (camera forward) is treated as forward (implies +X is right).

----

[Transform3D](class_transform3d.md) **orthonormalized**() |const| [🔗](class_transform3d.md)

Returns a copy of this transform with its [basis](class_transform3d.md) orthonormalized. An orthonormal basis is both *orthogonal* (the axes are perpendicular to each other) and *normalized* (the axes have a length of `1.0`), which also means it can only represent a rotation. See also [Basis.orthonormalized()](class_basis.md).

----

[Transform3D](class_transform3d.md) **rotated**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |const| [🔗](class_transform3d.md)

Returns a copy of this transform rotated around the given `axis` by the given `angle` (in radians).

The `axis` must be a normalized vector (see [Vector3.normalized()](class_vector3.md)). If `angle` is positive, the basis is rotated counter-clockwise around the axis.

This method is an optimized version of multiplying the given transform `X` with a corresponding rotation transform `R` from the left, i.e., `R * X`.

This can be seen as transforming with respect to the global/parent frame.

----

[Transform3D](class_transform3d.md) **rotated_local**(axis\: [Vector3](class_vector3.md), angle\: [float](class_float.md)) |const| [🔗](class_transform3d.md)

Returns a copy of this transform rotated around the given `axis` by the given `angle` (in radians).

The `axis` must be a normalized vector in the transform's local coordinate system. For example, to rotate around the local X-axis, use [Vector3.RIGHT](class_vector3.md).

This method is an optimized version of multiplying the given transform `X` with a corresponding rotation transform `R` from the right, i.e., `X * R`.

This can be seen as transforming with respect to the local frame.

----

[Transform3D](class_transform3d.md) **scaled**(scale\: [Vector3](class_vector3.md)) |const| [🔗](class_transform3d.md)

Returns a copy of this transform scaled by the given `scale` factor.

This method is an optimized version of multiplying the given transform `X` with a corresponding scaling transform `S` from the left, i.e., `S * X`.

This can be seen as transforming with respect to the global/parent frame.

----

[Transform3D](class_transform3d.md) **scaled_local**(scale\: [Vector3](class_vector3.md)) |const| [🔗](class_transform3d.md)

Returns a copy of this transform scaled by the given `scale` factor.

This method is an optimized version of multiplying the given transform `X` with a corresponding scaling transform `S` from the right, i.e., `X * S`.

This can be seen as transforming with respect to the local frame.

----

[Transform3D](class_transform3d.md) **translated**(offset\: [Vector3](class_vector3.md)) |const| [🔗](class_transform3d.md)

Returns a copy of this transform translated by the given `offset`.

This method is an optimized version of multiplying the given transform `X` with a corresponding translation transform `T` from the left, i.e., `T * X`.

This can be seen as transforming with respect to the global/parent frame.

----

[Transform3D](class_transform3d.md) **translated_local**(offset\: [Vector3](class_vector3.md)) |const| [🔗](class_transform3d.md)

Returns a copy of this transform translated by the given `offset`.

This method is an optimized version of multiplying the given transform `X` with a corresponding translation transform `T` from the right, i.e., `X * T`.

This can be seen as transforming with respect to the local frame.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Transform3D](class_transform3d.md)) [🔗](class_transform3d.md)

Returns `true` if the components of both transforms are not equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_transform3d.md) instead, which is more reliable.

----

[AABB](class_aabb.md) **operator ***(right\: [AABB](class_aabb.md)) [🔗](class_transform3d.md)

Transforms (multiplies) the [AABB](class_aabb.md) by this transformation matrix.

----

[PackedVector3Array](class_packedvector3array.md) **operator ***(right\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_transform3d.md)

Transforms (multiplies) every [Vector3](class_vector3.md) element of the given [PackedVector3Array](class_packedvector3array.md) by this transformation matrix.

On larger arrays, this operation is much faster than transforming each [Vector3](class_vector3.md) individually.

----

[Plane](class_plane.md) **operator ***(right\: [Plane](class_plane.md)) [🔗](class_transform3d.md)

Transforms (multiplies) the [Plane](class_plane.md) by this transformation matrix.

----

[Transform3D](class_transform3d.md) **operator ***(right\: [Transform3D](class_transform3d.md)) [🔗](class_transform3d.md)

Transforms (multiplies) this transform by the `right` transform.

This is the operation performed between parent and child [Node3D](class_node3d.md)s.

**Note:** If you need to only modify one attribute of this transform, consider using one of the following methods, instead:

- For translation, see [translated()](class_transform3d.md) or [translated_local()](class_transform3d.md).

- For rotation, see [rotated()](class_transform3d.md) or [rotated_local()](class_transform3d.md).

- For scale, see [scaled()](class_transform3d.md) or [scaled_local()](class_transform3d.md).

----

[Vector3](class_vector3.md) **operator ***(right\: [Vector3](class_vector3.md)) [🔗](class_transform3d.md)

Transforms (multiplies) the [Vector3](class_vector3.md) by this transformation matrix.

----

[Transform3D](class_transform3d.md) **operator ***(right\: [float](class_float.md)) [🔗](class_transform3d.md)

Multiplies all components of the **Transform3D** by the given [float](class_float.md), including the [origin](class_transform3d.md). This affects the transform's scale uniformly, scaling the [basis](class_transform3d.md).

----

[Transform3D](class_transform3d.md) **operator ***(right\: [int](class_int.md)) [🔗](class_transform3d.md)

Multiplies all components of the **Transform3D** by the given [int](class_int.md), including the [origin](class_transform3d.md). This affects the transform's scale uniformly, scaling the [basis](class_transform3d.md).

----

[Transform3D](class_transform3d.md) **operator /**(right\: [float](class_float.md)) [🔗](class_transform3d.md)

Divides all components of the **Transform3D** by the given [float](class_float.md), including the [origin](class_transform3d.md). This affects the transform's scale uniformly, scaling the [basis](class_transform3d.md).

----

[Transform3D](class_transform3d.md) **operator /**(right\: [int](class_int.md)) [🔗](class_transform3d.md)

Divides all components of the **Transform3D** by the given [int](class_int.md), including the [origin](class_transform3d.md). This affects the transform's scale uniformly, scaling the [basis](class_transform3d.md).

----

[bool](class_bool.md) **operator ==**(right\: [Transform3D](class_transform3d.md)) [🔗](class_transform3d.md)

Returns `true` if the components of both transforms are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_transform3d.md) instead, which is more reliable.
