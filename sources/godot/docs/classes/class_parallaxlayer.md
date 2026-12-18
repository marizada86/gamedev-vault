---
title: "ParallaxLayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_parallaxlayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_parallaxlayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_parallaxlayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4e9eb4199985cf60f7a17a6a02a716424c8f8fe28db02bb2f7cc46e7cbff9fd3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ParallaxLayer

**Deprecated:** Use the [Parallax2D](class_parallax2d.md) node instead.

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A parallax scrolling layer to be used with [ParallaxBackground](class_parallaxbackground.md).

## Description

A ParallaxLayer must be the child of a [ParallaxBackground](class_parallaxbackground.md) node. Each ParallaxLayer can be set to move at different speeds relative to the camera movement or the [ParallaxBackground.scroll_offset](class_parallaxbackground.md) value.

This node's children will be affected by its scroll offset.

**Note:** Any changes to this node's position and scale made after it enters the scene will be ignored.

## Properties

| [Vector2](class_vector2.md) | [motion_mirroring](class_parallaxlayer.md) | `Vector2(0, 0)` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [motion_offset](class_parallaxlayer.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [motion_scale](class_parallaxlayer.md) | `Vector2(1, 1)` |
| [PhysicsInterpolationMode](class_node.md) | physics_interpolation_mode | `2` (overrides [Node](class_node.md)) |

----

## Property Descriptions

[Vector2](class_vector2.md) **motion_mirroring** = `Vector2(0, 0)` [🔗](class_parallaxlayer.md)

- |void| **set_mirroring**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_mirroring**()

The interval, in pixels, at which the **ParallaxLayer** is drawn repeatedly. Useful for creating an infinitely scrolling background. If an axis is set to `0`, the **ParallaxLayer** will be drawn only once along that direction.

**Note:** If you want the repetition to pixel-perfect match a [Texture2D](class_texture2d.md) displayed by a child node, you should account for any scale applied to the texture when defining this interval. For example, if you use a child [Sprite2D](class_sprite2d.md) scaled to `0.5` to display a 600×600 texture, and want this sprite to be repeated continuously horizontally, you should set the mirroring to `Vector2(300, 0)`.

**Note:** If the length of the viewport axis is bigger than twice the repeated axis size, it will not repeat infinitely, as the parallax layer only draws 2 instances of the layer at any given time. The visibility window is calculated from the parent [ParallaxBackground](class_parallaxbackground.md)'s position, not the layer's own position. So, if you use mirroring, **do not** change the **ParallaxLayer** position relative to its parent. Instead, if you need to adjust the background's position, set the [CanvasLayer.offset](class_canvaslayer.md) property in the parent [ParallaxBackground](class_parallaxbackground.md).

**Note:** Despite the name, the layer will not be mirrored, it will only be repeated.

----

[Vector2](class_vector2.md) **motion_offset** = `Vector2(0, 0)` [🔗](class_parallaxlayer.md)

- |void| **set_motion_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_motion_offset**()

The ParallaxLayer's offset relative to the parent ParallaxBackground's [ParallaxBackground.scroll_offset](class_parallaxbackground.md).

----

[Vector2](class_vector2.md) **motion_scale** = `Vector2(1, 1)` [🔗](class_parallaxlayer.md)

- |void| **set_motion_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_motion_scale**()

Multiplies the ParallaxLayer's motion. If an axis is set to `0`, it will not scroll.
