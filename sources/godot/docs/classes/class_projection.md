---
title: "Projection"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_projection.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_projection.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_projection.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba93b013c3927a1681173d313200ad8f0adf32641b9c547d68e0c3b0f2694c24
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Projection

A 4×4 matrix for 3D projective transformations.

## Description

A 4×4 matrix used for 3D projective transformations. It can represent transformations such as translation, rotation, scaling, shearing, and perspective division. It consists of four [Vector4](class_vector4.md) columns.

For purely linear transformations (translation, rotation, and scale), it is recommended to use [Transform3D](class_transform3d.md), as it is more performant and requires less memory.

Used internally as [Camera3D](class_camera3d.md)'s projection matrix.

**Note:** In a boolean context, a projection will evaluate to `false` if it's equal to [IDENTITY](class_projection.md). Otherwise, a projection will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Properties

| [Vector4](class_vector4.md) | [w](class_projection.md) | `Vector4(0, 0, 0, 1)` |
| --- | --- | --- |
| [Vector4](class_vector4.md) | [x](class_projection.md) | `Vector4(1, 0, 0, 0)` |
| [Vector4](class_vector4.md) | [y](class_projection.md) | `Vector4(0, 1, 0, 0)` |
| [Vector4](class_vector4.md) | [z](class_projection.md) | `Vector4(0, 0, 1, 0)` |

## Constructors

| [Projection](class_projection.md) | [Projection](class_projection.md)() |
| --- | --- |
| [Projection](class_projection.md) | [Projection](class_projection.md)(from\: [Projection](class_projection.md)) |
| [Projection](class_projection.md) | [Projection](class_projection.md)(from\: [Transform3D](class_transform3d.md)) |
| [Projection](class_projection.md) | [Projection](class_projection.md)(x_axis\: [Vector4](class_vector4.md), y_axis\: [Vector4](class_vector4.md), z_axis\: [Vector4](class_vector4.md), w_axis\: [Vector4](class_vector4.md)) |

## Methods

| [Projection](class_projection.md) | [create_depth_correction](class_projection.md)(flip_y\: [bool](class_bool.md)) \|static\| |
| --- | --- |
| [Projection](class_projection.md) | [create_fit_aabb](class_projection.md)(aabb\: [AABB](class_aabb.md)) \|static\| |
| [Projection](class_projection.md) | [create_for_hmd](class_projection.md)(eye\: [int](class_int.md), aspect\: [float](class_float.md), intraocular_dist\: [float](class_float.md), display_width\: [float](class_float.md), display_to_lens\: [float](class_float.md), oversample\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) \|static\| |
| [Projection](class_projection.md) | [create_frustum](class_projection.md)(left\: [float](class_float.md), right\: [float](class_float.md), bottom\: [float](class_float.md), top\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) \|static\| |
| [Projection](class_projection.md) | [create_frustum_aspect](class_projection.md)(size\: [float](class_float.md), aspect\: [float](class_float.md), offset\: [Vector2](class_vector2.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md) = false) \|static\| |
| [Projection](class_projection.md) | [create_light_atlas_rect](class_projection.md)(rect\: [Rect2](class_rect2.md)) \|static\| |
| [Projection](class_projection.md) | [create_orthogonal](class_projection.md)(left\: [float](class_float.md), right\: [float](class_float.md), bottom\: [float](class_float.md), top\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) \|static\| |
| [Projection](class_projection.md) | [create_orthogonal_aspect](class_projection.md)(size\: [float](class_float.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md) = false) \|static\| |
| [Projection](class_projection.md) | [create_perspective](class_projection.md)(fovy\: [float](class_float.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md) = false) \|static\| |
| [Projection](class_projection.md) | [create_perspective_hmd](class_projection.md)(fovy\: [float](class_float.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md), eye\: [int](class_int.md), intraocular_dist\: [float](class_float.md), convergence_dist\: [float](class_float.md)) \|static\| |
| [float](class_float.md) | [determinant](class_projection.md)() \|const\| |
| [Projection](class_projection.md) | [flipped_y](class_projection.md)() \|const\| |
| [float](class_float.md) | [get_aspect](class_projection.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_far_plane_half_extents](class_projection.md)() \|const\| |
| [float](class_float.md) | [get_fov](class_projection.md)() \|const\| |
| [float](class_float.md) | [get_fovy](class_projection.md)(fovx\: [float](class_float.md), aspect\: [float](class_float.md)) \|static\| |
| [float](class_float.md) | [get_lod_multiplier](class_projection.md)() \|const\| |
| [int](class_int.md) | [get_pixels_per_meter](class_projection.md)(for_pixel_width\: [int](class_int.md)) \|const\| |
| [Plane](class_plane.md) | [get_projection_plane](class_projection.md)(plane\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_viewport_half_extents](class_projection.md)() \|const\| |
| [float](class_float.md) | [get_z_far](class_projection.md)() \|const\| |
| [float](class_float.md) | [get_z_near](class_projection.md)() \|const\| |
| [Projection](class_projection.md) | [inverse](class_projection.md)() \|const\| |
| [bool](class_bool.md) | [is_orthogonal](class_projection.md)() \|const\| |
| [Projection](class_projection.md) | [jitter_offseted](class_projection.md)(offset\: [Vector2](class_vector2.md)) \|const\| |
| [Projection](class_projection.md) | [perspective_znear_adjusted](class_projection.md)(new_znear\: [float](class_float.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_projection.md)(right\: [Projection](class_projection.md)) |
| --- | --- |
| [Projection](class_projection.md) | [operator *](class_projection.md)(right\: [Projection](class_projection.md)) |
| [Vector4](class_vector4.md) | [operator *](class_projection.md)(right\: [Vector4](class_vector4.md)) |
| [bool](class_bool.md) | [operator ==](class_projection.md)(right\: [Projection](class_projection.md)) |
| [Vector4](class_vector4.md) | [operator []](class_projection.md)(index\: [int](class_int.md)) |

----

## Enumerations

enum **Planes**: [🔗](class_projection.md)

[Planes](class_projection.md) **PLANE_NEAR** = `0`

The index value of the projection's near clipping plane.

[Planes](class_projection.md) **PLANE_FAR** = `1`

The index value of the projection's far clipping plane.

[Planes](class_projection.md) **PLANE_LEFT** = `2`

The index value of the projection's left clipping plane.

[Planes](class_projection.md) **PLANE_TOP** = `3`

The index value of the projection's top clipping plane.

[Planes](class_projection.md) **PLANE_RIGHT** = `4`

The index value of the projection's right clipping plane.

[Planes](class_projection.md) **PLANE_BOTTOM** = `5`

The index value of the projection bottom clipping plane.

----

## Constants

**IDENTITY** = `Projection(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)` [🔗](class_projection.md)

A **Projection** with no transformation defined. When applied to other data structures, no transformation is performed.

**ZERO** = `Projection(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)` [🔗](class_projection.md)

A **Projection** with all values initialized to 0. When applied to other data structures, they will be zeroed.

----

## Property Descriptions

[Vector4](class_vector4.md) **w** = `Vector4(0, 0, 0, 1)` [🔗](class_projection.md)

The projection matrix's W vector (column 3). Equivalent to array index `3`.

----

[Vector4](class_vector4.md) **x** = `Vector4(1, 0, 0, 0)` [🔗](class_projection.md)

The projection matrix's X vector (column 0). Equivalent to array index `0`.

----

[Vector4](class_vector4.md) **y** = `Vector4(0, 1, 0, 0)` [🔗](class_projection.md)

The projection matrix's Y vector (column 1). Equivalent to array index `1`.

----

[Vector4](class_vector4.md) **z** = `Vector4(0, 0, 1, 0)` [🔗](class_projection.md)

The projection matrix's Z vector (column 2). Equivalent to array index `2`.

----

## Constructor Descriptions

[Projection](class_projection.md) **Projection**() [🔗](class_projection.md)

Constructs a default-initialized **Projection** identical to [IDENTITY](class_projection.md).

**Note:** In C#, this constructs a **Projection** identical to [ZERO](class_projection.md).

----

[Projection](class_projection.md) **Projection**(from\: [Projection](class_projection.md))

Constructs a **Projection** as a copy of the given **Projection**.

----

[Projection](class_projection.md) **Projection**(from\: [Transform3D](class_transform3d.md))

Constructs a Projection as a copy of the given [Transform3D](class_transform3d.md).

----

[Projection](class_projection.md) **Projection**(x_axis\: [Vector4](class_vector4.md), y_axis\: [Vector4](class_vector4.md), z_axis\: [Vector4](class_vector4.md), w_axis\: [Vector4](class_vector4.md))

Constructs a Projection from four [Vector4](class_vector4.md) values (matrix columns).

----

## Method Descriptions

[Projection](class_projection.md) **create_depth_correction**(flip_y\: [bool](class_bool.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions from a depth range of `-1` to `1` to one that ranges from `0` to `1`, and flips the projected positions vertically, according to `flip_y`.

----

[Projection](class_projection.md) **create_fit_aabb**(aabb\: [AABB](class_aabb.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** that scales a given projection to fit around a given [AABB](class_aabb.md) in projection space.

----

[Projection](class_projection.md) **create_for_hmd**(eye\: [int](class_int.md), aspect\: [float](class_float.md), intraocular_dist\: [float](class_float.md), display_width\: [float](class_float.md), display_to_lens\: [float](class_float.md), oversample\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** for projecting positions onto a head-mounted display with the given X:Y aspect ratio, distance between eyes, display width, distance to lens, oversampling factor, and depth clipping planes.

`eye` creates the projection for the left eye when set to 1, or the right eye when set to 2.

----

[Projection](class_projection.md) **create_frustum**(left\: [float](class_float.md), right\: [float](class_float.md), bottom\: [float](class_float.md), top\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions in a frustum with the given clipping planes.

----

[Projection](class_projection.md) **create_frustum_aspect**(size\: [float](class_float.md), aspect\: [float](class_float.md), offset\: [Vector2](class_vector2.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md) = false) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions in a frustum with the given size, X:Y aspect ratio, offset, and clipping planes.

`flip_fov` determines whether the projection's field of view is flipped over its diagonal.

----

[Projection](class_projection.md) **create_light_atlas_rect**(rect\: [Rect2](class_rect2.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions into the given [Rect2](class_rect2.md).

----

[Projection](class_projection.md) **create_orthogonal**(left\: [float](class_float.md), right\: [float](class_float.md), bottom\: [float](class_float.md), top\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions using an orthogonal projection with the given clipping planes.

----

[Projection](class_projection.md) **create_orthogonal_aspect**(size\: [float](class_float.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md) = false) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions using an orthogonal projection with the given size, X:Y aspect ratio, and clipping planes.

`flip_fov` determines whether the projection's field of view is flipped over its diagonal.

----

[Projection](class_projection.md) **create_perspective**(fovy\: [float](class_float.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md) = false) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions using a perspective projection with the given Y-axis field of view (in degrees), X:Y aspect ratio, and clipping planes.

`flip_fov` determines whether the projection's field of view is flipped over its diagonal.

----

[Projection](class_projection.md) **create_perspective_hmd**(fovy\: [float](class_float.md), aspect\: [float](class_float.md), z_near\: [float](class_float.md), z_far\: [float](class_float.md), flip_fov\: [bool](class_bool.md), eye\: [int](class_int.md), intraocular_dist\: [float](class_float.md), convergence_dist\: [float](class_float.md)) |static| [🔗](class_projection.md)

Creates a new **Projection** that projects positions using a perspective projection with the given Y-axis field of view (in degrees), X:Y aspect ratio, and clipping distances. The projection is adjusted for a head-mounted display with the given distance between eyes and distance to a point that can be focused on.

`eye` creates the projection for the left eye when set to 1, or the right eye when set to 2.

`flip_fov` determines whether the projection's field of view is flipped over its diagonal.

----

[float](class_float.md) **determinant**() |const| [🔗](class_projection.md)

Returns a scalar value that is the signed factor by which areas are scaled by this matrix. If the sign is negative, the matrix flips the orientation of the area.

The determinant can be used to calculate the invertibility of a matrix or solve linear systems of equations involving the matrix, among other applications.

----

[Projection](class_projection.md) **flipped_y**() |const| [🔗](class_projection.md)

Returns a copy of this **Projection** with the signs of the values of the Y column flipped.

----

[float](class_float.md) **get_aspect**() |const| [🔗](class_projection.md)

Returns the X:Y aspect ratio of this **Projection**'s viewport.

----

[Vector2](class_vector2.md) **get_far_plane_half_extents**() |const| [🔗](class_projection.md)

Returns the dimensions of the far clipping plane of the projection, divided by two.

----

[float](class_float.md) **get_fov**() |const| [🔗](class_projection.md)

Returns the horizontal field of view of the projection (in degrees).

----

[float](class_float.md) **get_fovy**(fovx\: [float](class_float.md), aspect\: [float](class_float.md)) |static| [🔗](class_projection.md)

Returns the vertical field of view of the projection (in degrees) associated with the given horizontal field of view (in degrees) and aspect ratio.

**Note:** Unlike most methods of **Projection**, `aspect` is expected to be 1 divided by the X:Y aspect ratio.

----

[float](class_float.md) **get_lod_multiplier**() |const| [🔗](class_projection.md)

Returns the factor by which the visible level of detail is scaled by this **Projection**.

----

[int](class_int.md) **get_pixels_per_meter**(for_pixel_width\: [int](class_int.md)) |const| [🔗](class_projection.md)

Returns `for_pixel_width` divided by the viewport's width measured in meters on the near plane, after this **Projection** is applied.

----

[Plane](class_plane.md) **get_projection_plane**(plane\: [int](class_int.md)) |const| [🔗](class_projection.md)

Returns the clipping plane of this **Projection** whose index is given by `plane`.

`plane` should be equal to one of [PLANE_NEAR](class_projection.md), [PLANE_FAR](class_projection.md), [PLANE_LEFT](class_projection.md), [PLANE_TOP](class_projection.md), [PLANE_RIGHT](class_projection.md), or [PLANE_BOTTOM](class_projection.md).

----

[Vector2](class_vector2.md) **get_viewport_half_extents**() |const| [🔗](class_projection.md)

Returns the dimensions of the viewport plane that this **Projection** projects positions onto, divided by two.

----

[float](class_float.md) **get_z_far**() |const| [🔗](class_projection.md)

Returns the distance for this **Projection** beyond which positions are clipped.

----

[float](class_float.md) **get_z_near**() |const| [🔗](class_projection.md)

Returns the distance for this **Projection** before which positions are clipped.

----

[Projection](class_projection.md) **inverse**() |const| [🔗](class_projection.md)

Returns a **Projection** that performs the inverse of this **Projection**'s projective transformation.

----

[bool](class_bool.md) **is_orthogonal**() |const| [🔗](class_projection.md)

Returns `true` if this **Projection** performs an orthogonal projection.

----

[Projection](class_projection.md) **jitter_offseted**(offset\: [Vector2](class_vector2.md)) |const| [🔗](class_projection.md)

Returns a **Projection** with the X and Y values from the given [Vector2](class_vector2.md) added to the first and second values of the final column respectively.

----

[Projection](class_projection.md) **perspective_znear_adjusted**(new_znear\: [float](class_float.md)) |const| [🔗](class_projection.md)

Returns a **Projection** with the near clipping distance adjusted to be `new_znear`.

**Note:** The original **Projection** must be a perspective projection.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Projection](class_projection.md)) [🔗](class_projection.md)

Returns `true` if the projections are not equal.

**Note:** Due to floating-point precision errors, this may return `true`, even if the projections are virtually equal. An `is_equal_approx` method may be added in a future version of Godot.

----

[Projection](class_projection.md) **operator ***(right\: [Projection](class_projection.md)) [🔗](class_projection.md)

Returns a **Projection** that applies the combined transformations of this **Projection** and `right`.

----

[Vector4](class_vector4.md) **operator ***(right\: [Vector4](class_vector4.md)) [🔗](class_projection.md)

Projects (multiplies) the given [Vector4](class_vector4.md) by this **Projection** matrix.

----

[bool](class_bool.md) **operator ==**(right\: [Projection](class_projection.md)) [🔗](class_projection.md)

Returns `true` if the projections are equal.

**Note:** Due to floating-point precision errors, this may return `false`, even if the projections are virtually equal. An `is_equal_approx` method may be added in a future version of Godot.

----

[Vector4](class_vector4.md) **operator []**(index\: [int](class_int.md)) [🔗](class_projection.md)

Returns the column of the **Projection** with the given index.

Indices are in the following order: x, y, z, w.
