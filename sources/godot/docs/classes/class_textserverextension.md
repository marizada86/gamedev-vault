---
title: "TextServerExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textserverextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textserverextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textserverextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 10e1bb0e17f1a06ce5f0a2ae43c550440726c5fb2793cf9a82e741b81a139f58
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextServerExtension

**Inherits:** [TextServer](class_textserver.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [TextServerAdvanced](class_textserveradvanced.md), [TextServerDummy](class_textserverdummy.md), [TextServerFallback](class_textserverfallback.md)

Base class for custom [TextServer](class_textserver.md) implementations (plugins).

## Description

External [TextServer](class_textserver.md) implementations should inherit from this class.

## Methods

| \|void\| | [_cleanup](class_textserverextension.md)() \|virtual\| |
| --- | --- |
| [RID](class_rid.md) | [_create_font](class_textserverextension.md)() \|virtual\| \|required\| |
| [RID](class_rid.md) | [_create_font_linked_variation](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| |
| [RID](class_rid.md) | [_create_shaped_text](class_textserverextension.md)(direction\: [Direction](class_textserver.md), orientation\: [Orientation](class_textserver.md)) \|virtual\| \|required\| |
| \|void\| | [_draw_hex_code_box](class_textserverextension.md)(canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md)) \|virtual\| \|const\| |
| \|void\| | [_font_clear_glyphs](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|virtual\| \|required\| |
| \|void\| | [_font_clear_kerning_map](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_clear_size_cache](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|required\| |
| \|void\| | [_font_clear_system_fallback_cache](class_textserverextension.md)() \|virtual\| |
| \|void\| | [_font_clear_textures](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|virtual\| \|required\| |
| \|void\| | [_font_draw_glyph](class_textserverextension.md)(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_font_draw_glyph_outline](class_textserverextension.md)(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), outline_size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) \|virtual\| \|required\| \|const\| |
| [FontAntialiasing](class_textserver.md) | [_font_get_antialiasing](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_font_get_ascent](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_font_get_baseline_offset](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_char_from_glyph_index](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_font_get_descent](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_font_get_disable_embedded_bitmaps](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_font_get_embolden](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_face_count](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_face_index](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_fixed_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [FixedSizeScaleMode](class_textserver.md) | [_font_get_fixed_size_scale_mode](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_font_get_generate_mipmaps](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_font_get_global_oversampling](class_textserverextension.md)() \|virtual\| \|const\| |
| [Vector2](class_vector2.md) | [_font_get_glyph_advance](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_font_get_glyph_contours](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_glyph_index](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), char\: [int](class_int.md), variation_selector\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_font_get_glyph_list](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_font_get_glyph_offset](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_font_get_glyph_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_font_get_glyph_texture_idx](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [RID](class_rid.md) | [_font_get_glyph_texture_rid](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_font_get_glyph_texture_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Rect2](class_rect2.md) | [_font_get_glyph_uv_rect](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Hinting](class_textserver.md) | [_font_get_hinting](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_get_keep_rounding_remainders](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Vector2](class_vector2.md) | [_font_get_kerning](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [_font_get_kerning_list](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_get_language_support_override](class_textserverextension.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_font_get_language_support_overrides](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| |
| [int](class_int.md) | [_font_get_msdf_pixel_range](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_msdf_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_font_get_name](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_font_get_opentype_feature_overrides](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_font_get_ot_name_strings](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_font_get_oversampling](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [_font_get_palette_colors](class_textserverextension.md)(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_palette_count](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [_font_get_palette_custom_colors](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_font_get_palette_name](class_textserverextension.md)(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_font_get_scale](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_font_get_script_support_override](class_textserverextension.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_font_get_script_support_overrides](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_font_get_size_cache_info](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [_font_get_size_cache_list](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_font_get_spacing](class_textserverextension.md)(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_stretch](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| \|bitfield\|\[[FontStyle](class_textserver.md)\] | [_font_get_style](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_font_get_style_name](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [SubpixelPositioning](class_textserver.md) | [_font_get_subpixel_positioning](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_font_get_supported_chars](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_font_get_supported_glyphs](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_font_get_texture_count](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|virtual\| \|required\| \|const\| |
| [Image](class_image.md) | [_font_get_texture_image](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_font_get_texture_offsets](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|virtual\| \|const\| |
| [Transform2D](class_transform2d.md) | [_font_get_transform](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_font_get_underline_position](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_font_get_underline_thickness](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_font_get_used_palette](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_font_get_variation_coordinates](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_font_get_weight](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_has_char](class_textserverextension.md)(font_rid\: [RID](class_rid.md), char\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_font_is_allow_system_fallback](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_is_force_autohinter](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_is_language_supported](class_textserverextension.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_is_modulate_color_glyphs](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_is_multichannel_signed_distance_field](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_is_script_supported](class_textserverextension.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_font_remove_glyph](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_font_remove_kerning](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) \|virtual\| |
| \|void\| | [_font_remove_language_support_override](class_textserverextension.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) \|virtual\| |
| \|void\| | [_font_remove_script_support_override](class_textserverextension.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) \|virtual\| |
| \|void\| | [_font_remove_size_cache](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) \|virtual\| \|required\| |
| \|void\| | [_font_remove_texture](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_font_render_glyph](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_render_range](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), start\: [int](class_int.md), end\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_allow_system_fallback](class_textserverextension.md)(font_rid\: [RID](class_rid.md), allow_system_fallback\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_antialiasing](class_textserverextension.md)(font_rid\: [RID](class_rid.md), antialiasing\: [FontAntialiasing](class_textserver.md)) \|virtual\| |
| \|void\| | [_font_set_ascent](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), ascent\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_baseline_offset](class_textserverextension.md)(font_rid\: [RID](class_rid.md), baseline_offset\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_font_set_data](class_textserverextension.md)(font_rid\: [RID](class_rid.md), data\: [PackedByteArray](class_packedbytearray.md)) \|virtual\| |
| \|void\| | [_font_set_data_ptr](class_textserverextension.md)(font_rid\: [RID](class_rid.md), data_ptr\: `const uint8_t*`, data_size\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_descent](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), descent\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_disable_embedded_bitmaps](class_textserverextension.md)(font_rid\: [RID](class_rid.md), disable_embedded_bitmaps\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_embolden](class_textserverextension.md)(font_rid\: [RID](class_rid.md), strength\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_font_set_face_index](class_textserverextension.md)(font_rid\: [RID](class_rid.md), face_index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_fixed_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md), fixed_size\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_fixed_size_scale_mode](class_textserverextension.md)(font_rid\: [RID](class_rid.md), fixed_size_scale_mode\: [FixedSizeScaleMode](class_textserver.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_force_autohinter](class_textserverextension.md)(font_rid\: [RID](class_rid.md), force_autohinter\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_generate_mipmaps](class_textserverextension.md)(font_rid\: [RID](class_rid.md), generate_mipmaps\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_global_oversampling](class_textserverextension.md)(oversampling\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_font_set_glyph_advance](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md), advance\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_glyph_offset](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_glyph_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), gl_size\: [Vector2](class_vector2.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_glyph_texture_idx](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), texture_idx\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_glyph_uv_rect](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), uv_rect\: [Rect2](class_rect2.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_hinting](class_textserverextension.md)(font_rid\: [RID](class_rid.md), hinting\: [Hinting](class_textserver.md)) \|virtual\| |
| \|void\| | [_font_set_keep_rounding_remainders](class_textserverextension.md)(font_rid\: [RID](class_rid.md), keep_rounding_remainders\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_kerning](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md), kerning\: [Vector2](class_vector2.md)) \|virtual\| |
| \|void\| | [_font_set_language_support_override](class_textserverextension.md)(font_rid\: [RID](class_rid.md), language\: [String](class_string.md), supported\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_modulate_color_glyphs](class_textserverextension.md)(font_rid\: [RID](class_rid.md), modulate\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_msdf_pixel_range](class_textserverextension.md)(font_rid\: [RID](class_rid.md), msdf_pixel_range\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_msdf_size](class_textserverextension.md)(font_rid\: [RID](class_rid.md), msdf_size\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_multichannel_signed_distance_field](class_textserverextension.md)(font_rid\: [RID](class_rid.md), msdf\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_name](class_textserverextension.md)(font_rid\: [RID](class_rid.md), name\: [String](class_string.md)) \|virtual\| |
| \|void\| | [_font_set_opentype_feature_overrides](class_textserverextension.md)(font_rid\: [RID](class_rid.md), overrides\: [Dictionary](class_dictionary.md)) \|virtual\| |
| \|void\| | [_font_set_oversampling](class_textserverextension.md)(font_rid\: [RID](class_rid.md), oversampling\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_font_set_palette_custom_colors](class_textserverextension.md)(font_rid\: [RID](class_rid.md), colors\: [PackedColorArray](class_packedcolorarray.md)) \|virtual\| |
| \|void\| | [_font_set_scale](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), scale\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_script_support_override](class_textserverextension.md)(font_rid\: [RID](class_rid.md), script\: [String](class_string.md), supported\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_font_set_spacing](class_textserverextension.md)(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_stretch](class_textserverextension.md)(font_rid\: [RID](class_rid.md), stretch\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_style](class_textserverextension.md)(font_rid\: [RID](class_rid.md), style\: \|bitfield\|\[[FontStyle](class_textserver.md)\]) \|virtual\| |
| \|void\| | [_font_set_style_name](class_textserverextension.md)(font_rid\: [RID](class_rid.md), name_style\: [String](class_string.md)) \|virtual\| |
| \|void\| | [_font_set_subpixel_positioning](class_textserverextension.md)(font_rid\: [RID](class_rid.md), subpixel_positioning\: [SubpixelPositioning](class_textserver.md)) \|virtual\| |
| \|void\| | [_font_set_texture_image](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), image\: [Image](class_image.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_texture_offsets](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), offset\: [PackedInt32Array](class_packedint32array.md)) \|virtual\| |
| \|void\| | [_font_set_transform](class_textserverextension.md)(font_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) \|virtual\| |
| \|void\| | [_font_set_underline_position](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_position\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_underline_thickness](class_textserverextension.md)(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_thickness\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_font_set_used_palette](class_textserverextension.md)(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_font_set_variation_coordinates](class_textserverextension.md)(font_rid\: [RID](class_rid.md), variation_coordinates\: [Dictionary](class_dictionary.md)) \|virtual\| |
| \|void\| | [_font_set_weight](class_textserverextension.md)(font_rid\: [RID](class_rid.md), weight\: [int](class_int.md)) \|virtual\| |
| [Dictionary](class_dictionary.md) | [_font_supported_feature_list](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_font_supported_variation_list](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_font_validate](class_textserverextension.md)(font_rid\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_format_number](class_textserverextension.md)(number\: [String](class_string.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_free_rid](class_textserverextension.md)(rid\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_get_features](class_textserverextension.md)() \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_get_hex_code_box_size](class_textserverextension.md)(size\: [int](class_int.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_name](class_textserverextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_short_name](class_textserverextension.md)() \|virtual\| \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [_get_support_data](class_textserverextension.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_support_data_filename](class_textserverextension.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_support_data_info](class_textserverextension.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_has](class_textserverextension.md)(rid\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_has_feature](class_textserverextension.md)(feature\: [Feature](class_textserver.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_is_confusable](class_textserverextension.md)(string\: [String](class_string.md), dict\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_locale_right_to_left](class_textserverextension.md)(locale\: [String](class_string.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_locale_using_support_data](class_textserverextension.md)(locale\: [String](class_string.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_valid_identifier](class_textserverextension.md)(string\: [String](class_string.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_valid_letter](class_textserverextension.md)(unicode\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_load_support_data](class_textserverextension.md)(filename\: [String](class_string.md)) \|virtual\| |
| [int](class_int.md) | [_name_to_tag](class_textserverextension.md)(name\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_parse_number](class_textserverextension.md)(number\: [String](class_string.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Vector3i](class_vector3i.md)\] | [_parse_structured_text](class_textserverextension.md)(parser_type\: [StructuredTextParser](class_textserver.md), args\: [Array](class_array.md), text\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_percent_sign](class_textserverextension.md)(language\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_reference_oversampling_level](class_textserverextension.md)(oversampling\: [float](class_float.md)) \|virtual\| |
| [bool](class_bool.md) | [_save_support_data](class_textserverextension.md)(filename\: [String](class_string.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_get_run_count](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Direction](class_textserver.md) | [_shaped_get_run_direction](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [RID](class_rid.md) | [_shaped_get_run_font_rid](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_get_run_font_size](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [Vector2i](class_vector2i.md) | [_shaped_get_run_glyph_range](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_shaped_get_run_language](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_shaped_get_run_object](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [Vector2i](class_vector2i.md) | [_shaped_get_run_range](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_shaped_get_run_text](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_get_span_count](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_shaped_get_span_embedded_object](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_shaped_get_span_meta](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_shaped_get_span_object](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_shaped_get_span_text](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_shaped_get_text](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_shaped_set_span_update_font](class_textserverextension.md)(shaped\: [RID](class_rid.md), index\: [int](class_int.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_shaped_text_add_object](class_textserverextension.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md), length\: [int](class_int.md), baseline\: [float](class_float.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_shaped_text_add_string](class_textserverextension.md)(shaped\: [RID](class_rid.md), text\: [String](class_string.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md), language\: [String](class_string.md), meta\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| \|void\| | [_shaped_text_clear](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_shaped_text_closest_character_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|virtual\| \|const\| |
| \|void\| | [_shaped_text_draw](class_textserverextension.md)(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md), clip_r\: [float](class_float.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) \|virtual\| \|const\| |
| \|void\| | [_shaped_text_draw_outline](class_textserverextension.md)(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md), clip_r\: [float](class_float.md), outline_size\: [int](class_int.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) \|virtual\| \|const\| |
| [RID](class_rid.md) | [_shaped_text_duplicate](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [float](class_float.md) | [_shaped_text_fit_to_width](class_textserverextension.md)(shaped\: [RID](class_rid.md), width\: [float](class_float.md), justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\]) \|virtual\| |
| [float](class_float.md) | [_shaped_text_get_ascent](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_shaped_text_get_carets](class_textserverextension.md)(shaped\: [RID](class_rid.md), position\: [int](class_int.md), r_caret\: `CaretInfo*`) \|virtual\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_shaped_text_get_character_breaks](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_custom_ellipsis](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_shaped_text_get_custom_punctuation](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_shaped_text_get_descent](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Direction](class_textserver.md) | [_shaped_text_get_direction](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_dominant_direction_in_range](class_textserverextension.md)(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_ellipsis_glyph_count](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| `const Glyph*` | [_shaped_text_get_ellipsis_glyphs](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_ellipsis_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_glyph_count](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| `const Glyph*` | [_shaped_text_get_glyphs](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Vector2](class_vector2.md) | [_shaped_text_get_grapheme_bounds](class_textserverextension.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|virtual\| \|const\| |
| [Direction](class_textserver.md) | [_shaped_text_get_inferred_direction](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_shaped_text_get_line_breaks](class_textserverextension.md)(shaped\: [RID](class_rid.md), width\: [float](class_float.md), start\: [int](class_int.md), break_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\]) \|virtual\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_shaped_text_get_line_breaks_adv](class_textserverextension.md)(shaped\: [RID](class_rid.md), width\: [PackedFloat32Array](class_packedfloat32array.md), start\: [int](class_int.md), once\: [bool](class_bool.md), break_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\]) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_object_glyph](class_textserverextension.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|virtual\| \|required\| \|const\| |
| [Vector2i](class_vector2i.md) | [_shaped_text_get_object_range](class_textserverextension.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|virtual\| \|required\| \|const\| |
| [Rect2](class_rect2.md) | [_shaped_text_get_object_rect](class_textserverextension.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|virtual\| \|required\| \|const\| |
| [Array](class_array.md) | [_shaped_text_get_objects](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [Orientation](class_textserver.md) | [_shaped_text_get_orientation](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [RID](class_rid.md) | [_shaped_text_get_parent](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_shaped_text_get_preserve_control](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_shaped_text_get_preserve_invalid](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|const\| |
| [Vector2i](class_vector2i.md) | [_shaped_text_get_range](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [_shaped_text_get_selection](class_textserverextension.md)(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) \|virtual\| \|const\| |
| [Vector2](class_vector2.md) | [_shaped_text_get_size](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_spacing](class_textserverextension.md)(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_get_trim_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_shaped_text_get_underline_position](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_shaped_text_get_underline_thickness](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_shaped_text_get_width](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_shaped_text_get_word_breaks](class_textserverextension.md)(shaped\: [RID](class_rid.md), grapheme_flags\: \|bitfield\|\[[GraphemeFlag](class_textserver.md)\], skip_grapheme_flags\: \|bitfield\|\[[GraphemeFlag](class_textserver.md)\]) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_shaped_text_has_object](class_textserverextension.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_shaped_text_hit_test_grapheme](class_textserverextension.md)(shaped\: [RID](class_rid.md), coord\: [float](class_float.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_hit_test_position](class_textserverextension.md)(shaped\: [RID](class_rid.md), coord\: [float](class_float.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_shaped_text_is_ready](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_shaped_text_next_character_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_next_grapheme_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|virtual\| \|const\| |
| \|void\| | [_shaped_text_overrun_trim_to_width](class_textserverextension.md)(shaped\: [RID](class_rid.md), width\: [float](class_float.md), trim_flags\: \|bitfield\|\[[TextOverrunFlag](class_textserver.md)\]) \|virtual\| |
| [int](class_int.md) | [_shaped_text_prev_character_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_shaped_text_prev_grapheme_pos](class_textserverextension.md)(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_shaped_text_resize_object](class_textserverextension.md)(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md), baseline\: [float](class_float.md)) \|virtual\| \|required\| |
| \|void\| | [_shaped_text_set_bidi_override](class_textserverextension.md)(shaped\: [RID](class_rid.md), override\: [Array](class_array.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_custom_ellipsis](class_textserverextension.md)(shaped\: [RID](class_rid.md), char\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_custom_punctuation](class_textserverextension.md)(shaped\: [RID](class_rid.md), punct\: [String](class_string.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_direction](class_textserverextension.md)(shaped\: [RID](class_rid.md), direction\: [Direction](class_textserver.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_orientation](class_textserverextension.md)(shaped\: [RID](class_rid.md), orientation\: [Orientation](class_textserver.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_preserve_control](class_textserverextension.md)(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_preserve_invalid](class_textserverextension.md)(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_shaped_text_set_spacing](class_textserverextension.md)(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) \|virtual\| |
| [bool](class_bool.md) | [_shaped_text_shape](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| |
| `const Glyph*` | [_shaped_text_sort_logical](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| \|required\| |
| [RID](class_rid.md) | [_shaped_text_substr](class_textserverextension.md)(shaped\: [RID](class_rid.md), start\: [int](class_int.md), length\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [float](class_float.md) | [_shaped_text_tab_align](class_textserverextension.md)(shaped\: [RID](class_rid.md), tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) \|virtual\| |
| [bool](class_bool.md) | [_shaped_text_update_breaks](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| |
| [bool](class_bool.md) | [_shaped_text_update_justification_ops](class_textserverextension.md)(shaped\: [RID](class_rid.md)) \|virtual\| |
| [bool](class_bool.md) | [_spoof_check](class_textserverextension.md)(string\: [String](class_string.md)) \|virtual\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_string_get_character_breaks](class_textserverextension.md)(string\: [String](class_string.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [_string_get_word_breaks](class_textserverextension.md)(string\: [String](class_string.md), language\: [String](class_string.md), chars_per_line\: [int](class_int.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_string_to_lower](class_textserverextension.md)(string\: [String](class_string.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_string_to_title](class_textserverextension.md)(string\: [String](class_string.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_string_to_upper](class_textserverextension.md)(string\: [String](class_string.md), language\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_strip_diacritics](class_textserverextension.md)(string\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_tag_to_name](class_textserverextension.md)(tag\: [int](class_int.md)) \|virtual\| \|const\| |
| \|void\| | [_unreference_oversampling_level](class_textserverextension.md)(oversampling\: [float](class_float.md)) \|virtual\| |

----

## Method Descriptions

|void| **_cleanup**() |virtual| [🔗](class_textserverextension.md)

This method is called before text server is unregistered.

----

[RID](class_rid.md) **_create_font**() |virtual| |required| [🔗](class_textserverextension.md)

Creates a new, empty font cache entry resource.

----

[RID](class_rid.md) **_create_font_linked_variation**(font_rid\: [RID](class_rid.md)) |virtual| [🔗](class_textserverextension.md)

Optional, implement if font supports extra spacing or baseline offset.

Creates a new variation existing font which is reusing the same glyph cache and font data.

----

[RID](class_rid.md) **_create_shaped_text**(direction\: [Direction](class_textserver.md), orientation\: [Orientation](class_textserver.md)) |virtual| |required| [🔗](class_textserverextension.md)

Creates a new buffer for complex text layout, with the given `direction` and `orientation`.

----

|void| **_draw_hex_code_box**(canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md)) |virtual| |const| [🔗](class_textserverextension.md)

Draws box displaying character hexadecimal code.

----

|void| **_font_clear_glyphs**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |virtual| |required| [🔗](class_textserverextension.md)

Removes all rendered glyph information from the cache entry.

----

|void| **_font_clear_kerning_map**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Removes all kerning overrides.

----

|void| **_font_clear_size_cache**(font_rid\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Removes all font sizes from the cache entry.

----

|void| **_font_clear_system_fallback_cache**() |virtual| [🔗](class_textserverextension.md)

Frees all automatically loaded system fonts.

----

|void| **_font_clear_textures**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |virtual| |required| [🔗](class_textserverextension.md)

Removes all textures from font cache entry.

----

|void| **_font_draw_glyph**(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Draws single glyph into a canvas item at the position, using `font_rid` at the size `size`. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **_font_draw_glyph_outline**(font_rid\: [RID](class_rid.md), canvas\: [RID](class_rid.md), size\: [int](class_int.md), outline_size\: [int](class_int.md), pos\: [Vector2](class_vector2.md), index\: [int](class_int.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Draws single glyph outline of size `outline_size` into a canvas item at the position, using `font_rid` at the size `size`. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

[FontAntialiasing](class_textserver.md) **_font_get_antialiasing**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font anti-aliasing mode.

----

[float](class_float.md) **_font_get_ascent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the font ascent (number of pixels above the baseline).

----

[float](class_float.md) **_font_get_baseline_offset**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns extra baseline offset (as a fraction of font height).

----

[int](class_int.md) **_font_get_char_from_glyph_index**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns character code associated with `glyph_index`, or `0` if `glyph_index` is invalid.

----

[float](class_float.md) **_font_get_descent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the font descent (number of pixels below the baseline).

----

[bool](class_bool.md) **_font_get_disable_embedded_bitmaps**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns whether the font's embedded bitmap loading is disabled.

----

[float](class_float.md) **_font_get_embolden**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font embolden strength.

----

[int](class_int.md) **_font_get_face_count**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns number of faces in the TrueType / OpenType collection.

----

[int](class_int.md) **_font_get_face_index**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns an active face index in the TrueType / OpenType collection.

----

[int](class_int.md) **_font_get_fixed_size**(font_rid\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns bitmap font fixed size.

----

[FixedSizeScaleMode](class_textserver.md) **_font_get_fixed_size_scale_mode**(font_rid\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns bitmap font scaling mode.

----

[bool](class_bool.md) **_font_get_generate_mipmaps**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if font texture mipmap generation is enabled.

----

[float](class_float.md) **_font_get_global_oversampling**() |virtual| |const| [🔗](class_textserverextension.md)

Returns the font oversampling factor, shared by all fonts in the TextServer.

----

[Vector2](class_vector2.md) **_font_get_glyph_advance**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns glyph advance (offset of the next glyph).

----

[Dictionary](class_dictionary.md) **_font_get_glyph_contours**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns outline contours of the glyph.

----

[int](class_int.md) **_font_get_glyph_index**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), char\: [int](class_int.md), variation_selector\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the glyph index of a `char`, optionally modified by the `variation_selector`.

----

[PackedInt32Array](class_packedint32array.md) **_font_get_glyph_list**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns list of rendered glyphs in the cache entry.

----

[Vector2](class_vector2.md) **_font_get_glyph_offset**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns glyph offset from the baseline.

----

[Vector2](class_vector2.md) **_font_get_glyph_size**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns size of the glyph.

----

[int](class_int.md) **_font_get_glyph_texture_idx**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns index of the cache texture containing the glyph.

----

[RID](class_rid.md) **_font_get_glyph_texture_rid**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns resource ID of the cache texture containing the glyph.

----

[Vector2](class_vector2.md) **_font_get_glyph_texture_size**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns size of the cache texture containing the glyph.

----

[Rect2](class_rect2.md) **_font_get_glyph_uv_rect**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns rectangle in the cache texture containing the glyph.

----

[Hinting](class_textserver.md) **_font_get_hinting**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the font hinting mode. Used by dynamic fonts only.

----

[bool](class_bool.md) **_font_get_keep_rounding_remainders**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns glyph position rounding behavior. If set to `true`, when aligning glyphs to the pixel boundaries rounding remainders are accumulated to ensure more uniform glyph distribution. This setting has no effect if subpixel positioning is enabled.

----

[Vector2](class_vector2.md) **_font_get_kerning**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns kerning for the pair of glyphs.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **_font_get_kerning_list**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns list of the kerning overrides.

----

[bool](class_bool.md) **_font_get_language_support_override**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Returns `true` if support override is enabled for the `language`.

----

[PackedStringArray](class_packedstringarray.md) **_font_get_language_support_overrides**(font_rid\: [RID](class_rid.md)) |virtual| [🔗](class_textserverextension.md)

Returns list of language support overrides.

----

[int](class_int.md) **_font_get_msdf_pixel_range**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the width of the range around the shape between the minimum and maximum representable signed distance.

----

[int](class_int.md) **_font_get_msdf_size**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns source font size used to generate MSDF textures.

----

[String](class_string.md) **_font_get_name**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font family name.

----

[Dictionary](class_dictionary.md) **_font_get_opentype_feature_overrides**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font OpenType feature set override.

----

[Dictionary](class_dictionary.md) **_font_get_ot_name_strings**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns [Dictionary](class_dictionary.md) with OpenType font name strings (localized font names, version, description, license information, sample text, etc.).

----

[float](class_float.md) **_font_get_oversampling**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns oversampling factor override. If set to a positive value, overrides the oversampling factor of the viewport this font is used in. See [Viewport.oversampling](class_viewport.md). This value doesn't override the `oversampling` parameter of `draw_*` methods. Used by dynamic fonts only.

----

[PackedColorArray](class_packedcolorarray.md) **_font_get_palette_colors**(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the array in the predefined color palette at `index`. Palette contains all colors used to render font glyphs. Each palette has the same number of colors. Colors can be overridden using [_font_set_palette_custom_colors()](class_textserverextension.md).

----

[int](class_int.md) **_font_get_palette_count**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the number of predefined color palettes. Palette contains all colors used to render font glyphs. Each palette has the same number of colors.

----

[PackedColorArray](class_packedcolorarray.md) **_font_get_palette_custom_colors**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns array of custom colors to override predefined palette.

----

[String](class_string.md) **_font_get_palette_name**(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the name of the predefined color palette at `index`. Palette contains all colors used to render font glyphs. Each palette has the same number of colors.

----

[float](class_float.md) **_font_get_scale**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns scaling factor of the color bitmap font.

----

[bool](class_bool.md) **_font_get_script_support_override**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Returns `true` if support override is enabled for the `script`.

----

[PackedStringArray](class_packedstringarray.md) **_font_get_script_support_overrides**(font_rid\: [RID](class_rid.md)) |virtual| [🔗](class_textserverextension.md)

Returns list of script support overrides.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_font_get_size_cache_info**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font cache information, each entry contains the following fields: `Vector2i size_px` - font size in pixels, `float viewport_oversampling` - viewport oversampling factor, `int glyphs` - number of rendered glyphs, `int textures` - number of used textures, `int textures_size` - size of texture data in bytes.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **_font_get_size_cache_list**(font_rid\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns list of the font sizes in the cache. Each size is [Vector2i](class_vector2i.md) with font size and outline size.

----

[int](class_int.md) **_font_get_spacing**(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the spacing for `spacing` in pixels (not relative to the font size).

----

[int](class_int.md) **_font_get_stretch**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

----

|bitfield|\[[FontStyle](class_textserver.md)\] **_font_get_style**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font style flags.

----

[String](class_string.md) **_font_get_style_name**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font style name.

----

[SubpixelPositioning](class_textserver.md) **_font_get_subpixel_positioning**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns font subpixel glyph positioning mode.

----

[String](class_string.md) **_font_get_supported_chars**(font_rid\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns a string containing all the characters available in the font.

----

[PackedInt32Array](class_packedint32array.md) **_font_get_supported_glyphs**(font_rid\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns an array containing all glyph indices in the font.

----

[int](class_int.md) **_font_get_texture_count**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns number of textures used by font cache entry.

----

[Image](class_image.md) **_font_get_texture_image**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns font cache texture image data.

----

[PackedInt32Array](class_packedint32array.md) **_font_get_texture_offsets**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns array containing glyph packing data.

----

[Transform2D](class_transform2d.md) **_font_get_transform**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns 2D transform applied to the font outlines.

----

[float](class_float.md) **_font_get_underline_position**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **_font_get_underline_thickness**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns thickness of the underline in pixels.

----

[int](class_int.md) **_font_get_used_palette**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns used palette index.

----

[Dictionary](class_dictionary.md) **_font_get_variation_coordinates**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns variation coordinates for the specified font cache entry.

----

[int](class_int.md) **_font_get_weight**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

----

[bool](class_bool.md) **_font_has_char**(font_rid\: [RID](class_rid.md), char\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns `true` if a Unicode `char` is available in the font.

----

[bool](class_bool.md) **_font_is_allow_system_fallback**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if system fonts can be automatically used as fallbacks.

----

[bool](class_bool.md) **_font_is_force_autohinter**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if auto-hinting is supported and preferred over font built-in hinting.

----

[bool](class_bool.md) **_font_is_language_supported**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if the font supports the given language (as a [ISO 639](https://en.wikipedia.org/wiki/ISO_639-1) code).

----

[bool](class_bool.md) **_font_is_modulate_color_glyphs**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if color modulation is applied when drawing the font's colored glyphs.

----

[bool](class_bool.md) **_font_is_multichannel_signed_distance_field**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if glyphs of all sizes are rendered using single multichannel signed distance field generated from the dynamic font vector data.

----

[bool](class_bool.md) **_font_is_script_supported**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if the font supports the given script (as a [ISO 15924](https://en.wikipedia.org/wiki/ISO_15924) code).

----

|void| **_font_remove_glyph**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md)) |virtual| |required| [🔗](class_textserverextension.md)

Removes specified rendered glyph information from the cache entry.

----

|void| **_font_remove_kerning**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md)) |virtual| [🔗](class_textserverextension.md)

Removes kerning override for the pair of glyphs.

----

|void| **_font_remove_language_support_override**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Remove language support override.

----

|void| **_font_remove_script_support_override**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Removes script support override.

----

|void| **_font_remove_size_cache**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md)) |virtual| |required| [🔗](class_textserverextension.md)

Removes specified font size from the cache entry.

----

|void| **_font_remove_texture**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md)) |virtual| |required| [🔗](class_textserverextension.md)

Removes specified texture from the cache entry.

----

|void| **_font_render_glyph**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), index\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Renders specified glyph to the font cache texture.

----

|void| **_font_render_range**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), start\: [int](class_int.md), end\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Renders the range of characters to the font cache texture.

----

|void| **_font_set_allow_system_fallback**(font_rid\: [RID](class_rid.md), allow_system_fallback\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true`, system fonts can be automatically used as fallbacks.

----

|void| **_font_set_antialiasing**(font_rid\: [RID](class_rid.md), antialiasing\: [FontAntialiasing](class_textserver.md)) |virtual| [🔗](class_textserverextension.md)

Sets font anti-aliasing mode.

----

|void| **_font_set_ascent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), ascent\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets the font ascent (number of pixels above the baseline).

----

|void| **_font_set_baseline_offset**(font_rid\: [RID](class_rid.md), baseline_offset\: [float](class_float.md)) |virtual| [🔗](class_textserverextension.md)

Sets extra baseline offset (as a fraction of font height).

----

|void| **_font_set_data**(font_rid\: [RID](class_rid.md), data\: [PackedByteArray](class_packedbytearray.md)) |virtual| [🔗](class_textserverextension.md)

Sets font source data, e.g contents of the dynamic font source file.

----

|void| **_font_set_data_ptr**(font_rid\: [RID](class_rid.md), data_ptr\: `const uint8_t*`, data_size\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets pointer to the font source data, e.g contents of the dynamic font source file.

----

|void| **_font_set_descent**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), descent\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets the font descent (number of pixels below the baseline).

----

|void| **_font_set_disable_embedded_bitmaps**(font_rid\: [RID](class_rid.md), disable_embedded_bitmaps\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true`, embedded font bitmap loading is disabled.

----

|void| **_font_set_embolden**(font_rid\: [RID](class_rid.md), strength\: [float](class_float.md)) |virtual| [🔗](class_textserverextension.md)

Sets font embolden strength. If `strength` is not equal to zero, emboldens the font outlines. Negative values reduce the outline thickness.

----

|void| **_font_set_face_index**(font_rid\: [RID](class_rid.md), face_index\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets an active face index in the TrueType / OpenType collection.

----

|void| **_font_set_fixed_size**(font_rid\: [RID](class_rid.md), fixed_size\: [int](class_int.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets bitmap font fixed size. If set to value greater than zero, same cache entry will be used for all font sizes.

----

|void| **_font_set_fixed_size_scale_mode**(font_rid\: [RID](class_rid.md), fixed_size_scale_mode\: [FixedSizeScaleMode](class_textserver.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets bitmap font scaling mode. This property is used only if `fixed_size` is greater than zero.

----

|void| **_font_set_force_autohinter**(font_rid\: [RID](class_rid.md), force_autohinter\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true` auto-hinting is preferred over font built-in hinting.

----

|void| **_font_set_generate_mipmaps**(font_rid\: [RID](class_rid.md), generate_mipmaps\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true` font texture mipmap generation is enabled.

----

|void| **_font_set_global_oversampling**(oversampling\: [float](class_float.md)) |virtual| [🔗](class_textserverextension.md)

Sets oversampling factor, shared by all font in the TextServer.

----

|void| **_font_set_glyph_advance**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph\: [int](class_int.md), advance\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets glyph advance (offset of the next glyph).

----

|void| **_font_set_glyph_offset**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), offset\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets glyph offset from the baseline.

----

|void| **_font_set_glyph_size**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), gl_size\: [Vector2](class_vector2.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets size of the glyph.

----

|void| **_font_set_glyph_texture_idx**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), texture_idx\: [int](class_int.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets index of the cache texture containing the glyph.

----

|void| **_font_set_glyph_uv_rect**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), glyph\: [int](class_int.md), uv_rect\: [Rect2](class_rect2.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets rectangle in the cache texture containing the glyph.

----

|void| **_font_set_hinting**(font_rid\: [RID](class_rid.md), hinting\: [Hinting](class_textserver.md)) |virtual| [🔗](class_textserverextension.md)

Sets font hinting mode. Used by dynamic fonts only.

----

|void| **_font_set_keep_rounding_remainders**(font_rid\: [RID](class_rid.md), keep_rounding_remainders\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

Sets glyph position rounding behavior. If set to `true`, when aligning glyphs to the pixel boundaries rounding remainders are accumulated to ensure more uniform glyph distribution. This setting has no effect if subpixel positioning is enabled.

----

|void| **_font_set_kerning**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), glyph_pair\: [Vector2i](class_vector2i.md), kerning\: [Vector2](class_vector2.md)) |virtual| [🔗](class_textserverextension.md)

Sets kerning for the pair of glyphs.

----

|void| **_font_set_language_support_override**(font_rid\: [RID](class_rid.md), language\: [String](class_string.md), supported\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

Adds override for [_font_is_language_supported()](class_textserverextension.md).

----

|void| **_font_set_modulate_color_glyphs**(font_rid\: [RID](class_rid.md), modulate\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true`, color modulation is applied when drawing colored glyphs, otherwise it's applied to the monochrome glyphs only.

----

|void| **_font_set_msdf_pixel_range**(font_rid\: [RID](class_rid.md), msdf_pixel_range\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets the width of the range around the shape between the minimum and maximum representable signed distance.

----

|void| **_font_set_msdf_size**(font_rid\: [RID](class_rid.md), msdf_size\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets source font size used to generate MSDF textures.

----

|void| **_font_set_multichannel_signed_distance_field**(font_rid\: [RID](class_rid.md), msdf\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true`, glyphs of all sizes are rendered using single multichannel signed distance field generated from the dynamic font vector data. MSDF rendering allows displaying the font at any scaling factor without blurriness, and without incurring a CPU cost when the font size changes (since the font no longer needs to be rasterized on the CPU). As a downside, font hinting is not available with MSDF. The lack of font hinting may result in less crisp and less readable fonts at small sizes.

----

|void| **_font_set_name**(font_rid\: [RID](class_rid.md), name\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Sets the font family name.

----

|void| **_font_set_opentype_feature_overrides**(font_rid\: [RID](class_rid.md), overrides\: [Dictionary](class_dictionary.md)) |virtual| [🔗](class_textserverextension.md)

Sets font OpenType feature set override.

----

|void| **_font_set_oversampling**(font_rid\: [RID](class_rid.md), oversampling\: [float](class_float.md)) |virtual| [🔗](class_textserverextension.md)

If set to a positive value, overrides the oversampling factor of the viewport this font is used in. See [Viewport.oversampling](class_viewport.md). This value doesn't override the `oversampling` parameter of `draw_*` methods. Used by dynamic fonts only.

----

|void| **_font_set_palette_custom_colors**(font_rid\: [RID](class_rid.md), colors\: [PackedColorArray](class_packedcolorarray.md)) |virtual| [🔗](class_textserverextension.md)

Sets array of custom colors to override predefined palette. Set to empty array to reset overrides. Use `Color(0, 0, 0, 0)`, to keep predefined palette color at specific position.

----

|void| **_font_set_scale**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), scale\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets scaling factor of the color bitmap font.

----

|void| **_font_set_script_support_override**(font_rid\: [RID](class_rid.md), script\: [String](class_string.md), supported\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

Adds override for [_font_is_script_supported()](class_textserverextension.md).

----

|void| **_font_set_spacing**(font_rid\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets the spacing for `spacing` to `value` in pixels (not relative to the font size).

----

|void| **_font_set_stretch**(font_rid\: [RID](class_rid.md), stretch\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

----

|void| **_font_set_style**(font_rid\: [RID](class_rid.md), style\: |bitfield|\[[FontStyle](class_textserver.md)\]) |virtual| [🔗](class_textserverextension.md)

Sets the font style flags.

----

|void| **_font_set_style_name**(font_rid\: [RID](class_rid.md), name_style\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Sets the font style name.

----

|void| **_font_set_subpixel_positioning**(font_rid\: [RID](class_rid.md), subpixel_positioning\: [SubpixelPositioning](class_textserver.md)) |virtual| [🔗](class_textserverextension.md)

Sets font subpixel glyph positioning mode.

----

|void| **_font_set_texture_image**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), image\: [Image](class_image.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets font cache texture image data.

----

|void| **_font_set_texture_offsets**(font_rid\: [RID](class_rid.md), size\: [Vector2i](class_vector2i.md), texture_index\: [int](class_int.md), offset\: [PackedInt32Array](class_packedint32array.md)) |virtual| [🔗](class_textserverextension.md)

Sets array containing glyph packing data.

----

|void| **_font_set_transform**(font_rid\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) |virtual| [🔗](class_textserverextension.md)

Sets 2D transform, applied to the font outlines, can be used for slanting, flipping, and rotating glyphs.

----

|void| **_font_set_underline_position**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_position\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets pixel offset of the underline below the baseline.

----

|void| **_font_set_underline_thickness**(font_rid\: [RID](class_rid.md), size\: [int](class_int.md), underline_thickness\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets thickness of the underline in pixels.

----

|void| **_font_set_used_palette**(font_rid\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets used palette index.

----

|void| **_font_set_variation_coordinates**(font_rid\: [RID](class_rid.md), variation_coordinates\: [Dictionary](class_dictionary.md)) |virtual| [🔗](class_textserverextension.md)

Sets variation coordinates for the specified font cache entry.

----

|void| **_font_set_weight**(font_rid\: [RID](class_rid.md), weight\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

----

[Dictionary](class_dictionary.md) **_font_supported_feature_list**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the dictionary of the supported OpenType features.

----

[Dictionary](class_dictionary.md) **_font_supported_variation_list**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the dictionary of the supported OpenType variation coordinates.

----

[bool](class_bool.md) **_font_validate**(font_rid\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if the font data is valid.

----

[String](class_string.md) **_format_number**(number\: [String](class_string.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

**Deprecated:** Use [TranslationServer.format_number()](class_translationserver.md) instead.

Converts a number from Western Arabic (0..9) to the numeral system used in the given `language`.

If `language` is an empty string, the active locale will be used.

----

|void| **_free_rid**(rid\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Frees an object created by this [TextServer](class_textserver.md).

----

[int](class_int.md) **_get_features**() |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns text server features, see [Feature](class_textserver.md).

----

[Vector2](class_vector2.md) **_get_hex_code_box_size**(size\: [int](class_int.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns size of the replacement character (box with character hexadecimal code that is drawn in place of invalid characters).

----

[String](class_string.md) **_get_name**() |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the name of the server interface.

----

[String](class_string.md) **_get_short_name**() |virtual| |const| [🔗](class_textserverextension.md)

Returns the short name of the server interface. By convention, this should return a lowercase string that follows the `snake_case` naming scheme.

----

[PackedByteArray](class_packedbytearray.md) **_get_support_data**() |virtual| |const| [🔗](class_textserverextension.md)

Returns default TextServer database (e.g. ICU break iterators and dictionaries).

----

[String](class_string.md) **_get_support_data_filename**() |virtual| |const| [🔗](class_textserverextension.md)

Returns default TextServer database (e.g. ICU break iterators and dictionaries) filename.

----

[String](class_string.md) **_get_support_data_info**() |virtual| |const| [🔗](class_textserverextension.md)

Returns TextServer database (e.g. ICU break iterators and dictionaries) description.

----

[bool](class_bool.md) **_has**(rid\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Returns `true` if `rid` is valid resource owned by this text server.

----

[bool](class_bool.md) **_has_feature**(feature\: [Feature](class_textserver.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns `true` if the server supports a feature.

----

[int](class_int.md) **_is_confusable**(string\: [String](class_string.md), dict\: [PackedStringArray](class_packedstringarray.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns index of the first string in `dict` which is visually confusable with the `string`, or `-1` if none is found.

----

[bool](class_bool.md) **_is_locale_right_to_left**(locale\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if locale is right-to-left.

----

[bool](class_bool.md) **_is_locale_using_support_data**(locale\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if the locale requires text server support data for line/word breaking.

----

[bool](class_bool.md) **_is_valid_identifier**(string\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if `string` is a valid identifier.

----

[bool](class_bool.md) **_is_valid_letter**(unicode\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_load_support_data**(filename\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Loads optional TextServer database (e.g. ICU break iterators and dictionaries).

----

[int](class_int.md) **_name_to_tag**(name\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Converts the given readable name of a feature, variation, script, or language to an OpenType tag.

----

[String](class_string.md) **_parse_number**(number\: [String](class_string.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

**Deprecated:** Use [TranslationServer.parse_number()](class_translationserver.md) instead.

Converts `number` from the numeral system used in the given `language` to Western Arabic (0..9).

If `language` is an empty string, the active locale will be used.

----

[Array](class_array.md)\[[Vector3i](class_vector3i.md)\] **_parse_structured_text**(parser_type\: [StructuredTextParser](class_textserver.md), args\: [Array](class_array.md), text\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Default implementation of the BiDi algorithm override function.

----

[String](class_string.md) **_percent_sign**(language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

**Deprecated:** Use [TranslationServer.get_percent_sign()](class_translationserver.md) instead.

Returns percent sign used in the given `language`.

----

|void| **_reference_oversampling_level**(oversampling\: [float](class_float.md)) |virtual| [🔗](class_textserverextension.md)

Increases the reference count of the specified oversampling level. This method is called by [Viewport](class_viewport.md), and should not be used directly.

----

[bool](class_bool.md) **_save_support_data**(filename\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Saves optional TextServer database (e.g. ICU break iterators and dictionaries) to the file.

----

[int](class_int.md) **_shaped_get_run_count**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the number of uniform text runs in the buffer.

----

[Direction](class_textserver.md) **_shaped_get_run_direction**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the direction of the `index` text run (in visual order).

----

[RID](class_rid.md) **_shaped_get_run_font_rid**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the font RID of the `index` text run (in visual order).

----

[int](class_int.md) **_shaped_get_run_font_size**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the font size of the `index` text run (in visual order).

----

[Vector2i](class_vector2i.md) **_shaped_get_run_glyph_range**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the glyph range of the `index` text run (in visual order).

----

[String](class_string.md) **_shaped_get_run_language**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the language of the `index` text run (in visual order).

----

[Variant](class_variant.md) **_shaped_get_run_object**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the embedded object of the `index` text run (in visual order).

----

[Vector2i](class_vector2i.md) **_shaped_get_run_range**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the source text range of the `index` text run (in visual order).

----

[String](class_string.md) **_shaped_get_run_text**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the source text of the `index` text run (in visual order).

----

[int](class_int.md) **_shaped_get_span_count**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns number of text spans added using [_shaped_text_add_string()](class_textserverextension.md) or [_shaped_text_add_object()](class_textserverextension.md).

----

[Variant](class_variant.md) **_shaped_get_span_embedded_object**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns text embedded object key.

----

[Variant](class_variant.md) **_shaped_get_span_meta**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns text span metadata.

----

[Variant](class_variant.md) **_shaped_get_span_object**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the text span embedded object key.

----

[String](class_string.md) **_shaped_get_span_text**(shaped\: [RID](class_rid.md), index\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the text span source text.

----

[String](class_string.md) **_shaped_get_text**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the text buffer source text, including object replacement characters.

----

|void| **_shaped_set_span_update_font**(shaped\: [RID](class_rid.md), index\: [int](class_int.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md)) |virtual| |required| [🔗](class_textserverextension.md)

Changes text span font, font size, and OpenType features, without changing the text.

----

[bool](class_bool.md) **_shaped_text_add_object**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md), length\: [int](class_int.md), baseline\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Adds inline object to the text buffer, `key` must be unique. In the text, object is represented as `length` object replacement characters.

----

[bool](class_bool.md) **_shaped_text_add_string**(shaped\: [RID](class_rid.md), text\: [String](class_string.md), fonts\: [Array](class_array.md)\[[RID](class_rid.md)\], size\: [int](class_int.md), opentype_features\: [Dictionary](class_dictionary.md), language\: [String](class_string.md), meta\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_textserverextension.md)

Adds text span and font to draw it to the text buffer.

----

|void| **_shaped_text_clear**(shaped\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Clears text buffer (removes text and inline objects).

----

[int](class_int.md) **_shaped_text_closest_character_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns composite character position closest to the `pos`.

----

|void| **_shaped_text_draw**(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md), clip_r\: [float](class_float.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) |virtual| |const| [🔗](class_textserverextension.md)

Draw shaped text into a canvas item at a given position, with `color`. `pos` specifies the leftmost point of the baseline (for horizontal layout) or topmost point of the baseline (for vertical layout). If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **_shaped_text_draw_outline**(shaped\: [RID](class_rid.md), canvas\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), clip_l\: [float](class_float.md), clip_r\: [float](class_float.md), outline_size\: [int](class_int.md), color\: [Color](class_color.md), oversampling\: [float](class_float.md)) |virtual| |const| [🔗](class_textserverextension.md)

Draw the outline of the shaped text into a canvas item at a given position, with `color`. `pos` specifies the leftmost point of the baseline (for horizontal layout) or topmost point of the baseline (for vertical layout). If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

[RID](class_rid.md) **_shaped_text_duplicate**(shaped\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Duplicates shaped text buffer.

----

[float](class_float.md) **_shaped_text_fit_to_width**(shaped\: [RID](class_rid.md), width\: [float](class_float.md), justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\]) |virtual| [🔗](class_textserverextension.md)

Adjusts text width to fit to specified width, returns new text width.

----

[float](class_float.md) **_shaped_text_get_ascent**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the text ascent (number of pixels above the baseline for horizontal layout or to the left of baseline for vertical).

----

|void| **_shaped_text_get_carets**(shaped\: [RID](class_rid.md), position\: [int](class_int.md), r_caret\: `CaretInfo*`) |virtual| |const| [🔗](class_textserverextension.md)

Returns shapes of the carets corresponding to the character offset `position` in the text. Returned caret shape is 1 pixel wide rectangle.

----

[PackedInt32Array](class_packedint32array.md) **_shaped_text_get_character_breaks**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns array of the composite character boundaries.

----

[int](class_int.md) **_shaped_text_get_custom_ellipsis**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns ellipsis character used for text clipping.

----

[String](class_string.md) **_shaped_text_get_custom_punctuation**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns custom punctuation character list, used for word breaking. If set to empty string, server defaults are used.

----

[float](class_float.md) **_shaped_text_get_descent**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the text descent (number of pixels below the baseline for horizontal layout or to the right of baseline for vertical).

----

[Direction](class_textserver.md) **_shaped_text_get_direction**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns direction of the text.

----

[int](class_int.md) **_shaped_text_get_dominant_direction_in_range**(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns dominant direction of in the range of text.

----

[int](class_int.md) **_shaped_text_get_ellipsis_glyph_count**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns number of glyphs in the ellipsis.

----

`const Glyph*` **_shaped_text_get_ellipsis_glyphs**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns array of the glyphs in the ellipsis.

----

[int](class_int.md) **_shaped_text_get_ellipsis_pos**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns position of the ellipsis.

----

[int](class_int.md) **_shaped_text_get_glyph_count**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns number of glyphs in the buffer.

----

`const Glyph*` **_shaped_text_get_glyphs**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns an array of glyphs in the visual order.

----

[Vector2](class_vector2.md) **_shaped_text_get_grapheme_bounds**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns composite character's bounds as offsets from the start of the line.

----

[Direction](class_textserver.md) **_shaped_text_get_inferred_direction**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns direction of the text, inferred by the BiDi algorithm.

----

[PackedInt32Array](class_packedint32array.md) **_shaped_text_get_line_breaks**(shaped\: [RID](class_rid.md), width\: [float](class_float.md), start\: [int](class_int.md), break_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\]) |virtual| |const| [🔗](class_textserverextension.md)

Breaks text to the lines and returns character ranges for each line.

----

[PackedInt32Array](class_packedint32array.md) **_shaped_text_get_line_breaks_adv**(shaped\: [RID](class_rid.md), width\: [PackedFloat32Array](class_packedfloat32array.md), start\: [int](class_int.md), once\: [bool](class_bool.md), break_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\]) |virtual| |const| [🔗](class_textserverextension.md)

Breaks text to the lines and columns. Returns character ranges for each segment.

----

[int](class_int.md) **_shaped_text_get_object_glyph**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the glyph index of the inline object.

----

[Vector2i](class_vector2i.md) **_shaped_text_get_object_range**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the character range of the inline object.

----

[Rect2](class_rect2.md) **_shaped_text_get_object_rect**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns bounding rectangle of the inline object.

----

[Array](class_array.md) **_shaped_text_get_objects**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns array of inline objects.

----

[Orientation](class_textserver.md) **_shaped_text_get_orientation**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns text orientation.

----

[RID](class_rid.md) **_shaped_text_get_parent**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the parent buffer from which the substring originates.

----

[bool](class_bool.md) **_shaped_text_get_preserve_control**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if text buffer is configured to display control characters.

----

[bool](class_bool.md) **_shaped_text_get_preserve_invalid**(shaped\: [RID](class_rid.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if text buffer is configured to display hexadecimal codes in place of invalid characters.

----

[Vector2i](class_vector2i.md) **_shaped_text_get_range**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns substring buffer character range in the parent buffer.

----

[PackedVector2Array](class_packedvector2array.md) **_shaped_text_get_selection**(shaped\: [RID](class_rid.md), start\: [int](class_int.md), end\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns selection rectangles for the specified character range.

----

[Vector2](class_vector2.md) **_shaped_text_get_size**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns size of the text.

----

[int](class_int.md) **_shaped_text_get_spacing**(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns extra spacing added between glyphs or lines in pixels.

----

[int](class_int.md) **_shaped_text_get_trim_pos**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns the position of the overrun trim.

----

[float](class_float.md) **_shaped_text_get_underline_position**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns pixel offset of the underline below the baseline.

----

[float](class_float.md) **_shaped_text_get_underline_thickness**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns thickness of the underline.

----

[float](class_float.md) **_shaped_text_get_width**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns width (for horizontal layout) or height (for vertical) of the text.

----

[PackedInt32Array](class_packedint32array.md) **_shaped_text_get_word_breaks**(shaped\: [RID](class_rid.md), grapheme_flags\: |bitfield|\[[GraphemeFlag](class_textserver.md)\], skip_grapheme_flags\: |bitfield|\[[GraphemeFlag](class_textserver.md)\]) |virtual| |const| [🔗](class_textserverextension.md)

Breaks text into words and returns array of character ranges. Use `grapheme_flags` to set what characters are used for breaking.

----

[bool](class_bool.md) **_shaped_text_has_object**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns `true` if an object with `key` is embedded in this shaped text buffer.

----

[int](class_int.md) **_shaped_text_hit_test_grapheme**(shaped\: [RID](class_rid.md), coord\: [float](class_float.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns grapheme index at the specified pixel offset at the baseline, or `-1` if none is found.

----

[int](class_int.md) **_shaped_text_hit_test_position**(shaped\: [RID](class_rid.md), coord\: [float](class_float.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns caret character offset at the specified pixel offset at the baseline. This function always returns a valid position.

----

[bool](class_bool.md) **_shaped_text_is_ready**(shaped\: [RID](class_rid.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns `true` if buffer is successfully shaped.

----

[int](class_int.md) **_shaped_text_next_character_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns composite character end position closest to the `pos`.

----

[int](class_int.md) **_shaped_text_next_grapheme_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns grapheme end position closest to the `pos`.

----

|void| **_shaped_text_overrun_trim_to_width**(shaped\: [RID](class_rid.md), width\: [float](class_float.md), trim_flags\: |bitfield|\[[TextOverrunFlag](class_textserver.md)\]) |virtual| [🔗](class_textserverextension.md)

Trims text if it exceeds the given width.

----

[int](class_int.md) **_shaped_text_prev_character_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns composite character start position closest to the `pos`.

----

[int](class_int.md) **_shaped_text_prev_grapheme_pos**(shaped\: [RID](class_rid.md), pos\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns grapheme start position closest to the `pos`.

----

[bool](class_bool.md) **_shaped_text_resize_object**(shaped\: [RID](class_rid.md), key\: [Variant](class_variant.md), size\: [Vector2](class_vector2.md), inline_align\: [InlineAlignment](class_@globalscope.md), baseline\: [float](class_float.md)) |virtual| |required| [🔗](class_textserverextension.md)

Sets new size and alignment of embedded object.

----

|void| **_shaped_text_set_bidi_override**(shaped\: [RID](class_rid.md), override\: [Array](class_array.md)) |virtual| [🔗](class_textserverextension.md)

Overrides BiDi for the structured text.

----

|void| **_shaped_text_set_custom_ellipsis**(shaped\: [RID](class_rid.md), char\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets ellipsis character used for text clipping.

----

|void| **_shaped_text_set_custom_punctuation**(shaped\: [RID](class_rid.md), punct\: [String](class_string.md)) |virtual| [🔗](class_textserverextension.md)

Sets custom punctuation character list, used for word breaking. If set to empty string, server defaults are used.

----

|void| **_shaped_text_set_direction**(shaped\: [RID](class_rid.md), direction\: [Direction](class_textserver.md)) |virtual| [🔗](class_textserverextension.md)

Sets desired text direction. If set to [TextServer.DIRECTION_AUTO](class_textserver.md), direction will be detected based on the buffer contents and current locale.

----

|void| **_shaped_text_set_orientation**(shaped\: [RID](class_rid.md), orientation\: [Orientation](class_textserver.md)) |virtual| [🔗](class_textserverextension.md)

Sets desired text orientation.

----

|void| **_shaped_text_set_preserve_control**(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true` text buffer will display control characters.

----

|void| **_shaped_text_set_preserve_invalid**(shaped\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |virtual| [🔗](class_textserverextension.md)

If set to `true` text buffer will display invalid characters as hexadecimal codes, otherwise nothing is displayed.

----

|void| **_shaped_text_set_spacing**(shaped\: [RID](class_rid.md), spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) |virtual| [🔗](class_textserverextension.md)

Sets extra spacing added between glyphs or lines in pixels.

----

[bool](class_bool.md) **_shaped_text_shape**(shaped\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Shapes buffer if it's not shaped. Returns `true` if the string is shaped successfully.

----

`const Glyph*` **_shaped_text_sort_logical**(shaped\: [RID](class_rid.md)) |virtual| |required| [🔗](class_textserverextension.md)

Returns text glyphs in the logical order.

----

[RID](class_rid.md) **_shaped_text_substr**(shaped\: [RID](class_rid.md), start\: [int](class_int.md), length\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_textserverextension.md)

Returns text buffer for the substring of the text in the `shaped` text buffer (including inline objects).

----

[float](class_float.md) **_shaped_text_tab_align**(shaped\: [RID](class_rid.md), tab_stops\: [PackedFloat32Array](class_packedfloat32array.md)) |virtual| [🔗](class_textserverextension.md)

Aligns shaped text to the given tab-stops.

----

[bool](class_bool.md) **_shaped_text_update_breaks**(shaped\: [RID](class_rid.md)) |virtual| [🔗](class_textserverextension.md)

Updates break points in the shaped text. This method is called by default implementation of text breaking functions.

----

[bool](class_bool.md) **_shaped_text_update_justification_ops**(shaped\: [RID](class_rid.md)) |virtual| [🔗](class_textserverextension.md)

Updates justification points in the shaped text. This method is called by default implementation of text justification functions.

----

[bool](class_bool.md) **_spoof_check**(string\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns `true` if `string` is likely to be an attempt at confusing the reader.

----

[PackedInt32Array](class_packedint32array.md) **_string_get_character_breaks**(string\: [String](class_string.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns array of the composite character boundaries.

----

[PackedInt32Array](class_packedint32array.md) **_string_get_word_breaks**(string\: [String](class_string.md), language\: [String](class_string.md), chars_per_line\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns an array of the word break boundaries. Elements in the returned array are the offsets of the start and end of words. Therefore the length of the array is always even.

----

[String](class_string.md) **_string_to_lower**(string\: [String](class_string.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the string converted to `lowercase`.

----

[String](class_string.md) **_string_to_title**(string\: [String](class_string.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the string converted to `Title Case`.

----

[String](class_string.md) **_string_to_upper**(string\: [String](class_string.md), language\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Returns the string converted to `UPPERCASE`.

----

[String](class_string.md) **_strip_diacritics**(string\: [String](class_string.md)) |virtual| |const| [🔗](class_textserverextension.md)

Strips diacritics from the string.

----

[String](class_string.md) **_tag_to_name**(tag\: [int](class_int.md)) |virtual| |const| [🔗](class_textserverextension.md)

Converts the given OpenType tag to the readable name of a feature, variation, script, or language.

----

|void| **_unreference_oversampling_level**(oversampling\: [float](class_float.md)) |virtual| [🔗](class_textserverextension.md)

Decreases the reference count of the specified oversampling level, and frees the font cache for oversampling level when the reference count reaches zero. This method is called by [Viewport](class_viewport.md), and should not be used directly.
