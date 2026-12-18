---
title: "TextLine"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textline.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textline.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textline.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 82bad83931520a3f79cdb8d0bc6504e8d8c0e240fde9b1d6b086be89601a1d96
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextLine

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds a line of text.

## Description

Abstraction over [TextServer](class_textserver.md) for handling a single line of text.

## Properties

| [HorizontalAlignment](class_@globalscope.md) | [alignment](class_textline.md) | `0` |
| --- | --- | --- |
| [Direction](class_textserver.md) | [direction](class_textline.md) | `0` |
| [String](class_string.md) | [ellipsis_char](class_textline.md) | `"…"` |
| \|bitfield\|\[[JustificationFlag](class_textserver.md)\] | [flags](class_textline.md) | `3` |
| [Orientation](class_textserver.md) | [orientation](class_textline.md) | `0` |
| [bool](class_bool.md) | [preserve_control](class_textline.md) | `false` |
| [bool](class_bool.md) | [preserve_invalid](class_textline.md) | `true` |
| [OverrunBehavior](class_textserver.md) | [text_overrun_behavior](class_textline.md) | `3` |
| [float](class_float.md) | [width](class_textline.md) | `-1.0` |

## Methods

| [bool](class_bool.md) | [add_object](class_textline.md)(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, length\: [int](class_int.md) = 1, baseline\: [float](class_float.md) = 0.0) |
| --- | --- |
| [bool](class_bool.md) | [add_string](class_textline.md)(text\: [String](class_string.md), font\: [Font](class_font.md), font_size\: [int](class_int.md), language\: [String](class_string.md) = "", meta\: [Variant](class_variant.md) = null) |
| \|void\| | [clear](class_textline.md)() |
| \|void\| | [draw](class_textline.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_outline](class_textline.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| [TextLine](class_textline.md) | [duplicate](class_textline.md)() \|const\| |
| [Direction](class_textserver.md) | [get_inferred_direction](class_textline.md)() \|const\| |
| [float](class_float.md) | [get_line_ascent](class_textline.md)() \|const\| |
| [float](class_float.md) | [get_line_descent](class_textline.md)() \|const\| |
| [float](class_float.md) | [get_line_underline_position](class_textline.md)() \|const\| |
| [float](class_float.md) | [get_line_underline_thickness](class_textline.md)() \|const\| |
| [float](class_float.md) | [get_line_width](class_textline.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_object_rect](class_textline.md)(key\: [Variant](class_variant.md)) \|const\| |
| [Array](class_array.md) | [get_objects](class_textline.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_textline.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_size](class_textline.md)() \|const\| |
| [bool](class_bool.md) | [has_object](class_textline.md)(key\: [Variant](class_variant.md)) \|const\| |
| [int](class_int.md) | [hit_test](class_textline.md)(coords\: [float](class_float.md)) \|const\| |
| [bool](class_bool.md) | [resize_object](class_textline.md)(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, baseline\: [float](class_float.md) = 0.0) |
| \|void\| | [set_bidi_override](class_textline.md)(override\: [Array](class_array.md)) |
| \|void\| | [tab_align](class_textline.md)(tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) |

----

## Property Descriptions

[HorizontalAlignment](class_@globalscope.md) **alignment** = `0` [🔗](class_textline.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

Sets text alignment within the line as if the line was horizontal.

----

[Direction](class_textserver.md) **direction** = `0` [🔗](class_textline.md)

- |void| **set_direction**(value\: [Direction](class_textserver.md))
- [Direction](class_textserver.md) **get_direction**()

Text writing direction.

----

[String](class_string.md) **ellipsis_char** = `"…"` [🔗](class_textline.md)

- |void| **set_ellipsis_char**(value\: [String](class_string.md))
- [String](class_string.md) **get_ellipsis_char**()

Ellipsis character used for text clipping.

----

|bitfield|\[[JustificationFlag](class_textserver.md)\] **flags** = `3` [🔗](class_textline.md)

- |void| **set_flags**(value\: |bitfield|\[[JustificationFlag](class_textserver.md)\])
- |bitfield|\[[JustificationFlag](class_textserver.md)\] **get_flags**()

Line alignment rules. For more info see [TextServer](class_textserver.md).

----

[Orientation](class_textserver.md) **orientation** = `0` [🔗](class_textline.md)

- |void| **set_orientation**(value\: [Orientation](class_textserver.md))
- [Orientation](class_textserver.md) **get_orientation**()

Text orientation.

----

[bool](class_bool.md) **preserve_control** = `false` [🔗](class_textline.md)

- |void| **set_preserve_control**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_preserve_control**()

If set to `true` text will display control characters.

----

[bool](class_bool.md) **preserve_invalid** = `true` [🔗](class_textline.md)

- |void| **set_preserve_invalid**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_preserve_invalid**()

If set to `true` text will display invalid characters.

----

[OverrunBehavior](class_textserver.md) **text_overrun_behavior** = `3` [🔗](class_textline.md)

- |void| **set_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**()

The clipping behavior when the text exceeds the text line's set width.

----

[float](class_float.md) **width** = `-1.0` [🔗](class_textline.md)

- |void| **set_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_width**()

Text line width.

----

## Method Descriptions

[bool](class_bool.md) **add_object**(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, length\: [int](class_int.md) = 1, baseline\: [float](class_float.md) = 0.0) [🔗](class_textline.md)

Adds inline object to the text buffer, `key` must be unique. In the text, object is represented as `length` object replacement characters.

----

[bool](class_bool.md) **add_string**(text\: [String](class_string.md), font\: [Font](class_font.md), font_size\: [int](class_int.md), language\: [String](class_string.md) = "", meta\: [Variant](class_variant.md) = null) [🔗](class_textline.md)

Adds text span and font to draw it.

----

|void| **clear**() [🔗](class_textline.md)

Clears text line (removes text and inline objects).

----

|void| **draw**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textline.md)

Draw text into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_outline**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textline.md)

Draw text into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

[TextLine](class_textline.md) **duplicate**() |const| [🔗](class_textline.md)

Duplicates this **TextLine**.

----

[Direction](class_textserver.md) **get_inferred_direction**() |const| [🔗](class_textline.md)

Returns the text writing direction inferred by the BiDi algorithm.

----

[float](class_float.md) **get_line_ascent**() |const| [🔗](class_textline.md)

Returns the text ascent (number of pixels above the baseline for horizontal layout or to the left of baseline for vertical).

----

[float](class_float.md) **get_line_descent**() |const| [🔗](class_textline.md)

Returns the text descent (number of pixels below the baseline for horizontal layout or to the right of baseline for vertical).

----

[float](class_float.md) **get_line_underline_position**() |const| [🔗](class_textline.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **get_line_underline_thickness**() |const| [🔗](class_textline.md)

Returns thickness of the underline.

----

[float](class_float.md) **get_line_width**() |const| [🔗](class_textline.md)

Returns width (for horizontal layout) or height (for vertical) of the text.

----

[Rect2](class_rect2.md) **get_object_rect**(key\: [Variant](class_variant.md)) |const| [🔗](class_textline.md)

Returns bounding rectangle of the inline object.

----

[Array](class_array.md) **get_objects**() |const| [🔗](class_textline.md)

Returns array of inline objects.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_textline.md)

Returns TextServer buffer RID.

----

[Vector2](class_vector2.md) **get_size**() |const| [🔗](class_textline.md)

Returns size of the bounding box of the text.

----

[bool](class_bool.md) **has_object**(key\: [Variant](class_variant.md)) |const| [🔗](class_textline.md)

Returns `true` if an object with `key` is embedded in this line.

----

[int](class_int.md) **hit_test**(coords\: [float](class_float.md)) |const| [🔗](class_textline.md)

Returns caret character offset at the specified pixel offset at the baseline. This function always returns a valid position.

----

[bool](class_bool.md) **resize_object**(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, baseline\: [float](class_float.md) = 0.0) [🔗](class_textline.md)

Sets new size and alignment of embedded object.

----

|void| **set_bidi_override**(override\: [Array](class_array.md)) [🔗](class_textline.md)

Overrides BiDi for the structured text.

Override ranges should cover full source text without overlaps. BiDi algorithm will be used on each range separately.

----

|void| **tab_align**(tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_textline.md)

Aligns text to the given tab-stops.
