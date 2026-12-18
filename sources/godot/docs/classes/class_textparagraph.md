---
title: "TextParagraph"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textparagraph.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textparagraph.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textparagraph.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e698176d22760916d7a2ea966751117260092a24c94d8e71878c57d6a61d59cd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextParagraph

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds a paragraph of text.

## Description

Abstraction over [TextServer](class_textserver.md) for handling a single paragraph of text.

## Properties

| [HorizontalAlignment](class_@globalscope.md) | [alignment](class_textparagraph.md) | `0` |
| --- | --- | --- |
| \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] | [break_flags](class_textparagraph.md) | `3` |
| [String](class_string.md) | [custom_punctuation](class_textparagraph.md) | `""` |
| [Direction](class_textserver.md) | [direction](class_textparagraph.md) | `0` |
| [String](class_string.md) | [ellipsis_char](class_textparagraph.md) | `"…"` |
| \|bitfield\|\[[JustificationFlag](class_textserver.md)\] | [justification_flags](class_textparagraph.md) | `163` |
| [float](class_float.md) | [line_spacing](class_textparagraph.md) | `0.0` |
| [int](class_int.md) | [max_lines_visible](class_textparagraph.md) | `-1` |
| [Orientation](class_textserver.md) | [orientation](class_textparagraph.md) | `0` |
| [bool](class_bool.md) | [preserve_control](class_textparagraph.md) | `false` |
| [bool](class_bool.md) | [preserve_invalid](class_textparagraph.md) | `true` |
| [OverrunBehavior](class_textserver.md) | [text_overrun_behavior](class_textparagraph.md) | `0` |
| [float](class_float.md) | [width](class_textparagraph.md) | `-1.0` |

## Methods

| [bool](class_bool.md) | [add_object](class_textparagraph.md)(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, length\: [int](class_int.md) = 1, baseline\: [float](class_float.md) = 0.0) |
| --- | --- |
| [bool](class_bool.md) | [add_string](class_textparagraph.md)(text\: [String](class_string.md), font\: [Font](class_font.md), font_size\: [int](class_int.md), language\: [String](class_string.md) = "", meta\: [Variant](class_variant.md) = null) |
| \|void\| | [clear](class_textparagraph.md)() |
| \|void\| | [clear_dropcap](class_textparagraph.md)() |
| \|void\| | [draw](class_textparagraph.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), dc_color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_dropcap](class_textparagraph.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_dropcap_outline](class_textparagraph.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_line](class_textparagraph.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), line\: [int](class_int.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_line_outline](class_textparagraph.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), line\: [int](class_int.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_outline](class_textparagraph.md)(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), dc_color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| [TextParagraph](class_textparagraph.md) | [duplicate](class_textparagraph.md)() \|const\| |
| [int](class_int.md) | [get_dropcap_lines](class_textparagraph.md)() \|const\| |
| [RID](class_rid.md) | [get_dropcap_rid](class_textparagraph.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_dropcap_size](class_textparagraph.md)() \|const\| |
| [Direction](class_textserver.md) | [get_inferred_direction](class_textparagraph.md)() \|const\| |
| [float](class_float.md) | [get_line_ascent](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_line_count](class_textparagraph.md)() \|const\| |
| [float](class_float.md) | [get_line_descent](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_line_object_rect](class_textparagraph.md)(line\: [int](class_int.md), key\: [Variant](class_variant.md)) \|const\| |
| [Array](class_array.md) | [get_line_objects](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_line_range](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_line_rid](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_line_size](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_line_underline_position](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_line_underline_thickness](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_line_width](class_textparagraph.md)(line\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_non_wrapped_size](class_textparagraph.md)() \|const\| |
| [Vector2i](class_vector2i.md) | [get_range](class_textparagraph.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_textparagraph.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_size](class_textparagraph.md)() \|const\| |
| [bool](class_bool.md) | [has_object](class_textparagraph.md)(key\: [Variant](class_variant.md)) \|const\| |
| [int](class_int.md) | [hit_test](class_textparagraph.md)(coords\: [Vector2](class_vector2.md)) \|const\| |
| [bool](class_bool.md) | [resize_object](class_textparagraph.md)(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, baseline\: [float](class_float.md) = 0.0) |
| \|void\| | [set_bidi_override](class_textparagraph.md)(override\: [Array](class_array.md)) |
| [bool](class_bool.md) | [set_dropcap](class_textparagraph.md)(text\: [String](class_string.md), font\: [Font](class_font.md), font_size\: [int](class_int.md), dropcap_margins\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), language\: [String](class_string.md) = "") |
| \|void\| | [tab_align](class_textparagraph.md)(tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) |

----

## Property Descriptions

[HorizontalAlignment](class_@globalscope.md) **alignment** = `0` [🔗](class_textparagraph.md)

- |void| **set_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_alignment**()

Paragraph horizontal alignment.

----

|bitfield|\[[LineBreakFlag](class_textserver.md)\] **break_flags** = `3` [🔗](class_textparagraph.md)

- |void| **set_break_flags**(value\: |bitfield|\[[LineBreakFlag](class_textserver.md)\])
- |bitfield|\[[LineBreakFlag](class_textserver.md)\] **get_break_flags**()

Line breaking rules. For more info see [TextServer](class_textserver.md).

----

[String](class_string.md) **custom_punctuation** = `""` [🔗](class_textparagraph.md)

- |void| **set_custom_punctuation**(value\: [String](class_string.md))
- [String](class_string.md) **get_custom_punctuation**()

Custom punctuation character list, used for word breaking. If set to empty string, server defaults are used.

----

[Direction](class_textserver.md) **direction** = `0` [🔗](class_textparagraph.md)

- |void| **set_direction**(value\: [Direction](class_textserver.md))
- [Direction](class_textserver.md) **get_direction**()

Text writing direction.

----

[String](class_string.md) **ellipsis_char** = `"…"` [🔗](class_textparagraph.md)

- |void| **set_ellipsis_char**(value\: [String](class_string.md))
- [String](class_string.md) **get_ellipsis_char**()

Ellipsis character used for text clipping.

----

|bitfield|\[[JustificationFlag](class_textserver.md)\] **justification_flags** = `163` [🔗](class_textparagraph.md)

- |void| **set_justification_flags**(value\: |bitfield|\[[JustificationFlag](class_textserver.md)\])
- |bitfield|\[[JustificationFlag](class_textserver.md)\] **get_justification_flags**()

Line fill alignment rules.

----

[float](class_float.md) **line_spacing** = `0.0` [🔗](class_textparagraph.md)

- |void| **set_line_spacing**(value\: [float](class_float.md))
- [float](class_float.md) **get_line_spacing**()

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[int](class_int.md) **max_lines_visible** = `-1` [🔗](class_textparagraph.md)

- |void| **set_max_lines_visible**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_lines_visible**()

Limits the lines of text shown.

----

[Orientation](class_textserver.md) **orientation** = `0` [🔗](class_textparagraph.md)

- |void| **set_orientation**(value\: [Orientation](class_textserver.md))
- [Orientation](class_textserver.md) **get_orientation**()

Text orientation.

----

[bool](class_bool.md) **preserve_control** = `false` [🔗](class_textparagraph.md)

- |void| **set_preserve_control**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_preserve_control**()

If set to `true` text will display control characters.

----

[bool](class_bool.md) **preserve_invalid** = `true` [🔗](class_textparagraph.md)

- |void| **set_preserve_invalid**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_preserve_invalid**()

If set to `true` text will display invalid characters.

----

[OverrunBehavior](class_textserver.md) **text_overrun_behavior** = `0` [🔗](class_textparagraph.md)

- |void| **set_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**()

The clipping behavior when the text exceeds the paragraph's set width.

----

[float](class_float.md) **width** = `-1.0` [🔗](class_textparagraph.md)

- |void| **set_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_width**()

Paragraph width.

----

## Method Descriptions

[bool](class_bool.md) **add_object**(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, length\: [int](class_int.md) = 1, baseline\: [float](class_float.md) = 0.0) [🔗](class_textparagraph.md)

Adds inline object to the text buffer, `key` must be unique. In the text, object is represented as `length` object replacement characters.

----

[bool](class_bool.md) **add_string**(text\: [String](class_string.md), font\: [Font](class_font.md), font_size\: [int](class_int.md), language\: [String](class_string.md) = "", meta\: [Variant](class_variant.md) = null) [🔗](class_textparagraph.md)

Adds text span and font to draw it.

----

|void| **clear**() [🔗](class_textparagraph.md)

Clears text paragraph (removes text and inline objects).

----

|void| **clear_dropcap**() [🔗](class_textparagraph.md)

Removes dropcap.

----

|void| **draw**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), dc_color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textparagraph.md)

Draw all lines of the text and drop cap into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_dropcap**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textparagraph.md)

Draw drop cap into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_dropcap_outline**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textparagraph.md)

Draw drop cap outline into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_line**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), line\: [int](class_int.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textparagraph.md)

Draw single line of text into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_line_outline**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), line\: [int](class_int.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textparagraph.md)

Draw outline of the single line of text into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_outline**(canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), dc_color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textparagraph.md)

Draw outlines of all lines of the text and drop cap into a canvas item at a given position, with `color`. `pos` specifies the top left corner of the bounding box. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

[TextParagraph](class_textparagraph.md) **duplicate**() |const| [🔗](class_textparagraph.md)

Duplicates this **TextParagraph**.

----

[int](class_int.md) **get_dropcap_lines**() |const| [🔗](class_textparagraph.md)

Returns number of lines used by dropcap.

----

[RID](class_rid.md) **get_dropcap_rid**() |const| [🔗](class_textparagraph.md)

Returns drop cap text buffer RID.

----

[Vector2](class_vector2.md) **get_dropcap_size**() |const| [🔗](class_textparagraph.md)

Returns drop cap bounding box size.

----

[Direction](class_textserver.md) **get_inferred_direction**() |const| [🔗](class_textparagraph.md)

Returns the text writing direction inferred by the BiDi algorithm.

----

[float](class_float.md) **get_line_ascent**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns the text line ascent (number of pixels above the baseline for horizontal layout or to the left of baseline for vertical).

----

[int](class_int.md) **get_line_count**() |const| [🔗](class_textparagraph.md)

Returns number of lines in the paragraph.

----

[float](class_float.md) **get_line_descent**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns the text line descent (number of pixels below the baseline for horizontal layout or to the right of baseline for vertical).

----

[Rect2](class_rect2.md) **get_line_object_rect**(line\: [int](class_int.md), key\: [Variant](class_variant.md)) |const| [🔗](class_textparagraph.md)

Returns bounding rectangle of the inline object.

----

[Array](class_array.md) **get_line_objects**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns array of inline objects in the line.

----

[Vector2i](class_vector2i.md) **get_line_range**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns character range of the line.

----

[RID](class_rid.md) **get_line_rid**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns TextServer line buffer RID.

----

[Vector2](class_vector2.md) **get_line_size**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns size of the bounding box of the line of text. Returned size is rounded up.

----

[float](class_float.md) **get_line_underline_position**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **get_line_underline_thickness**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns thickness of the underline.

----

[float](class_float.md) **get_line_width**(line\: [int](class_int.md)) |const| [🔗](class_textparagraph.md)

Returns width (for horizontal layout) or height (for vertical) of the line of text.

----

[Vector2](class_vector2.md) **get_non_wrapped_size**() |const| [🔗](class_textparagraph.md)

Returns the size of the bounding box of the paragraph, without line breaks.

----

[Vector2i](class_vector2i.md) **get_range**() |const| [🔗](class_textparagraph.md)

Returns the character range of the paragraph.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_textparagraph.md)

Returns TextServer full string buffer RID.

----

[Vector2](class_vector2.md) **get_size**() |const| [🔗](class_textparagraph.md)

Returns the size of the bounding box of the paragraph.

----

[bool](class_bool.md) **has_object**(key\: [Variant](class_variant.md)) |const| [🔗](class_textparagraph.md)

Returns `true` if an object with `key` is embedded in this shaped text buffer.

----

[int](class_int.md) **hit_test**(coords\: [Vector2](class_vector2.md)) |const| [🔗](class_textparagraph.md)

Returns caret character offset at the specified coordinates. This function always returns a valid position.

----

[bool](class_bool.md) **resize_object**(key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, baseline\: [float](class_float.md) = 0.0) [🔗](class_textparagraph.md)

Sets new size and alignment of embedded object.

----

|void| **set_bidi_override**(override\: [Array](class_array.md)) [🔗](class_textparagraph.md)

Overrides BiDi for the structured text.

Override ranges should cover full source text without overlaps. BiDi algorithm will be used on each range separately.

----

[bool](class_bool.md) **set_dropcap**(text\: [String](class_string.md), font\: [Font](class_font.md), font_size\: [int](class_int.md), dropcap_margins\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), language\: [String](class_string.md) = "") [🔗](class_textparagraph.md)

Sets drop cap, overrides previously set drop cap. Drop cap (dropped capital) is a decorative element at the beginning of a paragraph that is larger than the rest of the text.

----

|void| **tab_align**(tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_textparagraph.md)

Aligns paragraph to the given tab-stops.
