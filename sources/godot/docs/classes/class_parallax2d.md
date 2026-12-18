---
title: "Parallax2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_parallax2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_parallax2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_parallax2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bf094aa91397e8d7a60168259c6070261639539109b2f24edabbd0726e8bf7ea
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Parallax2D

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node used to create a parallax scrolling background.

## Description

A **Parallax2D** is used to create a parallax effect. It can move at a different speed relative to the camera movement using [scroll_scale](class_parallax2d.md). This creates an illusion of depth in a 2D game. If manual scrolling is desired, the [Camera2D](class_camera2d.md) position can be ignored with [ignore_camera_scroll](class_parallax2d.md).

**Note:** Any changes to this node's position made after it enters the scene tree will be overridden if [ignore_camera_scroll](class_parallax2d.md) is `false` or [screen_offset](class_parallax2d.md) is modified.

## Tutorials

- [2D Parallax](../tutorials/2d/2d_parallax.md)

## Properties

| [Vector2](class_vector2.md) | [autoscroll](class_parallax2d.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [follow_viewport](class_parallax2d.md) | `true` |
| [bool](class_bool.md) | [ignore_camera_scroll](class_parallax2d.md) | `false` |
| [Vector2](class_vector2.md) | [limit_begin](class_parallax2d.md) | `Vector2(-10000000, -10000000)` |
| [Vector2](class_vector2.md) | [limit_end](class_parallax2d.md) | `Vector2(10000000, 10000000)` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |
| [Vector2](class_vector2.md) | [repeat_size](class_parallax2d.md) | `Vector2(0, 0)` |
| [int](class_int.md) | [repeat_times](class_parallax2d.md) | `1` |
| [Vector2](class_vector2.md) | [screen_offset](class_parallax2d.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [scroll_offset](class_parallax2d.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [scroll_scale](class_parallax2d.md) | `Vector2(1, 1)` |

----

## Property Descriptions

[Vector2](class_vector2.md) **autoscroll** = `Vector2(0, 0)` [🔗](class_parallax2d.md)

- |void| **set_autoscroll**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_autoscroll**()

Velocity at which the offset scrolls automatically, in pixels per second.

----

[bool](class_bool.md) **follow_viewport** = `true` [🔗](class_parallax2d.md)

- |void| **set_follow_viewport**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_follow_viewport**()

If `true`, this **Parallax2D** is offset by the current camera's position. If the **Parallax2D** is in a [CanvasLayer](class_canvaslayer.md) separate from the current camera, it may be desired to match the value with [CanvasLayer.follow_viewport_enabled](class_canvaslayer.md).

----

[bool](class_bool.md) **ignore_camera_scroll** = `false` [🔗](class_parallax2d.md)

- |void| **set_ignore_camera_scroll**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ignore_camera_scroll**()

If `true`, **Parallax2D**'s position is not affected by the position of the camera.

----

[Vector2](class_vector2.md) **limit_begin** = `Vector2(-10000000, -10000000)` [🔗](class_parallax2d.md)

- |void| **set_limit_begin**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_limit_begin**()

Top-left limits for scrolling to begin. If the camera is outside of this limit, the **Parallax2D** stops scrolling. Must be lower than [limit_end](class_parallax2d.md) minus the viewport size to work.

----

[Vector2](class_vector2.md) **limit_end** = `Vector2(10000000, 10000000)` [🔗](class_parallax2d.md)

- |void| **set_limit_end**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_limit_end**()

Bottom-right limits for scrolling to end. If the camera is outside of this limit, the **Parallax2D** will stop scrolling. Must be higher than [limit_begin](class_parallax2d.md) and the viewport size combined to work.

----

[Vector2](class_vector2.md) **repeat_size** = `Vector2(0, 0)` [🔗](class_parallax2d.md)

- |void| **set_repeat_size**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_repeat_size**()

Repeats the [Texture2D](class_texture2d.md) of each of this node's children and offsets them by this value. When scrolling, the node's position loops, giving the illusion of an infinite scrolling background if the values are larger than the screen size. If an axis is set to `0`, the [Texture2D](class_texture2d.md) will not be repeated.

----

[int](class_int.md) **repeat_times** = `1` [🔗](class_parallax2d.md)

- |void| **set_repeat_times**(value\: [int](class_int.md))
- [int](class_int.md) **get_repeat_times**()

Overrides the amount of times the texture repeats. Each texture copy spreads evenly from the original by [repeat_size](class_parallax2d.md). Useful for when zooming out with a camera.

----

[Vector2](class_vector2.md) **screen_offset** = `Vector2(0, 0)` [🔗](class_parallax2d.md)

- |void| **set_screen_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_screen_offset**()

Offset used to scroll this **Parallax2D**. This value is updated automatically unless [ignore_camera_scroll](class_parallax2d.md) is `true`.

----

[Vector2](class_vector2.md) **scroll_offset** = `Vector2(0, 0)` [🔗](class_parallax2d.md)

- |void| **set_scroll_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scroll_offset**()

The **Parallax2D**'s offset. Similar to [screen_offset](class_parallax2d.md) and [Node2D.position](class_node2d.md), but will not be overridden.

**Note:** Values will loop if [repeat_size](class_parallax2d.md) is set higher than `0`.

----

[Vector2](class_vector2.md) **scroll_scale** = `Vector2(1, 1)` [🔗](class_parallax2d.md)

- |void| **set_scroll_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scroll_scale**()

Multiplier to the final **Parallax2D**'s offset. Can be used to simulate distance from the camera.

For example, a value of `1` scrolls at the same speed as the camera. A value greater than `1` scrolls faster, making objects appear closer. Less than `1` scrolls slower, making objects appear further, and a value of `0` stops the objects completely.
