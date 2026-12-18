---
title: "ParallaxBackground"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_parallaxbackground.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_parallaxbackground.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_parallaxbackground.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 388348127a3994ae998032ba8a689b2c7e8aad6bed3f406b69fc22d139301860
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ParallaxBackground

**Deprecated:** Use the [Parallax2D](class_parallax2d.md) node instead.

**Inherits:** [CanvasLayer](class_canvaslayer.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node used to create a parallax scrolling background.

## Description

A ParallaxBackground uses one or more [ParallaxLayer](class_parallaxlayer.md) child nodes to create a parallax effect. Each [ParallaxLayer](class_parallaxlayer.md) can move at a different speed using [ParallaxLayer.motion_offset](class_parallaxlayer.md). This creates an illusion of depth in a 2D game. If not used with a [Camera2D](class_camera2d.md), you must manually calculate the [scroll_offset](class_parallaxbackground.md).

**Note:** Each **ParallaxBackground** is drawn on one specific [Viewport](class_viewport.md) and cannot be shared between multiple [Viewport](class_viewport.md)s, see [CanvasLayer.custom_viewport](class_canvaslayer.md). When using multiple [Viewport](class_viewport.md)s, for example in a split-screen game, you need create an individual **ParallaxBackground** for each [Viewport](class_viewport.md) you want it to be drawn on.

## Properties

| [int](class_int.md) | layer | `-100` (overrides [CanvasLayer](class_canvaslayer.md)) |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [scroll_base_offset](class_parallaxbackground.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [scroll_base_scale](class_parallaxbackground.md) | `Vector2(1, 1)` |
| [bool](class_bool.md) | [scroll_ignore_camera_zoom](class_parallaxbackground.md) | `false` |
| [Vector2](class_vector2.md) | [scroll_limit_begin](class_parallaxbackground.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [scroll_limit_end](class_parallaxbackground.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [scroll_offset](class_parallaxbackground.md) | `Vector2(0, 0)` |

----

## Property Descriptions

[Vector2](class_vector2.md) **scroll_base_offset** = `Vector2(0, 0)` [🔗](class_parallaxbackground.md)

- |void| **set_scroll_base_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scroll_base_offset**()

The base position offset for all [ParallaxLayer](class_parallaxlayer.md) children.

----

[Vector2](class_vector2.md) **scroll_base_scale** = `Vector2(1, 1)` [🔗](class_parallaxbackground.md)

- |void| **set_scroll_base_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scroll_base_scale**()

The base motion scale for all [ParallaxLayer](class_parallaxlayer.md) children.

----

[bool](class_bool.md) **scroll_ignore_camera_zoom** = `false` [🔗](class_parallaxbackground.md)

- |void| **set_ignore_camera_zoom**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ignore_camera_zoom**()

If `true`, elements in [ParallaxLayer](class_parallaxlayer.md) child aren't affected by the zoom level of the camera.

----

[Vector2](class_vector2.md) **scroll_limit_begin** = `Vector2(0, 0)` [🔗](class_parallaxbackground.md)

- |void| **set_limit_begin**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_limit_begin**()

Top-left limits for scrolling to begin. If the camera is outside of this limit, the background will stop scrolling. Must be lower than [scroll_limit_end](class_parallaxbackground.md) to work.

----

[Vector2](class_vector2.md) **scroll_limit_end** = `Vector2(0, 0)` [🔗](class_parallaxbackground.md)

- |void| **set_limit_end**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_limit_end**()

Bottom-right limits for scrolling to end. If the camera is outside of this limit, the background will stop scrolling. Must be higher than [scroll_limit_begin](class_parallaxbackground.md) to work.

----

[Vector2](class_vector2.md) **scroll_offset** = `Vector2(0, 0)` [🔗](class_parallaxbackground.md)

- |void| **set_scroll_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scroll_offset**()

The ParallaxBackground's scroll value. Calculated automatically when using a [Camera2D](class_camera2d.md), but can be used to manually manage scrolling when no camera is present.
