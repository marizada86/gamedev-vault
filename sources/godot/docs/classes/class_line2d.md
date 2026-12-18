---
title: "Line2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_line2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_line2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_line2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94e6e29d3aa6ac393fe5c894d5f45a5df999deb6a021592f8e86f9c7dbb84eec
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Line2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 2D polyline that can optionally be textured.

## Description

This node draws a 2D polyline, i.e. a shape consisting of several points connected by segments. **Line2D** is not a mathematical polyline, i.e. the segments are not infinitely thin. It is intended for rendering and it can be colored and optionally textured.

**Warning:** Certain configurations may be impossible to draw nicely, such as very sharp angles. In these situations, the node uses fallback drawing logic to look decent.

**Note:** **Line2D** is drawn using a 2D mesh.

## Tutorials

- [Matrix Transform Demo](https://store.godotengine.org/asset/godot-foundation/matrix-transform-demo/)

- [2.5D Game Demo](https://store.godotengine.org/asset/godot-foundation/project-with-gdscript-2-5d-demo/)

## Properties

| [bool](class_bool.md) | [antialiased](class_line2d.md) | `false` |
| --- | --- | --- |
| [LineCapMode](class_line2d.md) | [begin_cap_mode](class_line2d.md) | `0` |
| [bool](class_bool.md) | [closed](class_line2d.md) | `false` |
| [Color](class_color.md) | [default_color](class_line2d.md) | `Color(1, 1, 1, 1)` |
| [LineCapMode](class_line2d.md) | [end_cap_mode](class_line2d.md) | `0` |
| [Gradient](class_gradient.md) | [gradient](class_line2d.md) |  |
| [LineJointMode](class_line2d.md) | [joint_mode](class_line2d.md) | `0` |
| [PackedVector2Array](class_packedvector2array.md) | [points](class_line2d.md) | `PackedVector2Array()` |
| [int](class_int.md) | [round_precision](class_line2d.md) | `8` |
| [float](class_float.md) | [sharp_limit](class_line2d.md) | `2.0` |
| [Texture2D](class_texture2d.md) | [texture](class_line2d.md) |  |
| [LineTextureMode](class_line2d.md) | [texture_mode](class_line2d.md) | `0` |
| [float](class_float.md) | [width](class_line2d.md) | `10.0` |
| [Curve](class_curve.md) | [width_curve](class_line2d.md) |  |

## Methods

| \|void\| | [add_point](class_line2d.md)(position\: [Vector2](class_vector2.md), index\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [clear_points](class_line2d.md)() |
| [int](class_int.md) | [get_point_count](class_line2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_point_position](class_line2d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_point](class_line2d.md)(index\: [int](class_int.md)) |
| \|void\| | [set_point_position](class_line2d.md)(index\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |

----

## Enumerations

enum **LineJointMode**: [🔗](class_line2d.md)

[LineJointMode](class_line2d.md) **LINE_JOINT_SHARP** = `0`

Makes the polyline's joints pointy, connecting the sides of the two segments by extending them until they intersect. If the rotation of a joint is too big (based on [sharp_limit](class_line2d.md)), the joint falls back to [LINE_JOINT_BEVEL](class_line2d.md) to prevent very long miters.

[LineJointMode](class_line2d.md) **LINE_JOINT_BEVEL** = `1`

Makes the polyline's joints bevelled/chamfered, connecting the sides of the two segments with a simple line.

[LineJointMode](class_line2d.md) **LINE_JOINT_ROUND** = `2`

Makes the polyline's joints rounded, connecting the sides of the two segments with an arc. The detail of this arc depends on [round_precision](class_line2d.md).

----

enum **LineCapMode**: [🔗](class_line2d.md)

[LineCapMode](class_line2d.md) **LINE_CAP_NONE** = `0`

Draws no line cap.

[LineCapMode](class_line2d.md) **LINE_CAP_BOX** = `1`

Draws the line cap as a box, slightly extending the first/last segment.

[LineCapMode](class_line2d.md) **LINE_CAP_ROUND** = `2`

Draws the line cap as a semicircle attached to the first/last segment.

----

enum **LineTextureMode**: [🔗](class_line2d.md)

[LineTextureMode](class_line2d.md) **LINE_TEXTURE_NONE** = `0`

Takes the left pixels of the texture and renders them over the whole polyline.

[LineTextureMode](class_line2d.md) **LINE_TEXTURE_TILE** = `1`

Tiles the texture over the polyline. [CanvasItem.texture_repeat](class_canvasitem.md) of the **Line2D** node must be [CanvasItem.TEXTURE_REPEAT_ENABLED](class_canvasitem.md) or [CanvasItem.TEXTURE_REPEAT_MIRROR](class_canvasitem.md) for it to work properly.

[LineTextureMode](class_line2d.md) **LINE_TEXTURE_STRETCH** = `2`

Stretches the texture across the polyline. [CanvasItem.texture_repeat](class_canvasitem.md) of the **Line2D** node must be [CanvasItem.TEXTURE_REPEAT_DISABLED](class_canvasitem.md) for best results.

----

## Property Descriptions

[bool](class_bool.md) **antialiased** = `false` [🔗](class_line2d.md)

- |void| **set_antialiased**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_antialiased**()

If `true`, the polyline's border will be anti-aliased.

**Note:** **Line2D** is not accelerated by batching when being anti-aliased.

----

[LineCapMode](class_line2d.md) **begin_cap_mode** = `0` [🔗](class_line2d.md)

- |void| **set_begin_cap_mode**(value\: [LineCapMode](class_line2d.md))
- [LineCapMode](class_line2d.md) **get_begin_cap_mode**()

The style of the beginning of the polyline, if [closed](class_line2d.md) is `false`.

----

[bool](class_bool.md) **closed** = `false` [🔗](class_line2d.md)

- |void| **set_closed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_closed**()

If `true` and the polyline has more than 2 points, the last point and the first one will be connected by a segment.

**Note:** The shape of the closing segment is not guaranteed to be seamless if a [width_curve](class_line2d.md) is provided.

**Note:** The joint between the closing segment and the first segment is drawn first and it samples the [gradient](class_line2d.md) and the [width_curve](class_line2d.md) at the beginning. This is an implementation detail that might change in a future version.

----

[Color](class_color.md) **default_color** = `Color(1, 1, 1, 1)` [🔗](class_line2d.md)

- |void| **set_default_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_default_color**()

The color of the polyline. Will not be used if a gradient is set.

----

[LineCapMode](class_line2d.md) **end_cap_mode** = `0` [🔗](class_line2d.md)

- |void| **set_end_cap_mode**(value\: [LineCapMode](class_line2d.md))
- [LineCapMode](class_line2d.md) **get_end_cap_mode**()

The style of the end of the polyline, if [closed](class_line2d.md) is `false`.

----

[Gradient](class_gradient.md) **gradient** [🔗](class_line2d.md)

- |void| **set_gradient**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_gradient**()

The gradient is drawn through the whole line from start to finish. The [default_color](class_line2d.md) will not be used if this property is set.

----

[LineJointMode](class_line2d.md) **joint_mode** = `0` [🔗](class_line2d.md)

- |void| **set_joint_mode**(value\: [LineJointMode](class_line2d.md))
- [LineJointMode](class_line2d.md) **get_joint_mode**()

The style of the connections between segments of the polyline.

----

[PackedVector2Array](class_packedvector2array.md) **points** = `PackedVector2Array()` [🔗](class_line2d.md)

- |void| **set_points**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_points**()

The points of the polyline, interpreted in local 2D coordinates. Segments are drawn between the adjacent points in this array.

----

[int](class_int.md) **round_precision** = `8` [🔗](class_line2d.md)

- |void| **set_round_precision**(value\: [int](class_int.md))
- [int](class_int.md) **get_round_precision**()

The smoothness used for rounded joints and caps. Higher values result in smoother corners, but are more demanding to render and update.

----

[float](class_float.md) **sharp_limit** = `2.0` [🔗](class_line2d.md)

- |void| **set_sharp_limit**(value\: [float](class_float.md))
- [float](class_float.md) **get_sharp_limit**()

Determines the miter limit of the polyline. Normally, when [joint_mode](class_line2d.md) is set to [LINE_JOINT_SHARP](class_line2d.md), sharp angles fall back to using the logic of [LINE_JOINT_BEVEL](class_line2d.md) joints to prevent very long miters. Higher values of this property mean that the fallback to a bevel joint will happen at sharper angles.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_line2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The texture used for the polyline. Uses [texture_mode](class_line2d.md) for drawing style.

----

[LineTextureMode](class_line2d.md) **texture_mode** = `0` [🔗](class_line2d.md)

- |void| **set_texture_mode**(value\: [LineTextureMode](class_line2d.md))
- [LineTextureMode](class_line2d.md) **get_texture_mode**()

The style to render the [texture](class_line2d.md) of the polyline.

----

[float](class_float.md) **width** = `10.0` [🔗](class_line2d.md)

- |void| **set_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_width**()

The polyline's width.

----

[Curve](class_curve.md) **width_curve** [🔗](class_line2d.md)

- |void| **set_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve**()

The polyline's width curve. The width of the polyline over its length will be equivalent to the value of the width curve over its domain. The width curve should be a unit [Curve](class_curve.md).

----

## Method Descriptions

|void| **add_point**(position\: [Vector2](class_vector2.md), index\: [int](class_int.md) = -1) [🔗](class_line2d.md)

Adds a point with the specified `position` relative to the polyline's own position. If no `index` is provided, the new point will be added to the end of the points array.

If `index` is given, the new point is inserted before the existing point identified by index `index`. The indices of the points after the new point get increased by 1. The provided `index` must not exceed the number of existing points in the polyline. See [get_point_count()](class_line2d.md).

----

|void| **clear_points**() [🔗](class_line2d.md)

Removes all points from the polyline, making it empty.

----

[int](class_int.md) **get_point_count**() |const| [🔗](class_line2d.md)

Returns the number of points in the polyline.

----

[Vector2](class_vector2.md) **get_point_position**(index\: [int](class_int.md)) |const| [🔗](class_line2d.md)

Returns the position of the point at index `index`.

----

|void| **remove_point**(index\: [int](class_int.md)) [🔗](class_line2d.md)

Removes the point at index `index` from the polyline.

----

|void| **set_point_position**(index\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_line2d.md)

Overwrites the position of the point at the given `index` with the supplied `position`.
