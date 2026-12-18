---
title: "FontFile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fontfile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fontfile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fontfile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ad0a6b46051e50eeefdeb9725e4c0897d9e7bfe94b70e1ae6caa5be2d0669713
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FontFile

**Inherits:** [Font](class_font.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds font source data and prerendered glyph cache, imported from a dynamic or a bitmap font.

## Description

**FontFile** contains a set of glyphs to represent Unicode characters imported from a font file, as well as a cache of rasterized glyphs, and a set of fallback [Font](class_font.md)s to use.

Use [FontVariation](class_fontvariation.md) to access specific OpenType variation of the font, create simulated bold / slanted version, and draw lines of text.

For more complex text processing, use [FontVariation](class_fontvariation.md) in conjunction with [TextLine](class_textline.md) or [TextParagraph](class_textparagraph.md).

Supported font formats:

- Dynamic font importer: TrueType (.ttf), TrueType collection (.ttc), OpenType (.otf), OpenType collection (.otc), WOFF (.woff), WOFF2 (.woff2), Type 1 (.pfb, .pfm).

- Bitmap font importer: AngelCode BMFont (.fnt, .font), text and binary (version 3) format variants.

- Monospace image font importer: All supported image formats.

**Note:** A character is a symbol that represents an item (letter, digit etc.) in an abstract way.

**Note:** A glyph is a bitmap or a shape used to draw one or more characters in a context-dependent manner. Glyph indices are bound to the specific font data source.

**Note:** If none of the font data sources contain glyphs for a character used in a string, the character in question will be replaced with a box displaying its hexadecimal code.

```gdscript
var f = load("res://BarlowCondensed-Bold.ttf")
$Label.add_theme_font_override("font", f)
$Label.add_theme_font_size_override("font_size", 64)
```

```csharp
var f = ResourceLoader.Load<FontFile>("res://BarlowCondensed-Bold.ttf");
GetNode("Label").AddThemeFontOverride("font", f);
GetNode("Label").AddThemeFontSizeOverride("font_size", 64);
```

## Tutorials

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [bool](class_bool.md) | [allow_system_fallback](class_fontfile.md) | `true` |
| --- | --- | --- |
| [FontAntialiasing](class_textserver.md) | [antialiasing](class_fontfile.md) | `1` |
| [PackedByteArray](class_packedbytearray.md) | [data](class_fontfile.md) | `PackedByteArray()` |
| [bool](class_bool.md) | [disable_embedded_bitmaps](class_fontfile.md) | `true` |
| [int](class_int.md) | [fixed_size](class_fontfile.md) | `0` |
| [FixedSizeScaleMode](class_textserver.md) | [fixed_size_scale_mode](class_fontfile.md) | `0` |
| [String](class_string.md) | [font_name](class_fontfile.md) | `""` |
| [int](class_int.md) | [font_stretch](class_fontfile.md) | `100` |
| \|bitfield\|\[[FontStyle](class_textserver.md)\] | [font_style](class_fontfile.md) | `0` |
| [int](class_int.md) | [font_weight](class_fontfile.md) | `400` |
| [bool](class_bool.md) | [force_autohinter](class_fontfile.md) | `false` |
| [bool](class_bool.md) | [generate_mipmaps](class_fontfile.md) | `false` |
| [Hinting](class_textserver.md) | [hinting](class_fontfile.md) | `1` |
| [bool](class_bool.md) | [keep_rounding_remainders](class_fontfile.md) | `true` |
| [bool](class_bool.md) | [modulate_color_glyphs](class_fontfile.md) | `false` |
| [int](class_int.md) | [msdf_pixel_range](class_fontfile.md) | `16` |
| [int](class_int.md) | [msdf_size](class_fontfile.md) | `48` |
| [bool](class_bool.md) | [multichannel_signed_distance_field](class_fontfile.md) | `false` |
| [Dictionary](class_dictionary.md) | [opentype_feature_overrides](class_fontfile.md) | `{}` |
| [float](class_float.md) | [oversampling](class_fontfile.md) | `0.0` |
| [String](class_string.md) | [style_name](class_fontfile.md) | `""` |
| [SubpixelPositioning](class_textserver.md) | [subpixel_positioning](class_fontfile.md) | `1` |

## Methods

| \|void\| | [clear_cache](class_fontfile.md)() |
| --- | --- |
| \|void\| | [clear_glyphs](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [clear_kerning_map](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |
| \|void\| | [clear_size_cache](class_fontfile.md)(cache_index\: [int](class_int.md)) |
| \|void\| | [clear_textures](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) |
| [float](class_float.md) | [get_cache_ascent](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_cache_count](class_fontfile.md)() \|const\| |
| [float](class_float.md) | [get_cache_descent](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_cache_scale](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_cache_underline_position](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_cache_underline_thickness](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_char_from_glyph_index](class_fontfile.md)(size\: [int](class_int.md), glyph_index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_embolden](class_fontfile.md)(cache_index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_extra_baseline_offset](class_fontfile.md)(cache_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_extra_spacing](class_fontfile.md)(cache_index\: [int](class_int.md), spacing\: [SpacingType](class_textserver.md)) \|const\| |
| [int](class_int.md) | [get_face_index](class_fontfile.md)(cache_index\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_glyph_advance](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_glyph_index](class_fontfile.md)(size\: [int](class_int.md), char\: [int](class_int.md), variation_selector\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_glyph_list](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_glyph_offset](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_glyph_size](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_glyph_texture_idx](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_glyph_uv_rect](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_kerning](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_kerning_list](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_language_support_override](class_fontfile.md)(language\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_language_support_overrides](class_fontfile.md)() \|const\| |
| [bool](class_bool.md) | [get_script_support_override](class_fontfile.md)(script\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_script_support_overrides](class_fontfile.md)() \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_size_cache_list](class_fontfile.md)(cache_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_texture_count](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) \|const\| |
| [Image](class_image.md) | [get_texture_image](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_texture_offsets](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [get_transform](class_fontfile.md)(cache_index\: [int](class_int.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [get_variation_coordinates](class_fontfile.md)(cache_index\: [int](class_int.md)) \|const\| |
| [Error](class_@globalscope.md) | [load_bitmap_font](class_fontfile.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [load_dynamic_font](class_fontfile.md)(path\: [String](class_string.md)) |
| \|void\| | [remove_cache](class_fontfile.md)(cache_index\: [int](class_int.md)) |
| \|void\| | [remove_glyph](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |
| \|void\| | [remove_kerning](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) |
| \|void\| | [remove_language_support_override](class_fontfile.md)(language\: [String](class_string.md)) |
| \|void\| | [remove_script_support_override](class_fontfile.md)(script\: [String](class_string.md)) |
| \|void\| | [remove_size_cache](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [remove_texture](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |
| \|void\| | [render_glyph](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) |
| \|void\| | [render_range](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), start\: [int](class_int.md), end\: [int](class_int.md)) |
| \|void\| | [set_cache_ascent](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), ascent\: [float](class_float.md)) |
| \|void\| | [set_cache_descent](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), descent\: [float](class_float.md)) |
| \|void\| | [set_cache_scale](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), scale\: [float](class_float.md)) |
| \|void\| | [set_cache_underline_position](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), underline_position\: [float](class_float.md)) |
| \|void\| | [set_cache_underline_thickness](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), underline_thickness\: [float](class_float.md)) |
| \|void\| | [set_embolden](class_fontfile.md)(cache_index\: [int](class_int.md), strength\: [float](class_float.md)) |
| \|void\| | [set_extra_baseline_offset](class_fontfile.md)(cache_index\: [int](class_int.md), baseline_offset\: [float](class_float.md)) |
| \|void\| | [set_extra_spacing](class_fontfile.md)(cache_index\: [int](class_int.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) |
| \|void\| | [set_face_index](class_fontfile.md)(cache_index\: [int](class_int.md), face_index\: [int](class_int.md)) |
| \|void\| | [set_glyph_advance](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph\: [int](class_int.md), advance\: [Vector2](class_vector2.md)) |
| \|void\| | [set_glyph_offset](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) |
| \|void\| | [set_glyph_size](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), gl_size\: [Vector2](class_vector2.md)) |
| \|void\| | [set_glyph_texture_idx](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), texture_idx\: [int](class_int.md)) |
| \|void\| | [set_glyph_uv_rect](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), uv_rect\: [Rect2](class_rect2.md)) |
| \|void\| | [set_kerning](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md), kerning\: [Vector2](class_vector2.md)) |
| \|void\| | [set_language_support_override](class_fontfile.md)(language\: [String](class_string.md), supported\: [bool](class_bool.md)) |
| \|void\| | [set_script_support_override](class_fontfile.md)(script\: [String](class_string.md), supported\: [bool](class_bool.md)) |
| \|void\| | [set_texture_image](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), image\: [Image](class_image.md)) |
| \|void\| | [set_texture_offsets](class_fontfile.md)(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), offset\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [set_transform](class_fontfile.md)(cache_index\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) |
| \|void\| | [set_variation_coordinates](class_fontfile.md)(cache_index\: [int](class_int.md), variation_coordinates\: [Dictionary](class_dictionary.md)) |

----

## Property Descriptions

[bool](class_bool.md) **allow_system_fallback** = `true` [🔗](class_fontfile.md)

- |void| **set_allow_system_fallback**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_system_fallback**()

If set to `true`, system fonts can be automatically used as fallbacks.

----

[FontAntialiasing](class_textserver.md) **antialiasing** = `1` [🔗](class_fontfile.md)

- |void| **set_antialiasing**(value\: [FontAntialiasing](class_textserver.md))
- [FontAntialiasing](class_textserver.md) **get_antialiasing**()

Font anti-aliasing mode.

----

[PackedByteArray](class_packedbytearray.md) **data** = `PackedByteArray()` [🔗](class_fontfile.md)

- |void| **set_data**(value\: [PackedByteArray](class_packedbytearray.md))
- [PackedByteArray](class_packedbytearray.md) **get_data**()

Contents of the dynamic font source file.

----

[bool](class_bool.md) **disable_embedded_bitmaps** = `true` [🔗](class_fontfile.md)

- |void| **set_disable_embedded_bitmaps**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_disable_embedded_bitmaps**()

If set to `true`, embedded font bitmap loading is disabled (bitmap-only and color fonts ignore this property).

----

[int](class_int.md) **fixed_size** = `0` [🔗](class_fontfile.md)

- |void| **set_fixed_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_fixed_size**()

Font size, used only for the bitmap fonts.

----

[FixedSizeScaleMode](class_textserver.md) **fixed_size_scale_mode** = `0` [🔗](class_fontfile.md)

- |void| **set_fixed_size_scale_mode**(value\: [FixedSizeScaleMode](class_textserver.md))
- [FixedSizeScaleMode](class_textserver.md) **get_fixed_size_scale_mode**()

Scaling mode, used only for the bitmap fonts with [fixed_size](class_fontfile.md) greater than zero.

----

[String](class_string.md) **font_name** = `""` [🔗](class_fontfile.md)

- |void| **set_font_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_font_name**()

Font family name.

----

[int](class_int.md) **font_stretch** = `100` [🔗](class_fontfile.md)

- |void| **set_font_stretch**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_stretch**()

Font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

----

|bitfield|\[[FontStyle](class_textserver.md)\] **font_style** = `0` [🔗](class_fontfile.md)

- |void| **set_font_style**(value\: |bitfield|\[[FontStyle](class_textserver.md)\])
- |bitfield|\[[FontStyle](class_textserver.md)\] **get_font_style**()

Font style flags.

----

[int](class_int.md) **font_weight** = `400` [🔗](class_fontfile.md)

- |void| **set_font_weight**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_weight**()

Weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

----

[bool](class_bool.md) **force_autohinter** = `false` [🔗](class_fontfile.md)

- |void| **set_force_autohinter**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_force_autohinter**()

If set to `true`, auto-hinting is supported and preferred over font built-in hinting. Used by dynamic fonts only (MSDF fonts don't support hinting).

----

[bool](class_bool.md) **generate_mipmaps** = `false` [🔗](class_fontfile.md)

- |void| **set_generate_mipmaps**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_generate_mipmaps**()

If set to `true`, generate mipmaps for the font textures.

----

[Hinting](class_textserver.md) **hinting** = `1` [🔗](class_fontfile.md)

- |void| **set_hinting**(value\: [Hinting](class_textserver.md))
- [Hinting](class_textserver.md) **get_hinting**()

Font hinting mode. Used by dynamic fonts only.

----

[bool](class_bool.md) **keep_rounding_remainders** = `true` [🔗](class_fontfile.md)

- |void| **set_keep_rounding_remainders**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_keep_rounding_remainders**()

If set to `true`, when aligning glyphs to the pixel boundaries rounding remainders are accumulated to ensure more uniform glyph distribution. This setting has no effect if subpixel positioning is enabled.

----

[bool](class_bool.md) **modulate_color_glyphs** = `false` [🔗](class_fontfile.md)

- |void| **set_modulate_color_glyphs**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_modulate_color_glyphs**()

If set to `true`, color modulation is applied when drawing colored glyphs, otherwise it's applied to the monochrome glyphs only.

----

[int](class_int.md) **msdf_pixel_range** = `16` [🔗](class_fontfile.md)

- |void| **set_msdf_pixel_range**(value\: [int](class_int.md))
- [int](class_int.md) **get_msdf_pixel_range**()

The width of the range around the shape between the minimum and maximum representable signed distance. If using font outlines, [msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the size of the largest font outline. The default [msdf_pixel_range](class_fontfile.md) value of `16` allows outline sizes up to `8` to look correct.

----

[int](class_int.md) **msdf_size** = `48` [🔗](class_fontfile.md)

- |void| **set_msdf_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_msdf_size**()

Source font size used to generate MSDF textures. Higher values allow for more precision, but are slower to render and require more memory. Only increase this value if you notice a visible lack of precision in glyph rendering.

----

[bool](class_bool.md) **multichannel_signed_distance_field** = `false` [🔗](class_fontfile.md)

- |void| **set_multichannel_signed_distance_field**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_multichannel_signed_distance_field**()

If set to `true`, glyphs of all sizes are rendered using single multichannel signed distance field (MSDF) generated from the dynamic font vector data. Since this approach does not rely on rasterizing the font every time its size changes, this allows for resizing the font in real-time without any performance penalty. Text will also not look grainy for [Control](class_control.md)s that are scaled down (or for [Label3D](class_label3d.md)s viewed from a long distance). As a downside, font hinting is not available with MSDF. The lack of font hinting may result in less crisp and less readable fonts at small sizes.

**Note:** If using font outlines, [msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the size of the largest font outline.

**Note:** MSDF font rendering does not render glyphs with overlapping shapes correctly. Overlapping shapes are not valid per the OpenType standard, but are still commonly found in many font files, especially those converted by Google Fonts. To avoid issues with overlapping glyphs, consider downloading the font file directly from the type foundry instead of relying on Google Fonts.

----

[Dictionary](class_dictionary.md) **opentype_feature_overrides** = `{}` [🔗](class_fontfile.md)

- |void| **set_opentype_feature_overrides**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_opentype_feature_overrides**()

Font OpenType feature set override.

----

[float](class_float.md) **oversampling** = `0.0` [🔗](class_fontfile.md)

- |void| **set_oversampling**(value\: [float](class_float.md))
- [float](class_float.md) **get_oversampling**()

If set to a positive value, overrides the oversampling factor of the viewport this font is used in. See [Viewport.oversampling](class_viewport.md). This value doesn't override the `oversampling` parameter of `draw_*` methods.

----

[String](class_string.md) **style_name** = `""` [🔗](class_fontfile.md)

- |void| **set_font_style_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_font_style_name**()

Font style name.

----

[SubpixelPositioning](class_textserver.md) **subpixel_positioning** = `1` [🔗](class_fontfile.md)

- |void| **set_subpixel_positioning**(value\: [SubpixelPositioning](class_textserver.md))
- [SubpixelPositioning](class_textserver.md) **get_subpixel_positioning**()

Font glyph subpixel positioning mode. Subpixel positioning provides shaper text and better kerning for smaller font sizes, at the cost of higher memory usage and lower font rasterization speed. Use [TextServer.SUBPIXEL_POSITIONING_AUTO](class_textserver.md) to automatically enable it based on the font size.

----

## Method Descriptions

|void| **clear_cache**() [🔗](class_fontfile.md)

Removes all font cache entries.

----

|void| **clear_glyphs**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) [🔗](class_fontfile.md)

Removes all rendered glyph information from the cache entry.

**Note:** This function will not remove textures associated with the glyphs, use [remove_texture()](class_fontfile.md) to remove them manually.

----

|void| **clear_kerning_map**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) [🔗](class_fontfile.md)

Removes all kerning overrides.

----

|void| **clear_size_cache**(cache_index\: [int](class_int.md)) [🔗](class_fontfile.md)

Removes all font sizes from the cache entry.

----

|void| **clear_textures**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) [🔗](class_fontfile.md)

Removes all textures from font cache entry.

**Note:** This function will not remove glyphs associated with the texture, use [remove_glyph()](class_fontfile.md) to remove them manually.

----

[float](class_float.md) **get_cache_ascent**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns the font ascent (number of pixels above the baseline).

----

[int](class_int.md) **get_cache_count**() |const| [🔗](class_fontfile.md)

Returns number of the font cache entries.

----

[float](class_float.md) **get_cache_descent**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns the font descent (number of pixels below the baseline).

----

[float](class_float.md) **get_cache_scale**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns scaling factor of the color bitmap font.

----

[float](class_float.md) **get_cache_underline_position**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **get_cache_underline_thickness**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns thickness of the underline in pixels.

----

[int](class_int.md) **get_char_from_glyph_index**(size\: [int](class_int.md), glyph_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns character code associated with `glyph_index`, or `0` if `glyph_index` is invalid. See [get_glyph_index()](class_fontfile.md).

----

[float](class_float.md) **get_embolden**(cache_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns embolden strength, if is not equal to zero, emboldens the font outlines. Negative values reduce the outline thickness.

----

[float](class_float.md) **get_extra_baseline_offset**(cache_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns extra baseline offset (as a fraction of font height).

----

[int](class_int.md) **get_extra_spacing**(cache_index\: [int](class_int.md), spacing\: [SpacingType](class_textserver.md)) |const| [🔗](class_fontfile.md)

Returns spacing for `spacing` in pixels (not relative to the font size).

----

[int](class_int.md) **get_face_index**(cache_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns an active face index in the TrueType / OpenType collection.

----

[Vector2](class_vector2.md) **get_glyph_advance**(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns glyph advance (offset of the next glyph).

**Note:** Advance for glyphs outlines is the same as the base glyph advance and is not saved.

----

[int](class_int.md) **get_glyph_index**(size\: [int](class_int.md), char\: [int](class_int.md), variation_selector\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns the glyph index of a `char`, optionally modified by the `variation_selector`.

----

[PackedInt32Array](class_packedint32array.md) **get_glyph_list**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) |const| [🔗](class_fontfile.md)

Returns list of rendered glyphs in the cache entry.

----

[Vector2](class_vector2.md) **get_glyph_offset**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns glyph offset from the baseline.

----

[Vector2](class_vector2.md) **get_glyph_size**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns glyph size.

----

[int](class_int.md) **get_glyph_texture_idx**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns index of the cache texture containing the glyph.

----

[Rect2](class_rect2.md) **get_glyph_uv_rect**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns rectangle in the cache texture containing the glyph.

----

[Vector2](class_vector2.md) **get_kerning**(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) |const| [🔗](class_fontfile.md)

Returns kerning for the pair of glyphs.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_kerning_list**(cache_index\: [int](class_int.md), size\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns list of the kerning overrides.

----

[bool](class_bool.md) **get_language_support_override**(language\: [String](class_string.md)) |const| [🔗](class_fontfile.md)

Returns `true` if support override is enabled for the `language`.

----

[PackedStringArray](class_packedstringarray.md) **get_language_support_overrides**() |const| [🔗](class_fontfile.md)

Returns list of language support overrides.

----

[bool](class_bool.md) **get_script_support_override**(script\: [String](class_string.md)) |const| [🔗](class_fontfile.md)

Returns `true` if support override is enabled for the `script`.

----

[PackedStringArray](class_packedstringarray.md) **get_script_support_overrides**() |const| [🔗](class_fontfile.md)

Returns list of script support overrides.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_size_cache_list**(cache_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns list of the font sizes in the cache. Each size is [Vector2i](class_vector2i.md) with font size and outline size.

----

[int](class_int.md) **get_texture_count**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) |const| [🔗](class_fontfile.md)

Returns number of textures used by font cache entry.

----

[Image](class_image.md) **get_texture_image**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns a copy of the font cache texture image.

----

[PackedInt32Array](class_packedint32array.md) **get_texture_offsets**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns a copy of the array containing glyph packing data.

----

[Transform2D](class_transform2d.md) **get_transform**(cache_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns 2D transform, applied to the font outlines, can be used for slanting, flipping and rotating glyphs.

----

[Dictionary](class_dictionary.md) **get_variation_coordinates**(cache_index\: [int](class_int.md)) |const| [🔗](class_fontfile.md)

Returns variation coordinates for the specified font cache entry. See [Font.get_supported_variation_list()](class_font.md) for more info.

----

[Error](class_@globalscope.md) **load_bitmap_font**(path\: [String](class_string.md)) [🔗](class_fontfile.md)

Loads an AngelCode BMFont (.fnt, .font) bitmap font from file `path`.

**Warning:** This method should only be used in the editor or in cases when you need to load external fonts at run-time, such as fonts located at the `user://` directory.

----

[Error](class_@globalscope.md) **load_dynamic_font**(path\: [String](class_string.md)) [🔗](class_fontfile.md)

Loads a TrueType (.ttf), OpenType (.otf), WOFF (.woff), WOFF2 (.woff2) or Type 1 (.pfb, .pfm) dynamic font from file `path`.

**Warning:** This method should only be used in the editor or in cases when you need to load external fonts at run-time, such as fonts located at the `user://` directory.

----

|void| **remove_cache**(cache_index\: [int](class_int.md)) [🔗](class_fontfile.md)

Removes specified font cache entry.

----

|void| **remove_glyph**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) [🔗](class_fontfile.md)

Removes specified rendered glyph information from the cache entry.

**Note:** This function will not remove textures associated with the glyphs, use [remove_texture()](class_fontfile.md) to remove them manually.

----

|void| **remove_kerning**(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) [🔗](class_fontfile.md)

Removes kerning override for the pair of glyphs.

----

|void| **remove_language_support_override**(language\: [String](class_string.md)) [🔗](class_fontfile.md)

Remove language support override.

----

|void| **remove_script_support_override**(script\: [String](class_string.md)) [🔗](class_fontfile.md)

Removes script support override.

----

|void| **remove_size_cache**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md)) [🔗](class_fontfile.md)

Removes specified font size from the cache entry.

----

|void| **remove_texture**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) [🔗](class_fontfile.md)

Removes specified texture from the cache entry.

**Note:** This function will not remove glyphs associated with the texture. Remove them manually using [remove_glyph()](class_fontfile.md).

----

|void| **render_glyph**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) [🔗](class_fontfile.md)

Renders specified glyph to the font cache texture.

----

|void| **render_range**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), start\: [int](class_int.md), end\: [int](class_int.md)) [🔗](class_fontfile.md)

Renders the range of characters to the font cache texture.

----

|void| **set_cache_ascent**(cache_index\: [int](class_int.md), size\: [int](class_int.md), ascent\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets the font ascent (number of pixels above the baseline).

----

|void| **set_cache_descent**(cache_index\: [int](class_int.md), size\: [int](class_int.md), descent\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets the font descent (number of pixels below the baseline).

----

|void| **set_cache_scale**(cache_index\: [int](class_int.md), size\: [int](class_int.md), scale\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets scaling factor of the color bitmap font.

----

|void| **set_cache_underline_position**(cache_index\: [int](class_int.md), size\: [int](class_int.md), underline_position\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets pixel offset of the underline below the baseline.

----

|void| **set_cache_underline_thickness**(cache_index\: [int](class_int.md), size\: [int](class_int.md), underline_thickness\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets thickness of the underline in pixels.

----

|void| **set_embolden**(cache_index\: [int](class_int.md), strength\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets embolden strength, if is not equal to zero, emboldens the font outlines. Negative values reduce the outline thickness.

----

|void| **set_extra_baseline_offset**(cache_index\: [int](class_int.md), baseline_offset\: [float](class_float.md)) [🔗](class_fontfile.md)

Sets extra baseline offset (as a fraction of font height).

----

|void| **set_extra_spacing**(cache_index\: [int](class_int.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) [🔗](class_fontfile.md)

Sets the spacing for `spacing` to `value` in pixels (not relative to the font size).

----

|void| **set_face_index**(cache_index\: [int](class_int.md), face_index\: [int](class_int.md)) [🔗](class_fontfile.md)

Sets an active face index in the TrueType / OpenType collection.

----

|void| **set_glyph_advance**(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph\: [int](class_int.md), advance\: [Vector2](class_vector2.md)) [🔗](class_fontfile.md)

Sets glyph advance (offset of the next glyph).

**Note:** Advance for glyphs outlines is the same as the base glyph advance and is not saved.

----

|void| **set_glyph_offset**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) [🔗](class_fontfile.md)

Sets glyph offset from the baseline.

----

|void| **set_glyph_size**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), gl_size\: [Vector2](class_vector2.md)) [🔗](class_fontfile.md)

Sets glyph size.

----

|void| **set_glyph_texture_idx**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), texture_idx\: [int](class_int.md)) [🔗](class_fontfile.md)

Sets index of the cache texture containing the glyph.

----

|void| **set_glyph_uv_rect**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), uv_rect\: [Rect2](class_rect2.md)) [🔗](class_fontfile.md)

Sets rectangle in the cache texture containing the glyph.

----

|void| **set_kerning**(cache_index\: [int](class_int.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md), kerning\: [Vector2](class_vector2.md)) [🔗](class_fontfile.md)

Sets kerning for the pair of glyphs.

----

|void| **set_language_support_override**(language\: [String](class_string.md), supported\: [bool](class_bool.md)) [🔗](class_fontfile.md)

Adds override for [Font.is_language_supported()](class_font.md).

----

|void| **set_script_support_override**(script\: [String](class_string.md), supported\: [bool](class_bool.md)) [🔗](class_fontfile.md)

Adds override for [Font.is_script_supported()](class_font.md).

----

|void| **set_texture_image**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), image\: [Image](class_image.md)) [🔗](class_fontfile.md)

Sets font cache texture image.

----

|void| **set_texture_offsets**(cache_index\: [int](class_int.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), offset\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_fontfile.md)

Sets array containing glyph packing data.

----

|void| **set_transform**(cache_index\: [int](class_int.md), transform\: [Transform2D](class_transform2d.md)) [🔗](class_fontfile.md)

Sets 2D transform, applied to the font outlines, can be used for slanting, flipping, and rotating glyphs.

----

|void| **set_variation_coordinates**(cache_index\: [int](class_int.md), variation_coordinates\: [Dictionary](class_dictionary.md)) [🔗](class_fontfile.md)

Sets variation coordinates for the specified font cache entry. See [Font.get_supported_variation_list()](class_font.md) for more info.
