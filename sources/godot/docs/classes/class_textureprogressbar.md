---
title: "TextureProgressBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textureprogressbar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textureprogressbar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textureprogressbar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 580ceb1c7eae60b6561af132eb13c5d22527af411cc158551e00ea00a6911825
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureProgressBar

**Inherits:** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Texture-based progress bar. Useful for loading screens and life or stamina bars.

## Description

TextureProgressBar works like [ProgressBar](class_progressbar.md), but uses up to 3 textures instead of Godot's [Theme](class_theme.md) resource. It can be used to create horizontal, vertical and radial progress bars.

## Properties

| [int](class_int.md) | [fill_mode](class_textureprogressbar.md) | `0` |
| --- | --- | --- |
| [MouseFilter](class_control.md) | mouse_filter | `1` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [nine_patch_stretch](class_textureprogressbar.md) | `false` |
| [Vector2](class_vector2.md) | [radial_center_offset](class_textureprogressbar.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [radial_fill_degrees](class_textureprogressbar.md) | `360.0` |
| [float](class_float.md) | [radial_initial_angle](class_textureprogressbar.md) | `0.0` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `1` (overrides [Control](class_control.md)) |
| [float](class_float.md) | step | `1.0` (overrides [Range](class_range.md)) |
| [int](class_int.md) | [stretch_margin_bottom](class_textureprogressbar.md) | `0` |
| [int](class_int.md) | [stretch_margin_left](class_textureprogressbar.md) | `0` |
| [int](class_int.md) | [stretch_margin_right](class_textureprogressbar.md) | `0` |
| [int](class_int.md) | [stretch_margin_top](class_textureprogressbar.md) | `0` |
| [Texture2D](class_texture2d.md) | [texture_over](class_textureprogressbar.md) |  |
| [Texture2D](class_texture2d.md) | [texture_progress](class_textureprogressbar.md) |  |
| [Vector2](class_vector2.md) | [texture_progress_offset](class_textureprogressbar.md) | `Vector2(0, 0)` |
| [Texture2D](class_texture2d.md) | [texture_under](class_textureprogressbar.md) |  |
| [Color](class_color.md) | [tint_over](class_textureprogressbar.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [tint_progress](class_textureprogressbar.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [tint_under](class_textureprogressbar.md) | `Color(1, 1, 1, 1)` |

## Methods

| [int](class_int.md) | [get_stretch_margin](class_textureprogressbar.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| --- | --- |
| \|void\| | [set_stretch_margin](class_textureprogressbar.md)(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md)) |

----

## Enumerations

enum **FillMode**: [🔗](class_textureprogressbar.md)

[FillMode](class_textureprogressbar.md) **FILL_LEFT_TO_RIGHT** = `0`

The [texture_progress](class_textureprogressbar.md) fills from left to right.

[FillMode](class_textureprogressbar.md) **FILL_RIGHT_TO_LEFT** = `1`

The [texture_progress](class_textureprogressbar.md) fills from right to left.

[FillMode](class_textureprogressbar.md) **FILL_TOP_TO_BOTTOM** = `2`

The [texture_progress](class_textureprogressbar.md) fills from top to bottom.

[FillMode](class_textureprogressbar.md) **FILL_BOTTOM_TO_TOP** = `3`

The [texture_progress](class_textureprogressbar.md) fills from bottom to top.

[FillMode](class_textureprogressbar.md) **FILL_CLOCKWISE** = `4`

Turns the node into a radial bar. The [texture_progress](class_textureprogressbar.md) fills clockwise. See [radial_center_offset](class_textureprogressbar.md), [radial_initial_angle](class_textureprogressbar.md) and [radial_fill_degrees](class_textureprogressbar.md) to control the way the bar fills up.

[FillMode](class_textureprogressbar.md) **FILL_COUNTER_CLOCKWISE** = `5`

Turns the node into a radial bar. The [texture_progress](class_textureprogressbar.md) fills counterclockwise. See [radial_center_offset](class_textureprogressbar.md), [radial_initial_angle](class_textureprogressbar.md) and [radial_fill_degrees](class_textureprogressbar.md) to control the way the bar fills up.

[FillMode](class_textureprogressbar.md) **FILL_BILINEAR_LEFT_AND_RIGHT** = `6`

The [texture_progress](class_textureprogressbar.md) fills from the center, expanding both towards the left and the right.

[FillMode](class_textureprogressbar.md) **FILL_BILINEAR_TOP_AND_BOTTOM** = `7`

The [texture_progress](class_textureprogressbar.md) fills from the center, expanding both towards the top and the bottom.

[FillMode](class_textureprogressbar.md) **FILL_CLOCKWISE_AND_COUNTER_CLOCKWISE** = `8`

Turns the node into a radial bar. The [texture_progress](class_textureprogressbar.md) fills radially from the center, expanding both clockwise and counterclockwise. See [radial_center_offset](class_textureprogressbar.md), [radial_initial_angle](class_textureprogressbar.md) and [radial_fill_degrees](class_textureprogressbar.md) to control the way the bar fills up.

----

## Property Descriptions

[int](class_int.md) **fill_mode** = `0` [🔗](class_textureprogressbar.md)

- |void| **set_fill_mode**(value\: [int](class_int.md))
- [int](class_int.md) **get_fill_mode**()

The fill direction. See [FillMode](class_textureprogressbar.md) for possible values.

----

[bool](class_bool.md) **nine_patch_stretch** = `false` [🔗](class_textureprogressbar.md)

- |void| **set_nine_patch_stretch**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_nine_patch_stretch**()

If `true`, Godot treats the bar's textures like in [NinePatchRect](class_ninepatchrect.md). Use the `stretch_margin_*` properties like [stretch_margin_bottom](class_textureprogressbar.md) to set up the nine patch's 3×3 grid. When using a radial [fill_mode](class_textureprogressbar.md), this setting will only enable stretching for [texture_progress](class_textureprogressbar.md), while [texture_under](class_textureprogressbar.md) and [texture_over](class_textureprogressbar.md) will be treated like in [NinePatchRect](class_ninepatchrect.md).

----

[Vector2](class_vector2.md) **radial_center_offset** = `Vector2(0, 0)` [🔗](class_textureprogressbar.md)

- |void| **set_radial_center_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_radial_center_offset**()

Offsets [texture_progress](class_textureprogressbar.md) if [fill_mode](class_textureprogressbar.md) is [FILL_CLOCKWISE](class_textureprogressbar.md), [FILL_COUNTER_CLOCKWISE](class_textureprogressbar.md), or [FILL_CLOCKWISE_AND_COUNTER_CLOCKWISE](class_textureprogressbar.md).

**Note:** The effective radial center always stays within the [texture_progress](class_textureprogressbar.md) bounds. If you need to move it outside the texture's bounds, modify the [texture_progress](class_textureprogressbar.md) to contain additional empty space where needed.

----

[float](class_float.md) **radial_fill_degrees** = `360.0` [🔗](class_textureprogressbar.md)

- |void| **set_fill_degrees**(value\: [float](class_float.md))
- [float](class_float.md) **get_fill_degrees**()

Upper limit for the fill of [texture_progress](class_textureprogressbar.md) if [fill_mode](class_textureprogressbar.md) is [FILL_CLOCKWISE](class_textureprogressbar.md), [FILL_COUNTER_CLOCKWISE](class_textureprogressbar.md), or [FILL_CLOCKWISE_AND_COUNTER_CLOCKWISE](class_textureprogressbar.md). When the node's `value` is equal to its `max_value`, the texture fills up to this angle.

See [Range.value](class_range.md), [Range.max_value](class_range.md).

----

[float](class_float.md) **radial_initial_angle** = `0.0` [🔗](class_textureprogressbar.md)

- |void| **set_radial_initial_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_radial_initial_angle**()

Starting angle for the fill of [texture_progress](class_textureprogressbar.md) if [fill_mode](class_textureprogressbar.md) is [FILL_CLOCKWISE](class_textureprogressbar.md), [FILL_COUNTER_CLOCKWISE](class_textureprogressbar.md), or [FILL_CLOCKWISE_AND_COUNTER_CLOCKWISE](class_textureprogressbar.md). When the node's `value` is equal to its `min_value`, the texture doesn't show up at all. When the `value` increases, the texture fills and tends towards [radial_fill_degrees](class_textureprogressbar.md).

**Note:** [radial_initial_angle](class_textureprogressbar.md) is wrapped between `0` and `360` degrees (inclusive).

----

[int](class_int.md) **stretch_margin_bottom** = `0` [🔗](class_textureprogressbar.md)

- |void| **set_stretch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_stretch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The height of the 9-patch's bottom row. A margin of 16 means the 9-slice's bottom corners and side will have a height of 16 pixels. You can set all 4 margin values individually to create panels with non-uniform borders. Only effective if [nine_patch_stretch](class_textureprogressbar.md) is `true`.

----

[int](class_int.md) **stretch_margin_left** = `0` [🔗](class_textureprogressbar.md)

- |void| **set_stretch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_stretch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The width of the 9-patch's left column. Only effective if [nine_patch_stretch](class_textureprogressbar.md) is `true`.

----

[int](class_int.md) **stretch_margin_right** = `0` [🔗](class_textureprogressbar.md)

- |void| **set_stretch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_stretch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The width of the 9-patch's right column. Only effective if [nine_patch_stretch](class_textureprogressbar.md) is `true`.

----

[int](class_int.md) **stretch_margin_top** = `0` [🔗](class_textureprogressbar.md)

- |void| **set_stretch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md))
- [int](class_int.md) **get_stretch_margin**(margin\: [Side](class_@globalscope.md)) |const|

The height of the 9-patch's top row. Only effective if [nine_patch_stretch](class_textureprogressbar.md) is `true`.

----

[Texture2D](class_texture2d.md) **texture_over** [🔗](class_textureprogressbar.md)

- |void| **set_over_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_over_texture**()

[Texture2D](class_texture2d.md) that draws over the progress bar. Use it to add highlights or an upper-frame that hides part of [texture_progress](class_textureprogressbar.md).

----

[Texture2D](class_texture2d.md) **texture_progress** [🔗](class_textureprogressbar.md)

- |void| **set_progress_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_progress_texture**()

[Texture2D](class_texture2d.md) that clips based on the node's `value` and [fill_mode](class_textureprogressbar.md). As `value` increased, the texture fills up. It shows entirely when `value` reaches `max_value`. It doesn't show at all if `value` is equal to `min_value`.

The `value` property comes from [Range](class_range.md). See [Range.value](class_range.md), [Range.min_value](class_range.md), [Range.max_value](class_range.md).

----

[Vector2](class_vector2.md) **texture_progress_offset** = `Vector2(0, 0)` [🔗](class_textureprogressbar.md)

- |void| **set_texture_progress_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_texture_progress_offset**()

The offset of [texture_progress](class_textureprogressbar.md). Useful for [texture_over](class_textureprogressbar.md) and [texture_under](class_textureprogressbar.md) with fancy borders, to avoid transparent margins in your progress texture.

----

[Texture2D](class_texture2d.md) **texture_under** [🔗](class_textureprogressbar.md)

- |void| **set_under_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_under_texture**()

[Texture2D](class_texture2d.md) that draws under the progress bar. The bar's background.

----

[Color](class_color.md) **tint_over** = `Color(1, 1, 1, 1)` [🔗](class_textureprogressbar.md)

- |void| **set_tint_over**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_tint_over**()

Multiplies the color of the bar's [texture_over](class_textureprogressbar.md) texture. The effect is similar to [CanvasItem.modulate](class_canvasitem.md), except it only affects this specific texture instead of the entire node.

----

[Color](class_color.md) **tint_progress** = `Color(1, 1, 1, 1)` [🔗](class_textureprogressbar.md)

- |void| **set_tint_progress**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_tint_progress**()

Multiplies the color of the bar's [texture_progress](class_textureprogressbar.md) texture.

----

[Color](class_color.md) **tint_under** = `Color(1, 1, 1, 1)` [🔗](class_textureprogressbar.md)

- |void| **set_tint_under**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_tint_under**()

Multiplies the color of the bar's [texture_under](class_textureprogressbar.md) texture.

----

## Method Descriptions

[int](class_int.md) **get_stretch_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_textureprogressbar.md)

Returns the stretch margin with the specified index. See [stretch_margin_bottom](class_textureprogressbar.md) and related properties.

----

|void| **set_stretch_margin**(margin\: [Side](class_@globalscope.md), value\: [int](class_int.md)) [🔗](class_textureprogressbar.md)

Sets the stretch margin with the specified index. See [stretch_margin_bottom](class_textureprogressbar.md) and related properties.
