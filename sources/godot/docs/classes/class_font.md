---
title: "Font"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_font.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_font.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_font.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 241d56f24aebafe97aaa57eca285ac77c2780dcbe698fcdc67913ba1167a5e86
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Font

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [FontFile](class_fontfile.md), [FontVariation](class_fontvariation.md), [SystemFont](class_systemfont.md)

Abstract base class for fonts and font variations.

## Description

Abstract base class for different font types. It has methods for drawing text and font character introspection.

## Properties

| [Array](class_array.md)\[[Font](class_font.md)\] | [fallbacks](class_font.md) | `[]` |
| --- | --- | --- |

## Methods

| [float](class_float.md) | [draw_char](class_font.md)(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), char\: [int](class_int.md), font_size\: [int](class_int.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| --- | --- |
| [float](class_float.md) | [draw_char_outline](class_font.md)(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), char\: [int](class_int.md), font_size\: [int](class_int.md), size\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_multiline_string](class_font.md)(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_multiline_string_outline](class_font.md)(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_string](class_font.md)(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_string_outline](class_font.md)(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| [RID](class_rid.md) | [find_variation](class_font.md)(variation_coordinates\: [Dictionary](class_dictionary.md), face_index\: [int](class_int.md) = 0, strength\: [float](class_float.md) = 0.0, transform\: [Transform2D](class_transform2d.md) = Transform2D(1, 0, 0, 1, 0, 0), spacing_top\: [int](class_int.md) = 0, spacing_bottom\: [int](class_int.md) = 0, spacing_space\: [int](class_int.md) = 0, spacing_glyph\: [int](class_int.md) = 0, baseline_offset\: [float](class_float.md) = 0.0, palette_index\: [int](class_int.md) = 0, custom_colors\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray()) \|const\| |
| [float](class_float.md) | [get_ascent](class_font.md)(font_size\: [int](class_int.md) = 16) \|const\| |
| [Vector2](class_vector2.md) | [get_char_size](class_font.md)(char\: [int](class_int.md), font_size\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_descent](class_font.md)(font_size\: [int](class_int.md) = 16) \|const\| |
| [int](class_int.md) | [get_face_count](class_font.md)() \|const\| |
| [String](class_string.md) | [get_font_name](class_font.md)() \|const\| |
| [int](class_int.md) | [get_font_stretch](class_font.md)() \|const\| |
| \|bitfield\|\[[FontStyle](class_textserver.md)\] | [get_font_style](class_font.md)() \|const\| |
| [String](class_string.md) | [get_font_style_name](class_font.md)() \|const\| |
| [int](class_int.md) | [get_font_weight](class_font.md)() \|const\| |
| [float](class_float.md) | [get_height](class_font.md)(font_size\: [int](class_int.md) = 16) \|const\| |
| [Vector2](class_vector2.md) | [get_multiline_string_size](class_font.md)(text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, brk_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0) \|const\| |
| [Dictionary](class_dictionary.md) | [get_opentype_features](class_font.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_ot_name_strings](class_font.md)() \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [get_palette_colors](class_font.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_palette_count](class_font.md)() \|const\| |
| [String](class_string.md) | [get_palette_name](class_font.md)(index\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [get_rids](class_font.md)() \|const\| |
| [int](class_int.md) | [get_spacing](class_font.md)(spacing\: [SpacingType](class_textserver.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_string_size](class_font.md)(text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0) \|const\| |
| [String](class_string.md) | [get_supported_chars](class_font.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_supported_feature_list](class_font.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_supported_variation_list](class_font.md)() \|const\| |
| [float](class_float.md) | [get_underline_position](class_font.md)(font_size\: [int](class_int.md) = 16) \|const\| |
| [float](class_float.md) | [get_underline_thickness](class_font.md)(font_size\: [int](class_int.md) = 16) \|const\| |
| [bool](class_bool.md) | [has_char](class_font.md)(char\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_language_supported](class_font.md)(language\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_script_supported](class_font.md)(script\: [String](class_string.md)) \|const\| |
| \|void\| | [set_cache_capacity](class_font.md)(single_line\: [int](class_int.md), multi_line\: [int](class_int.md)) |

----

## Property Descriptions

[Array](class_array.md)\[[Font](class_font.md)\] **fallbacks** = `[]` [🔗](class_font.md)

- |void| **set_fallbacks**(value\: [Array](class_array.md)\[[Font](class_font.md)\])
- [Array](class_array.md)\[[Font](class_font.md)\] **get_fallbacks**()

Array of fallback **Font**s to use as a substitute if a glyph is not found in this current **Font**.

If this array is empty in a [FontVariation](class_fontvariation.md), the [FontVariation.base_font](class_fontvariation.md)'s fallbacks are used instead.

----

## Method Descriptions

[float](class_float.md) **draw_char**(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), char\: [int](class_int.md), font_size\: [int](class_int.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_font.md)

Draw a single Unicode character `char` into a canvas item using the font, at a given position, with `modulate` color. `pos` specifies the baseline, not the top. To draw from the top, *ascent* must be added to the Y axis. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

**Note:** Do not use this function to draw strings character by character, use [draw_string()](class_font.md) or [TextLine](class_textline.md) instead.

----

[float](class_float.md) **draw_char_outline**(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), char\: [int](class_int.md), font_size\: [int](class_int.md), size\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_font.md)

Draw a single Unicode character `char` outline into a canvas item using the font, at a given position, with `modulate` color and `size` outline size. `pos` specifies the baseline, not the top. To draw from the top, *ascent* must be added to the Y axis. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

**Note:** Do not use this function to draw strings character by character, use [draw_string()](class_font.md) or [TextLine](class_textline.md) instead.

----

|void| **draw_multiline_string**(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_font.md)

Breaks `text` into lines using rules specified by `brk_flags` and draws it into a canvas item using the font, at a given position, with `modulate` color, optionally clipping the width and aligning horizontally. `pos` specifies the baseline of the first line, not the top. To draw from the top, *ascent* must be added to the Y axis. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

See also [CanvasItem.draw_multiline_string()](class_canvasitem.md).

----

|void| **draw_multiline_string_outline**(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_font.md)

Breaks `text` to the lines using rules specified by `brk_flags` and draws text outline into a canvas item using the font, at a given position, with `modulate` color and `size` outline size, optionally clipping the width and aligning horizontally. `pos` specifies the baseline of the first line, not the top. To draw from the top, *ascent* must be added to the Y axis. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

See also [CanvasItem.draw_multiline_string_outline()](class_canvasitem.md).

----

|void| **draw_string**(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_font.md)

Draw `text` into a canvas item using the font, at a given position, with `modulate` color, optionally clipping the width and aligning horizontally. `pos` specifies the baseline, not the top. To draw from the top, *ascent* must be added to the Y axis. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

See also [CanvasItem.draw_string()](class_canvasitem.md).

----

|void| **draw_string_outline**(canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_font.md)

Draw `text` outline into a canvas item using the font, at a given position, with `modulate` color and `size` outline size, optionally clipping the width and aligning horizontally. `pos` specifies the baseline, not the top. To draw from the top, *ascent* must be added to the Y axis. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

See also [CanvasItem.draw_string_outline()](class_canvasitem.md).

----

[RID](class_rid.md) **find_variation**(variation_coordinates\: [Dictionary](class_dictionary.md), face_index\: [int](class_int.md) = 0, strength\: [float](class_float.md) = 0.0, transform\: [Transform2D](class_transform2d.md) = Transform2D(1, 0, 0, 1, 0, 0), spacing_top\: [int](class_int.md) = 0, spacing_bottom\: [int](class_int.md) = 0, spacing_space\: [int](class_int.md) = 0, spacing_glyph\: [int](class_int.md) = 0, baseline_offset\: [float](class_float.md) = 0.0, palette_index\: [int](class_int.md) = 0, custom_colors\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray()) |const| [🔗](class_font.md)

Returns [TextServer](class_textserver.md) RID of the font cache for specific variation.

----

[float](class_float.md) **get_ascent**(font_size\: [int](class_int.md) = 16) |const| [🔗](class_font.md)

Returns the maximum font ascent (number of pixels above the baseline) of this font and all fallback fonts.

**Note:** Real ascent of the string is context-dependent and can be significantly different from the value returned by this function. Use it only as rough estimate (e.g. as the ascent of empty line).

----

[Vector2](class_vector2.md) **get_char_size**(char\: [int](class_int.md), font_size\: [int](class_int.md)) |const| [🔗](class_font.md)

Returns the size of a character. Does not take kerning into account.

**Note:** Do not use this function to calculate width of the string character by character, use [get_string_size()](class_font.md) or [TextLine](class_textline.md) instead. The height returned is the font height (see also [get_height()](class_font.md)) and has no relation to the glyph height.

----

[float](class_float.md) **get_descent**(font_size\: [int](class_int.md) = 16) |const| [🔗](class_font.md)

Returns the maximum font descent (number of pixels below the baseline) of this font and all fallback fonts.

**Note:** Real descent of the string is context-dependent and can be significantly different from the value returned by this function. Use it only as rough estimate (e.g. as the descent of empty line).

----

[int](class_int.md) **get_face_count**() |const| [🔗](class_font.md)

Returns number of faces in the TrueType / OpenType collection.

----

[String](class_string.md) **get_font_name**() |const| [🔗](class_font.md)

Returns font family name.

----

[int](class_int.md) **get_font_stretch**() |const| [🔗](class_font.md)

Returns font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

----

|bitfield|\[[FontStyle](class_textserver.md)\] **get_font_style**() |const| [🔗](class_font.md)

Returns font style flags.

----

[String](class_string.md) **get_font_style_name**() |const| [🔗](class_font.md)

Returns font style name.

----

[int](class_int.md) **get_font_weight**() |const| [🔗](class_font.md)

Returns weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

----

[float](class_float.md) **get_height**(font_size\: [int](class_int.md) = 16) |const| [🔗](class_font.md)

Returns the total average font height (ascent plus descent) in pixels.

**Note:** Real height of the string is context-dependent and can be significantly different from the value returned by this function. Use it only as rough estimate (e.g. as the height of empty line).

----

[Vector2](class_vector2.md) **get_multiline_string_size**(text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, brk_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0) |const| [🔗](class_font.md)

Returns the size of a bounding box of a string broken into the lines, taking kerning and advance into account.

See also [draw_multiline_string()](class_font.md).

----

[Dictionary](class_dictionary.md) **get_opentype_features**() |const| [🔗](class_font.md)

Returns a set of OpenType feature tags. More info: [OpenType feature tags](https://docs.microsoft.com/en-us/typography/opentype/spec/featuretags).

----

[Dictionary](class_dictionary.md) **get_ot_name_strings**() |const| [🔗](class_font.md)

Returns [Dictionary](class_dictionary.md) with OpenType font name strings (localized font names, version, description, license information, sample text, etc.).

----

[PackedColorArray](class_packedcolorarray.md) **get_palette_colors**(index\: [int](class_int.md)) |const| [🔗](class_font.md)

Returns the array in the predefined color palette at `index`. Palette contains all colors used to render font glyphs. Each palette has the same number of colors. Colors can be overridden using [FontVariation](class_fontvariation.md).

----

[int](class_int.md) **get_palette_count**() |const| [🔗](class_font.md)

Returns the number of predefined color palettes. Palette contains all colors used to render font glyphs. Each palette has the same number of colors.

----

[String](class_string.md) **get_palette_name**(index\: [int](class_int.md)) |const| [🔗](class_font.md)

Returns the name of the predefined color palette at `index`. Palette contains all colors used to render font glyphs. Each palette has the same number of colors.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **get_rids**() |const| [🔗](class_font.md)

Returns [Array](class_array.md) of valid **Font** [RID](class_rid.md)s, which can be passed to the [TextServer](class_textserver.md) methods.

----

[int](class_int.md) **get_spacing**(spacing\: [SpacingType](class_textserver.md)) |const| [🔗](class_font.md)

Returns the amount of spacing for the given `spacing` type.

----

[Vector2](class_vector2.md) **get_string_size**(text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0) |const| [🔗](class_font.md)

Returns the size of a bounding box of a single-line string, taking kerning, advance and subpixel positioning into account. See also [get_multiline_string_size()](class_font.md) and [draw_string()](class_font.md).

For example, to get the string size as displayed by a single-line Label, use:

```gdscript
var string_size = $Label.get_theme_font("font").get_string_size($Label.text, HORIZONTAL_ALIGNMENT_LEFT, -1, $Label.get_theme_font_size("font_size"))
```

```csharp
Label label = GetNode<Label>("Label");
Vector2 stringSize = label.GetThemeFont("font").GetStringSize(label.Text, HorizontalAlignment.Left, -1, label.GetThemeFontSize("font_size"));
```

**Note:** Since kerning, advance and subpixel positioning are taken into account by [get_string_size()](class_font.md), using separate [get_string_size()](class_font.md) calls on substrings of a string then adding the results together will return a different result compared to using a single [get_string_size()](class_font.md) call on the full string.

**Note:** Real height of the string is context-dependent and can be significantly different from the value returned by [get_height()](class_font.md).

----

[String](class_string.md) **get_supported_chars**() |const| [🔗](class_font.md)

Returns a string containing all the characters available in the font.

If a given character is included in more than one font data source, it appears only once in the returned string.

----

[Dictionary](class_dictionary.md) **get_supported_feature_list**() |const| [🔗](class_font.md)

Returns list of OpenType features supported by font.

----

[Dictionary](class_dictionary.md) **get_supported_variation_list**() |const| [🔗](class_font.md)

Returns list of supported [variation coordinates](https://docs.microsoft.com/en-us/typography/opentype/spec/dvaraxisreg), each coordinate is returned as `tag: Vector3i(min_value,max_value,default_value)`.

Font variations allow for continuous change of glyph characteristics along some given design axis, such as weight, width or slant.

To print available variation axes of a variable font:

```
var fv = FontVariation.new()
fv.base_font = load("res://RobotoFlex.ttf")
var variation_list = fv.get_supported_variation_list()
for tag in variation_list:
    var name = TextServerManager.get_primary_interface().tag_to_name(tag)
    var values = variation_list[tag]
    print("variation axis: %s (%d)\n\tmin, max, default: %s" % [name, tag, values])
```

**Note:** To set and get variation coordinates of a [FontVariation](class_fontvariation.md), use [FontVariation.variation_opentype](class_fontvariation.md).

----

[float](class_float.md) **get_underline_position**(font_size\: [int](class_int.md) = 16) |const| [🔗](class_font.md)

Returns average pixel offset of the underline below the baseline.

**Note:** Real underline position of the string is context-dependent and can be significantly different from the value returned by this function. Use it only as rough estimate.

----

[float](class_float.md) **get_underline_thickness**(font_size\: [int](class_int.md) = 16) |const| [🔗](class_font.md)

Returns average thickness of the underline.

**Note:** Real underline thickness of the string is context-dependent and can be significantly different from the value returned by this function. Use it only as rough estimate.

----

[bool](class_bool.md) **has_char**(char\: [int](class_int.md)) |const| [🔗](class_font.md)

Returns `true` if a Unicode `char` is available in the font.

----

[bool](class_bool.md) **is_language_supported**(language\: [String](class_string.md)) |const| [🔗](class_font.md)

Returns `true` if the font supports the given language (as a [ISO 639](https://en.wikipedia.org/wiki/ISO_639-1) code).

----

[bool](class_bool.md) **is_script_supported**(script\: [String](class_string.md)) |const| [🔗](class_font.md)

Returns `true` if the font supports the given script (as a [ISO 15924](https://en.wikipedia.org/wiki/ISO_15924) code).

----

|void| **set_cache_capacity**(single_line\: [int](class_int.md), multi_line\: [int](class_int.md)) [🔗](class_font.md)

Sets LRU cache capacity for `draw_*` methods.
