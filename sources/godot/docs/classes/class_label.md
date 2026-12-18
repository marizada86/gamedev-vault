---
title: "Label"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_label.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_label.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_label.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fac0ce1e8bc2b21bf2bbd3abfe58d1b9bb90426f717b079ecca3a113c177206f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Label

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control for displaying plain text.

## Description

A control for displaying plain text. It gives you control over the horizontal and vertical alignment and can wrap the text inside the node's bounding rectangle. It doesn't support bold, italics, or other rich text formatting. For that, use [RichTextLabel](class_richtextlabel.md) instead.

**Note:** A single Label node is not designed to display huge amounts of text. To display large amounts of text in a single node, consider using [RichTextLabel](class_richtextlabel.md) instead as it supports features like an integrated scroll bar and threading. [RichTextLabel](class_richtextlabel.md) generally performs better when displaying large amounts of text (several pages or more).

## Tutorials

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [AutowrapMode](class_textserver.md) | [autowrap_mode](class_label.md) | `0` |
| --- | --- | --- |
| \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] | [autowrap_trim_flags](class_label.md) | `192` |
| [bool](class_bool.md) | [clip_text](class_label.md) | `false` |
| [String](class_string.md) | [ellipsis_char](class_label.md) | `"…"` |
| [HorizontalAlignment](class_@globalscope.md) | [horizontal_alignment](class_label.md) | `0` |
| \|bitfield\|\[[JustificationFlag](class_textserver.md)\] | [justification_flags](class_label.md) | `163` |
| [LabelSettings](class_labelsettings.md) | [label_settings](class_label.md) |  |
| [String](class_string.md) | [language](class_label.md) | `""` |
| [int](class_int.md) | [lines_skipped](class_label.md) | `0` |
| [int](class_int.md) | [max_lines_visible](class_label.md) | `-1` |
| [int](class_int.md) | [maximum_font_size](class_label.md) | `60` |
| [int](class_int.md) | [minimum_font_size](class_label.md) | `10` |
| [MouseFilter](class_control.md) | mouse_filter | `2` (overrides [Control](class_control.md)) |
| [String](class_string.md) | [paragraph_separator](class_label.md) | `"\\n"` |
| [bool](class_bool.md) | [resize_font_to_fit](class_label.md) | `false` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `4` (overrides [Control](class_control.md)) |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_label.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_label.md) | `[]` |
| [PackedFloat32Array](class_packedfloat32array.md) | [tab_stops](class_label.md) | `PackedFloat32Array()` |
| [String](class_string.md) | [text](class_label.md) | `""` |
| [TextDirection](class_control.md) | [text_direction](class_label.md) | `0` |
| [OverrunBehavior](class_textserver.md) | [text_overrun_behavior](class_label.md) | `0` |
| [bool](class_bool.md) | [uppercase](class_label.md) | `false` |
| [VerticalAlignment](class_@globalscope.md) | [vertical_alignment](class_label.md) | `0` |
| [int](class_int.md) | [visible_characters](class_label.md) | `-1` |
| [VisibleCharactersBehavior](class_textserver.md) | [visible_characters_behavior](class_label.md) | `0` |
| [float](class_float.md) | [visible_ratio](class_label.md) | `1.0` |

## Methods

| [Rect2](class_rect2.md) | [get_character_bounds](class_label.md)(pos\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_line_count](class_label.md)() \|const\| |
| [int](class_int.md) | [get_line_height](class_label.md)(line\: [int](class_int.md) = -1) \|const\| |
| [int](class_int.md) | [get_rendered_font_size](class_label.md)() \|const\| |
| [int](class_int.md) | [get_total_character_count](class_label.md)() \|const\| |
| [int](class_int.md) | [get_visible_line_count](class_label.md)() \|const\| |

## Theme Properties

| [Color](class_color.md) | [font_color](class_label.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_outline_color](class_label.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_shadow_color](class_label.md) | `Color(0, 0, 0, 0)` |
| [int](class_int.md) | [line_spacing](class_label.md) | `3` |
| [int](class_int.md) | [outline_size](class_label.md) | `0` |
| [int](class_int.md) | [paragraph_spacing](class_label.md) | `0` |
| [int](class_int.md) | [shadow_offset_x](class_label.md) | `1` |
| [int](class_int.md) | [shadow_offset_y](class_label.md) | `1` |
| [int](class_int.md) | [shadow_outline_size](class_label.md) | `1` |
| [Font](class_font.md) | [font](class_label.md) |  |
| [int](class_int.md) | [font_size](class_label.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_label.md) |  |
| [StyleBox](class_stylebox.md) | [normal](class_label.md) |  |

----

## Property Descriptions

[AutowrapMode](class_textserver.md) **autowrap_mode** = `0` [🔗](class_label.md)

- |void| **set_autowrap_mode**(value\: [AutowrapMode](class_textserver.md))
- [AutowrapMode](class_textserver.md) **get_autowrap_mode**()

If set to something other than [TextServer.AUTOWRAP_OFF](class_textserver.md), the text gets wrapped inside the node's bounding rectangle. If you resize the node, it will change its height automatically to show all the text.

**Note:** Labels with autowrapping enabled must have a custom maximum width configured to work correctly, either through the Label's own [Control.custom_maximum_size](class_control.md) or as a result of a propagated maximum size from a parent Control with [Control.propagate_maximum_size](class_control.md) enabled.

----

|bitfield|\[[LineBreakFlag](class_textserver.md)\] **autowrap_trim_flags** = `192` [🔗](class_label.md)

- |void| **set_autowrap_trim_flags**(value\: |bitfield|\[[LineBreakFlag](class_textserver.md)\])
- |bitfield|\[[LineBreakFlag](class_textserver.md)\] **get_autowrap_trim_flags**()

Autowrap space trimming flags. See [TextServer.BREAK_TRIM_START_EDGE_SPACES](class_textserver.md) and [TextServer.BREAK_TRIM_END_EDGE_SPACES](class_textserver.md) for more info.

----

[bool](class_bool.md) **clip_text** = `false` [🔗](class_label.md)

- |void| **set_clip_text**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_clipping_text**()

If `true`, the Label only shows the text that fits inside its bounding rectangle and will clip text horizontally.

----

[String](class_string.md) **ellipsis_char** = `"…"` [🔗](class_label.md)

- |void| **set_ellipsis_char**(value\: [String](class_string.md))
- [String](class_string.md) **get_ellipsis_char**()

Ellipsis character used for text clipping.

----

[HorizontalAlignment](class_@globalscope.md) **horizontal_alignment** = `0` [🔗](class_label.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).

----

|bitfield|\[[JustificationFlag](class_textserver.md)\] **justification_flags** = `163` [🔗](class_label.md)

- |void| **set_justification_flags**(value\: |bitfield|\[[JustificationFlag](class_textserver.md)\])
- |bitfield|\[[JustificationFlag](class_textserver.md)\] **get_justification_flags**()

Line fill alignment rules.

----

[LabelSettings](class_labelsettings.md) **label_settings** [🔗](class_label.md)

- |void| **set_label_settings**(value\: [LabelSettings](class_labelsettings.md))
- [LabelSettings](class_labelsettings.md) **get_label_settings**()

A [LabelSettings](class_labelsettings.md) resource that can be shared between multiple **Label** nodes. Takes priority over theme properties.

----

[String](class_string.md) **language** = `""` [🔗](class_label.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[int](class_int.md) **lines_skipped** = `0` [🔗](class_label.md)

- |void| **set_lines_skipped**(value\: [int](class_int.md))
- [int](class_int.md) **get_lines_skipped**()

The number of the lines ignored and not displayed from the start of the [text](class_label.md) value.

----

[int](class_int.md) **max_lines_visible** = `-1` [🔗](class_label.md)

- |void| **set_max_lines_visible**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_lines_visible**()

Limits the lines of text the node shows on screen.

----

[int](class_int.md) **maximum_font_size** = `60` [🔗](class_label.md)

- |void| **set_maximum_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_maximum_font_size**()

The maximum font size used when [resize_font_to_fit](class_label.md) is enabled. If [minimum_font_size](class_label.md) is greater than [maximum_font_size](class_label.md), the minimum font size takes precedence.

----

[int](class_int.md) **minimum_font_size** = `10` [🔗](class_label.md)

- |void| **set_minimum_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_minimum_font_size**()

The minimum font size used when [resize_font_to_fit](class_label.md) is enabled. Also determines the minimum vertical size of this **Label**, potentially used by a parent [Container](class_container.md). If [minimum_font_size](class_label.md) is greater than [maximum_font_size](class_label.md), the minimum font size takes precedence.

----

[String](class_string.md) **paragraph_separator** = `"\\n"` [🔗](class_label.md)

- |void| **set_paragraph_separator**(value\: [String](class_string.md))
- [String](class_string.md) **get_paragraph_separator**()

String used as a paragraph separator. Each paragraph is processed independently, in its own BiDi context.

----

[bool](class_bool.md) **resize_font_to_fit** = `false` [🔗](class_label.md)

- |void| **set_resize_font_to_fit**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_resize_font_to_fit_enabled**()

If `true`, the text size will automatically shrink or grow to fit within the node's bounding rectangle. It will pick the largest font size between [minimum_font_size](class_label.md) and [maximum_font_size](class_label.md) that doesn't cause the text to be truncated.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_label.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_label.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[PackedFloat32Array](class_packedfloat32array.md) **tab_stops** = `PackedFloat32Array()` [🔗](class_label.md)

- |void| **set_tab_stops**(value\: [PackedFloat32Array](class_packedfloat32array.md))
- [PackedFloat32Array](class_packedfloat32array.md) **get_tab_stops**()

Aligns text to the given tab-stops.

----

[String](class_string.md) **text** = `""` [🔗](class_label.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The text to display on screen.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_label.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

[OverrunBehavior](class_textserver.md) **text_overrun_behavior** = `0` [🔗](class_label.md)

- |void| **set_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**()

The clipping behavior when the text exceeds the node's bounding rectangle.

----

[bool](class_bool.md) **uppercase** = `false` [🔗](class_label.md)

- |void| **set_uppercase**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_uppercase**()

If `true`, all the text displays as UPPERCASE.

----

[VerticalAlignment](class_@globalscope.md) **vertical_alignment** = `0` [🔗](class_label.md)

- |void| **set_vertical_alignment**(value\: [VerticalAlignment](class_@globalscope.md))
- [VerticalAlignment](class_@globalscope.md) **get_vertical_alignment**()

Controls the text's vertical alignment. Supports top, center, bottom, and fill.

----

[int](class_int.md) **visible_characters** = `-1` [🔗](class_label.md)

- |void| **set_visible_characters**(value\: [int](class_int.md))
- [int](class_int.md) **get_visible_characters**()

The number of characters to display. If set to `-1`, all characters are displayed. This can be useful when animating the text appearing in a dialog box.

**Note:** Setting this property updates [visible_ratio](class_label.md) accordingly.

**Note:** Characters are counted as Unicode codepoints. A single visible grapheme may contain multiple codepoints (e.g. certain emoji use three codepoints). A single codepoint may contain two UTF-16 characters, which are used in C# strings.

----

[VisibleCharactersBehavior](class_textserver.md) **visible_characters_behavior** = `0` [🔗](class_label.md)

- |void| **set_visible_characters_behavior**(value\: [VisibleCharactersBehavior](class_textserver.md))
- [VisibleCharactersBehavior](class_textserver.md) **get_visible_characters_behavior**()

The clipping behavior when [visible_characters](class_label.md) or [visible_ratio](class_label.md) is set.

----

[float](class_float.md) **visible_ratio** = `1.0` [🔗](class_label.md)

- |void| **set_visible_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_visible_ratio**()

The fraction of characters to display, relative to the total number of characters (see [get_total_character_count()](class_label.md)). If set to `1.0`, all characters are displayed. If set to `0.5`, only half of the characters will be displayed. This can be useful when animating the text appearing in a dialog box.

**Note:** Setting this property updates [visible_characters](class_label.md) accordingly.

----

## Method Descriptions

[Rect2](class_rect2.md) **get_character_bounds**(pos\: [int](class_int.md)) |const| [🔗](class_label.md)

Returns the bounding rectangle of the character at position `pos` in the label's local coordinate system. If the character is a non-visual character or `pos` is outside the valid range, an empty [Rect2](class_rect2.md) is returned. If the character is a part of a composite grapheme, the bounding rectangle of the whole grapheme is returned.

----

[int](class_int.md) **get_line_count**() |const| [🔗](class_label.md)

Returns the number of lines of text the Label has.

----

[int](class_int.md) **get_line_height**(line\: [int](class_int.md) = -1) |const| [🔗](class_label.md)

Returns the height of the line `line`.

If `line` is set to `-1`, returns the biggest line height.

If there are no lines, returns font size in pixels.

----

[int](class_int.md) **get_rendered_font_size**() |const| [🔗](class_label.md)

Returns the font size that is currently used for rendering. When [resize_font_to_fit](class_label.md) is enabled, this returns the automatically calculated font size. Otherwise, it returns the theme font size.

----

[int](class_int.md) **get_total_character_count**() |const| [🔗](class_label.md)

Returns the total number of printable characters in the text (excluding spaces and newlines).

----

[int](class_int.md) **get_visible_line_count**() |const| [🔗](class_label.md)

Returns the number of lines shown. Useful if the **Label**'s height cannot currently display all lines.

----

## Theme Property Descriptions

[Color](class_color.md) **font_color** = `Color(1, 1, 1, 1)` [🔗](class_label.md)

Default text [Color](class_color.md) of the **Label**.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_label.md)

The color of text outline.

----

[Color](class_color.md) **font_shadow_color** = `Color(0, 0, 0, 0)` [🔗](class_label.md)

[Color](class_color.md) of the text's shadow effect.

----

[int](class_int.md) **line_spacing** = `3` [🔗](class_label.md)

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_label.md)

Text outline size.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_label.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

**Note:** Using a value that is larger than half the font size is not recommended, as the font outline may fail to be fully closed in this case.

----

[int](class_int.md) **paragraph_spacing** = `0` [🔗](class_label.md)

Vertical space between paragraphs. Added on top of [line_spacing](class_label.md).

----

[int](class_int.md) **shadow_offset_x** = `1` [🔗](class_label.md)

The horizontal offset of the text's shadow.

----

[int](class_int.md) **shadow_offset_y** = `1` [🔗](class_label.md)

The vertical offset of the text's shadow.

----

[int](class_int.md) **shadow_outline_size** = `1` [🔗](class_label.md)

The size of the shadow outline.

----

[Font](class_font.md) **font** [🔗](class_label.md)

[Font](class_font.md) used for the **Label**'s text.

----

[int](class_int.md) **font_size** [🔗](class_label.md)

Font size of the **Label**'s text.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_label.md)

[StyleBox](class_stylebox.md) used when the **Label** is focused (when used with assistive apps).

----

[StyleBox](class_stylebox.md) **normal** [🔗](class_label.md)

Background [StyleBox](class_stylebox.md) for the **Label**.
