---
title: "CanvasLayer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_canvaslayer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_canvaslayer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_canvaslayer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 317dc93aabe990cd0f180b22948c86d94942d99c06181c0a64f2b1be3a3090f4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CanvasLayer

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [ParallaxBackground](class_parallaxbackground.md)

A node used for independent rendering of objects within a 2D scene.

## Description

[CanvasItem](class_canvasitem.md)-derived nodes that are direct or indirect children of a **CanvasLayer** will be drawn in that layer. The layer is a numeric index that defines the draw order. The default 2D scene renders with index `0`, so a **CanvasLayer** with index `-1` will be drawn below, and a **CanvasLayer** with index `1` will be drawn above. This order will hold regardless of the [CanvasItem.z_index](class_canvasitem.md) of the nodes within each layer.

**CanvasLayer**s can be hidden and they can also optionally follow the viewport. This makes them useful for HUDs like health bar overlays (on layers `1` and higher) or backgrounds (on layers `-1` and lower).

**Note:** Embedded [Window](class_window.md)s are placed on layer `1024`. [CanvasItem](class_canvasitem.md)s on layers `1025` and higher appear in front of embedded windows.

**Note:** Each **CanvasLayer** is drawn on one specific [Viewport](class_viewport.md) and cannot be shared between multiple [Viewport](class_viewport.md)s, see [custom_viewport](class_canvaslayer.md). When using multiple [Viewport](class_viewport.md)s, for example in a split-screen game, you need to create an individual **CanvasLayer** for each [Viewport](class_viewport.md) you want it to be drawn on.

## Tutorials

- [Viewport and canvas transforms](../tutorials/2d/2d_transforms.md)

- [Canvas layers](../tutorials/2d/canvas_layers.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [Node](class_node.md) | [custom_viewport](class_canvaslayer.md) |  |
| --- | --- | --- |
| [bool](class_bool.md) | [follow_viewport_enabled](class_canvaslayer.md) | `false` |
| [float](class_float.md) | [follow_viewport_scale](class_canvaslayer.md) | `1.0` |
| [int](class_int.md) | [layer](class_canvaslayer.md) | `1` |
| [Vector2](class_vector2.md) | [offset](class_canvaslayer.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [rotation](class_canvaslayer.md) | `0.0` |
| [Vector2](class_vector2.md) | [scale](class_canvaslayer.md) | `Vector2(1, 1)` |
| [Transform2D](class_transform2d.md) | [transform](class_canvaslayer.md) | `Transform2D(1, 0, 0, 1, 0, 0)` |
| [bool](class_bool.md) | [visible](class_canvaslayer.md) | `true` |

## Methods

| [RID](class_rid.md) | [get_canvas](class_canvaslayer.md)() \|const\| |
| --- | --- |
| [Transform2D](class_transform2d.md) | [get_final_transform](class_canvaslayer.md)() \|const\| |
| \|void\| | [hide](class_canvaslayer.md)() |
| \|void\| | [show](class_canvaslayer.md)() |

----

## Signals

**visibility_changed**() [🔗](class_canvaslayer.md)

Emitted when visibility of the layer is changed. See [visible](class_canvaslayer.md).

----

## Property Descriptions

[Node](class_node.md) **custom_viewport** [🔗](class_canvaslayer.md)

- |void| **set_custom_viewport**(value\: [Node](class_node.md))
- [Node](class_node.md) **get_custom_viewport**()

The custom [Viewport](class_viewport.md) node assigned to the **CanvasLayer**. If `null`, uses the default viewport instead.

----

[bool](class_bool.md) **follow_viewport_enabled** = `false` [🔗](class_canvaslayer.md)

- |void| **set_follow_viewport**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_following_viewport**()

If enabled, the **CanvasLayer** maintains its position in world space. If disabled, the **CanvasLayer** stays in a fixed position on the screen.

Together with [follow_viewport_scale](class_canvaslayer.md), this can be used for a pseudo-3D effect.

----

[float](class_float.md) **follow_viewport_scale** = `1.0` [🔗](class_canvaslayer.md)

- |void| **set_follow_viewport_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_follow_viewport_scale**()

Scales the layer when using [follow_viewport_enabled](class_canvaslayer.md). Layers moving into the foreground should have increasing scales, while layers moving into the background should have decreasing scales.

----

[int](class_int.md) **layer** = `1` [🔗](class_canvaslayer.md)

- |void| **set_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_layer**()

Layer index for draw order. Lower values are drawn behind higher values.

**Note:** If multiple CanvasLayers have the same layer index, [CanvasItem](class_canvasitem.md) children of one CanvasLayer are drawn behind the [CanvasItem](class_canvasitem.md) children of the other CanvasLayer. Which CanvasLayer is drawn in front is non-deterministic.

**Note:** The layer index should be between [RenderingServer.CANVAS_LAYER_MIN](class_renderingserver.md) and [RenderingServer.CANVAS_LAYER_MAX](class_renderingserver.md) (inclusive). Any other value will wrap around.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_canvaslayer.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The layer's base offset.

----

[float](class_float.md) **rotation** = `0.0` [🔗](class_canvaslayer.md)

- |void| **set_rotation**(value\: [float](class_float.md))
- [float](class_float.md) **get_rotation**()

The layer's rotation in radians.

----

[Vector2](class_vector2.md) **scale** = `Vector2(1, 1)` [🔗](class_canvaslayer.md)

- |void| **set_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scale**()

The layer's scale.

----

[Transform2D](class_transform2d.md) **transform** = `Transform2D(1, 0, 0, 1, 0, 0)` [🔗](class_canvaslayer.md)

- |void| **set_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_transform**()

The layer's transform.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_canvaslayer.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `false`, any [CanvasItem](class_canvasitem.md) under this **CanvasLayer** will be hidden.

Unlike [CanvasItem.visible](class_canvasitem.md), visibility of a **CanvasLayer** isn't propagated to underlying layers.

----

## Method Descriptions

[RID](class_rid.md) **get_canvas**() |const| [🔗](class_canvaslayer.md)

Returns the RID of the canvas used by this layer.

----

[Transform2D](class_transform2d.md) **get_final_transform**() |const| [🔗](class_canvaslayer.md)

Returns the transform from the **CanvasLayer**'s coordinate system to the [Viewport](class_viewport.md)'s coordinate system.

----

|void| **hide**() [🔗](class_canvaslayer.md)

Hides any [CanvasItem](class_canvasitem.md) under this **CanvasLayer**. This is equivalent to setting [visible](class_canvaslayer.md) to `false`.

----

|void| **show**() [🔗](class_canvaslayer.md)

Shows any [CanvasItem](class_canvasitem.md) under this **CanvasLayer**. This is equivalent to setting [visible](class_canvaslayer.md) to `true`.
