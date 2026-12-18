---
title: "Curve2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_curve2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_curve2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_curve2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 616684fa0a4f2b212db7438e841e1a61a7df17f4e8644c12e6735ec3784f775a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Curve2D

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Describes a Bézier curve in 2D space.

## Description

This class describes a Bézier curve in 2D space. It is mainly used to give a shape to a [Path2D](class_path2d.md), but can be manually sampled for other purposes.

It keeps a cache of precalculated points along the curve, to speed up further calculations.

## Properties

| [float](class_float.md) | [bake_interval](class_curve2d.md) | `5.0` |
| --- | --- | --- |
| [int](class_int.md) | [point_count](class_curve2d.md) | `0` |
| [Vector2](class_vector2.md) | [point_{index}/in](class_curve2d.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [point_{index}/out](class_curve2d.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [point_{index}/position](class_curve2d.md) | `Vector2(0, 0)` |

## Methods

| \|void\| | [add_point](class_curve2d.md)(position\: [Vector2](class_vector2.md), in\: [Vector2](class_vector2.md) = Vector2(0, 0), out\: [Vector2](class_vector2.md) = Vector2(0, 0), index\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [clear_points](class_curve2d.md)() |
| [float](class_float.md) | [get_baked_length](class_curve2d.md)() \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_baked_points](class_curve2d.md)() \|const\| |
| [float](class_float.md) | [get_closest_offset](class_curve2d.md)(to_point\: [Vector2](class_vector2.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_closest_point](class_curve2d.md)(to_point\: [Vector2](class_vector2.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_point_in](class_curve2d.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_point_out](class_curve2d.md)(idx\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_point_position](class_curve2d.md)(idx\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_point](class_curve2d.md)(idx\: [int](class_int.md)) |
| [Vector2](class_vector2.md) | [sample](class_curve2d.md)(idx\: [int](class_int.md), t\: [float](class_float.md)) \|const\| |
| [Vector2](class_vector2.md) | [sample_baked](class_curve2d.md)(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false) \|const\| |
| [Transform2D](class_transform2d.md) | [sample_baked_with_rotation](class_curve2d.md)(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false) \|const\| |
| [Vector2](class_vector2.md) | [samplef](class_curve2d.md)(fofs\: [float](class_float.md)) \|const\| |
| \|void\| | [set_point_in](class_curve2d.md)(idx\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_point_out](class_curve2d.md)(idx\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_point_position](class_curve2d.md)(idx\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |
| [PackedVector2Array](class_packedvector2array.md) | [tessellate](class_curve2d.md)(max_stages\: [int](class_int.md) = 5, tolerance_degrees\: [float](class_float.md) = 4) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [tessellate_even_length](class_curve2d.md)(max_stages\: [int](class_int.md) = 5, tolerance_length\: [float](class_float.md) = 20.0) \|const\| |

----

## Property Descriptions

[float](class_float.md) **bake_interval** = `5.0` [🔗](class_curve2d.md)

- |void| **set_bake_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_bake_interval**()

The distance in pixels between two adjacent cached points. Changing it forces the cache to be recomputed the next time the [get_baked_points()](class_curve2d.md) or [get_baked_length()](class_curve2d.md) function is called. The smaller the distance, the more points in the cache and the more memory it will consume, so use with care.

----

[int](class_int.md) **point_count** = `0` [🔗](class_curve2d.md)

- |void| **set_point_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_point_count**()

The number of points describing the curve.

----

[Vector2](class_vector2.md) **point_{index}/in** = `Vector2(0, 0)` [🔗](class_curve2d.md)

The position of the control point leading to the vertex at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[Vector2](class_vector2.md) **point_{index}/out** = `Vector2(0, 0)` [🔗](class_curve2d.md)

The position of the control point leading out of the vertex at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[Vector2](class_vector2.md) **point_{index}/position** = `Vector2(0, 0)` [🔗](class_curve2d.md)

The position of for the vertex at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

## Method Descriptions

|void| **add_point**(position\: [Vector2](class_vector2.md), in\: [Vector2](class_vector2.md) = Vector2(0, 0), out\: [Vector2](class_vector2.md) = Vector2(0, 0), index\: [int](class_int.md) = -1) [🔗](class_curve2d.md)

Adds a point with the specified `position` relative to the curve's own position, with control points `in` and `out`. Appends the new point at the end of the point list.

If `index` is given, the new point is inserted before the existing point identified by index `index`. Every existing point starting from `index` is shifted further down the list of points. The index must be greater than or equal to `0` and must not exceed the number of existing points in the line. See [point_count](class_curve2d.md).

----

|void| **clear_points**() [🔗](class_curve2d.md)

Removes all points from the curve.

----

[float](class_float.md) **get_baked_length**() |const| [🔗](class_curve2d.md)

Returns the total length of the curve, based on the cached points. Given enough density (see [bake_interval](class_curve2d.md)), it should be approximate enough.

----

[PackedVector2Array](class_packedvector2array.md) **get_baked_points**() |const| [🔗](class_curve2d.md)

Returns the cache of points as a [PackedVector2Array](class_packedvector2array.md).

----

[float](class_float.md) **get_closest_offset**(to_point\: [Vector2](class_vector2.md)) |const| [🔗](class_curve2d.md)

Returns the closest offset to `to_point`. This offset is meant to be used in [sample_baked()](class_curve2d.md).

`to_point` must be in this curve's local space.

----

[Vector2](class_vector2.md) **get_closest_point**(to_point\: [Vector2](class_vector2.md)) |const| [🔗](class_curve2d.md)

Returns the closest point on baked segments (in curve's local space) to `to_point`.

`to_point` must be in this curve's local space.

----

[Vector2](class_vector2.md) **get_point_in**(idx\: [int](class_int.md)) |const| [🔗](class_curve2d.md)

Returns the position of the control point leading to the vertex `idx`. The returned position is relative to the vertex `idx`. If the index is out of bounds, the function sends an error to the console, and returns `(0, 0)`.

----

[Vector2](class_vector2.md) **get_point_out**(idx\: [int](class_int.md)) |const| [🔗](class_curve2d.md)

Returns the position of the control point leading out of the vertex `idx`. The returned position is relative to the vertex `idx`. If the index is out of bounds, the function sends an error to the console, and returns `(0, 0)`.

----

[Vector2](class_vector2.md) **get_point_position**(idx\: [int](class_int.md)) |const| [🔗](class_curve2d.md)

Returns the position of the vertex `idx`. If the index is out of bounds, the function sends an error to the console, and returns `(0, 0)`.

----

|void| **remove_point**(idx\: [int](class_int.md)) [🔗](class_curve2d.md)

Deletes the point `idx` from the curve. Sends an error to the console if `idx` is out of bounds.

----

[Vector2](class_vector2.md) **sample**(idx\: [int](class_int.md), t\: [float](class_float.md)) |const| [🔗](class_curve2d.md)

Returns the position between the vertex `idx` and the vertex `idx + 1`, where `t` controls if the point is the first vertex (`t = 0.0`), the last vertex (`t = 1.0`), or in between. Values of `t` outside the range (`0.0 <= t <= 1.0`) give strange, but predictable results.

If `idx` is out of bounds it is truncated to the first or last vertex, and `t` is ignored. If the curve has no points, the function sends an error to the console, and returns `(0, 0)`.

----

[Vector2](class_vector2.md) **sample_baked**(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false) |const| [🔗](class_curve2d.md)

Returns a point within the curve at position `offset`, where `offset` is measured as a pixel distance along the curve.

To do that, it finds the two cached points where the `offset` lies between, then interpolates the values. This interpolation is cubic if `cubic` is set to `true`, or linear if set to `false`.

Cubic interpolation tends to follow the curves better, but linear is faster (and often, precise enough).

----

[Transform2D](class_transform2d.md) **sample_baked_with_rotation**(offset\: [float](class_float.md) = 0.0, cubic\: [bool](class_bool.md) = false) |const| [🔗](class_curve2d.md)

Similar to [sample_baked()](class_curve2d.md), but returns [Transform2D](class_transform2d.md) that includes a rotation along the curve, with [Transform2D.origin](class_transform2d.md) as the point position and the [Transform2D.x](class_transform2d.md) vector pointing in the direction of the path at that point. Returns an empty transform if the length of the curve is `0`.

```
var baked = curve.sample_baked_with_rotation(offset)
# The returned Transform2D can be set directly.
transform = baked
# You can also read the origin and rotation separately from the returned Transform2D.
position = baked.get_origin()
rotation = baked.get_rotation()
```

----

[Vector2](class_vector2.md) **samplef**(fofs\: [float](class_float.md)) |const| [🔗](class_curve2d.md)

Returns the position at the vertex `fofs`. It calls [sample()](class_curve2d.md) using the integer part of `fofs` as `idx`, and its fractional part as `t`.

----

|void| **set_point_in**(idx\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_curve2d.md)

Sets the position of the control point leading to the vertex `idx`. If the index is out of bounds, the function sends an error to the console. The position is relative to the vertex.

----

|void| **set_point_out**(idx\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_curve2d.md)

Sets the position of the control point leading out of the vertex `idx`. If the index is out of bounds, the function sends an error to the console. The position is relative to the vertex.

----

|void| **set_point_position**(idx\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_curve2d.md)

Sets the position for the vertex `idx`. If the index is out of bounds, the function sends an error to the console.

----

[PackedVector2Array](class_packedvector2array.md) **tessellate**(max_stages\: [int](class_int.md) = 5, tolerance_degrees\: [float](class_float.md) = 4) |const| [🔗](class_curve2d.md)

Returns a list of points along the curve, with a curvature controlled point density. That is, the curvier parts will have more points than the straighter parts.

This approximation makes straight segments between each point, then subdivides those segments until the resulting shape is similar enough.

`max_stages` controls how many subdivisions a curve segment may face before it is considered approximate enough. Each subdivision splits the segment in half, so the default 5 stages may mean up to 32 subdivisions per curve segment. Increase with care!

`tolerance_degrees` controls how many degrees the midpoint of a segment may deviate from the real curve, before the segment has to be subdivided.

----

[PackedVector2Array](class_packedvector2array.md) **tessellate_even_length**(max_stages\: [int](class_int.md) = 5, tolerance_length\: [float](class_float.md) = 20.0) |const| [🔗](class_curve2d.md)

Returns a list of points along the curve, with almost uniform density. `max_stages` controls how many subdivisions a curve segment may face before it is considered approximate enough. Each subdivision splits the segment in half, so the default 5 stages may mean up to 32 subdivisions per curve segment. Increase with care!

`tolerance_length` controls the maximal distance between two neighboring points, before the segment has to be subdivided.
