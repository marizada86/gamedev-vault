---
title: "TextServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df197bc5539b5c5008b3ec3a3de708fb47d6e9e55ee851163ed263f2e5cd9756
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextServer

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [TextServerExtension](class_textserverextension.md)

A server interface for font management and text rendering.

## Description

**TextServer** is the API backend for managing fonts and rendering text.

**Note:** This is a low-level API, consider using [TextLine](class_textline.md), [TextParagraph](class_textparagraph.md), and [Font](class_font.md) classes instead.

This is an abstract class, so to get the currently active **TextServer** instance, use the following code:

```gdscript
var ts = TextServerManager.get_primary_interface()
```

```csharp
var ts = TextServerManager.GetPrimaryInterface();
```

## Methods

| [RID](class_rid.md) | [create_font](class_textserver.md)() |
| --- | --- |
| [RID](class_rid.md) | [create_font_linked_variation](class_textserver.md)(font_rid\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [create_shaped_text](class_textserver.md)(direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0) |
| \|void\| | [draw_hex_code_box](class_textserver.md)(canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md)) \|const\| |
| \|void\| | [font_clear_glyphs](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [font_clear_kerning_map](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |
| \|void\| | [font_clear_size_cache](class_textserver.md)(font_rid\: [RID](class_rid.md)) |
| \|void\| | [font_clear_system_fallback_cache](class_textserver.md)() |
| \|void\| | [font_clear_textures](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [font_draw_glyph](class_textserver.md)(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [font_draw_glyph_outline](class_textserver.md)(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), outline_size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| [FontAntialiasing](class_textserver.md) | [font_get_antialiasing](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [font_get_ascent](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [font_get_baseline_offset](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_char_from_glyph_index](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [font_get_descent](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [font_get_disable_embedded_bitmaps](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [font_get_embolden](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_face_count](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_face_index](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_fixed_size](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [FixedSizeScaleMode](class_textserver.md) | [font_get_fixed_size_scale_mode](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_get_generate_mipmaps](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [font_get_global_oversampling](class_textserver.md)() \|const\| |
| [Vector2](class_vector2.md) | [font_get_glyph_advance](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [font_get_glyph_contours](class_textserver.md)(font\: [RID](class_rid.md), size\: [int](class_int.md), index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [font_get_glyph_index](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), char\: [int](class_int.md), variation_selector\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [font_get_glyph_list](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|const\| |
| [Vector2](class_vector2.md) | [font_get_glyph_offset](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [font_get_glyph_size](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [font_get_glyph_texture_idx](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [font_get_glyph_texture_rid](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [font_get_glyph_texture_size](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Rect2](class_rect2.md) | [font_get_glyph_uv_rect](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|const\| |
| [Hinting](class_textserver.md) | [font_get_hinting](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_get_keep_rounding_remainders](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [Vector2](class_vector2.md) | [font_get_kerning](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [font_get_kerning_list](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [font_get_language_support_override](class_textserver.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) |
| [PackedStringArray](class_packedstringarray.md) | [font_get_language_support_overrides](class_textserver.md)(font_rid\: [RID](class_rid.md)) |
| [int](class_int.md) | [font_get_msdf_pixel_range](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_msdf_size](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [font_get_name](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [font_get_opentype_feature_overrides](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [font_get_ot_name_strings](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [font_get_oversampling](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [font_get_palette_colors](class_textserver.md)(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [font_get_palette_count](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [font_get_palette_custom_colors](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [font_get_palette_name](class_textserver.md)(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [font_get_scale](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [font_get_script_support_override](class_textserver.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) |
| [PackedStringArray](class_packedstringarray.md) | [font_get_script_support_overrides](class_textserver.md)(font_rid\: [RID](class_rid.md)) |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [font_get_size_cache_info](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [font_get_size_cache_list](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_spacing](class_textserver.md)(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) \|const\| |
| [int](class_int.md) | [font_get_stretch](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| \|bitfield\|\[[FontStyle](class_textserver.md)\] | [font_get_style](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [font_get_style_name](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [SubpixelPositioning](class_textserver.md) | [font_get_subpixel_positioning](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [font_get_supported_chars](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [font_get_supported_glyphs](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_texture_count](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|const\| |
| [Image](class_image.md) | [font_get_texture_image](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [font_get_texture_offsets](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [font_get_transform](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [font_get_underline_position](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [font_get_underline_thickness](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [font_get_used_palette](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [font_get_variation_coordinates](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [font_get_weight](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_has_char](class_textserver.md)(font_rid\: [RID](class_rid.md), char\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [font_is_allow_system_fallback](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_is_force_autohinter](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_is_language_supported](class_textserver.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [font_is_modulate_color_glyphs](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_is_multichannel_signed_distance_field](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [font_is_script_supported](class_textserver.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) \|const\| |
| \|void\| | [font_remove_glyph](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |
| \|void\| | [font_remove_kerning](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) |
| \|void\| | [font_remove_language_support_override](class_textserver.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) |
| \|void\| | [font_remove_script_support_override](class_textserver.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) |
| \|void\| | [font_remove_size_cache](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |
| \|void\| | [font_remove_texture](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |
| \|void\| | [font_render_glyph](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) |
| \|void\| | [font_render_range](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), start\: [int](class_int.md), end\: [int](class_int.md)) |
| \|void\| | [font_set_allow_system_fallback](class_textserver.md)(font_rid\: [RID](class_rid.md), allow_system_fallback\: [bool](class_bool.md)) |
| \|void\| | [font_set_antialiasing](class_textserver.md)(font_rid\: [RID](class_rid.md), antialiasing\: [FontAntialiasing](class_textserver.md)) |
| \|void\| | [font_set_ascent](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), ascent\: [float](class_float.md)) |
| \|void\| | [font_set_baseline_offset](class_textserver.md)(font_rid\: [RID](class_rid.md), baseline_offset\: [float](class_float.md)) |
| \|void\| | [font_set_data](class_textserver.md)(font_rid\: [RID](class_rid.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [font_set_descent](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), descent\: [float](class_float.md)) |
| \|void\| | [font_set_disable_embedded_bitmaps](class_textserver.md)(font_rid\: [RID](class_rid.md), disable_embedded_bitmaps\: [bool](class_bool.md)) |
| \|void\| | [font_set_embolden](class_textserver.md)(font_rid\: [RID](class_rid.md), strength\: [float](class_float.md)) |
| \|void\| | [font_set_face_index](class_textserver.md)(font_rid\: [RID](class_rid.md), face_index\: [int](class_int.md)) |
| \|void\| | [font_set_fixed_size](class_textserver.md)(font_rid\: [RID](class_rid.md), fixed_size\: [int](class_int.md)) |
| \|void\| | [font_set_fixed_size_scale_mode](class_textserver.md)(font_rid\: [RID](class_rid.md), fixed_size_scale_mode\: [FixedSizeScaleMode](class_textserver.md)) |
| \|void\| | [font_set_force_autohinter](class_textserver.md)(font_rid\: [RID](class_rid.md), force_autohinter\: [bool](class_bool.md)) |
| \|void\| | [font_set_generate_mipmaps](class_textserver.md)(font_rid\: [RID](class_rid.md), generate_mipmaps\: [bool](class_bool.md)) |
| \|void\| | [font_set_global_oversampling](class_textserver.md)(oversampling\: [float](class_float.md)) |
| \|void\| | [font_set_glyph_advance](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md), advance\: [Vector2](class_vector2.md)) |
| \|void\| | [font_set_glyph_offset](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) |
| \|void\| | [font_set_glyph_size](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), gl_size\: [Vector2](class_vector2.md)) |
| \|void\| | [font_set_glyph_texture_idx](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), texture_idx\: [int](class_int.md)) |
| \|void\| | [font_set_glyph_uv_rect](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), uv_rect\: [Rect2](class_rect2.md)) |
| \|void\| | [font_set_hinting](class_textserver.md)(font_rid\: [RID](class_rid.md), hinting\: [Hinting](class_textserver.md)) |
| \|void\| | [font_set_keep_rounding_remainders](class_textserver.md)(font_rid\: [RID](class_rid.md), keep_rounding_remainders\: [bool](class_bool.md)) |
| \|void\| | [font_set_kerning](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md), kerning\: [Vector2](class_vector2.md)) |
| \|void\| | [font_set_language_support_override](class_textserver.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md), supported\: [bool](class_bool.md)) |
| \|void\| | [font_set_modulate_color_glyphs](class_textserver.md)(font_rid\: [RID](class_rid.md), modulate\: [bool](class_bool.md)) |
| \|void\| | [font_set_msdf_pixel_range](class_textserver.md)(font_rid\: [RID](class_rid.md), msdf_pixel_range\: [int](class_int.md)) |
| \|void\| | [font_set_msdf_size](class_textserver.md)(font_rid\: [RID](class_rid.md), msdf_size\: [int](class_int.md)) |
| \|void\| | [font_set_multichannel_signed_distance_field](class_textserver.md)(font_rid\: [RID](class_rid.md), msdf\: [bool](class_bool.md)) |
| \|void\| | [font_set_name](class_textserver.md)(font_rid\: [RID](class_rid.md), name\: [String](class_string.md)) |
| \|void\| | [font_set_opentype_feature_overrides](class_textserver.md)(font_rid\: [RID](class_rid.md), overrides\: [Dictionary](class_dictionary.md)) |
| \|void\| | [font_set_oversampling](class_textserver.md)(font_rid\: [RID](class_rid.md), oversampling\: [float](class_float.md)) |
| \|void\| | [font_set_palette_custom_colors](class_textserver.md)(font_rid\: [RID](class_rid.md), colors\: [PackedColorArray](class_packedcolorarray.md)) |
| \|void\| | [font_set_scale](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), scale\: [float](class_float.md)) |
| \|void\| | [font_set_script_support_override](class_textserver.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md), supported\: [bool](class_bool.md)) |
| \|void\| | [font_set_spacing](class_textserver.md)(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) |
| \|void\| | [font_set_stretch](class_textserver.md)(font_rid\: [RID](class_rid.md), weight\: [int](class_int.md)) |
| \|void\| | [font_set_style](class_textserver.md)(font_rid\: [RID](class_rid.md), style\: \|bitfield\|\[[FontStyle](class_textserver.md)\]) |
| \|void\| | [font_set_style_name](class_textserver.md)(font_rid\: [RID](class_rid.md), name\: [String](class_string.md)) |
| \|void\| | [font_set_subpixel_positioning](class_textserver.md)(font_rid\: [RID](class_rid.md), subpixel_positioning\: [SubpixelPositioning](class_textserver.md)) |
| \|void\| | [font_set_texture_image](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), image\: [Image](class_image.md)) |
| \|void\| | [font_set_texture_offsets](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), offset\: [PackedInt32Array](class_packedint32array.md)) |
| \|void\| | [font_set_transform](class_textserver.md)(font_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) |
| \|void\| | [font_set_underline_position](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_position\: [float](class_float.md)) |
| \|void\| | [font_set_underline_thickness](class_textserver.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_thickness\: [float](class_float.md)) |
| \|void\| | [font_set_used_palette](class_textserver.md)(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) |
| \|void\| | [font_set_variation_coordinates](class_textserver.md)(font_rid\: [RID](class_rid.md), variation_coordinates\: [Dictionary](class_dictionary.md)) |
| \|void\| | [font_set_weight](class_textserver.md)(font_rid\: [RID](class_rid.md), weight\: [int](class_int.md)) |
| [Dictionary](class_dictionary.md) | [font_supported_feature_list](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [font_supported_variation_list](class_textserver.md)(font_rid\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [format_number](class_textserver.md)(number\: [String](class_string.md), language\: [String](class_string.md) = "") \|const\| |
| \|void\| | [free_rid](class_textserver.md)(rid\: [RID](class_rid.md)) |
| [int](class_int.md) | [get_features](class_textserver.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_hex_code_box_size](class_textserver.md)(size\: [int](class_int.md), index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_name](class_textserver.md)() \|const\| |
| [String](class_string.md) | [get_short_name](class_textserver.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [get_support_data](class_textserver.md)() \|const\| |
| [String](class_string.md) | [get_support_data_filename](class_textserver.md)() \|const\| |
| [String](class_string.md) | [get_support_data_info](class_textserver.md)() \|const\| |
| [bool](class_bool.md) | [has](class_textserver.md)(rid\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [has_feature](class_textserver.md)(feature\: [Feature](class_textserver.md)) \|const\| |
| [int](class_int.md) | [is_confusable](class_textserver.md)(string\: [String](class_string.md), dict\: [PackedStringArray](class_packedstringarray.md)) \|const\| |
| [bool](class_bool.md) | [is_locale_right_to_left](class_textserver.md)(locale\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_locale_using_support_data](class_textserver.md)(locale\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_valid_identifier](class_textserver.md)(string\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_valid_letter](class_textserver.md)(unicode\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [load_support_data](class_textserver.md)(filename\: [String](class_string.md)) |
| [int](class_int.md) | [name_to_tag](class_textserver.md)(name\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [parse_number](class_textserver.md)(number\: [String](class_string.md), language\: [String](class_string.md) = "") \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [parse_structured_text](class_textserver.md)(parser_type\: [StructuredTextParser](class_textserver.md), args\: [Array](class_array.md), text\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [percent_sign](class_textserver.md)(language\: [String](class_string.md) = "") \|const\| |
| [bool](class_bool.md) | [save_support_data](class_textserver.md)(filename\: [String](class_string.md)) \|const\| |
| [int](class_int.md) | [shaped_get_run_count](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Direction](class_textserver.md) | [shaped_get_run_direction](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [shaped_get_run_font_rid](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shaped_get_run_font_size](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [shaped_get_run_glyph_range](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [shaped_get_run_language](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [shaped_get_run_object](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [shaped_get_run_range](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [shaped_get_run_text](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shaped_get_span_count](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Variant](class_variant.md) | [shaped_get_span_embedded_object](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [shaped_get_span_meta](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [shaped_get_span_object](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [shaped_get_span_text](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [shaped_get_text](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| \|void\| | [shaped_set_span_update_font](class_textserver.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md) = {}) |
| [bool](class_bool.md) | [shaped_text_add_object](class_textserver.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, length\: [int](class_int.md) = 1, baseline\: [float](class_float.md) = 0.0) |
| [bool](class_bool.md) | [shaped_text_add_string](class_textserver.md)(shaped\: [RID](class_rid.md), text\: [String](class_string.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md) = {}, language\: [String](class_string.md) = "", meta\: [Variant](class_variant.md) = null) |
| \|void\| | [shaped_text_clear](class_textserver.md)(rid\: [RID](class_rid.md)) |
| [int](class_int.md) | [shaped_text_closest_character_pos](class_textserver.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|const\| |
| \|void\| | [shaped_text_draw](class_textserver.md)(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md) = -1, clip_r\: [float](class_float.md) = -1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [shaped_text_draw_outline](class_textserver.md)(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md) = -1, clip_r\: [float](class_float.md) = -1, outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| [RID](class_rid.md) | [shaped_text_duplicate](class_textserver.md)(rid\: [RID](class_rid.md)) |
| [float](class_float.md) | [shaped_text_fit_to_width](class_textserver.md)(shaped\: [RID](class_rid.md), width\: [float](class_float.md), justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3) |
| [float](class_float.md) | [shaped_text_get_ascent](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [shaped_text_get_carets](class_textserver.md)(shaped\: [RID](class_rid.md), position\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [shaped_text_get_character_breaks](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [shaped_text_get_custom_ellipsis](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [shaped_text_get_custom_punctuation](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [shaped_text_get_descent](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Direction](class_textserver.md) | [shaped_text_get_direction](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Direction](class_textserver.md) | [shaped_text_get_dominant_direction_in_range](class_textserver.md)(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shaped_text_get_ellipsis_glyph_count](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [shaped_text_get_ellipsis_glyphs](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [shaped_text_get_ellipsis_pos](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [shaped_text_get_glyph_count](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [shaped_text_get_glyphs](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Vector2](class_vector2.md) | [shaped_text_get_grapheme_bounds](class_textserver.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|const\| |
| [Direction](class_textserver.md) | [shaped_text_get_inferred_direction](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [shaped_text_get_line_breaks](class_textserver.md)(shaped\: [RID](class_rid.md), width\: [float](class_float.md), start\: [int](class_int.md) = 0, break_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [shaped_text_get_line_breaks_adv](class_textserver.md)(shaped\: [RID](class_rid.md), width\: [PackedFloat32Array](class_packedfloat32array.md), start\: [int](class_int.md) = 0, once\: [bool](class_bool.md) = true, break_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3) \|const\| |
| [int](class_int.md) | [shaped_text_get_object_glyph](class_textserver.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [shaped_text_get_object_range](class_textserver.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|const\| |
| [Rect2](class_rect2.md) | [shaped_text_get_object_rect](class_textserver.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|const\| |
| [Array](class_array.md) | [shaped_text_get_objects](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Orientation](class_textserver.md) | [shaped_text_get_orientation](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [shaped_text_get_parent](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [shaped_text_get_preserve_control](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [shaped_text_get_preserve_invalid](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [shaped_text_get_range](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [shaped_text_get_selection](class_textserver.md)(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [shaped_text_get_size](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [shaped_text_get_spacing](class_textserver.md)(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) \|const\| |
| [int](class_int.md) | [shaped_text_get_trim_pos](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [shaped_text_get_underline_position](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [shaped_text_get_underline_thickness](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [shaped_text_get_width](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [shaped_text_get_word_breaks](class_textserver.md)(shaped\: [RID](class_rid.md), grapheme_flags\: \|bitfield\|\[[GraphemeFlag](class_textserver.md)\] = 264, skip_grapheme_flags\: \|bitfield\|\[[GraphemeFlag](class_textserver.md)\] = 4) \|const\| |
| [bool](class_bool.md) | [shaped_text_has_object](class_textserver.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|const\| |
| [bool](class_bool.md) | [shaped_text_has_visible_chars](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [shaped_text_hit_test_grapheme](class_textserver.md)(shaped\: [RID](class_rid.md), coords\: [float](class_float.md)) \|const\| |
| [int](class_int.md) | [shaped_text_hit_test_position](class_textserver.md)(shaped\: [RID](class_rid.md), coords\: [float](class_float.md)) \|const\| |
| [bool](class_bool.md) | [shaped_text_is_ready](class_textserver.md)(shaped\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [shaped_text_next_character_pos](class_textserver.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shaped_text_next_grapheme_pos](class_textserver.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|const\| |
| \|void\| | [shaped_text_overrun_trim_to_width](class_textserver.md)(shaped\: [RID](class_rid.md), width\: [float](class_float.md) = 0, overrun_trim_flags\: \|bitfield\|\[[TextOverrunFlag](class_textserver.md)\] = 0) |
| [int](class_int.md) | [shaped_text_prev_character_pos](class_textserver.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [shaped_text_prev_grapheme_pos](class_textserver.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [shaped_text_resize_object](class_textserver.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, baseline\: [float](class_float.md) = 0.0) |
| \|void\| | [shaped_text_set_bidi_override](class_textserver.md)(shaped\: [RID](class_rid.md), override\: [Array](class_array.md)) |
| \|void\| | [shaped_text_set_custom_ellipsis](class_textserver.md)(shaped\: [RID](class_rid.md), char\: [int](class_int.md)) |
| \|void\| | [shaped_text_set_custom_punctuation](class_textserver.md)(shaped\: [RID](class_rid.md), punct\: [String](class_string.md)) |
| \|void\| | [shaped_text_set_direction](class_textserver.md)(shaped\: [RID](class_rid.md), direction\: [Direction](class_textserver.md) = 0) |
| \|void\| | [shaped_text_set_orientation](class_textserver.md)(shaped\: [RID](class_rid.md), orientation\: [Orientation](class_textserver.md) = 0) |
| \|void\| | [shaped_text_set_preserve_control](class_textserver.md)(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [shaped_text_set_preserve_invalid](class_textserver.md)(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [shaped_text_set_spacing](class_textserver.md)(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) |
| [bool](class_bool.md) | [shaped_text_shape](class_textserver.md)(shaped\: [RID](class_rid.md)) |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [shaped_text_sort_logical](class_textserver.md)(shaped\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [shaped_text_substr](class_textserver.md)(shaped\: [RID](class_rid.md), start\: [int](class_int.md), length\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [shaped_text_tab_align](class_textserver.md)(shaped\: [RID](class_rid.md), tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) |
| [bool](class_bool.md) | [spoof_check](class_textserver.md)(string\: [String](class_string.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [string_get_character_breaks](class_textserver.md)(string\: [String](class_string.md), language\: [String](class_string.md) = "") \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [string_get_word_breaks](class_textserver.md)(string\: [String](class_string.md), language\: [String](class_string.md) = "", chars_per_line\: [int](class_int.md) = 0) \|const\| |
| [String](class_string.md) | [string_to_lower](class_textserver.md)(string\: [String](class_string.md), language\: [String](class_string.md) = "") \|const\| |
| [String](class_string.md) | [string_to_title](class_textserver.md)(string\: [String](class_string.md), language\: [String](class_string.md) = "") \|const\| |
| [String](class_string.md) | [string_to_upper](class_textserver.md)(string\: [String](class_string.md), language\: [String](class_string.md) = "") \|const\| |
| [String](class_string.md) | [strip_diacritics](class_textserver.md)(string\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [tag_to_name](class_textserver.md)(tag\: [int](class_int.md)) \|const\| |

----

## Enumerations

enum **FontAntialiasing**: [🔗](class_textserver.md)

[FontAntialiasing](class_textserver.md) **FONT_ANTIALIASING_NONE** = `0`

Font glyphs are rasterized as 1-bit bitmaps.

[FontAntialiasing](class_textserver.md) **FONT_ANTIALIASING_GRAY** = `1`

Font glyphs are rasterized as 8-bit grayscale anti-aliased bitmaps.

[FontAntialiasing](class_textserver.md) **FONT_ANTIALIASING_LCD** = `2`

Font glyphs are rasterized for LCD screens.

LCD subpixel layout is determined by the value of the [ProjectSettings.gui/theme/lcd_subpixel_layout](class_projectsettings.md) setting.

LCD subpixel anti-aliasing mode is suitable only for rendering horizontal, unscaled text in 2D.

----

enum **FontLCDSubpixelLayout**: [🔗](class_textserver.md)

[FontLCDSubpixelLayout](class_textserver.md) **FONT_LCD_SUBPIXEL_LAYOUT_NONE** = `0`

Unknown or unsupported subpixel layout, LCD subpixel antialiasing is disabled.

[FontLCDSubpixelLayout](class_textserver.md) **FONT_LCD_SUBPIXEL_LAYOUT_HRGB** = `1`

Horizontal RGB subpixel layout.

[FontLCDSubpixelLayout](class_textserver.md) **FONT_LCD_SUBPIXEL_LAYOUT_HBGR** = `2`

Horizontal BGR subpixel layout.

[FontLCDSubpixelLayout](class_textserver.md) **FONT_LCD_SUBPIXEL_LAYOUT_VRGB** = `3`

Vertical RGB subpixel layout.

[FontLCDSubpixelLayout](class_textserver.md) **FONT_LCD_SUBPIXEL_LAYOUT_VBGR** = `4`

Vertical BGR subpixel layout.

[FontLCDSubpixelLayout](class_textserver.md) **FONT_LCD_SUBPIXEL_LAYOUT_MAX** = `5`

Represents the size of the [FontLCDSubpixelLayout](class_textserver.md) enum.

----

enum **Direction**: [🔗](class_textserver.md)

[Direction](class_textserver.md) **DIRECTION_AUTO** = `0`

Text direction is determined based on contents and current locale.

[Direction](class_textserver.md) **DIRECTION_LTR** = `1`

Text is written from left to right.

[Direction](class_textserver.md) **DIRECTION_RTL** = `2`

Text is written from right to left.

[Direction](class_textserver.md) **DIRECTION_INHERITED** = `3`

Text writing direction is the same as base string writing direction. Used for BiDi override only.

----

enum **Orientation**: [🔗](class_textserver.md)

[Orientation](class_textserver.md) **ORIENTATION_HORIZONTAL** = `0`

Text is written horizontally.

[Orientation](class_textserver.md) **ORIENTATION_VERTICAL** = `1`

Left to right text is written vertically from top to bottom.

Right to left text is written vertically from bottom to top.

----

flags **JustificationFlag**: [🔗](class_textserver.md)

[JustificationFlag](class_textserver.md) **JUSTIFICATION_NONE** = `0`

Do not justify text.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_KASHIDA** = `1`

Justify text by adding and removing kashidas.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_WORD_BOUND** = `2`

Justify text by changing width of the spaces between the words.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_TRIM_EDGE_SPACES** = `4`

Remove trailing and leading spaces from the justified text.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_AFTER_LAST_TAB** = `8`

Only apply justification to the part of the text after the last tab.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_CONSTRAIN_ELLIPSIS** = `16`

Apply justification to the trimmed line with ellipsis.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_SKIP_LAST_LINE** = `32`

Do not apply justification to the last line of the paragraph.

[JustificationFlag](class_textserver.md) **JUSTIFICATION_SKIP_LAST_LINE_WITH_VISIBLE_CHARS** = `64`

Do not apply justification to the last line of the paragraph with visible characters (takes precedence over [JUSTIFICATION_SKIP_LAST_LINE](class_textserver.md)).

[JustificationFlag](class_textserver.md) **JUSTIFICATION_DO_NOT_SKIP_SINGLE_LINE** = `128`

Always apply justification to the paragraphs with a single line ([JUSTIFICATION_SKIP_LAST_LINE](class_textserver.md) and [JUSTIFICATION_SKIP_LAST_LINE_WITH_VISIBLE_CHARS](class_textserver.md) are ignored).

----

enum **AutowrapMode**: [🔗](class_textserver.md)

[AutowrapMode](class_textserver.md) **AUTOWRAP_OFF** = `0`

Autowrap is disabled.

[AutowrapMode](class_textserver.md) **AUTOWRAP_ARBITRARY** = `1`

Wraps the text inside the node's bounding rectangle by allowing to break lines at arbitrary positions, which is useful when very limited space is available.

[AutowrapMode](class_textserver.md) **AUTOWRAP_WORD** = `2`

Wraps the text inside the node's bounding rectangle by soft-breaking between words.

[AutowrapMode](class_textserver.md) **AUTOWRAP_WORD_SMART** = `3`

Behaves similarly to [AUTOWRAP_WORD](class_textserver.md), but force-breaks a word if that single word does not fit in one line.

----

flags **LineBreakFlag**: [🔗](class_textserver.md)

[LineBreakFlag](class_textserver.md) **BREAK_NONE** = `0`

Do not break the line.

[LineBreakFlag](class_textserver.md) **BREAK_MANDATORY** = `1`

Break the line at the line mandatory break characters (e.g. `"\n"`).

[LineBreakFlag](class_textserver.md) **BREAK_WORD_BOUND** = `2`

Break the line between the words.

[LineBreakFlag](class_textserver.md) **BREAK_GRAPHEME_BOUND** = `4`

Break the line between any unconnected graphemes.

[LineBreakFlag](class_textserver.md) **BREAK_ADAPTIVE** = `8`

Should be used only in conjunction with [BREAK_WORD_BOUND](class_textserver.md), break the line between any unconnected graphemes, if it's impossible to break it between the words.

[LineBreakFlag](class_textserver.md) **BREAK_TRIM_EDGE_SPACES** = `16`

**Deprecated:** Use `BREAK_TRIM_START_EDGE_SPACES | BREAK_TRIM_END_EDGE_SPACES` instead.

Remove edge spaces from the broken line segments.

[LineBreakFlag](class_textserver.md) **BREAK_TRIM_INDENT** = `32`

Subtract first line indentation width from all lines after the first one.

[LineBreakFlag](class_textserver.md) **BREAK_TRIM_START_EDGE_SPACES** = `64`

Remove spaces and line break characters from the start of broken line segments.

E.g, after line breaking, the second segment of the following text `test  \n  next`, is `next` if the flag is set, and `  next` if it is not.

[LineBreakFlag](class_textserver.md) **BREAK_TRIM_END_EDGE_SPACES** = `128`

Remove spaces and line break characters from the end of broken line segments.

E.g, after line breaking, the first segment of the following text `test  \n  next`, is `test` if the flag is set, and `test  \n` if it is not.

----

enum **VisibleCharactersBehavior**: [🔗](class_textserver.md)

[VisibleCharactersBehavior](class_textserver.md) **VC_CHARS_BEFORE_SHAPING** = `0`

Trims text before the shaping. e.g, increasing [Label.visible_characters](class_label.md) or [RichTextLabel.visible_characters](class_richtextlabel.md) value is visually identical to typing the text.

**Note:** In this mode, trimmed text is not processed at all. It is not accounted for in line breaking and size calculations.

[VisibleCharactersBehavior](class_textserver.md) **VC_CHARS_AFTER_SHAPING** = `1`

Displays glyphs that are mapped to the first [Label.visible_characters](class_label.md) or [RichTextLabel.visible_characters](class_richtextlabel.md) characters from the beginning of the text.

[VisibleCharactersBehavior](class_textserver.md) **VC_GLYPHS_AUTO** = `2`

Displays [Label.visible_ratio](class_label.md) or [RichTextLabel.visible_ratio](class_richtextlabel.md) glyphs, starting from the left or from the right, depending on [Control.layout_direction](class_control.md) value.

[VisibleCharactersBehavior](class_textserver.md) **VC_GLYPHS_LTR** = `3`

Displays [Label.visible_ratio](class_label.md) or [RichTextLabel.visible_ratio](class_richtextlabel.md) glyphs, starting from the left.

[VisibleCharactersBehavior](class_textserver.md) **VC_GLYPHS_RTL** = `4`

Displays [Label.visible_ratio](class_label.md) or [RichTextLabel.visible_ratio](class_richtextlabel.md) glyphs, starting from the right.

----

enum **OverrunBehavior**: [🔗](class_textserver.md)

[OverrunBehavior](class_textserver.md) **OVERRUN_NO_TRIMMING** = `0`

No text trimming is performed.

[OverrunBehavior](class_textserver.md) **OVERRUN_TRIM_CHAR** = `1`

Trims the text per character.

[OverrunBehavior](class_textserver.md) **OVERRUN_TRIM_WORD** = `2`

Trims the text per word.

[OverrunBehavior](class_textserver.md) **OVERRUN_TRIM_ELLIPSIS** = `3`

Trims the text per character and adds an ellipsis to indicate that parts are hidden if trimmed text is 6 characters or longer.

[OverrunBehavior](class_textserver.md) **OVERRUN_TRIM_WORD_ELLIPSIS** = `4`

Trims the text per word and adds an ellipsis to indicate that parts are hidden if trimmed text is 6 characters or longer.

[OverrunBehavior](class_textserver.md) **OVERRUN_TRIM_ELLIPSIS_FORCE** = `5`

Trims the text per character and adds an ellipsis to indicate that parts are hidden regardless of trimmed text length.

[OverrunBehavior](class_textserver.md) **OVERRUN_TRIM_WORD_ELLIPSIS_FORCE** = `6`

Trims the text per word and adds an ellipsis to indicate that parts are hidden regardless of trimmed text length.

----

flags **TextOverrunFlag**: [🔗](class_textserver.md)

[TextOverrunFlag](class_textserver.md) **OVERRUN_NO_TRIM** = `0`

No trimming is performed.

[TextOverrunFlag](class_textserver.md) **OVERRUN_TRIM** = `1`

Trims the text when it exceeds the given width.

[TextOverrunFlag](class_textserver.md) **OVERRUN_TRIM_WORD_ONLY** = `2`

Trims the text per word instead of per grapheme.

[TextOverrunFlag](class_textserver.md) **OVERRUN_ADD_ELLIPSIS** = `4`

Determines whether an ellipsis should be added at the end of the text.

[TextOverrunFlag](class_textserver.md) **OVERRUN_ENFORCE_ELLIPSIS** = `8`

Determines whether the ellipsis at the end of the text is enforced and may not be hidden.

[TextOverrunFlag](class_textserver.md) **OVERRUN_JUSTIFICATION_AWARE** = `16`

Accounts for the text being justified before attempting to trim it (see [JustificationFlag](class_textserver.md)).

[TextOverrunFlag](class_textserver.md) **OVERRUN_SHORT_STRING_ELLIPSIS** = `32`

Determines whether the ellipsis should be added regardless of the string length, otherwise it is added only if the string is 6 characters or longer.

----

flags **GraphemeFlag**: [🔗](class_textserver.md)

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_VALID** = `1`

Grapheme is supported by the font, and can be drawn.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_RTL** = `2`

Grapheme is part of right-to-left or bottom-to-top run.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_VIRTUAL** = `4`

Grapheme is not part of source text, it was added by justification process.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_SPACE** = `8`

Grapheme is whitespace.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_BREAK_HARD** = `16`

Grapheme is mandatory break point (e.g. `"\n"`).

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_BREAK_SOFT** = `32`

Grapheme is optional break point (e.g. space).

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_TAB** = `64`

Grapheme is the tabulation character.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_ELONGATION** = `128`

Grapheme is kashida.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_PUNCTUATION** = `256`

Grapheme is punctuation character.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_UNDERSCORE** = `512`

Grapheme is underscore character.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_CONNECTED** = `1024`

Grapheme is connected to the previous grapheme. Breaking line before this grapheme is not safe.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_SAFE_TO_INSERT_TATWEEL** = `2048`

It is safe to insert a U+0640 before this grapheme for elongation.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_EMBEDDED_OBJECT** = `4096`

Grapheme is an object replacement character for the embedded object.

[GraphemeFlag](class_textserver.md) **GRAPHEME_IS_SOFT_HYPHEN** = `8192`

Grapheme is a soft hyphen.

----

enum **Hinting**: [🔗](class_textserver.md)

[Hinting](class_textserver.md) **HINTING_NONE** = `0`

Disables font hinting (smoother but less crisp).

[Hinting](class_textserver.md) **HINTING_LIGHT** = `1`

Use the light font hinting mode.

[Hinting](class_textserver.md) **HINTING_NORMAL** = `2`

Use the default font hinting mode (crisper but less smooth).

**Note:** This hinting mode changes both horizontal and vertical glyph metrics. If applied to monospace font, some glyphs might have different width.

----

enum **SubpixelPositioning**: [🔗](class_textserver.md)

[SubpixelPositioning](class_textserver.md) **SUBPIXEL_POSITIONING_DISABLED** = `0`

Glyph horizontal position is rounded to the whole pixel size, each glyph is rasterized once.

[SubpixelPositioning](class_textserver.md) **SUBPIXEL_POSITIONING_AUTO** = `1`

Glyph horizontal position is rounded based on font size.

- To one quarter of the pixel size if font size is smaller or equal to [SUBPIXEL_POSITIONING_ONE_QUARTER_MAX_SIZE](class_textserver.md).

- To one half of the pixel size if font size is smaller or equal to [SUBPIXEL_POSITIONING_ONE_HALF_MAX_SIZE](class_textserver.md).

- To the whole pixel size for larger fonts.

[SubpixelPositioning](class_textserver.md) **SUBPIXEL_POSITIONING_ONE_HALF** = `2`

Glyph horizontal position is rounded to one half of the pixel size, each glyph is rasterized up to two times.

[SubpixelPositioning](class_textserver.md) **SUBPIXEL_POSITIONING_ONE_QUARTER** = `3`

Glyph horizontal position is rounded to one quarter of the pixel size, each glyph is rasterized up to four times.

[SubpixelPositioning](class_textserver.md) **SUBPIXEL_POSITIONING_ONE_HALF_MAX_SIZE** = `20`

Maximum font size which will use "one half of the pixel" subpixel positioning in [SUBPIXEL_POSITIONING_AUTO](class_textserver.md) mode.

[SubpixelPositioning](class_textserver.md) **SUBPIXEL_POSITIONING_ONE_QUARTER_MAX_SIZE** = `16`

Maximum font size which will use "one quarter of the pixel" subpixel positioning in [SUBPIXEL_POSITIONING_AUTO](class_textserver.md) mode.

----

enum **Feature**: [🔗](class_textserver.md)

[Feature](class_textserver.md) **FEATURE_SIMPLE_LAYOUT** = `1`

TextServer supports simple text layouts.

[Feature](class_textserver.md) **FEATURE_BIDI_LAYOUT** = `2`

TextServer supports bidirectional text layouts.

[Feature](class_textserver.md) **FEATURE_VERTICAL_LAYOUT** = `4`

TextServer supports vertical layouts.

[Feature](class_textserver.md) **FEATURE_SHAPING** = `8`

TextServer supports complex text shaping.

[Feature](class_textserver.md) **FEATURE_KASHIDA_JUSTIFICATION** = `16`

TextServer supports justification using kashidas.

[Feature](class_textserver.md) **FEATURE_BREAK_ITERATORS** = `32`

TextServer supports complex line/word breaking rules (e.g. dictionary based).

[Feature](class_textserver.md) **FEATURE_FONT_BITMAP** = `64`

TextServer supports loading bitmap fonts.

[Feature](class_textserver.md) **FEATURE_FONT_DYNAMIC** = `128`

TextServer supports loading dynamic (TrueType, OpeType, etc.) fonts.

[Feature](class_textserver.md) **FEATURE_FONT_MSDF** = `256`

TextServer supports multichannel signed distance field dynamic font rendering.

[Feature](class_textserver.md) **FEATURE_FONT_SYSTEM** = `512`

TextServer supports loading system fonts.

[Feature](class_textserver.md) **FEATURE_FONT_VARIABLE** = `1024`

TextServer supports variable fonts.

[Feature](class_textserver.md) **FEATURE_CONTEXT_SENSITIVE_CASE_CONVERSION** = `2048`

TextServer supports locale dependent and context sensitive case conversion.

[Feature](class_textserver.md) **FEATURE_USE_SUPPORT_DATA** = `4096`

TextServer require external data file for some features, see [load_support_data()](class_textserver.md).

[Feature](class_textserver.md) **FEATURE_UNICODE_IDENTIFIERS** = `8192`

TextServer supports UAX #31 identifier validation, see [is_valid_identifier()](class_textserver.md).

[Feature](class_textserver.md) **FEATURE_UNICODE_SECURITY** = `16384`

TextServer supports [Unicode Technical Report #36](https://unicode.org/reports/tr36/) and [Unicode Technical Standard #39](https://unicode.org/reports/tr39/) based spoof detection features.

----

enum **ContourPointTag**: [🔗](class_textserver.md)

[ContourPointTag](class_textserver.md) **CONTOUR_CURVE_TAG_ON** = `1`

Contour point is on the curve.

[ContourPointTag](class_textserver.md) **CONTOUR_CURVE_TAG_OFF_CONIC** = `0`

Contour point isn't on the curve, but serves as a control point for a conic (quadratic) Bézier arc.

[ContourPointTag](class_textserver.md) **CONTOUR_CURVE_TAG_OFF_CUBIC** = `2`

Contour point isn't on the curve, but serves as a control point for a cubic Bézier arc.

----

enum **SpacingType**: [🔗](class_textserver.md)

[SpacingType](class_textserver.md) **SPACING_GLYPH** = `0`

Spacing for each glyph.

[SpacingType](class_textserver.md) **SPACING_SPACE** = `1`

Spacing for the space character.

[SpacingType](class_textserver.md) **SPACING_TOP** = `2`

Spacing at the top of the line.

[SpacingType](class_textserver.md) **SPACING_BOTTOM** = `3`

Spacing at the bottom of the line.

[SpacingType](class_textserver.md) **SPACING_MAX** = `4`

Represents the size of the [SpacingType](class_textserver.md) enum.

----

flags **FontStyle**: [🔗](class_textserver.md)

[FontStyle](class_textserver.md) **FONT_BOLD** = `1`

Font is bold.

[FontStyle](class_textserver.md) **FONT_ITALIC** = `2`

Font is italic or oblique.

[FontStyle](class_textserver.md) **FONT_FIXED_WIDTH** = `4`

Font has fixed-width characters (also known as monospace).

----

enum **StructuredTextParser**: [🔗](class_textserver.md)

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_DEFAULT** = `0`

Use default Unicode BiDi algorithm.

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_URI** = `1`

BiDi override for URI.

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_FILE** = `2`

BiDi override for file path.

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_EMAIL** = `3`

BiDi override for email.

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_LIST** = `4`

BiDi override for lists. Structured text options: list separator [String](class_string.md).

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_GDSCRIPT** = `5`

BiDi override for GDScript.

[StructuredTextParser](class_textserver.md) **STRUCTURED_TEXT_CUSTOM** = `6`

User defined structured text BiDi override function.

----

enum **FixedSizeScaleMode**: [🔗](class_textserver.md)

[FixedSizeScaleMode](class_textserver.md) **FIXED_SIZE_SCALE_DISABLE** = `0`

Bitmap font is not scaled.

[FixedSizeScaleMode](class_textserver.md) **FIXED_SIZE_SCALE_INTEGER_ONLY** = `1`

Bitmap font is scaled to the closest integer multiple of the font's fixed size. This is the recommended option for pixel art fonts.

[FixedSizeScaleMode](class_textserver.md) **FIXED_SIZE_SCALE_ENABLED** = `2`

Bitmap font is scaled to an arbitrary (fractional) size. This is the recommended option for non-pixel art fonts.

----

## Method Descriptions

[RID](class_rid.md) **create_font**() [🔗](class_textserver.md)

Creates a new, empty font cache entry resource. To free the resulting resource, use the [free_rid()](class_textserver.md) method.

----

[RID](class_rid.md) **create_font_linked_variation**(font_rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Creates a new variation existing font which is reusing the same glyph cache and font data. To free the resulting resource, use the [free_rid()](class_textserver.md) method.

----

[RID](class_rid.md) **create_shaped_text**(direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0) [🔗](class_textserver.md)

Creates a new buffer for complex text layout, with the given `direction` and `orientation`. To free the resulting buffer, use [free_rid()](class_textserver.md) method.

**Note:** Direction is ignored if server does not support [FEATURE_BIDI_LAYOUT](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

**Note:** Orientation is ignored if server does not support [FEATURE_VERTICAL_LAYOUT](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

----

|void| **draw_hex_code_box**(canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md)) |const| [🔗](class_textserver.md)

Draws box displaying character hexadecimal code. Used for replacing missing characters.

----

|void| **font_clear_glyphs**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) [🔗](class_textserver.md)

Removes all rendered glyph information from the cache entry.

**Note:** This function will not remove textures associated with the glyphs, use [font_remove_texture()](class_textserver.md) to remove them manually.

----

|void| **font_clear_kerning_map**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) [🔗](class_textserver.md)

Removes all kerning overrides.

----

|void| **font_clear_size_cache**(font_rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Removes all font sizes from the cache entry.

----

|void| **font_clear_system_fallback_cache**() [🔗](class_textserver.md)

Frees all automatically loaded system fonts.

----

|void| **font_clear_textures**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) [🔗](class_textserver.md)

Removes all textures from font cache entry.

**Note:** This function will not remove glyphs associated with the texture, use [font_remove_glyph()](class_textserver.md) to remove them manually.

----

|void| **font_draw_glyph**(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textserver.md)

Draws single glyph into a canvas item at the position, using `font_rid` at the size `size`. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

**Note:** Glyph index is specific to the font, use glyphs indices returned by [shaped_text_get_glyphs()](class_textserver.md) or [font_get_glyph_index()](class_textserver.md).

**Note:** If there are pending glyphs to render, calling this function might trigger the texture cache update.

----

|void| **font_draw_glyph_outline**(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), outline_size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textserver.md)

Draws single glyph outline of size `outline_size` into a canvas item at the position, using `font_rid` at the size `size`. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

**Note:** Glyph index is specific to the font, use glyphs indices returned by [shaped_text_get_glyphs()](class_textserver.md) or [font_get_glyph_index()](class_textserver.md).

**Note:** If there are pending glyphs to render, calling this function might trigger the texture cache update.

----

[FontAntialiasing](class_textserver.md) **font_get_antialiasing**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font anti-aliasing mode.

----

[float](class_float.md) **font_get_ascent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the font ascent (number of pixels above the baseline).

----

[float](class_float.md) **font_get_baseline_offset**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns extra baseline offset (as a fraction of font height).

----

[int](class_int.md) **font_get_char_from_glyph_index**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns character code associated with `glyph_index`, or `0` if `glyph_index` is invalid. See [font_get_glyph_index()](class_textserver.md).

----

[float](class_float.md) **font_get_descent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the font descent (number of pixels below the baseline).

----

[bool](class_bool.md) **font_get_disable_embedded_bitmaps**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns whether the font's embedded bitmap loading is disabled.

----

[float](class_float.md) **font_get_embolden**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font embolden strength.

----

[int](class_int.md) **font_get_face_count**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns number of faces in the TrueType / OpenType collection.

----

[int](class_int.md) **font_get_face_index**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns an active face index in the TrueType / OpenType collection.

----

[int](class_int.md) **font_get_fixed_size**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns bitmap font fixed size.

----

[FixedSizeScaleMode](class_textserver.md) **font_get_fixed_size_scale_mode**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns bitmap font scaling mode.

----

[bool](class_bool.md) **font_get_generate_mipmaps**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if font texture mipmap generation is enabled.

----

[float](class_float.md) **font_get_global_oversampling**() |const| [🔗](class_textserver.md)

**Deprecated:** Use [Viewport](class_viewport.md) oversampling, or the `oversampling` argument of the `draw_*` methods instead.

This method does nothing and always returns `1.0`.

----

[Vector2](class_vector2.md) **font_get_glyph_advance**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns glyph advance (offset of the next glyph).

**Note:** Advance for glyphs outlines is the same as the base glyph advance and is not saved.

----

[Dictionary](class_dictionary.md) **font_get_glyph_contours**(font\: [RID](class_rid.md), size\: [int](class_int.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns outline contours of the glyph as a [Dictionary](class_dictionary.md) with the following contents:

`points`         - [PackedVector3Array](class_packedvector3array.md), containing outline points. `x` and `y` are point coordinates. `z` is the type of the point, using the [ContourPointTag](class_textserver.md) values.

`contours`       - [PackedInt32Array](class_packedint32array.md), containing indices the end points of each contour.

`orientation`    - [bool](class_bool.md), contour orientation. If `true`, clockwise contours must be filled.

- Two successive [CONTOUR_CURVE_TAG_ON](class_textserver.md) points indicate a line segment.

- One [CONTOUR_CURVE_TAG_OFF_CONIC](class_textserver.md) point between two [CONTOUR_CURVE_TAG_ON](class_textserver.md) points indicates a single conic (quadratic) Bézier arc.

- Two [CONTOUR_CURVE_TAG_OFF_CUBIC](class_textserver.md) points between two [CONTOUR_CURVE_TAG_ON](class_textserver.md) points indicate a single cubic Bézier arc.

- Two successive [CONTOUR_CURVE_TAG_OFF_CONIC](class_textserver.md) points indicate two successive conic (quadratic) Bézier arcs with a virtual [CONTOUR_CURVE_TAG_ON](class_textserver.md) point at their middle.

- Each contour is closed. The last point of a contour uses the first point of a contour as its next point, and vice versa. The first point can be [CONTOUR_CURVE_TAG_OFF_CONIC](class_textserver.md) point.

----

[int](class_int.md) **font_get_glyph_index**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), char\: [int](class_int.md), variation_selector\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the glyph index of a `char`, optionally modified by the `variation_selector`. See [font_get_char_from_glyph_index()](class_textserver.md).

----

[PackedInt32Array](class_packedint32array.md) **font_get_glyph_list**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |const| [🔗](class_textserver.md)

Returns list of rendered glyphs in the cache entry.

----

[Vector2](class_vector2.md) **font_get_glyph_offset**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns glyph offset from the baseline.

----

[Vector2](class_vector2.md) **font_get_glyph_size**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns size of the glyph.

----

[int](class_int.md) **font_get_glyph_texture_idx**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns index of the cache texture containing the glyph.

----

[RID](class_rid.md) **font_get_glyph_texture_rid**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns resource ID of the cache texture containing the glyph.

**Note:** If there are pending glyphs to render, calling this function might trigger the texture cache update.

----

[Vector2](class_vector2.md) **font_get_glyph_texture_size**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns size of the cache texture containing the glyph.

**Note:** If there are pending glyphs to render, calling this function might trigger the texture cache update.

----

[Rect2](class_rect2.md) **font_get_glyph_uv_rect**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns rectangle in the cache texture containing the glyph.

----

[Hinting](class_textserver.md) **font_get_hinting**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the font hinting mode. Used by dynamic fonts only.

----

[bool](class_bool.md) **font_get_keep_rounding_remainders**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns glyph position rounding behavior. If set to `true`, when aligning glyphs to the pixel boundaries rounding remainders are accumulated to ensure more uniform glyph distribution. This setting has no effect if subpixel positioning is enabled.

----

[Vector2](class_vector2.md) **font_get_kerning**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) |const| [🔗](class_textserver.md)

Returns kerning for the pair of glyphs.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **font_get_kerning_list**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns list of the kerning overrides.

----

[bool](class_bool.md) **font_get_language_support_override**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) [🔗](class_textserver.md)

Returns `true` if support override is enabled for the `language`.

----

[PackedStringArray](class_packedstringarray.md) **font_get_language_support_overrides**(font_rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Returns list of language support overrides.

----

[int](class_int.md) **font_get_msdf_pixel_range**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the width of the range around the shape between the minimum and maximum representable signed distance.

----

[int](class_int.md) **font_get_msdf_size**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns source font size used to generate MSDF textures.

----

[String](class_string.md) **font_get_name**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font family name.

----

[Dictionary](class_dictionary.md) **font_get_opentype_feature_overrides**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font OpenType feature set override.

----

[Dictionary](class_dictionary.md) **font_get_ot_name_strings**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns [Dictionary](class_dictionary.md) with OpenType font name strings (localized font names, version, description, license information, sample text, etc.).

----

[float](class_float.md) **font_get_oversampling**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns oversampling factor override. If set to a positive value, overrides the oversampling factor of the viewport this font is used in. See [Viewport.oversampling](class_viewport.md). This value doesn't override the `oversampling` parameter of `draw_*` methods. Used by dynamic fonts only.

----

[PackedColorArray](class_packedcolorarray.md) **font_get_palette_colors**(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the array in the predefined color palette at `index`. Palette contains all colors used to render font glyphs. Each palette has the same number of colors. Colors can be overridden using [font_set_palette_custom_colors()](class_textserver.md).

----

[int](class_int.md) **font_get_palette_count**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the number of predefined color palettes. Palette contains all colors used to render font glyphs. Each palette has the same number of colors.

----

[PackedColorArray](class_packedcolorarray.md) **font_get_palette_custom_colors**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns array of custom colors to override predefined palette.

----

[String](class_string.md) **font_get_palette_name**(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the name of the predefined color palette at `index`. Palette contains all colors used to render font glyphs. Each palette has the same number of colors.

----

[float](class_float.md) **font_get_scale**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns scaling factor of the color bitmap font.

----

[bool](class_bool.md) **font_get_script_support_override**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) [🔗](class_textserver.md)

Returns `true` if support override is enabled for the `script`.

----

[PackedStringArray](class_packedstringarray.md) **font_get_script_support_overrides**(font_rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Returns list of script support overrides.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **font_get_size_cache_info**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font cache information, each entry contains the following fields: `Vector2i size_px` - font size in pixels, `float viewport_oversampling` - viewport oversampling factor, `int glyphs` - number of rendered glyphs, `int textures` - number of used textures, `int textures_size` - size of texture data in bytes.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **font_get_size_cache_list**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns list of the font sizes in the cache. Each size is [Vector2i](class_vector2i.md) with font size and outline size.

----

[int](class_int.md) **font_get_spacing**(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) |const| [🔗](class_textserver.md)

Returns the spacing for `spacing` in pixels (not relative to the font size).

----

[int](class_int.md) **font_get_stretch**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

----

|bitfield|\[[FontStyle](class_textserver.md)\] **font_get_style**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font style flags.

----

[String](class_string.md) **font_get_style_name**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font style name.

----

[SubpixelPositioning](class_textserver.md) **font_get_subpixel_positioning**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns font subpixel glyph positioning mode.

----

[String](class_string.md) **font_get_supported_chars**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns a string containing all the characters available in the font.

----

[PackedInt32Array](class_packedint32array.md) **font_get_supported_glyphs**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns an array containing all glyph indices in the font.

----

[int](class_int.md) **font_get_texture_count**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |const| [🔗](class_textserver.md)

Returns number of textures used by font cache entry.

----

[Image](class_image.md) **font_get_texture_image**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns font cache texture image data.

----

[PackedInt32Array](class_packedint32array.md) **font_get_texture_offsets**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns array containing glyph packing data.

----

[Transform2D](class_transform2d.md) **font_get_transform**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns 2D transform applied to the font outlines.

----

[float](class_float.md) **font_get_underline_position**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **font_get_underline_thickness**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns thickness of the underline in pixels.

----

[int](class_int.md) **font_get_used_palette**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns used palette index.

----

[Dictionary](class_dictionary.md) **font_get_variation_coordinates**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns variation coordinates for the specified font cache entry. See [font_supported_variation_list()](class_textserver.md) for more info.

----

[int](class_int.md) **font_get_weight**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

----

[bool](class_bool.md) **font_has_char**(font_rid\: [RID](class_rid.md), char\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns `true` if a Unicode `char` is available in the font.

----

[bool](class_bool.md) **font_is_allow_system_fallback**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if system fonts can be automatically used as fallbacks.

----

[bool](class_bool.md) **font_is_force_autohinter**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if auto-hinting is supported and preferred over font built-in hinting. Used by dynamic fonts only.

----

[bool](class_bool.md) **font_is_language_supported**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Returns `true` if the font supports the given language (as a [ISO 639](https://en.wikipedia.org/wiki/ISO_639-1) code).

----

[bool](class_bool.md) **font_is_modulate_color_glyphs**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if color modulation is applied when drawing the font's colored glyphs.

----

[bool](class_bool.md) **font_is_multichannel_signed_distance_field**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if glyphs of all sizes are rendered using single multichannel signed distance field generated from the dynamic font vector data.

----

[bool](class_bool.md) **font_is_script_supported**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Returns `true` if the font supports the given script (as a [ISO 15924](https://en.wikipedia.org/wiki/ISO_15924) code).

----

|void| **font_remove_glyph**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) [🔗](class_textserver.md)

Removes specified rendered glyph information from the cache entry.

**Note:** This function will not remove textures associated with the glyphs, use [font_remove_texture()](class_textserver.md) to remove them manually.

----

|void| **font_remove_kerning**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) [🔗](class_textserver.md)

Removes kerning override for the pair of glyphs.

----

|void| **font_remove_language_support_override**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) [🔗](class_textserver.md)

Remove language support override.

----

|void| **font_remove_script_support_override**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) [🔗](class_textserver.md)

Removes script support override.

----

|void| **font_remove_size_cache**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) [🔗](class_textserver.md)

Removes specified font size from the cache entry.

----

|void| **font_remove_texture**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) [🔗](class_textserver.md)

Removes specified texture from the cache entry.

**Note:** This function will not remove glyphs associated with the texture, remove them manually, using [font_remove_glyph()](class_textserver.md).

----

|void| **font_render_glyph**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) [🔗](class_textserver.md)

Renders specified glyph to the font cache texture.

----

|void| **font_render_range**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), start\: [int](class_int.md), end\: [int](class_int.md)) [🔗](class_textserver.md)

Renders the range of characters to the font cache texture.

----

|void| **font_set_allow_system_fallback**(font_rid\: [RID](class_rid.md), allow_system_fallback\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true`, system fonts can be automatically used as fallbacks.

----

|void| **font_set_antialiasing**(font_rid\: [RID](class_rid.md), antialiasing\: [FontAntialiasing](class_textserver.md)) [🔗](class_textserver.md)

Sets font anti-aliasing mode.

----

|void| **font_set_ascent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), ascent\: [float](class_float.md)) [🔗](class_textserver.md)

Sets the font ascent (number of pixels above the baseline).

----

|void| **font_set_baseline_offset**(font_rid\: [RID](class_rid.md), baseline_offset\: [float](class_float.md)) [🔗](class_textserver.md)

Sets extra baseline offset (as a fraction of font height).

----

|void| **font_set_data**(font_rid\: [RID](class_rid.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_textserver.md)

Sets font source data, e.g contents of the dynamic font source file.

----

|void| **font_set_descent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), descent\: [float](class_float.md)) [🔗](class_textserver.md)

Sets the font descent (number of pixels below the baseline).

----

|void| **font_set_disable_embedded_bitmaps**(font_rid\: [RID](class_rid.md), disable_embedded_bitmaps\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true`, embedded font bitmap loading is disabled (bitmap-only and color fonts ignore this property).

----

|void| **font_set_embolden**(font_rid\: [RID](class_rid.md), strength\: [float](class_float.md)) [🔗](class_textserver.md)

Sets font embolden strength. If `strength` is not equal to zero, emboldens the font outlines. Negative values reduce the outline thickness.

----

|void| **font_set_face_index**(font_rid\: [RID](class_rid.md), face_index\: [int](class_int.md)) [🔗](class_textserver.md)

Sets an active face index in the TrueType / OpenType collection.

----

|void| **font_set_fixed_size**(font_rid\: [RID](class_rid.md), fixed_size\: [int](class_int.md)) [🔗](class_textserver.md)

Sets bitmap font fixed size. If set to value greater than zero, same cache entry will be used for all font sizes.

----

|void| **font_set_fixed_size_scale_mode**(font_rid\: [RID](class_rid.md), fixed_size_scale_mode\: [FixedSizeScaleMode](class_textserver.md)) [🔗](class_textserver.md)

Sets bitmap font scaling mode. This property is used only if `fixed_size` is greater than zero.

----

|void| **font_set_force_autohinter**(font_rid\: [RID](class_rid.md), force_autohinter\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true` auto-hinting is preferred over font built-in hinting.

----

|void| **font_set_generate_mipmaps**(font_rid\: [RID](class_rid.md), generate_mipmaps\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true` font texture mipmap generation is enabled.

----

|void| **font_set_global_oversampling**(oversampling\: [float](class_float.md)) [🔗](class_textserver.md)

**Deprecated:** Use [Viewport](class_viewport.md) oversampling, or the `oversampling` argument of the `draw_*` methods instead.

This method does nothing.

----

|void| **font_set_glyph_advance**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md), advance\: [Vector2](class_vector2.md)) [🔗](class_textserver.md)

Sets glyph advance (offset of the next glyph).

**Note:** Advance for glyphs outlines is the same as the base glyph advance and is not saved.

----

|void| **font_set_glyph_offset**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) [🔗](class_textserver.md)

Sets glyph offset from the baseline.

----

|void| **font_set_glyph_size**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), gl_size\: [Vector2](class_vector2.md)) [🔗](class_textserver.md)

Sets size of the glyph.

----

|void| **font_set_glyph_texture_idx**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), texture_idx\: [int](class_int.md)) [🔗](class_textserver.md)

Sets index of the cache texture containing the glyph.

----

|void| **font_set_glyph_uv_rect**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), uv_rect\: [Rect2](class_rect2.md)) [🔗](class_textserver.md)

Sets rectangle in the cache texture containing the glyph.

----

|void| **font_set_hinting**(font_rid\: [RID](class_rid.md), hinting\: [Hinting](class_textserver.md)) [🔗](class_textserver.md)

Sets font hinting mode. Used by dynamic fonts only.

----

|void| **font_set_keep_rounding_remainders**(font_rid\: [RID](class_rid.md), keep_rounding_remainders\: [bool](class_bool.md)) [🔗](class_textserver.md)

Sets glyph position rounding behavior. If set to `true`, when aligning glyphs to the pixel boundaries rounding remainders are accumulated to ensure more uniform glyph distribution. This setting has no effect if subpixel positioning is enabled.

----

|void| **font_set_kerning**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md), kerning\: [Vector2](class_vector2.md)) [🔗](class_textserver.md)

Sets kerning for the pair of glyphs.

----

|void| **font_set_language_support_override**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md), supported\: [bool](class_bool.md)) [🔗](class_textserver.md)

Adds override for [font_is_language_supported()](class_textserver.md).

----

|void| **font_set_modulate_color_glyphs**(font_rid\: [RID](class_rid.md), modulate\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true`, color modulation is applied when drawing colored glyphs, otherwise it's applied to the monochrome glyphs only.

----

|void| **font_set_msdf_pixel_range**(font_rid\: [RID](class_rid.md), msdf_pixel_range\: [int](class_int.md)) [🔗](class_textserver.md)

Sets the width of the range around the shape between the minimum and maximum representable signed distance.

----

|void| **font_set_msdf_size**(font_rid\: [RID](class_rid.md), msdf_size\: [int](class_int.md)) [🔗](class_textserver.md)

Sets source font size used to generate MSDF textures.

----

|void| **font_set_multichannel_signed_distance_field**(font_rid\: [RID](class_rid.md), msdf\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true`, glyphs of all sizes are rendered using single multichannel signed distance field generated from the dynamic font vector data. MSDF rendering allows displaying the font at any scaling factor without blurriness, and without incurring a CPU cost when the font size changes (since the font no longer needs to be rasterized on the CPU). As a downside, font hinting is not available with MSDF. The lack of font hinting may result in less crisp and less readable fonts at small sizes.

**Note:** MSDF font rendering does not render glyphs with overlapping shapes correctly. Overlapping shapes are not valid per the OpenType standard, but are still commonly found in many font files, especially those converted by Google Fonts. To avoid issues with overlapping glyphs, consider downloading the font file directly from the type foundry instead of relying on Google Fonts.

----

|void| **font_set_name**(font_rid\: [RID](class_rid.md), name\: [String](class_string.md)) [🔗](class_textserver.md)

Sets the font family name.

----

|void| **font_set_opentype_feature_overrides**(font_rid\: [RID](class_rid.md), overrides\: [Dictionary](class_dictionary.md)) [🔗](class_textserver.md)

Sets font OpenType feature set override.

----

|void| **font_set_oversampling**(font_rid\: [RID](class_rid.md), oversampling\: [float](class_float.md)) [🔗](class_textserver.md)

If set to a positive value, overrides the oversampling factor of the viewport this font is used in. See [Viewport.oversampling](class_viewport.md). This value doesn't override the `oversampling` parameter of `draw_*` methods. Used by dynamic fonts only.

----

|void| **font_set_palette_custom_colors**(font_rid\: [RID](class_rid.md), colors\: [PackedColorArray](class_packedcolorarray.md)) [🔗](class_textserver.md)

Sets array of custom colors to override predefined palette. Set to empty array to reset overrides. Use `Color(0, 0, 0, 0)`, to keep predefined palette color at specific position.

----

|void| **font_set_scale**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), scale\: [float](class_float.md)) [🔗](class_textserver.md)

Sets scaling factor of the color bitmap font.

----

|void| **font_set_script_support_override**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md), supported\: [bool](class_bool.md)) [🔗](class_textserver.md)

Adds override for [font_is_script_supported()](class_textserver.md).

----

|void| **font_set_spacing**(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) [🔗](class_textserver.md)

Sets the spacing for `spacing` to `value` in pixels (not relative to the font size).

----

|void| **font_set_stretch**(font_rid\: [RID](class_rid.md), weight\: [int](class_int.md)) [🔗](class_textserver.md)

Sets font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

**Note:** This value is used for font matching only and will not affect font rendering. Use [font_set_face_index()](class_textserver.md), [font_set_variation_coordinates()](class_textserver.md), or [font_set_transform()](class_textserver.md) instead.

----

|void| **font_set_style**(font_rid\: [RID](class_rid.md), style\: |bitfield|\[[FontStyle](class_textserver.md)\]) [🔗](class_textserver.md)

Sets the font style flags.

**Note:** This value is used for font matching only and will not affect font rendering. Use [font_set_face_index()](class_textserver.md), [font_set_variation_coordinates()](class_textserver.md), [font_set_embolden()](class_textserver.md), or [font_set_transform()](class_textserver.md) instead.

----

|void| **font_set_style_name**(font_rid\: [RID](class_rid.md), name\: [String](class_string.md)) [🔗](class_textserver.md)

Sets the font style name.

----

|void| **font_set_subpixel_positioning**(font_rid\: [RID](class_rid.md), subpixel_positioning\: [SubpixelPositioning](class_textserver.md)) [🔗](class_textserver.md)

Sets font subpixel glyph positioning mode.

----

|void| **font_set_texture_image**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), image\: [Image](class_image.md)) [🔗](class_textserver.md)

Sets font cache texture image data.

----

|void| **font_set_texture_offsets**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), offset\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_textserver.md)

Sets array containing glyph packing data.

----

|void| **font_set_transform**(font_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) [🔗](class_textserver.md)

Sets 2D transform, applied to the font outlines, can be used for slanting, flipping, and rotating glyphs.

For example, to simulate italic typeface by slanting, apply the following transform `Transform2D(1.0, slant, 0.0, 1.0, 0.0, 0.0)`.

----

|void| **font_set_underline_position**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_position\: [float](class_float.md)) [🔗](class_textserver.md)

Sets pixel offset of the underline below the baseline.

----

|void| **font_set_underline_thickness**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_thickness\: [float](class_float.md)) [🔗](class_textserver.md)

Sets thickness of the underline in pixels.

----

|void| **font_set_used_palette**(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) [🔗](class_textserver.md)

Sets used palette index.

----

|void| **font_set_variation_coordinates**(font_rid\: [RID](class_rid.md), variation_coordinates\: [Dictionary](class_dictionary.md)) [🔗](class_textserver.md)

Sets variation coordinates for the specified font cache entry. See [font_supported_variation_list()](class_textserver.md) for more info.

----

|void| **font_set_weight**(font_rid\: [RID](class_rid.md), weight\: [int](class_int.md)) [🔗](class_textserver.md)

Sets weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

**Note:** This value is used for font matching only and will not affect font rendering. Use [font_set_face_index()](class_textserver.md), [font_set_variation_coordinates()](class_textserver.md), or [font_set_embolden()](class_textserver.md) instead.

----

[Dictionary](class_dictionary.md) **font_supported_feature_list**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the dictionary of the supported OpenType features.

----

[Dictionary](class_dictionary.md) **font_supported_variation_list**(font_rid\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the dictionary of the supported OpenType variation coordinates.

----

[String](class_string.md) **format_number**(number\: [String](class_string.md), language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

**Deprecated:** Use [TranslationServer.format_number()](class_translationserver.md) instead.

Converts a number from Western Arabic (0..9) to the numeral system used in the given `language`.

If `language` is an empty string, the active locale will be used.

----

|void| **free_rid**(rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Frees an object created by this **TextServer**.

----

[int](class_int.md) **get_features**() |const| [🔗](class_textserver.md)

Returns text server features, see [Feature](class_textserver.md).

----

[Vector2](class_vector2.md) **get_hex_code_box_size**(size\: [int](class_int.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns size of the replacement character (box with character hexadecimal code that is drawn in place of invalid characters).

----

[String](class_string.md) **get_name**() |const| [🔗](class_textserver.md)

Returns the name of the server interface.

----

[String](class_string.md) **get_short_name**() |const| [🔗](class_textserver.md)

Returns the short name of the server interface. This short name can be used as a value for the `--text-driver` [command line argument](../tutorials/editor/command_line_tutorial.md) (the full name is also supported for compatibility, but it must be quoted if it contains spaces).

----

[PackedByteArray](class_packedbytearray.md) **get_support_data**() |const| [🔗](class_textserver.md)

Returns default TextServer database (e.g. ICU break iterators and dictionaries).

----

[String](class_string.md) **get_support_data_filename**() |const| [🔗](class_textserver.md)

Returns default TextServer database (e.g. ICU break iterators and dictionaries) filename.

----

[String](class_string.md) **get_support_data_info**() |const| [🔗](class_textserver.md)

Returns TextServer database (e.g. ICU break iterators and dictionaries) description.

----

[bool](class_bool.md) **has**(rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Returns `true` if `rid` is valid resource owned by this text server.

----

[bool](class_bool.md) **has_feature**(feature\: [Feature](class_textserver.md)) |const| [🔗](class_textserver.md)

Returns `true` if the server supports a feature.

----

[int](class_int.md) **is_confusable**(string\: [String](class_string.md), dict\: [PackedStringArray](class_packedstringarray.md)) |const| [🔗](class_textserver.md)

Returns index of the first string in `dict` which is visually confusable with the `string`, or `-1` if none is found.

**Note:** This method doesn't detect invisible characters, for spoof detection use it in combination with [spoof_check()](class_textserver.md).

**Note:** Always returns `-1` if the server does not support the [FEATURE_UNICODE_SECURITY](class_textserver.md) feature.

----

[bool](class_bool.md) **is_locale_right_to_left**(locale\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Returns `true` if locale is right-to-left.

----

[bool](class_bool.md) **is_locale_using_support_data**(locale\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Returns `true` if the locale requires text server support data for line/word breaking.

----

[bool](class_bool.md) **is_valid_identifier**(string\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Returns `true` if `string` is a valid identifier.

If the text server supports the [FEATURE_UNICODE_IDENTIFIERS](class_textserver.md) feature, a valid identifier must:

- Conform to normalization form C.

- Begin with a Unicode character of class XID_Start or `"_"`.

- May contain Unicode characters of class XID_Continue in the other positions.

- Use UAX #31 recommended scripts only (mixed scripts are allowed).

If the [FEATURE_UNICODE_IDENTIFIERS](class_textserver.md) feature is not supported, a valid identifier must:

- Begin with a Unicode character of class XID_Start or `"_"`.

- May contain Unicode characters of class XID_Continue in the other positions.

----

[bool](class_bool.md) **is_valid_letter**(unicode\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns `true` if the given code point is a valid letter, i.e. it belongs to the Unicode category "L".

----

[bool](class_bool.md) **load_support_data**(filename\: [String](class_string.md)) [🔗](class_textserver.md)

Loads optional TextServer database (e.g. ICU break iterators and dictionaries).

**Note:** This function should be called before any other TextServer functions used, otherwise it won't have any effect.

----

[int](class_int.md) **name_to_tag**(name\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Converts the given readable name of a feature, variation, script, or language to an OpenType tag.

----

[String](class_string.md) **parse_number**(number\: [String](class_string.md), language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

**Deprecated:** Use [TranslationServer.parse_number()](class_translationserver.md) instead.

Converts `number` from the numeral system used in the given `language` to Western Arabic (0..9).

If `language` is an empty string, the active locale will be used.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **parse_structured_text**(parser_type\: [StructuredTextParser](class_textserver.md), args\: [Array](class_array.md), text\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Default implementation of the BiDi algorithm override function.

----

[String](class_string.md) **percent_sign**(language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

**Deprecated:** Use [TranslationServer.get_percent_sign()](class_translationserver.md) instead.

Returns the percent sign used in the given `language`.

If `language` is an empty string, the active locale will be used.

----

[bool](class_bool.md) **save_support_data**(filename\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Saves optional TextServer database (e.g. ICU break iterators and dictionaries) to the file.

**Note:** This function is used by during project export, to include TextServer database.

----

[int](class_int.md) **shaped_get_run_count**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the number of uniform text runs in the buffer.

----

[Direction](class_textserver.md) **shaped_get_run_direction**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the direction of the `index` text run (in visual order).

----

[RID](class_rid.md) **shaped_get_run_font_rid**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the font RID of the `index` text run (in visual order).

----

[int](class_int.md) **shaped_get_run_font_size**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the font size of the `index` text run (in visual order).

----

[Vector2i](class_vector2i.md) **shaped_get_run_glyph_range**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the glyph range of the `index` text run (in visual order).

----

[String](class_string.md) **shaped_get_run_language**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the language of the `index` text run (in visual order).

----

[Variant](class_variant.md) **shaped_get_run_object**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the embedded object of the `index` text run (in visual order).

----

[Vector2i](class_vector2i.md) **shaped_get_run_range**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the source text range of the `index` text run (in visual order).

----

[String](class_string.md) **shaped_get_run_text**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the source text of the `index` text run (in visual order).

----

[int](class_int.md) **shaped_get_span_count**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns number of text spans added using [shaped_text_add_string()](class_textserver.md) or [shaped_text_add_object()](class_textserver.md).

----

[Variant](class_variant.md) **shaped_get_span_embedded_object**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns text embedded object key.

----

[Variant](class_variant.md) **shaped_get_span_meta**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns text span metadata.

----

[Variant](class_variant.md) **shaped_get_span_object**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the text span embedded object key.

----

[String](class_string.md) **shaped_get_span_text**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns the text span source text.

----

[String](class_string.md) **shaped_get_text**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the text buffer source text, including object replacement characters.

----

|void| **shaped_set_span_update_font**(shaped\: [RID](class_rid.md), index\: [int](class_int.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md) = {}) [🔗](class_textserver.md)

Changes text span font, font size, and OpenType features, without changing the text.

----

[bool](class_bool.md) **shaped_text_add_object**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, length\: [int](class_int.md) = 1, baseline\: [float](class_float.md) = 0.0) [🔗](class_textserver.md)

Adds inline object to the text buffer, `key` must be unique. In the text, object is represented as `length` object replacement characters.

----

[bool](class_bool.md) **shaped_text_add_string**(shaped\: [RID](class_rid.md), text\: [String](class_string.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md) = {}, language\: [String](class_string.md) = "", meta\: [Variant](class_variant.md) = null) [🔗](class_textserver.md)

Adds text span and font to draw it to the text buffer.

----

|void| **shaped_text_clear**(rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Clears text buffer (removes text and inline objects).

----

[int](class_int.md) **shaped_text_closest_character_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns composite character position closest to the `pos`.

----

|void| **shaped_text_draw**(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md) = -1, clip_r\: [float](class_float.md) = -1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textserver.md)

Draw shaped text into a canvas item at a given position, with `color`. `pos` specifies the leftmost point of the baseline (for horizontal layout) or topmost point of the baseline (for vertical layout). If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

`clip_l` and `clip_r` are offsets relative to `pos`, going to the right in horizontal layout and downward in vertical layout. If `clip_l` is not negative, glyphs starting before the offset are clipped. If `clip_r` is not negative, glyphs ending after the offset are clipped.

----

|void| **shaped_text_draw_outline**(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md) = -1, clip_r\: [float](class_float.md) = -1, outline_size\: [int](class_int.md) = 1, color\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_textserver.md)

Draw the outline of the shaped text into a canvas item at a given position, with `color`. `pos` specifies the leftmost point of the baseline (for horizontal layout) or topmost point of the baseline (for vertical layout). If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

`clip_l` and `clip_r` are offsets relative to `pos`, going to the right in horizontal layout and downward in vertical layout. If `clip_l` is not negative, glyphs starting before the offset are clipped. If `clip_r` is not negative, glyphs ending after the offset are clipped.

----

[RID](class_rid.md) **shaped_text_duplicate**(rid\: [RID](class_rid.md)) [🔗](class_textserver.md)

Duplicates shaped text buffer.

----

[float](class_float.md) **shaped_text_fit_to_width**(shaped\: [RID](class_rid.md), width\: [float](class_float.md), justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3) [🔗](class_textserver.md)

Adjusts text width to fit to specified width, returns new text width.

----

[float](class_float.md) **shaped_text_get_ascent**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the text ascent (number of pixels above the baseline for horizontal layout or to the left of baseline for vertical).

**Note:** Overall ascent can be higher than font ascent, if some glyphs are displaced from the baseline.

----

[Dictionary](class_dictionary.md) **shaped_text_get_carets**(shaped\: [RID](class_rid.md), position\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns shapes of the carets corresponding to the character offset `position` in the text. Returned caret shape is 1 pixel wide rectangle.

----

[PackedInt32Array](class_packedint32array.md) **shaped_text_get_character_breaks**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns array of the composite character boundaries.

----

[int](class_int.md) **shaped_text_get_custom_ellipsis**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns ellipsis character used for text clipping.

----

[String](class_string.md) **shaped_text_get_custom_punctuation**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns custom punctuation character list, used for word breaking. If set to empty string, server defaults are used.

----

[float](class_float.md) **shaped_text_get_descent**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the text descent (number of pixels below the baseline for horizontal layout or to the right of baseline for vertical).

**Note:** Overall descent can be higher than font descent, if some glyphs are displaced from the baseline.

----

[Direction](class_textserver.md) **shaped_text_get_direction**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns direction of the text.

----

[Direction](class_textserver.md) **shaped_text_get_dominant_direction_in_range**(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns dominant direction of in the range of text.

----

[int](class_int.md) **shaped_text_get_ellipsis_glyph_count**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns number of glyphs in the ellipsis.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **shaped_text_get_ellipsis_glyphs**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns array of the glyphs in the ellipsis.

----

[int](class_int.md) **shaped_text_get_ellipsis_pos**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns position of the ellipsis.

----

[int](class_int.md) **shaped_text_get_glyph_count**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns number of glyphs in the buffer.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **shaped_text_get_glyphs**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns an array of glyphs in the visual order.

----

[Vector2](class_vector2.md) **shaped_text_get_grapheme_bounds**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns composite character's bounds as offsets from the start of the line.

----

[Direction](class_textserver.md) **shaped_text_get_inferred_direction**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns direction of the text, inferred by the BiDi algorithm.

----

[PackedInt32Array](class_packedint32array.md) **shaped_text_get_line_breaks**(shaped\: [RID](class_rid.md), width\: [float](class_float.md), start\: [int](class_int.md) = 0, break_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3) |const| [🔗](class_textserver.md)

Breaks text to the lines and returns character ranges for each line.

----

[PackedInt32Array](class_packedint32array.md) **shaped_text_get_line_breaks_adv**(shaped\: [RID](class_rid.md), width\: [PackedFloat32Array](class_packedfloat32array.md), start\: [int](class_int.md) = 0, once\: [bool](class_bool.md) = true, break_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3) |const| [🔗](class_textserver.md)

Breaks text to the lines and columns. Returns character ranges for each segment.

----

[int](class_int.md) **shaped_text_get_object_glyph**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |const| [🔗](class_textserver.md)

Returns the glyph index of the inline object.

----

[Vector2i](class_vector2i.md) **shaped_text_get_object_range**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |const| [🔗](class_textserver.md)

Returns the character range of the inline object.

----

[Rect2](class_rect2.md) **shaped_text_get_object_rect**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |const| [🔗](class_textserver.md)

Returns bounding rectangle of the inline object.

----

[Array](class_array.md) **shaped_text_get_objects**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns array of inline objects.

----

[Orientation](class_textserver.md) **shaped_text_get_orientation**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns text orientation.

----

[RID](class_rid.md) **shaped_text_get_parent**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the parent buffer from which the substring originates.

----

[bool](class_bool.md) **shaped_text_get_preserve_control**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if text buffer is configured to display control characters.

----

[bool](class_bool.md) **shaped_text_get_preserve_invalid**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if text buffer is configured to display hexadecimal codes in place of invalid characters.

**Note:** If set to `false`, nothing is displayed in place of invalid characters.

----

[Vector2i](class_vector2i.md) **shaped_text_get_range**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns substring buffer character range in the parent buffer.

----

[PackedVector2Array](class_packedvector2array.md) **shaped_text_get_selection**(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns selection rectangles for the specified character range.

----

[Vector2](class_vector2.md) **shaped_text_get_size**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns size of the text.

----

[int](class_int.md) **shaped_text_get_spacing**(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) |const| [🔗](class_textserver.md)

Returns extra spacing added between glyphs or lines in pixels.

----

[int](class_int.md) **shaped_text_get_trim_pos**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns the position of the overrun trim.

----

[float](class_float.md) **shaped_text_get_underline_position**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **shaped_text_get_underline_thickness**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns thickness of the underline.

----

[float](class_float.md) **shaped_text_get_width**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns width (for horizontal layout) or height (for vertical) of the text.

----

[PackedInt32Array](class_packedint32array.md) **shaped_text_get_word_breaks**(shaped\: [RID](class_rid.md), grapheme_flags\: |bitfield|\[[GraphemeFlag](class_textserver.md)\] = 264, skip_grapheme_flags\: |bitfield|\[[GraphemeFlag](class_textserver.md)\] = 4) |const| [🔗](class_textserver.md)

Breaks text into words and returns array of character ranges. Use `grapheme_flags` to set what characters are used for breaking.

----

[bool](class_bool.md) **shaped_text_has_object**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |const| [🔗](class_textserver.md)

Returns `true` if an object with `key` is embedded in this shaped text buffer.

----

[bool](class_bool.md) **shaped_text_has_visible_chars**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if text buffer contains any visible characters.

----

[int](class_int.md) **shaped_text_hit_test_grapheme**(shaped\: [RID](class_rid.md), coords\: [float](class_float.md)) |const| [🔗](class_textserver.md)

Returns grapheme index at the specified pixel offset at the baseline, or `-1` if none is found.

----

[int](class_int.md) **shaped_text_hit_test_position**(shaped\: [RID](class_rid.md), coords\: [float](class_float.md)) |const| [🔗](class_textserver.md)

Returns caret character offset at the specified pixel offset at the baseline. This function always returns a valid position.

----

[bool](class_bool.md) **shaped_text_is_ready**(shaped\: [RID](class_rid.md)) |const| [🔗](class_textserver.md)

Returns `true` if buffer is successfully shaped.

----

[int](class_int.md) **shaped_text_next_character_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns composite character end position closest to the `pos`.

----

[int](class_int.md) **shaped_text_next_grapheme_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns grapheme end position closest to the `pos`.

----

|void| **shaped_text_overrun_trim_to_width**(shaped\: [RID](class_rid.md), width\: [float](class_float.md) = 0, overrun_trim_flags\: |bitfield|\[[TextOverrunFlag](class_textserver.md)\] = 0) [🔗](class_textserver.md)

Trims text if it exceeds the given width.

----

[int](class_int.md) **shaped_text_prev_character_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns composite character start position closest to the `pos`.

----

[int](class_int.md) **shaped_text_prev_grapheme_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns grapheme start position closest to the `pos`.

----

[bool](class_bool.md) **shaped_text_resize_object**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, baseline\: [float](class_float.md) = 0.0) [🔗](class_textserver.md)

Sets new size and alignment of embedded object.

----

|void| **shaped_text_set_bidi_override**(shaped\: [RID](class_rid.md), override\: [Array](class_array.md)) [🔗](class_textserver.md)

Overrides BiDi for the structured text.

Override ranges should cover full source text without overlaps. BiDi algorithm will be used on each range separately.

----

|void| **shaped_text_set_custom_ellipsis**(shaped\: [RID](class_rid.md), char\: [int](class_int.md)) [🔗](class_textserver.md)

Sets ellipsis character used for text clipping.

----

|void| **shaped_text_set_custom_punctuation**(shaped\: [RID](class_rid.md), punct\: [String](class_string.md)) [🔗](class_textserver.md)

Sets custom punctuation character list, used for word breaking. If set to empty string, server defaults are used.

----

|void| **shaped_text_set_direction**(shaped\: [RID](class_rid.md), direction\: [Direction](class_textserver.md) = 0) [🔗](class_textserver.md)

Sets desired text direction. If set to [DIRECTION_AUTO](class_textserver.md), direction will be detected based on the buffer contents and current locale.

**Note:** Direction is ignored if server does not support [FEATURE_BIDI_LAYOUT](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

----

|void| **shaped_text_set_orientation**(shaped\: [RID](class_rid.md), orientation\: [Orientation](class_textserver.md) = 0) [🔗](class_textserver.md)

Sets desired text orientation.

**Note:** Orientation is ignored if server does not support [FEATURE_VERTICAL_LAYOUT](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

----

|void| **shaped_text_set_preserve_control**(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true` text buffer will display control characters.

----

|void| **shaped_text_set_preserve_invalid**(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_textserver.md)

If set to `true` text buffer will display invalid characters as hexadecimal codes, otherwise nothing is displayed.

----

|void| **shaped_text_set_spacing**(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) [🔗](class_textserver.md)

Sets extra spacing added between glyphs or lines in pixels.

----

[bool](class_bool.md) **shaped_text_shape**(shaped\: [RID](class_rid.md)) [🔗](class_textserver.md)

Shapes buffer if it's not shaped. Returns `true` if the string is shaped successfully.

**Note:** It is not necessary to call this function manually, buffer will be shaped automatically as soon as any of its output data is requested.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **shaped_text_sort_logical**(shaped\: [RID](class_rid.md)) [🔗](class_textserver.md)

Returns text glyphs in the logical order.

----

[RID](class_rid.md) **shaped_text_substr**(shaped\: [RID](class_rid.md), start\: [int](class_int.md), length\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Returns text buffer for the substring of the text in the `shaped` text buffer (including inline objects).

----

[float](class_float.md) **shaped_text_tab_align**(shaped\: [RID](class_rid.md), tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) [🔗](class_textserver.md)

Aligns shaped text to the given tab-stops.

----

[bool](class_bool.md) **spoof_check**(string\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Returns `true` if `string` is likely to be an attempt at confusing the reader.

**Note:** Always returns `false` if the server does not support the [FEATURE_UNICODE_SECURITY](class_textserver.md) feature.

----

[PackedInt32Array](class_packedint32array.md) **string_get_character_breaks**(string\: [String](class_string.md), language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

Returns array of the composite character boundaries.

```
var ts = TextServerManager.get_primary_interface()
print(ts.string_get_character_breaks("Test ❤️‍🔥 Test")) # Prints [1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 14]
```

----

[PackedInt32Array](class_packedint32array.md) **string_get_word_breaks**(string\: [String](class_string.md), language\: [String](class_string.md) = "", chars_per_line\: [int](class_int.md) = 0) |const| [🔗](class_textserver.md)

Returns an array of the word break boundaries. Elements in the returned array are the offsets of the start and end of words. Therefore the length of the array is always even.

When `chars_per_line` is greater than zero, line break boundaries are returned instead.

```
var ts = TextServerManager.get_primary_interface()
# Corresponds to the substrings "The", "Godot", "Engine", and "4".
print(ts.string_get_word_breaks("The Godot Engine, 4")) # Prints [0, 3, 4, 9, 10, 16, 18, 19]
# Corresponds to the substrings "The", "Godot", "Engin", and "e, 4".
print(ts.string_get_word_breaks("The Godot Engine, 4", "en", 5)) # Prints [0, 3, 4, 9, 10, 15, 15, 19]
# Corresponds to the substrings "The Godot" and "Engine, 4".
print(ts.string_get_word_breaks("The Godot Engine, 4", "en", 10)) # Prints [0, 9, 10, 19]
```

----

[String](class_string.md) **string_to_lower**(string\: [String](class_string.md), language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

Returns the string converted to `lowercase`.

**Note:** Casing is locale dependent and context sensitive if server support [FEATURE_CONTEXT_SENSITIVE_CASE_CONVERSION](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

**Note:** The result may be longer or shorter than the original.

----

[String](class_string.md) **string_to_title**(string\: [String](class_string.md), language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

Returns the string converted to `Title Case`.

**Note:** Casing is locale dependent and context sensitive if server support [FEATURE_CONTEXT_SENSITIVE_CASE_CONVERSION](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

**Note:** The result may be longer or shorter than the original.

----

[String](class_string.md) **string_to_upper**(string\: [String](class_string.md), language\: [String](class_string.md) = "") |const| [🔗](class_textserver.md)

Returns the string converted to `UPPERCASE`.

**Note:** Casing is locale dependent and context sensitive if server support [FEATURE_CONTEXT_SENSITIVE_CASE_CONVERSION](class_textserver.md) feature (supported by [TextServerAdvanced](class_textserveradvanced.md)).

**Note:** The result may be longer or shorter than the original.

----

[String](class_string.md) **strip_diacritics**(string\: [String](class_string.md)) |const| [🔗](class_textserver.md)

Strips diacritics from the string.

**Note:** The result may be longer or shorter than the original.

----

[String](class_string.md) **tag_to_name**(tag\: [int](class_int.md)) |const| [🔗](class_textserver.md)

Converts the given OpenType tag to the readable name of a feature, variation, script, or language.
