---
title: "LabelSettings"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_labelsettings.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_labelsettings.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_labelsettings.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fde478fbfeb775eb03691689feae3b3071d75d9a516c730d963bd34e5eb9e3fa
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LabelSettings

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides common settings to customize the text in a [Label](class_label.md).

## Description

**LabelSettings** is a resource that provides common settings to customize the text in a [Label](class_label.md). It will take priority over the properties defined in [Control.theme](class_control.md). The resource can be shared between multiple labels and changed on the fly, making it a convenient and flexible way to set up text style.

## Properties

| [Font](class_font.md) | [font](class_labelsettings.md) |  |
| --- | --- | --- |
| [Color](class_color.md) | [font_color](class_labelsettings.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [font_size](class_labelsettings.md) | `16` |
| [float](class_float.md) | [line_spacing](class_labelsettings.md) | `3.0` |
| [Color](class_color.md) | [outline_color](class_labelsettings.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [outline_size](class_labelsettings.md) | `0` |
| [float](class_float.md) | [paragraph_spacing](class_labelsettings.md) | `0.0` |
| [Color](class_color.md) | [shadow_color](class_labelsettings.md) | `Color(0, 0, 0, 0)` |
| [Vector2](class_vector2.md) | [shadow_offset](class_labelsettings.md) | `Vector2(1, 1)` |
| [int](class_int.md) | [shadow_size](class_labelsettings.md) | `1` |
| [int](class_int.md) | [stacked_outline_count](class_labelsettings.md) | `0` |
| [Color](class_color.md) | [stacked_outline_{index}/color](class_labelsettings.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [stacked_outline_{index}/size](class_labelsettings.md) | `0` |
| [int](class_int.md) | [stacked_shadow_count](class_labelsettings.md) | `0` |
| [Color](class_color.md) | [stacked_shadow_{index}/color](class_labelsettings.md) | `Color(0, 0, 0, 1)` |
| [Vector2](class_vector2.md) | [stacked_shadow_{index}/offset](class_labelsettings.md) | `Vector2(1, 1)` |
| [int](class_int.md) | [stacked_shadow_{index}/outline_size](class_labelsettings.md) | `0` |

## Methods

| \|void\| | [add_stacked_outline](class_labelsettings.md)(index\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [add_stacked_shadow](class_labelsettings.md)(index\: [int](class_int.md) = -1) |
| [Color](class_color.md) | [get_stacked_outline_color](class_labelsettings.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_stacked_outline_size](class_labelsettings.md)(index\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_stacked_shadow_color](class_labelsettings.md)(index\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_stacked_shadow_offset](class_labelsettings.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_stacked_shadow_outline_size](class_labelsettings.md)(index\: [int](class_int.md)) \|const\| |
| \|void\| | [move_stacked_outline](class_labelsettings.md)(from_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [move_stacked_shadow](class_labelsettings.md)(from_index\: [int](class_int.md), to_position\: [int](class_int.md)) |
| \|void\| | [remove_stacked_outline](class_labelsettings.md)(index\: [int](class_int.md)) |
| \|void\| | [remove_stacked_shadow](class_labelsettings.md)(index\: [int](class_int.md)) |
| \|void\| | [set_stacked_outline_color](class_labelsettings.md)(index\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_stacked_outline_size](class_labelsettings.md)(index\: [int](class_int.md), size\: [int](class_int.md)) |
| \|void\| | [set_stacked_shadow_color](class_labelsettings.md)(index\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_stacked_shadow_offset](class_labelsettings.md)(index\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) |
| \|void\| | [set_stacked_shadow_outline_size](class_labelsettings.md)(index\: [int](class_int.md), size\: [int](class_int.md)) |

----

## Property Descriptions

[Font](class_font.md) **font** [🔗](class_labelsettings.md)

- |void| **set_font**(value\: [Font](class_font.md))
- [Font](class_font.md) **get_font**()

[Font](class_font.md) used for the text.

----

[Color](class_color.md) **font_color** = `Color(1, 1, 1, 1)` [🔗](class_labelsettings.md)

- |void| **set_font_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_font_color**()

Color of the text.

----

[int](class_int.md) **font_size** = `16` [🔗](class_labelsettings.md)

- |void| **set_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_size**()

Size of the text.

----

[float](class_float.md) **line_spacing** = `3.0` [🔗](class_labelsettings.md)

- |void| **set_line_spacing**(value\: [float](class_float.md))
- [float](class_float.md) **get_line_spacing**()

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[Color](class_color.md) **outline_color** = `Color(1, 1, 1, 1)` [🔗](class_labelsettings.md)

- |void| **set_outline_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_outline_color**()

The color of the outline.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_labelsettings.md)

- |void| **set_outline_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_outline_size**()

Text outline size.

----

[float](class_float.md) **paragraph_spacing** = `0.0` [🔗](class_labelsettings.md)

- |void| **set_paragraph_spacing**(value\: [float](class_float.md))
- [float](class_float.md) **get_paragraph_spacing**()

Vertical space between paragraphs. Added on top of [line_spacing](class_labelsettings.md).

----

[Color](class_color.md) **shadow_color** = `Color(0, 0, 0, 0)` [🔗](class_labelsettings.md)

- |void| **set_shadow_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_shadow_color**()

Color of the shadow effect. If alpha is `0`, no shadow will be drawn.

----

[Vector2](class_vector2.md) **shadow_offset** = `Vector2(1, 1)` [🔗](class_labelsettings.md)

- |void| **set_shadow_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_shadow_offset**()

Offset of the shadow effect, in pixels.

----

[int](class_int.md) **shadow_size** = `1` [🔗](class_labelsettings.md)

- |void| **set_shadow_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_shadow_size**()

Size of the shadow effect.

----

[int](class_int.md) **stacked_outline_count** = `0` [🔗](class_labelsettings.md)

- |void| **set_stacked_outline_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_stacked_outline_count**()

The number of stacked outlines.

----

[Color](class_color.md) **stacked_outline_{index}/color** = `Color(0, 0, 0, 1)` [🔗](class_labelsettings.md)

The color of the outline at `index`.

**Note:** `index` is a value in the `0 .. stacked_outline_count - 1` range.

----

[int](class_int.md) **stacked_outline_{index}/size** = `0` [🔗](class_labelsettings.md)

The size of the outline at `index`.

**Note:** `index` is a value in the `0 .. stacked_outline_count - 1` range.

----

[int](class_int.md) **stacked_shadow_count** = `0` [🔗](class_labelsettings.md)

- |void| **set_stacked_shadow_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_stacked_shadow_count**()

The number of stacked shadows.

----

[Color](class_color.md) **stacked_shadow_{index}/color** = `Color(0, 0, 0, 1)` [🔗](class_labelsettings.md)

The color of the shadow at `index`.

**Note:** `index` is a value in the `0 .. stacked_shadow_count - 1` range.

----

[Vector2](class_vector2.md) **stacked_shadow_{index}/offset** = `Vector2(1, 1)` [🔗](class_labelsettings.md)

The offset of the shadow at `index`.

**Note:** `index` is a value in the `0 .. stacked_shadow_count - 1` range.

----

[int](class_int.md) **stacked_shadow_{index}/outline_size** = `0` [🔗](class_labelsettings.md)

The size of the shadow outline at `index`.

**Note:** `index` is a value in the `0 .. stacked_shadow_count - 1` range.

----

## Method Descriptions

|void| **add_stacked_outline**(index\: [int](class_int.md) = -1) [🔗](class_labelsettings.md)

Adds a new stacked outline to the label at the given `index`. If `index` is `-1`, the new stacked outline will be added at the end of the list.

----

|void| **add_stacked_shadow**(index\: [int](class_int.md) = -1) [🔗](class_labelsettings.md)

Adds a new stacked shadow to the label at the given `index`. If `index` is `-1`, the new stacked shadow will be added at the end of the list.

----

[Color](class_color.md) **get_stacked_outline_color**(index\: [int](class_int.md)) |const| [🔗](class_labelsettings.md)

Returns the color of the stacked outline at `index`.

----

[int](class_int.md) **get_stacked_outline_size**(index\: [int](class_int.md)) |const| [🔗](class_labelsettings.md)

Returns the size of the stacked outline at `index`.

----

[Color](class_color.md) **get_stacked_shadow_color**(index\: [int](class_int.md)) |const| [🔗](class_labelsettings.md)

Returns the color of the stacked shadow at `index`.

----

[Vector2](class_vector2.md) **get_stacked_shadow_offset**(index\: [int](class_int.md)) |const| [🔗](class_labelsettings.md)

Returns the offset of the stacked shadow at `index`.

----

[int](class_int.md) **get_stacked_shadow_outline_size**(index\: [int](class_int.md)) |const| [🔗](class_labelsettings.md)

Returns the outline size of the stacked shadow at `index`.

----

|void| **move_stacked_outline**(from_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_labelsettings.md)

Moves the stacked outline at index `from_index` to the given position `to_position` in the array.

----

|void| **move_stacked_shadow**(from_index\: [int](class_int.md), to_position\: [int](class_int.md)) [🔗](class_labelsettings.md)

Moves the stacked shadow at index `from_index` to the given position `to_position` in the array.

----

|void| **remove_stacked_outline**(index\: [int](class_int.md)) [🔗](class_labelsettings.md)

Removes the stacked outline at index `index`.

----

|void| **remove_stacked_shadow**(index\: [int](class_int.md)) [🔗](class_labelsettings.md)

Removes the stacked shadow at index `index`.

----

|void| **set_stacked_outline_color**(index\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_labelsettings.md)

Sets the color of the stacked outline identified by the given `index` to `color`.

----

|void| **set_stacked_outline_size**(index\: [int](class_int.md), size\: [int](class_int.md)) [🔗](class_labelsettings.md)

Sets the size of the stacked outline identified by the given `index` to `size`.

----

|void| **set_stacked_shadow_color**(index\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_labelsettings.md)

Sets the color of the stacked shadow identified by the given `index` to `color`.

----

|void| **set_stacked_shadow_offset**(index\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) [🔗](class_labelsettings.md)

Sets the offset of the stacked shadow identified by the given `index` to `offset`.

----

|void| **set_stacked_shadow_outline_size**(index\: [int](class_int.md), size\: [int](class_int.md)) [🔗](class_labelsettings.md)

Sets the outline size of the stacked shadow identified by the given `index` to `size`.
