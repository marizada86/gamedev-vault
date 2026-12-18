---
title: "NinePatchRect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_ninepatchrect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_ninepatchrect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_ninepatchrect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e08d0fb02f84a9942b2e1dcfe0fc8f424e9dc89603856cc57bc48d4d67ce284
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NinePatchRect

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control that displays a texture by keeping its corners intact, but tiling its edges and center.

## Description

Also known as 9-slice panels, **NinePatchRect** produces clean panels of any size based on a small texture. To do so, it splits the texture in a 3×3 grid. When you scale the node, it tiles the texture's edges horizontally or vertically, tiles the center on both axes, and leaves the corners unchanged.

## Properties

| [AxisStretchMode](class_ninepatchrect.md) | [axis_stretch_horizontal](class_ninepatchrect.md) | `0` |
| --- | --- | --- |
| [AxisStretchMode](class_ninepatchrect.md) | [axis_stretch_vertical](class_ninepatchrect.md) | `0` |
| [bool](class_bool.md) | [draw_center](class_ninepatchrect.md) | `true` |
| [MouseFilter](class_control.md) | mouse_filter | `2` (overrides [Control](class_control.md)) |
| [int](class_int.md) | [patch_margin_bottom](class_ninepatchrect.md) | `0` |
| [int](class_int.md) | [patch_margin_left](class_ninepatchrect.md) | `0` |
| [int](class_int.md) | [patch_margin_right](class_ninepatchrect.md) | `0` |
| [int](class_int.md) | [patch_margin_top](class_ninepatchrect.md) | `0` |
| [Rect2](class_rect2.md) | [region_rect](class_ninepatchrect.md) | `Rect2(0, 0, 0, 0)` |
| [Texture2D](class_texture2d.md) | [texture](class_ninepatchrect.md) |  |

## Methods

| [int](class_int.md) | [get_patch_margin](class_ninepatchrect.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| --- | --- |
| \|void\| | [set_patch_margin](class_ninepatchrect.md)(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md)) |

----

## Signals

**texture_changed**() [🔗](class_ninepatchrect.md)

Emitted when the node's texture changes.

----

## Enumerations

enum **AxisStretchMode**: [🔗](class_ninepatchrect.md)

[AxisStretchMode](class_ninepatchrect.md) **AXIS_STRETCH_MODE_STRETCH** = `0`

Stretches the center texture across the NinePatchRect. This may cause the texture to be distorted.

[AxisStretchMode](class_ninepatchrect.md) **AXIS_STRETCH_MODE_TILE** = `1`

Repeats the center texture across the NinePatchRect. This won't cause any visible distortion. The texture must be seamless for this to work without displaying artifacts between edges.

[AxisStretchMode](class_ninepatchrect.md) **AXIS_STRETCH_MODE_TILE_FIT** = `2`

Repeats the center texture across the NinePatchRect, but will also stretch the texture to make sure each tile is visible in full. This may cause the texture to be distorted, but less than [AXIS_STRETCH_MODE_STRETCH](class_ninepatchrect.md). The texture must be seamless for this to work without displaying artifacts between edges.

----

## Property Descriptions

[AxisStretchMode](class_ninepatchrect.md) **axis_stretch_horizontal** = `0` [🔗](class_ninepatchrect.md)

- |void| **set_h_axis_stretch_mode**(value\: [AxisStretchMode](class_ninepatchrect.md))
- [AxisStretchMode](class_ninepatchrect.md) **get_h_axis_stretch_mode**()

The stretch mode to use for horizontal stretching/tiling.

----

[AxisStretchMode](class_ninepatchrect.md) **axis_stretch_vertical** = `0` [🔗](class_ninepatchrect.md)

- |void| **set_v_axis_stretch_mode**(value\: [AxisStretchMode](class_ninepatchrect.md))
- [AxisStretchMode](class_ninepatchrect.md) **get_v_axis_stretch_mode**()

The stretch mode to use for vertical stretching/tiling.

----

[bool](class_bool.md) **draw_center** = `true` [🔗](class_ninepatchrect.md)

- |void| **set_draw_center**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_center_enabled**()

If `true`, draw the panel's center. Else, only draw the 9-slice's borders.

----

[int](class_int.md) **patch_margin_bottom** = `0` [🔗](class_ninepatchrect.md)

- |void| **set_patch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_patch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The height of the 9-slice's bottom row. A margin of 16 means the 9-slice's bottom corners and side will have a height of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.

----

[int](class_int.md) **patch_margin_left** = `0` [🔗](class_ninepatchrect.md)

- |void| **set_patch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_patch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The width of the 9-slice's left column. A margin of 16 means the 9-slice's left corners and side will have a width of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.

----

[int](class_int.md) **patch_margin_right** = `0` [🔗](class_ninepatchrect.md)

- |void| **set_patch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_patch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The width of the 9-slice's right column. A margin of 16 means the 9-slice's right corners and side will have a width of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.

----

[int](class_int.md) **patch_margin_top** = `0` [🔗](class_ninepatchrect.md)

- |void| **set_patch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_patch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The height of the 9-slice's top row. A margin of 16 means the 9-slice's top corners and side will have a height of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders.

----

[Rect2](class_rect2.md) **region_rect** = `Rect2(0, 0, 0, 0)` [🔗](class_ninepatchrect.md)

- |void| **set_region_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_region_rect**()

Rectangular region of the texture to sample from. If you're working with an atlas, use this property to define the area the 9-slice should use. All other properties are relative to this one. If the rect is empty, NinePatchRect will use the whole texture.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_ninepatchrect.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The node's texture resource.

----

## Method Descriptions

[int](class_int.md) **get_patch_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_ninepatchrect.md)

Returns the size of the margin on the specified [Side](class_@globalscope.md).

----

|void| **set_patch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md)) [🔗](class_ninepatchrect.md)

Sets the size of the margin on the specified [Side](class_@globalscope.md) to `value` pixels.
