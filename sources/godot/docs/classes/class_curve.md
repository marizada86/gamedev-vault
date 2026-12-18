---
title: "Curve"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_curve.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_curve.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_curve.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1860086d6ddff8c831467bbd33f17788050f4e6c1a587e83bc8c8a50f1d0af8e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Curve

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A mathematical curve.

## Description

This resource describes a mathematical curve by defining a set of points and tangents at each point. By default, it ranges between `0` and `1` on the X and Y axes, but these ranges can be changed.

Please note that many resources and nodes assume they are given *unit curves*. A unit curve is a curve whose domain (the X axis) is between `0` and `1`. Some examples of unit curve usage are [CPUParticles2D.angle_curve](class_cpuparticles2d.md) and [Line2D.width_curve](class_line2d.md).

## Properties

| [int](class_int.md) | [bake_resolution](class_curve.md) | `100` |
| --- | --- | --- |
| [float](class_float.md) | [max_domain](class_curve.md) | `1.0` |
| [float](class_float.md) | [max_value](class_curve.md) | `1.0` |
| [float](class_float.md) | [min_domain](class_curve.md) | `0.0` |
| [float](class_float.md) | [min_value](class_curve.md) | `0.0` |
| [int](class_int.md) | [point_count](class_curve.md) | `0` |
| [int](class_int.md) | [point_{index}/left_mode](class_curve.md) | `0` |
| [float](class_float.md) | [point_{index}/left_tangent](class_curve.md) | `0.0` |
| [Vector2](class_vector2.md) | [point_{index}/position](class_curve.md) | `Vector2(0, 0)` |
| [int](class_int.md) | [point_{index}/right_mode](class_curve.md) | `0` |
| [float](class_float.md) | [point_{index}/right_tangent](class_curve.md) | `0.0` |

## Methods

| [int](class_int.md) | [add_point](class_curve.md)(position\: [Vector2](class_vector2.md), left_tangent\: [float](class_float.md) = 0, right_tangent\: [float](class_float.md) = 0, left_mode\: [TangentMode](class_curve.md) = 0, right_mode\: [TangentMode](class_curve.md) = 0) |
| --- | --- |
| \|void\| | [bake](class_curve.md)() |
| \|void\| | [clean_dupes](class_curve.md)() |
| \|void\| | [clear_points](class_curve.md)() |
| [float](class_float.md) | [get_domain_range](class_curve.md)() \|const\| |
| [TangentMode](class_curve.md) | [get_point_left_mode](class_curve.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_point_left_tangent](class_curve.md)(index\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_point_position](class_curve.md)(index\: [int](class_int.md)) \|const\| |
| [TangentMode](class_curve.md) | [get_point_right_mode](class_curve.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_point_right_tangent](class_curve.md)(index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_value_range](class_curve.md)() \|const\| |
| \|void\| | [remove_point](class_curve.md)(index\: [int](class_int.md)) |
| [float](class_float.md) | [sample](class_curve.md)(offset\: [float](class_float.md)) \|const\| |
| [float](class_float.md) | [sample_baked](class_curve.md)(offset\: [float](class_float.md)) \|const\| |
| \|void\| | [set_point_left_mode](class_curve.md)(index\: [int](class_int.md), mode\: [TangentMode](class_curve.md)) |
| \|void\| | [set_point_left_tangent](class_curve.md)(index\: [int](class_int.md), tangent\: [float](class_float.md)) |
| [int](class_int.md) | [set_point_offset](class_curve.md)(index\: [int](class_int.md), offset\: [float](class_float.md)) |
| \|void\| | [set_point_right_mode](class_curve.md)(index\: [int](class_int.md), mode\: [TangentMode](class_curve.md)) |
| \|void\| | [set_point_right_tangent](class_curve.md)(index\: [int](class_int.md), tangent\: [float](class_float.md)) |
| \|void\| | [set_point_value](class_curve.md)(index\: [int](class_int.md), y\: [float](class_float.md)) |

----

## Signals

**domain_changed**() [🔗](class_curve.md)

Emitted when [max_domain](class_curve.md) or [min_domain](class_curve.md) is changed.

----

**range_changed**() [🔗](class_curve.md)

Emitted when [max_value](class_curve.md) or [min_value](class_curve.md) is changed.

----

## Enumerations

enum **TangentMode**: [🔗](class_curve.md)

[TangentMode](class_curve.md) **TANGENT_FREE** = `0`

The tangent on this side of the point is user-defined.

[TangentMode](class_curve.md) **TANGENT_LINEAR** = `1`

The curve calculates the tangent on this side of the point as the slope halfway towards the adjacent point.

[TangentMode](class_curve.md) **TANGENT_MODE_COUNT** = `2`

The total number of available tangent modes.

----

## Property Descriptions

[int](class_int.md) **bake_resolution** = `100` [🔗](class_curve.md)

- |void| **set_bake_resolution**(value\: [int](class_int.md))
- [int](class_int.md) **get_bake_resolution**()

The number of points to include in the baked (i.e. cached) curve data.

----

[float](class_float.md) **max_domain** = `1.0` [🔗](class_curve.md)

- |void| **set_max_domain**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_domain**()

The maximum domain (x-coordinate) that points can have.

----

[float](class_float.md) **max_value** = `1.0` [🔗](class_curve.md)

- |void| **set_max_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_value**()

The maximum value (y-coordinate) that points can have. Tangents can cause higher values between points.

----

[float](class_float.md) **min_domain** = `0.0` [🔗](class_curve.md)

- |void| **set_min_domain**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_domain**()

The minimum domain (x-coordinate) that points can have.

----

[float](class_float.md) **min_value** = `0.0` [🔗](class_curve.md)

- |void| **set_min_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_value**()

The minimum value (y-coordinate) that points can have. Tangents can cause lower values between points.

----

[int](class_int.md) **point_count** = `0` [🔗](class_curve.md)

- |void| **set_point_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_point_count**()

The number of points describing the curve.

----

[int](class_int.md) **point_{index}/left_mode** = `0` [🔗](class_curve.md)

The left [TangentMode](class_curve.md) for the point at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[float](class_float.md) **point_{index}/left_tangent** = `0.0` [🔗](class_curve.md)

The left tangent angle (in degrees) for the point at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[Vector2](class_vector2.md) **point_{index}/position** = `Vector2(0, 0)` [🔗](class_curve.md)

The position of the point at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[int](class_int.md) **point_{index}/right_mode** = `0` [🔗](class_curve.md)

The right [TangentMode](class_curve.md) for the point at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

[float](class_float.md) **point_{index}/right_tangent** = `0.0` [🔗](class_curve.md)

The right tangent angle (in degrees) for the point at `index`.

**Note:** `index` is a value in the `0 .. point_count - 1` range.

----

## Method Descriptions

[int](class_int.md) **add_point**(position\: [Vector2](class_vector2.md), left_tangent\: [float](class_float.md) = 0, right_tangent\: [float](class_float.md) = 0, left_mode\: [TangentMode](class_curve.md) = 0, right_mode\: [TangentMode](class_curve.md) = 0) [🔗](class_curve.md)

Adds a point to the curve. For each side, if the `*_mode` is [TANGENT_LINEAR](class_curve.md), the `*_tangent` angle (in degrees) uses the slope of the curve halfway to the adjacent point. Allows custom assignments to the `*_tangent` angle if `*_mode` is set to [TANGENT_FREE](class_curve.md).

----

|void| **bake**() [🔗](class_curve.md)

Recomputes the baked cache of points for the curve.

----

|void| **clean_dupes**() [🔗](class_curve.md)

Removes duplicate points, i.e. points that are less than 0.00001 units (engine epsilon value) away from their neighbor on the curve.

----

|void| **clear_points**() [🔗](class_curve.md)

Removes all points from the curve.

----

[float](class_float.md) **get_domain_range**() |const| [🔗](class_curve.md)

Returns the difference between [min_domain](class_curve.md) and [max_domain](class_curve.md).

----

[TangentMode](class_curve.md) **get_point_left_mode**(index\: [int](class_int.md)) |const| [🔗](class_curve.md)

Returns the left [TangentMode](class_curve.md) for the point at `index`.

----

[float](class_float.md) **get_point_left_tangent**(index\: [int](class_int.md)) |const| [🔗](class_curve.md)

Returns the left tangent angle (in degrees) for the point at `index`.

----

[Vector2](class_vector2.md) **get_point_position**(index\: [int](class_int.md)) |const| [🔗](class_curve.md)

Returns the curve coordinates for the point at `index`.

----

[TangentMode](class_curve.md) **get_point_right_mode**(index\: [int](class_int.md)) |const| [🔗](class_curve.md)

Returns the right [TangentMode](class_curve.md) for the point at `index`.

----

[float](class_float.md) **get_point_right_tangent**(index\: [int](class_int.md)) |const| [🔗](class_curve.md)

Returns the right tangent angle (in degrees) for the point at `index`.

----

[float](class_float.md) **get_value_range**() |const| [🔗](class_curve.md)

Returns the difference between [min_value](class_curve.md) and [max_value](class_curve.md).

----

|void| **remove_point**(index\: [int](class_int.md)) [🔗](class_curve.md)

Removes the point at `index` from the curve.

----

[float](class_float.md) **sample**(offset\: [float](class_float.md)) |const| [🔗](class_curve.md)

Returns the Y value for the point that would exist at the X position `offset` along the curve.

----

[float](class_float.md) **sample_baked**(offset\: [float](class_float.md)) |const| [🔗](class_curve.md)

Returns the Y value for the point that would exist at the X position `offset` along the curve using the baked cache. Bakes the curve's points if not already baked.

----

|void| **set_point_left_mode**(index\: [int](class_int.md), mode\: [TangentMode](class_curve.md)) [🔗](class_curve.md)

Sets the left [TangentMode](class_curve.md) for the point at `index` to `mode`.

----

|void| **set_point_left_tangent**(index\: [int](class_int.md), tangent\: [float](class_float.md)) [🔗](class_curve.md)

Sets the left tangent angle for the point at `index` to `tangent`.

----

[int](class_int.md) **set_point_offset**(index\: [int](class_int.md), offset\: [float](class_float.md)) [🔗](class_curve.md)

Assigns the horizontal position `offset` to the point at `index`.

----

|void| **set_point_right_mode**(index\: [int](class_int.md), mode\: [TangentMode](class_curve.md)) [🔗](class_curve.md)

Sets the right [TangentMode](class_curve.md) for the point at `index` to `mode`.

----

|void| **set_point_right_tangent**(index\: [int](class_int.md), tangent\: [float](class_float.md)) [🔗](class_curve.md)

Sets the right tangent angle for the point at `index` to `tangent`.

----

|void| **set_point_value**(index\: [int](class_int.md), y\: [float](class_float.md)) [🔗](class_curve.md)

Assigns the vertical position `y` to the point at `index`.
