---
title: "StyleBoxTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_styleboxtexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_styleboxtexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_styleboxtexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5ae078842d9664ecfe4038779e4f0800b0d2046ce97d69db2ad088e336033ed2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StyleBoxTexture

**Inherits:** [StyleBox](class_stylebox.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A texture-based nine-patch [StyleBox](class_stylebox.md).

## Description

A texture-based nine-patch [StyleBox](class_stylebox.md), in a way similar to [NinePatchRect](class_ninepatchrect.md). This stylebox performs a 3×3 scaling of a texture, where only the center cell is fully stretched. This makes it possible to design bordered styles regardless of the stylebox's size.

## Properties

| [AxisStretchMode](class_styleboxtexture.md) | [axis_stretch_horizontal](class_styleboxtexture.md) | `0` |
| --- | --- | --- |
| [AxisStretchMode](class_styleboxtexture.md) | [axis_stretch_vertical](class_styleboxtexture.md) | `0` |
| [bool](class_bool.md) | [draw_center](class_styleboxtexture.md) | `true` |
| [float](class_float.md) | [expand_margin_bottom](class_styleboxtexture.md) | `0.0` |
| [float](class_float.md) | [expand_margin_left](class_styleboxtexture.md) | `0.0` |
| [float](class_float.md) | [expand_margin_right](class_styleboxtexture.md) | `0.0` |
| [float](class_float.md) | [expand_margin_top](class_styleboxtexture.md) | `0.0` |
| [Color](class_color.md) | [modulate_color](class_styleboxtexture.md) | `Color(1, 1, 1, 1)` |
| [Rect2](class_rect2.md) | [region_rect](class_styleboxtexture.md) | `Rect2(0, 0, 0, 0)` |
| [Texture2D](class_texture2d.md) | [texture](class_styleboxtexture.md) |  |
| [float](class_float.md) | [texture_margin_bottom](class_styleboxtexture.md) | `0.0` |
| [float](class_float.md) | [texture_margin_left](class_styleboxtexture.md) | `0.0` |
| [float](class_float.md) | [texture_margin_right](class_styleboxtexture.md) | `0.0` |
| [float](class_float.md) | [texture_margin_top](class_styleboxtexture.md) | `0.0` |

## Methods

| [float](class_float.md) | [get_expand_margin](class_styleboxtexture.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| --- | --- |
| [float](class_float.md) | [get_texture_margin](class_styleboxtexture.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| \|void\| | [set_expand_margin](class_styleboxtexture.md)(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md)) |
| \|void\| | [set_expand_margin_all](class_styleboxtexture.md)(size\: [float](class_float.md)) |
| \|void\| | [set_texture_margin](class_styleboxtexture.md)(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md)) |
| \|void\| | [set_texture_margin_all](class_styleboxtexture.md)(size\: [float](class_float.md)) |

----

## Enumerations

enum **AxisStretchMode**: [🔗](class_styleboxtexture.md)

[AxisStretchMode](class_styleboxtexture.md) **AXIS_STRETCH_MODE_STRETCH** = `0`

Stretch the stylebox's texture. This results in visible distortion unless the texture size matches the stylebox's size perfectly.

[AxisStretchMode](class_styleboxtexture.md) **AXIS_STRETCH_MODE_TILE** = `1`

Repeats the stylebox's texture to match the stylebox's size according to the nine-patch system.

[AxisStretchMode](class_styleboxtexture.md) **AXIS_STRETCH_MODE_TILE_FIT** = `2`

Repeats the stylebox's texture to match the stylebox's size according to the nine-patch system. Unlike [AXIS_STRETCH_MODE_TILE](class_styleboxtexture.md), the texture may be slightly stretched to make the nine-patch texture tile seamlessly.

----

## Property Descriptions

[AxisStretchMode](class_styleboxtexture.md) **axis_stretch_horizontal** = `0` [🔗](class_styleboxtexture.md)

- |void| **set_h_axis_stretch_mode**(value\: [AxisStretchMode](class_styleboxtexture.md))
- [AxisStretchMode](class_styleboxtexture.md) **get_h_axis_stretch_mode**()

Controls how the stylebox's texture will be stretched or tiled horizontally.

----

[AxisStretchMode](class_styleboxtexture.md) **axis_stretch_vertical** = `0` [🔗](class_styleboxtexture.md)

- |void| **set_v_axis_stretch_mode**(value\: [AxisStretchMode](class_styleboxtexture.md))
- [AxisStretchMode](class_styleboxtexture.md) **get_v_axis_stretch_mode**()

Controls how the stylebox's texture will be stretched or tiled vertically.

----

[bool](class_bool.md) **draw_center** = `true` [🔗](class_styleboxtexture.md)

- |void| **set_draw_center**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_center_enabled**()

If `true`, the nine-patch texture's center tile will be drawn.

----

[float](class_float.md) **expand_margin_bottom** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the bottom margin of this style box when drawing, causing it to be drawn larger than requested.

----

[float](class_float.md) **expand_margin_left** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the left margin of this style box when drawing, causing it to be drawn larger than requested.

----

[float](class_float.md) **expand_margin_right** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the right margin of this style box when drawing, causing it to be drawn larger than requested.

----

[float](class_float.md) **expand_margin_top** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the top margin of this style box when drawing, causing it to be drawn larger than requested.

----

[Color](class_color.md) **modulate_color** = `Color(1, 1, 1, 1)` [🔗](class_styleboxtexture.md)

- |void| **set_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_modulate**()

Modulates the color of the texture when this style box is drawn.

----

[Rect2](class_rect2.md) **region_rect** = `Rect2(0, 0, 0, 0)` [🔗](class_styleboxtexture.md)

- |void| **set_region_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_region_rect**()

The region to use from the [texture](class_styleboxtexture.md).

This is equivalent to first wrapping the [texture](class_styleboxtexture.md) in an [AtlasTexture](class_atlastexture.md) with the same region.

If empty (`Rect2(0, 0, 0, 0)`), the whole [texture](class_styleboxtexture.md) is used.

----

[Texture2D](class_texture2d.md) **texture** [🔗](class_styleboxtexture.md)

- |void| **set_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_texture**()

The texture to use when drawing this style box.

----

[float](class_float.md) **texture_margin_bottom** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_texture_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_texture_margin**(margin\: [Side](class_@globalscope.md)) |const|

Increases the bottom margin of the 3×3 texture box.

A higher value means more of the source texture is considered to be part of the bottom border of the 3×3 box.

This is also the value used as fallback for [StyleBox.content_margin_bottom](class_stylebox.md) if it is negative.

----

[float](class_float.md) **texture_margin_left** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_texture_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_texture_margin**(margin\: [Side](class_@globalscope.md)) |const|

Increases the left margin of the 3×3 texture box.

A higher value means more of the source texture is considered to be part of the left border of the 3×3 box.

This is also the value used as fallback for [StyleBox.content_margin_left](class_stylebox.md) if it is negative.

----

[float](class_float.md) **texture_margin_right** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_texture_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_texture_margin**(margin\: [Side](class_@globalscope.md)) |const|

Increases the right margin of the 3×3 texture box.

A higher value means more of the source texture is considered to be part of the right border of the 3×3 box.

This is also the value used as fallback for [StyleBox.content_margin_right](class_stylebox.md) if it is negative.

----

[float](class_float.md) **texture_margin_top** = `0.0` [🔗](class_styleboxtexture.md)

- |void| **set_texture_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_texture_margin**(margin\: [Side](class_@globalscope.md)) |const|

Increases the top margin of the 3×3 texture box.

A higher value means more of the source texture is considered to be part of the top border of the 3×3 box.

This is also the value used as fallback for [StyleBox.content_margin_top](class_stylebox.md) if it is negative.

----

## Method Descriptions

[float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_styleboxtexture.md)

Returns the expand margin size of the specified [Side](class_@globalscope.md).

----

[float](class_float.md) **get_texture_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_styleboxtexture.md)

Returns the margin size of the specified [Side](class_@globalscope.md).

----

|void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md)) [🔗](class_styleboxtexture.md)

Sets the expand margin to `size` pixels for the specified [Side](class_@globalscope.md).

----

|void| **set_expand_margin_all**(size\: [float](class_float.md)) [🔗](class_styleboxtexture.md)

Sets the expand margin to `size` pixels for all sides.

----

|void| **set_texture_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md)) [🔗](class_styleboxtexture.md)

Sets the margin to `size` pixels for the specified [Side](class_@globalscope.md).

----

|void| **set_texture_margin_all**(size\: [float](class_float.md)) [🔗](class_styleboxtexture.md)

Sets the margin to `size` pixels for all sides.
