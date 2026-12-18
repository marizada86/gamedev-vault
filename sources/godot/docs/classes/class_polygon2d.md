---
title: "Polygon2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_polygon2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_polygon2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_polygon2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ff21cf6c222ef9961066df6ac220d7c8fe47d9a2b859e60c72519811a23ea26e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Polygon2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 2D polygon.

## Description

A Polygon2D is defined by a set of points. Each point is connected to the next, with the final point being connected to the first, resulting in a closed polygon. Polygon2Ds can be filled with color (solid or gradient) or filled with a given texture.

## Properties

| [bool](class_bool.md) | [antialiased](class_polygon2d.md) | `false` |
| --- | --- | --- |
| [Color](class_color.md) | [color](class_polygon2d.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [internal_vertex_count](class_polygon2d.md) | `0` |
| [float](class_float.md) | [invert_border](class_polygon2d.md) | `100.0` |
| [bool](class_bool.md) | [invert_enabled](class_polygon2d.md) | `false` |
| [Vector2](class_vector2.md) | [offset](class_polygon2d.md) | `Vector2(0, 0)` |
| [PackedVector2Array](class_packedvector2array.md) | [polygon](class_polygon2d.md) | `PackedVector2Array()` |
| [Array](class_array.md) | [polygons](class_polygon2d.md) | `[]` |
| [NodePath](class_nodepath.md) | [skeleton](class_polygon2d.md) | `NodePath("")` |
| [Texture2D](class_texture2d.md) | [texture](class_polygon2d.md) |  |
| [Vector2](class_vector2.md) | [texture_offset](class_polygon2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [texture_rotation](class_polygon2d.md) | `0.0` |
| [Vector2](class_vector2.md) | [texture_scale](class_polygon2d.md) | `Vector2(1, 1)` |
| [PackedVector2Array](class_packedvector2array.md) | [uv](class_polygon2d.md) | `PackedVector2Array()` |
| [PackedColorArray](class_packedcolorarray.md) | [vertex_colors](class_polygon2d.md) | `PackedColorArray()` |

## Methods

| \|void\| | [add_bone](class_polygon2d.md)(path\: [NodePath](class_nodepath.md), weights\: [PackedFloat32Array](class_packedfloat32array.md)) |
| --- | --- |
| \|void\| | [clear_bones](class_polygon2d.md)() |
| \|void\| | [erase_bone](class_polygon2d.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [get_bone_count](class_polygon2d.md)() \|const\| |
| [NodePath](class_nodepath.md) | [get_bone_path](class_polygon2d.md)(index\: [int](class_int.md)) \|const\| |
| [PackedFloat32Array](class_packedfloat32array.md) | [get_bone_weights](class_polygon2d.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_bone_path](class_polygon2d.md)(index\: [int](class_int.md), path\: [NodePath](class_nodepath.md)) |
| \|void\| | [set_bone_weights](class_polygon2d.md)(index\: [int](class_int.md), weights\: [PackedFloat32Array](class_packedfloat32array.md)) |

----

## Property Descriptions

[bool](class_bool.md) **antialiased** = `false` [🔗](class_polygon2d.md)

- |void| **set_antialiased**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_antialiased**()

If `true`, polygon edges will be anti-aliased.

----

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_polygon2d.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The polygon's fill color. If [texture](class_polygon2d.md) is set, it will be multiplied by this color. It will also be the default color for vertices not set in [vertex_colors](class_polygon2d.md).

----

[int](class_int.md) **internal_vertex_count** = `0` [🔗](class_polygon2d.md)

- |void| **set_internal_vertex_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_internal_vertex_count**()

Number of internal vertices, used for UV mapping.

----

[float](class_float.md) **invert_border** = `100.0` [🔗](class_polygon2d.md)

- |void| **set_invert_border**(value\: [float](class_float.md))
- [float](class_float.md) **get_invert_border**()

Added padding applied to the bounding box when [invert_enabled](class_polygon2d.md) is set to `true`. Setting this value too small may result in a "Bad Polygon" error.

----

[bool](class_bool.md) **invert_enabled** = `false` [🔗](class_polygon2d.md)

- |void| **set_invert_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_invert_enabled**()

If `true`, the polygon will be inverted, containing the area outside the defined points and extending to the [invert_border](class_polygon2d.md).

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_polygon2d.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The offset applied to each vertex.

----

[PackedVector2Array](class_packedvector2array.md) **polygon** = `PackedVector2Array()` [🔗](class_polygon2d.md)

- |void| **set_polygon**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_polygon**()

The polygon's list of vertices. The final point will be connected to the first.

----

[Array](class_array.md) **polygons** = `[]` [🔗](class_polygon2d.md)

- |void| **set_polygons**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_polygons**()

The list of polygons, in case more than one is being represented. Every individual polygon is stored as a [PackedInt32Array](class_packedint32array.md) where each [int](class_int.md) is an index to a point in [polygon](class_polygon2d.md). If empty, this property will be ignored, and the resulting single polygon will be composed of all points in [polygon](class_polygon2d.md), using the order they are stored in.

----

[NodePath](class_nodepath.md) **skeleton** = `NodePath("")` [🔗](class_polygon2d.md)

- |void| **set_skeleton**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_skeleton**()

Path to a [Skeleton2D](class_skeleton2d.md) node used for skeleton-based deformations of this polygon. If empty or invalid, skeletal deformations will not be used.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_polygon2d.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The polygon's fill texture. Use [uv](class_polygon2d.md) to set texture coordinates.

----

[Vector2](class_vector2.md) **texture_offset** = `Vector2(0, 0)` [🔗](class_polygon2d.md)

- |void| **set_texture_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_texture_offset**()

Amount to offset the polygon's [texture](class_polygon2d.md). If set to `Vector2(0, 0)`, the texture's origin (its top-left corner) will be placed at the polygon's position.

----

[float](class_float.md) **texture_rotation** = `0.0` [🔗](class_polygon2d.md)

- |void| **set_texture_rotation**(value\: [float](class_float.md))
- [float](class_float.md) **get_texture_rotation**()

The texture's rotation in radians.

----

[Vector2](class_vector2.md) **texture_scale** = `Vector2(1, 1)` [🔗](class_polygon2d.md)

- |void| **set_texture_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_texture_scale**()

Amount to multiply the [uv](class_polygon2d.md) coordinates when using [texture](class_polygon2d.md). Larger values make the texture smaller, and vice versa.

----

[PackedVector2Array](class_packedvector2array.md) **uv** = `PackedVector2Array()` [🔗](class_polygon2d.md)

- |void| **set_uv**(value\: [PackedVector2Array](class_packedvector2array.md))
- [PackedVector2Array](class_packedvector2array.md) **get_uv**()

Texture coordinates for each vertex of the polygon. There should be one UV value per polygon vertex. If there are fewer, undefined vertices will use `Vector2(0, 0)`.

----

[PackedColorArray](class_packedcolorarray.md) **vertex_colors** = `PackedColorArray()` [🔗](class_polygon2d.md)

- |void| **set_vertex_colors**(value\: [PackedColorArray](class_packedcolorarray.md))
- [PackedColorArray](class_packedcolorarray.md) **get_vertex_colors**()

Color for each vertex. Colors are interpolated between vertices, resulting in smooth gradients. There should be one per polygon vertex. If there are fewer, undefined vertices will use [color](class_polygon2d.md).

----

## Method Descriptions

|void| **add_bone**(path\: [NodePath](class_nodepath.md), weights\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_polygon2d.md)

Adds a bone with the specified `path` and `weights`.

----

|void| **clear_bones**() [🔗](class_polygon2d.md)

Removes all bones from this **Polygon2D**.

----

|void| **erase_bone**(index\: [int](class_int.md)) [🔗](class_polygon2d.md)

Removes the specified bone from this **Polygon2D**.

----

[int](class_int.md) **get_bone_count**() |const| [🔗](class_polygon2d.md)

Returns the number of bones in this **Polygon2D**.

----

[NodePath](class_nodepath.md) **get_bone_path**(index\: [int](class_int.md)) |const| [🔗](class_polygon2d.md)

Returns the path to the node associated with the specified bone.

----

[PackedFloat32Array](class_packedfloat32array.md) **get_bone_weights**(index\: [int](class_int.md)) |const| [🔗](class_polygon2d.md)

Returns the weight values of the specified bone.

----

|void| **set_bone_path**(index\: [int](class_int.md), path\: [NodePath](class_nodepath.md)) [🔗](class_polygon2d.md)

Sets the path to the node associated with the specified bone.

----

|void| **set_bone_weights**(index\: [int](class_int.md), weights\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_polygon2d.md)

Sets the weight values for the specified bone.
