---
title: "StyleBoxFlat"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_styleboxflat.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_styleboxflat.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_styleboxflat.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea0ca40dfa81509cff9104086d7c894fb19b869c34adf429ffa88ce3b0c18c98
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StyleBoxFlat

**Inherits:** [StyleBox](class_stylebox.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A customizable [StyleBox](class_stylebox.md) that doesn't use a texture.

## Description

By configuring various properties of this style box, you can achieve many common looks without the need of a texture. This includes optionally rounded borders, antialiasing, shadows, and skew.

Setting corner radius to high values is allowed. As soon as corners overlap, the stylebox will switch to a relative system:

```text
height = 30
corner_radius_top_left = 50
corner_radius_bottom_left = 100
```

The relative system now would take the 1:2 ratio of the two left corners to calculate the actual corner width. Both corners added will **never** be more than the height. Result:

```text
corner_radius_top_left: 10
corner_radius_bottom_left: 20
```

## Properties

| [bool](class_bool.md) | [anti_aliasing](class_styleboxflat.md) | `true` |
| --- | --- | --- |
| [float](class_float.md) | [anti_aliasing_size](class_styleboxflat.md) | `1.0` |
| [Color](class_color.md) | [bg_color](class_styleboxflat.md) | `Color(0.6, 0.6, 0.6, 1)` |
| [bool](class_bool.md) | [border_blend](class_styleboxflat.md) | `false` |
| [Color](class_color.md) | [border_color](class_styleboxflat.md) | `Color(0.8, 0.8, 0.8, 1)` |
| [int](class_int.md) | [border_width_bottom](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [border_width_left](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [border_width_right](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [border_width_top](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [corner_detail](class_styleboxflat.md) | `8` |
| [int](class_int.md) | [corner_radius_bottom_left](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [corner_radius_bottom_right](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [corner_radius_top_left](class_styleboxflat.md) | `0` |
| [int](class_int.md) | [corner_radius_top_right](class_styleboxflat.md) | `0` |
| [bool](class_bool.md) | [draw_center](class_styleboxflat.md) | `true` |
| [float](class_float.md) | [expand_margin_bottom](class_styleboxflat.md) | `0.0` |
| [float](class_float.md) | [expand_margin_left](class_styleboxflat.md) | `0.0` |
| [float](class_float.md) | [expand_margin_right](class_styleboxflat.md) | `0.0` |
| [float](class_float.md) | [expand_margin_top](class_styleboxflat.md) | `0.0` |
| [Color](class_color.md) | [shadow_color](class_styleboxflat.md) | `Color(0, 0, 0, 0.6)` |
| [Vector2](class_vector2.md) | [shadow_offset](class_styleboxflat.md) | `Vector2(0, 0)` |
| [int](class_int.md) | [shadow_size](class_styleboxflat.md) | `0` |
| [Vector2](class_vector2.md) | [skew](class_styleboxflat.md) | `Vector2(0, 0)` |

## Methods

| [int](class_int.md) | [get_border_width](class_styleboxflat.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_border_width_min](class_styleboxflat.md)() \|const\| |
| [int](class_int.md) | [get_corner_radius](class_styleboxflat.md)(corner\: [Corner](class_@globalscope.md)) \|const\| |
| [float](class_float.md) | [get_expand_margin](class_styleboxflat.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| \|void\| | [set_border_width](class_styleboxflat.md)(margin\: [Side](class_@globalscope.md), width\: [int](class_int.md)) |
| \|void\| | [set_border_width_all](class_styleboxflat.md)(width\: [int](class_int.md)) |
| \|void\| | [set_corner_radius](class_styleboxflat.md)(corner\: [Corner](class_@globalscope.md), radius\: [int](class_int.md)) |
| \|void\| | [set_corner_radius_all](class_styleboxflat.md)(radius\: [int](class_int.md)) |
| \|void\| | [set_expand_margin](class_styleboxflat.md)(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md)) |
| \|void\| | [set_expand_margin_all](class_styleboxflat.md)(size\: [float](class_float.md)) |

----

## Property Descriptions

[bool](class_bool.md) **anti_aliasing** = `true` [🔗](class_styleboxflat.md)

- |void| **set_anti_aliased**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_anti_aliased**()

Antialiasing draws a small ring around the edges, which fades to transparency. As a result, edges look much smoother. This is only noticeable when using rounded corners or [skew](class_styleboxflat.md).

**Note:** When using beveled corners with 45-degree angles ([corner_detail](class_styleboxflat.md) = 1), it is recommended to set [anti_aliasing](class_styleboxflat.md) to `false` to ensure crisp visuals and avoid possible visual glitches.

----

[float](class_float.md) **anti_aliasing_size** = `1.0` [🔗](class_styleboxflat.md)

- |void| **set_aa_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_aa_size**()

This changes the size of the antialiasing effect. `1.0` is recommended for an optimal result at 100% scale, identical to how rounded rectangles are rendered in web browsers and most vector drawing software.

**Note:** Higher values may produce a blur effect but can also create undesired artifacts on small boxes with large-radius corners.

----

[Color](class_color.md) **bg_color** = `Color(0.6, 0.6, 0.6, 1)` [🔗](class_styleboxflat.md)

- |void| **set_bg_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_bg_color**()

The background color of the stylebox.

----

[bool](class_bool.md) **border_blend** = `false` [🔗](class_styleboxflat.md)

- |void| **set_border_blend**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_border_blend**()

If `true`, the border will fade into the background color.

----

[Color](class_color.md) **border_color** = `Color(0.8, 0.8, 0.8, 1)` [🔗](class_styleboxflat.md)

- |void| **set_border_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_border_color**()

Sets the color of the border.

----

[int](class_int.md) **border_width_bottom** = `0` [🔗](class_styleboxflat.md)

- |void| **set_border_width**(margin\: [Side](class_@globalscope.md), width\: [int](class_int.md))
- [int](class_int.md) **get_border_width**(margin\: [Side](class_@globalscope.md)) |const|

Border width for the bottom border.

----

[int](class_int.md) **border_width_left** = `0` [🔗](class_styleboxflat.md)

- |void| **set_border_width**(margin\: [Side](class_@globalscope.md), width\: [int](class_int.md))
- [int](class_int.md) **get_border_width**(margin\: [Side](class_@globalscope.md)) |const|

Border width for the left border.

----

[int](class_int.md) **border_width_right** = `0` [🔗](class_styleboxflat.md)

- |void| **set_border_width**(margin\: [Side](class_@globalscope.md), width\: [int](class_int.md))
- [int](class_int.md) **get_border_width**(margin\: [Side](class_@globalscope.md)) |const|

Border width for the right border.

----

[int](class_int.md) **border_width_top** = `0` [🔗](class_styleboxflat.md)

- |void| **set_border_width**(margin\: [Side](class_@globalscope.md), width\: [int](class_int.md))
- [int](class_int.md) **get_border_width**(margin\: [Side](class_@globalscope.md)) |const|

Border width for the top border.

----

[int](class_int.md) **corner_detail** = `8` [🔗](class_styleboxflat.md)

- |void| **set_corner_detail**(value\: [int](class_int.md))
- [int](class_int.md) **get_corner_detail**()

This sets the number of vertices used for each corner. Higher values result in rounder corners but take more processing power to compute. When choosing a value, you should take the corner radius ([set_corner_radius_all()](class_styleboxflat.md)) into account.

For corner radii less than 10, `4` or `5` should be enough. For corner radii less than 30, values between `8` and `12` should be enough.

A corner detail of `1` will result in chamfered corners instead of rounded corners, which is useful for some artistic effects.

----

[int](class_int.md) **corner_radius_bottom_left** = `0` [🔗](class_styleboxflat.md)

- |void| **set_corner_radius**(corner\: [Corner](class_@globalscope.md), radius\: [int](class_int.md))
- [int](class_int.md) **get_corner_radius**(corner\: [Corner](class_@globalscope.md)) |const|

The bottom-left corner's radius. If `0`, the corner is not rounded.

----

[int](class_int.md) **corner_radius_bottom_right** = `0` [🔗](class_styleboxflat.md)

- |void| **set_corner_radius**(corner\: [Corner](class_@globalscope.md), radius\: [int](class_int.md))
- [int](class_int.md) **get_corner_radius**(corner\: [Corner](class_@globalscope.md)) |const|

The bottom-right corner's radius. If `0`, the corner is not rounded.

----

[int](class_int.md) **corner_radius_top_left** = `0` [🔗](class_styleboxflat.md)

- |void| **set_corner_radius**(corner\: [Corner](class_@globalscope.md), radius\: [int](class_int.md))
- [int](class_int.md) **get_corner_radius**(corner\: [Corner](class_@globalscope.md)) |const|

The top-left corner's radius. If `0`, the corner is not rounded.

----

[int](class_int.md) **corner_radius_top_right** = `0` [🔗](class_styleboxflat.md)

- |void| **set_corner_radius**(corner\: [Corner](class_@globalscope.md), radius\: [int](class_int.md))
- [int](class_int.md) **get_corner_radius**(corner\: [Corner](class_@globalscope.md)) |const|

The top-right corner's radius. If `0`, the corner is not rounded.

----

[bool](class_bool.md) **draw_center** = `true` [🔗](class_styleboxflat.md)

- |void| **set_draw_center**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_center_enabled**()

Toggles drawing of the inner part of the stylebox.

----

[float](class_float.md) **expand_margin_bottom** = `0.0` [🔗](class_styleboxflat.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the stylebox outside of the control rect on the bottom edge. Useful in combination with [border_width_bottom](class_styleboxflat.md) to draw a border outside the control rect.

**Note:** Unlike [StyleBox.content_margin_bottom](class_stylebox.md), [expand_margin_bottom](class_styleboxflat.md) does *not* affect the size of the clickable area for [Control](class_control.md)s. This can negatively impact usability if used wrong, as the user may try to click an area of the StyleBox that cannot actually receive clicks.

----

[float](class_float.md) **expand_margin_left** = `0.0` [🔗](class_styleboxflat.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the stylebox outside of the control rect on the left edge. Useful in combination with [border_width_left](class_styleboxflat.md) to draw a border outside the control rect.

**Note:** Unlike [StyleBox.content_margin_left](class_stylebox.md), [expand_margin_left](class_styleboxflat.md) does *not* affect the size of the clickable area for [Control](class_control.md)s. This can negatively impact usability if used wrong, as the user may try to click an area of the StyleBox that cannot actually receive clicks.

----

[float](class_float.md) **expand_margin_right** = `0.0` [🔗](class_styleboxflat.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the stylebox outside of the control rect on the right edge. Useful in combination with [border_width_right](class_styleboxflat.md) to draw a border outside the control rect.

**Note:** Unlike [StyleBox.content_margin_right](class_stylebox.md), [expand_margin_right](class_styleboxflat.md) does *not* affect the size of the clickable area for [Control](class_control.md)s. This can negatively impact usability if used wrong, as the user may try to click an area of the StyleBox that cannot actually receive clicks.

----

[float](class_float.md) **expand_margin_top** = `0.0` [🔗](class_styleboxflat.md)

- |void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md))
- [float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const|

Expands the stylebox outside of the control rect on the top edge. Useful in combination with [border_width_top](class_styleboxflat.md) to draw a border outside the control rect.

**Note:** Unlike [StyleBox.content_margin_top](class_stylebox.md), [expand_margin_top](class_styleboxflat.md) does *not* affect the size of the clickable area for [Control](class_control.md)s. This can negatively impact usability if used wrong, as the user may try to click an area of the StyleBox that cannot actually receive clicks.

----

[Color](class_color.md) **shadow_color** = `Color(0, 0, 0, 0.6)` [🔗](class_styleboxflat.md)

- |void| **set_shadow_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_shadow_color**()

The color of the shadow. This has no effect if [shadow_size](class_styleboxflat.md) is lower than 1.

----

[Vector2](class_vector2.md) **shadow_offset** = `Vector2(0, 0)` [🔗](class_styleboxflat.md)

- |void| **set_shadow_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_shadow_offset**()

The shadow offset in pixels. Adjusts the position of the shadow relatively to the stylebox.

----

[int](class_int.md) **shadow_size** = `0` [🔗](class_styleboxflat.md)

- |void| **set_shadow_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_shadow_size**()

The shadow size in pixels.

----

[Vector2](class_vector2.md) **skew** = `Vector2(0, 0)` [🔗](class_styleboxflat.md)

- |void| **set_skew**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_skew**()

If set to a non-zero value on either axis, [skew](class_styleboxflat.md) distorts the StyleBox horizontally and/or vertically. This can be used for "futuristic"-style UIs. Positive values skew the StyleBox towards the right (X axis) and upwards (Y axis), while negative values skew the StyleBox towards the left (X axis) and downwards (Y axis).

**Note:** To ensure text does not touch the StyleBox's edges, consider increasing the [StyleBox](class_stylebox.md)'s content margin (see [StyleBox.content_margin_bottom](class_stylebox.md)). It is preferable to increase the content margin instead of the expand margin (see [expand_margin_bottom](class_styleboxflat.md)), as increasing the expand margin does not increase the size of the clickable area for [Control](class_control.md)s.

----

## Method Descriptions

[int](class_int.md) **get_border_width**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_styleboxflat.md)

Returns the specified [Side](class_@globalscope.md)'s border width.

----

[int](class_int.md) **get_border_width_min**() |const| [🔗](class_styleboxflat.md)

Returns the smallest border width out of all four borders.

----

[int](class_int.md) **get_corner_radius**(corner\: [Corner](class_@globalscope.md)) |const| [🔗](class_styleboxflat.md)

Returns the given `corner`'s radius.

----

[float](class_float.md) **get_expand_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_styleboxflat.md)

Returns the size of the specified [Side](class_@globalscope.md)'s expand margin.

----

|void| **set_border_width**(margin\: [Side](class_@globalscope.md), width\: [int](class_int.md)) [🔗](class_styleboxflat.md)

Sets the specified [Side](class_@globalscope.md)'s border width to `width` pixels.

----

|void| **set_border_width_all**(width\: [int](class_int.md)) [🔗](class_styleboxflat.md)

Sets the border width to `width` pixels for all sides.

----

|void| **set_corner_radius**(corner\: [Corner](class_@globalscope.md), radius\: [int](class_int.md)) [🔗](class_styleboxflat.md)

Sets the corner radius to `radius` pixels for the given `corner`.

----

|void| **set_corner_radius_all**(radius\: [int](class_int.md)) [🔗](class_styleboxflat.md)

Sets the corner radius to `radius` pixels for all corners.

----

|void| **set_expand_margin**(margin\: [Side](class_@globalscope.md), size\: [float](class_float.md)) [🔗](class_styleboxflat.md)

Sets the expand margin to `size` pixels for the specified [Side](class_@globalscope.md).

----

|void| **set_expand_margin_all**(size\: [float](class_float.md)) [🔗](class_styleboxflat.md)

Sets the expand margin to `size` pixels for all sides.
