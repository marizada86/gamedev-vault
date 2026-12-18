---
title: "Curve3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_curve3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_curve3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_curve3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f311a5495fb652038e3ae0d8e1838605f4938c85b4af9b3db9d37da2d3b9fff4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Curve3D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Describes a Bézier curve in 3D space.

## Description

This class describes a Bézier curve in 3D space. It is mainly used to give a shape to a [Path3D](class_path3d.md), but can be manually sampled for other purposes.

It keeps a cache of precalculated points along the curve, to speed up further calculations.

## Properties

| [float](class_float.md) | [bake_interval](class_curve3d.md) | `0.2` |
| --- | --- | --- |
| [bool](class_bool.md) | [closed](class_curve3d.md) | `false` |
| [int](class_int.md) | [point_count](class_curve3d.md) | `0` |
| [Vector3](class_vector3.md) | [point_{index}/in](class_curve3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [point_{index}/out](class_curve3d.md) | `Vector3(0, 0, 0)` |
| [Vector3](class_vector3.md) | [point_{index}/position](class_curve3d.md) | `Vector3(0, 0, 0)` |
| [float](class_float.md) | [point_{index}/tilt](class_curve3d.md) | `0.0` |
| [bool](class_bool.md) | [up_vector_enabled](class_curve3d.md) | `true` |

## Methods

| \|void\| | [add_point](class_curve3d.md)(position\: [Vector3](class_vector3.md), in\: [Vector3](class_vector3.md) = Vector3(0, 0, 0), out\: [Vector3](class_vector3.md) = Vector3(0, 0, 0), index\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [clear_points](class_curve3d.md)() |
| [float](class_float.md) | [get_baked_length](class_curve3d.md)() \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [get_baked_points](class_curve3d.md)() \|const\| |
| [PackedFloat32Array](class_packedfloat32array.md) | [get_baked_tilts](class_curve3d.md)() \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [get_baked_up_vectors](class_curve3d.md)() \|const\| |
| [float](class_float.md) | [get_closest_offset](class_curve3d.md)(to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_closest_point](class_curve3d.md)(to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_point_in](class_curve3d.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_point_out](class_curve3d.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_point_position](class_curve3d.md)(idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_point_tilt](class_curve3d.md)(idx\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_point](class_curve3d.md)(idx\: [int](class_int.md)) |
| [Vector3](class_vector3.md) | [sample](class_curve3d.md)(idx\: [int](class_int.md), t\: [float](class_float.md)) \|const\| |
| [Vector3](class_vector3.md) | [sample_baked](class_curve3d.md)(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false) \|const\| |
| [Vector3](class_vector3.md) | [sample_baked_up_vector](class_curve3d.md)(offset\: [float](class_float.md), apply_tilt\: [bool](class_bool.md) = false) \|const\| |
| [Transform3D](class_transform3d.md) | [sample_baked_with_rotation](class_curve3d.md)(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false, apply_tilt\: [bool](class_bool.md) = false) \|const\| |
| [Vector3](class_vector3.md) | [samplef](class_curve3d.md)(fofs\: [float](class_float.md)) \|const\| |
| \|void\| | [set_point_in](class_curve3d.md)(idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [set_point_out](class_curve3d.md)(idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [set_point_position](class_curve3d.md)(idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [set_point_tilt](class_curve3d.md)(idx\: [int](class_int.md), tilt\: [float](class_float.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [tessellate](class_curve3d.md)(max_stages\: [int](class_int.md) = 5, tolerance_degrees\: [float](class_float.md) = 4) \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [tessellate_even_length](class_curve3d.md)(max_stages\: [int](class_int.md) = 5, tolerance_length\: [float](class_float.md) = 0.2) \|const\| |

----

## Property Descriptions

[float](class_float.md) **bake_interval** = `0.2` [🔗](class_curve3d.md)

- |void| **set_bake_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_bake_interval**()

The distance in meters between two adjacent cached points. Changing it forces the cache to be recomputed the next time the [get_baked_points()](class_curve3d.md) or [get_baked_length()](class_curve3d.md) function is called. The smaller the distance, the more points in the cache and the more memory it will consume, so use with care.

----

[bool](class_bool.md) **closed** = `false` [🔗](class_curve3d.md)

- |void| **set_closed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_closed**()

If `true`, and the curve has more than 2 control points, the last point and the first one will be connected in a loop.

----

[int](class_int.md) **point_count** = `0` [🔗](class_curve3d.md)

- |void| **set_point_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_point_count**()

The number of points describing the curve.

----

[Vector3](class_vector3.md) **point_{index}/in** = `Vector3(0, 0, 0)` [🔗](class_curve3d.md)

The position of the control point leading to the vertex at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[Vector3](class_vector3.md) **point_{index}/out** = `Vector3(0, 0, 0)` [🔗](class_curve3d.md)

The position of the control point leading out of the vertex at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[Vector3](class_vector3.md) **point_{index}/position** = `Vector3(0, 0, 0)` [🔗](class_curve3d.md)

The position of for the vertex at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[float](class_float.md) **point_{index}/tilt** = `0.0` [🔗](class_curve3d.md)

The tilt angle in radians for the point at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[bool](class_bool.md) **up_vector_enabled** = `true` [🔗](class_curve3d.md)

- |void| **set_up_vector_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_up_vector_enabled**()

If `true`, the curve will bake up vectors used for orientation. This is used when [PathFollow3D.rotation_mode](class_pathfollow3d.md) is set to [PathFollow3D.ROTATION_ORIENTED](class_pathfollow3d.md). Changing it forces the cache to be recomputed.

----

## Method Descriptions

|void| **add_point**(position\: [Vector3](class_vector3.md), in\: [Vector3](class_vector3.md) = Vector3(0, 0, 0), out\: [Vector3](class_vector3.md) = Vector3(0, 0, 0), index\: [int](class_int.md) = -1) [🔗](class_curve3d.md)

Adds a point with the specified `position` relative to the curve's own position, with control points `in` and `out`. Appends the new point at the end of the point list.

If `index` is given, the new point is inserted before the existing point identified by index `index`. Every existing point starting from `index` is shifted further down the list of points. The index must be greater than or equal to `0` and must not exceed the number of existing points in the line. See [point_count](class_curve3d.md).

----

|void| **clear_points**() [🔗](class_curve3d.md)

Removes all points from the curve.

----

[float](class_float.md) **get_baked_length**() |const| [🔗](class_curve3d.md)

Returns the total length of the curve, based on the cached points. Given enough density (see [bake_interval](class_curve3d.md)), it should be approximate enough.

----

[PackedVector3Array](class_packedvector3array.md) **get_baked_points**() |const| [🔗](class_curve3d.md)

Returns the cache of points as a [PackedVector3Array](class_packedvector3array.md).

----

[PackedFloat32Array](class_packedfloat32array.md) **get_baked_tilts**() |const| [🔗](class_curve3d.md)

Returns the cache of tilts as a [PackedFloat32Array](class_packedfloat32array.md).

----

[PackedVector3Array](class_packedvector3array.md) **get_baked_up_vectors**() |const| [🔗](class_curve3d.md)

Returns the cache of up vectors as a [PackedVector3Array](class_packedvector3array.md).

If [up_vector_enabled](class_curve3d.md) is `false`, the cache will be empty.

----

[float](class_float.md) **get_closest_offset**(to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_curve3d.md)

Returns the closest offset to `to_point`. This offset is meant to be used in [sample_baked()](class_curve3d.md) or [sample_baked_up_vector()](class_curve3d.md).

`to_point` must be in this curve's local space.

----

[Vector3](class_vector3.md) **get_closest_point**(to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_curve3d.md)

Returns the closest point on baked segments (in curve's local space) to `to_point`.

`to_point` must be in this curve's local space.

----

[Vector3](class_vector3.md) **get_point_in**(idx\: [int](class_int.md)) |const| [🔗](class_curve3d.md)

Returns the position of the control point leading to the vertex `idx`. The returned position is relative to the vertex `idx`. If the index is out of bounds, the function sends an error to the console, and returns `(0, 0, 0)`.

----

[Vector3](class_vector3.md) **get_point_out**(idx\: [int](class_int.md)) |const| [🔗](class_curve3d.md)

Returns the position of the control point leading out of the vertex `idx`. The returned position is relative to the vertex `idx`. If the index is out of bounds, the function sends an error to the console, and returns `(0, 0, 0)`.

----

[Vector3](class_vector3.md) **get_point_position**(idx\: [int](class_int.md)) |const| [🔗](class_curve3d.md)

Returns the position of the vertex `idx`. If the index is out of bounds, the function sends an error to the console, and returns `(0, 0, 0)`.

----

[float](class_float.md) **get_point_tilt**(idx\: [int](class_int.md)) |const| [🔗](class_curve3d.md)

Returns the tilt angle in radians for the point `idx`. If the index is out of bounds, the function sends an error to the console, and returns `0`.

----

|void| **remove_point**(idx\: [int](class_int.md)) [🔗](class_curve3d.md)

Deletes the point `idx` from the curve. Sends an error to the console if `idx` is out of bounds.

----

[Vector3](class_vector3.md) **sample**(idx\: [int](class_int.md), t\: [float](class_float.md)) |const| [🔗](class_curve3d.md)

Returns the position between the vertex `idx` and the vertex `idx + 1`, where `t` controls if the point is the first vertex (`t = 0.0`), the last vertex (`t = 1.0`), or in between. Values of `t` outside the range (`0.0 >= t <=1`) give strange, but predictable results.

If `idx` is out of bounds it is truncated to the first or last vertex, and `t` is ignored. If the curve has no points, the function sends an error to the console, and returns `(0, 0, 0)`.

----

[Vector3](class_vector3.md) **sample_baked**(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false) |const| [🔗](class_curve3d.md)

Returns a point within the curve at position `offset`, where `offset` is measured as a distance in 3D units along the curve. To do that, it finds the two cached points where the `offset` lies between, then interpolates the values. This interpolation is cubic if `cubic` is set to `true`, or linear if set to `false`.

Cubic interpolation tends to follow the curves better, but linear is faster (and often, precise enough).

----

[Vector3](class_vector3.md) **sample_baked_up_vector**(offset\: [float](class_float.md), apply_tilt\: [bool](class_bool.md) = false) |const| [🔗](class_curve3d.md)

Returns an up vector within the curve at position `offset`, where `offset` is measured as a distance in 3D units along the curve. To do that, it finds the two cached up vectors where the `offset` lies between, then interpolates the values. If `apply_tilt` is `true`, an interpolated tilt is applied to the interpolated up vector.

If the curve has no up vectors, the function sends an error to the console, and returns `(0, 1, 0)`.

----

[Transform3D](class_transform3d.md) **sample_baked_with_rotation**(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false, apply_tilt\: [bool](class_bool.md) = false) |const| [🔗](class_curve3d.md)

Returns a [Transform3D](class_transform3d.md) with `origin` as point position, `basis.x` as sideway vector, `basis.y` as up vector, `basis.z` as forward vector. When the curve length is 0, there is no reasonable way to calculate the rotation, all vectors aligned with global space axes. See also [sample_baked()](class_curve3d.md).

----

[Vector3](class_vector3.md) **samplef**(fofs\: [float](class_float.md)) |const| [🔗](class_curve3d.md)

Returns the position at the vertex `fofs`. It calls [sample()](class_curve3d.md) using the integer part of `fofs` as `idx`, and its fractional part as `t`.

----

|void| **set_point_in**(idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) [🔗](class_curve3d.md)

Sets the position of the control point leading to the vertex `idx`. If the index is out of bounds, the function sends an error to the console. The position is relative to the vertex.

----

|void| **set_point_out**(idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) [🔗](class_curve3d.md)

Sets the position of the control point leading out of the vertex `idx`. If the index is out of bounds, the function sends an error to the console. The position is relative to the vertex.

----

|void| **set_point_position**(idx\: [int](class_int.md), position\: [Vector3](class_vector3.md)) [🔗](class_curve3d.md)

Sets the position for the vertex `idx`. If the index is out of bounds, the function sends an error to the console.

----

|void| **set_point_tilt**(idx\: [int](class_int.md), tilt\: [float](class_float.md)) [🔗](class_curve3d.md)

Sets the tilt angle in radians for the point `idx`. If the index is out of bounds, the function sends an error to the console.

The tilt controls the rotation along the look-at axis an object traveling the path would have. In the case of a curve controlling a [PathFollow3D](class_pathfollow3d.md), this tilt is an offset over the natural tilt the [PathFollow3D](class_pathfollow3d.md) calculates.

----

[PackedVector3Array](class_packedvector3array.md) **tessellate**(max_stages\: [int](class_int.md) = 5, tolerance_degrees\: [float](class_float.md) = 4) |const| [🔗](class_curve3d.md)

Returns a list of points along the curve, with a curvature controlled point density. That is, the curvier parts will have more points than the straighter parts.

This approximation makes straight segments between each point, then subdivides those segments until the resulting shape is similar enough.

`max_stages` controls how many subdivisions a curve segment may face before it is considered approximate enough. Each subdivision splits the segment in half, so the default 5 stages may mean up to 32 subdivisions per curve segment. Increase with care!

`tolerance_degrees` controls how many degrees the midpoint of a segment may deviate from the real curve, before the segment has to be subdivided.

----

[PackedVector3Array](class_packedvector3array.md) **tessellate_even_length**(max_stages\: [int](class_int.md) = 5, tolerance_length\: [float](class_float.md) = 0.2) |const| [🔗](class_curve3d.md)

Returns a list of points along the curve, with almost uniform density. `max_stages` controls how many subdivisions a curve segment may face before it is considered approximate enough. Each subdivision splits the segment in half, so the default 5 stages may mean up to 32 subdivisions per curve segment. Increase with care!

`tolerance_length` controls the maximal distance between two neighboring points, before the segment has to be subdivided.
