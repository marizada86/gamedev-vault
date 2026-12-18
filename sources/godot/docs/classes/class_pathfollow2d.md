---
title: "PathFollow2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_pathfollow2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_pathfollow2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_pathfollow2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e327b2ea2a3ab92e4c9e2ea0442096edb04bb01adc632e84056b009c152951ce
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PathFollow2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Point sampler for a [Path2D](class_path2d.md).

## Description

This node takes its parent [Path2D](class_path2d.md), and returns the coordinates of a point within it, given a distance from the first vertex.

It is useful for making other nodes follow a path, without coding the movement pattern. For that, the nodes must be children of this node. The descendant nodes will then move accordingly when setting the [progress](class_pathfollow2d.md) in this node.

## Properties

| [bool](class_bool.md) | [cubic_interp](class_pathfollow2d.md) | `true` |
| --- | --- | --- |
| [float](class_float.md) | [h_offset](class_pathfollow2d.md) | `0.0` |
| [bool](class_bool.md) | [loop](class_pathfollow2d.md) | `true` |
| [float](class_float.md) | [progress](class_pathfollow2d.md) | `0.0` |
| [float](class_float.md) | [progress_ratio](class_pathfollow2d.md) | `0.0` |
| [bool](class_bool.md) | [rotates](class_pathfollow2d.md) | `true` |
| [float](class_float.md) | [v_offset](class_pathfollow2d.md) | `0.0` |

----

## Property Descriptions

[bool](class_bool.md) **cubic_interp** = `true` [🔗](class_pathfollow2d.md)

- |void| **set_cubic_interpolation**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_cubic_interpolation**()

If `true`, the position between two cached points is interpolated cubically, and linearly otherwise.

The points along the [Curve2D](class_curve2d.md) of the [Path2D](class_path2d.md) are precomputed before use, for faster calculations. The point at the requested offset is then calculated interpolating between two adjacent cached points. This may present a problem if the curve makes sharp turns, as the cached points may not follow the curve closely enough.

There are two answers to this problem: either increase the number of cached points and increase memory consumption, or make a cubic interpolation between two points at the cost of (slightly) slower calculations.

----

[float](class_float.md) **h_offset** = `0.0` [🔗](class_pathfollow2d.md)

- |void| **set_h_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_h_offset**()

The node's offset along the curve.

----

[bool](class_bool.md) **loop** = `true` [🔗](class_pathfollow2d.md)

- |void| **set_loop**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_loop**()

If `true`, any offset outside the path's length will wrap around, instead of stopping at the ends. Use it for cyclic paths.

----

[float](class_float.md) **progress** = `0.0` [🔗](class_pathfollow2d.md)

- |void| **set_progress**(value\: [float](class_float.md))
- [float](class_float.md) **get_progress**()

The distance along the path, in pixels. Changing this value sets this node's position to a point within the path.

----

[float](class_float.md) **progress_ratio** = `0.0` [🔗](class_pathfollow2d.md)

- |void| **set_progress_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_progress_ratio**()

The distance along the path as a number in the range 0.0 (for the first vertex) to 1.0 (for the last). This is just another way of expressing the progress within the path, as the offset supplied is multiplied internally by the path's length.

It can be set or get only if the **PathFollow2D** is the child of a [Path2D](class_path2d.md) which is part of the scene tree, and that this [Path2D](class_path2d.md) has a [Curve2D](class_curve2d.md) with a non-zero length. Otherwise, trying to set this field will print an error, and getting this field will return `0.0`.

----

[bool](class_bool.md) **rotates** = `true` [🔗](class_pathfollow2d.md)

- |void| **set_rotates**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_rotating**()

If `true`, this node rotates to follow the path, with the +X direction facing forward on the path.

----

[float](class_float.md) **v_offset** = `0.0` [🔗](class_pathfollow2d.md)

- |void| **set_v_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_v_offset**()

The node's offset perpendicular to the curve.
