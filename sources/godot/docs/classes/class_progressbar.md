---
title: "ProgressBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_progressbar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_progressbar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_progressbar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 92dfa79716dfe5c1a21da505174d5495a9e484f3dddcd1b572b439b8cf82e7a3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ProgressBar

**Inherits:** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control used for visual representation of a percentage.

## Description

A control used for visual representation of a percentage. Shows the fill percentage in the center. Can also be used to show indeterminate progress. For more fill modes, use [TextureProgressBar](class_textureprogressbar.md) instead.

## Properties

| [bool](class_bool.md) | [editor_preview_indeterminate](class_progressbar.md) |  |
| --- | --- | --- |
| [int](class_int.md) | [fill_mode](class_progressbar.md) | `0` |
| [bool](class_bool.md) | [indeterminate](class_progressbar.md) | `false` |
| [bool](class_bool.md) | [show_percentage](class_progressbar.md) | `true` |

## Theme Properties

| [Color](class_color.md) | [font_color](class_progressbar.md) | `Color(0.95, 0.95, 0.95, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_outline_color](class_progressbar.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [outline_size](class_progressbar.md) | `0` |
| [Font](class_font.md) | [font](class_progressbar.md) |  |
| [int](class_int.md) | [font_size](class_progressbar.md) |  |
| [StyleBox](class_stylebox.md) | [background](class_progressbar.md) |  |
| [StyleBox](class_stylebox.md) | [fill](class_progressbar.md) |  |

----

## Enumerations

enum **FillMode**: [🔗](class_progressbar.md)

[FillMode](class_progressbar.md) **FILL_BEGIN_TO_END** = `0`

The progress bar fills from begin to end horizontally, according to the language direction. If [Control.is_layout_rtl()](class_control.md) returns `false`, it fills from left to right, and if it returns `true`, it fills from right to left.

[FillMode](class_progressbar.md) **FILL_END_TO_BEGIN** = `1`

The progress bar fills from end to begin horizontally, according to the language direction. If [Control.is_layout_rtl()](class_control.md) returns `false`, it fills from right to left, and if it returns `true`, it fills from left to right.

[FillMode](class_progressbar.md) **FILL_TOP_TO_BOTTOM** = `2`

The progress fills from top to bottom.

[FillMode](class_progressbar.md) **FILL_BOTTOM_TO_TOP** = `3`

The progress fills from bottom to top.

----

## Property Descriptions

[bool](class_bool.md) **editor_preview_indeterminate** [🔗](class_progressbar.md)

- |void| **set_editor_preview_indeterminate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editor_preview_indeterminate_enabled**()

If `false`, the [indeterminate](class_progressbar.md) animation will be paused in the editor.

----

[int](class_int.md) **fill_mode** = `0` [🔗](class_progressbar.md)

- |void| **set_fill_mode**(value\: [int](class_int.md))
- [int](class_int.md) **get_fill_mode**()

The fill direction. See [FillMode](class_progressbar.md) for possible values.

----

[bool](class_bool.md) **indeterminate** = `false` [🔗](class_progressbar.md)

- |void| **set_indeterminate**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_indeterminate**()

When set to `true`, the progress bar indicates that something is happening with an animation, but does not show the fill percentage or value.

----

[bool](class_bool.md) **show_percentage** = `true` [🔗](class_progressbar.md)

- |void| **set_show_percentage**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_percentage_shown**()

If `true`, the fill percentage is displayed on the bar.

----

## Theme Property Descriptions

[Color](class_color.md) **font_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_progressbar.md)

The color of the text.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_progressbar.md)

The tint of text outline of the **ProgressBar**.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_progressbar.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_progressbar.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[Font](class_font.md) **font** [🔗](class_progressbar.md)

Font used to draw the fill percentage if [show_percentage](class_progressbar.md) is `true`.

----

[int](class_int.md) **font_size** [🔗](class_progressbar.md)

Font size used to draw the fill percentage if [show_percentage](class_progressbar.md) is `true`.

----

[StyleBox](class_stylebox.md) **background** [🔗](class_progressbar.md)

The style of the background.

----

[StyleBox](class_stylebox.md) **fill** [🔗](class_progressbar.md)

The style of the progress (i.e. the part that fills the bar).
