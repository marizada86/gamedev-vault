---
title: "SystemFont"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_systemfont.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_systemfont.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_systemfont.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a0b7bcd022642542200439bf9f0917cf3fb9f0c153f722356dfa318ef361c30a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SystemFont

**Inherits:** [Font](class_font.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A font loaded from a system font. Falls back to a default theme font if not implemented on the host OS.

## Description

**SystemFont** loads a font from a system font with the first matching name from [font_names](class_systemfont.md).

It will attempt to match font style, but it's not guaranteed.

The returned font might be part of a font collection or be a variable font with OpenType "weight", "width" and/or "italic" features set.

You can create [FontVariation](class_fontvariation.md) of the system font for precise control over its features.

**Note:** This class is implemented on iOS, Linux, macOS and Windows, on other platforms it will fallback to default theme font.

## Properties

| [bool](class_bool.md) | [allow_system_fallback](class_systemfont.md) | `true` |
| --- | --- | --- |
| [FontAntialiasing](class_textserver.md) | [antialiasing](class_systemfont.md) | `1` |
| [bool](class_bool.md) | [disable_embedded_bitmaps](class_systemfont.md) | `true` |
| [bool](class_bool.md) | [font_italic](class_systemfont.md) | `false` |
| [PackedStringArray](class_packedstringarray.md) | [font_names](class_systemfont.md) | `PackedStringArray()` |
| [int](class_int.md) | [font_stretch](class_systemfont.md) | `100` |
| [int](class_int.md) | [font_weight](class_systemfont.md) | `400` |
| [bool](class_bool.md) | [force_autohinter](class_systemfont.md) | `false` |
| [bool](class_bool.md) | [generate_mipmaps](class_systemfont.md) | `false` |
| [Hinting](class_textserver.md) | [hinting](class_systemfont.md) | `1` |
| [bool](class_bool.md) | [keep_rounding_remainders](class_systemfont.md) | `true` |
| [bool](class_bool.md) | [modulate_color_glyphs](class_systemfont.md) | `false` |
| [int](class_int.md) | [msdf_pixel_range](class_systemfont.md) | `16` |
| [int](class_int.md) | [msdf_size](class_systemfont.md) | `48` |
| [bool](class_bool.md) | [multichannel_signed_distance_field](class_systemfont.md) | `false` |
| [float](class_float.md) | [oversampling](class_systemfont.md) | `0.0` |
| [SubpixelPositioning](class_textserver.md) | [subpixel_positioning](class_systemfont.md) | `1` |

----

## Property Descriptions

[bool](class_bool.md) **allow_system_fallback** = `true` [🔗](class_systemfont.md)

- |void| **set_allow_system_fallback**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_system_fallback**()

If set to `true`, system fonts can be automatically used as fallbacks.

----

[FontAntialiasing](class_textserver.md) **antialiasing** = `1` [🔗](class_systemfont.md)

- |void| **set_antialiasing**(value\: [FontAntialiasing](class_textserver.md))
- [FontAntialiasing](class_textserver.md) **get_antialiasing**()

Font anti-aliasing mode.

----

[bool](class_bool.md) **disable_embedded_bitmaps** = `true` [🔗](class_systemfont.md)

- |void| **set_disable_embedded_bitmaps**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_disable_embedded_bitmaps**()

If set to `true`, embedded font bitmap loading is disabled (bitmap-only and color fonts ignore this property).

----

[bool](class_bool.md) **font_italic** = `false` [🔗](class_systemfont.md)

- |void| **set_font_italic**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_font_italic**()

If set to `true`, italic or oblique font is preferred.

----

[PackedStringArray](class_packedstringarray.md) **font_names** = `PackedStringArray()` [🔗](class_systemfont.md)

- |void| **set_font_names**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_font_names**()

Array of font family names to search, first matching font found is used.

----

[int](class_int.md) **font_stretch** = `100` [🔗](class_systemfont.md)

- |void| **set_font_stretch**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_stretch**()

Preferred font stretch amount, compared to a normal width. A percentage value between `50%` and `200%`.

----

[int](class_int.md) **font_weight** = `400` [🔗](class_systemfont.md)

- |void| **set_font_weight**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_weight**()

Preferred weight (boldness) of the font. A value in the `100...999` range, normal font weight is `400`, bold font weight is `700`.

----

[bool](class_bool.md) **force_autohinter** = `false` [🔗](class_systemfont.md)

- |void| **set_force_autohinter**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_force_autohinter**()

If set to `true`, auto-hinting is supported and preferred over font built-in hinting.

----

[bool](class_bool.md) **generate_mipmaps** = `false` [🔗](class_systemfont.md)

- |void| **set_generate_mipmaps**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_generate_mipmaps**()

If set to `true`, generate mipmaps for the font textures.

----

[Hinting](class_textserver.md) **hinting** = `1` [🔗](class_systemfont.md)

- |void| **set_hinting**(value\: [Hinting](class_textserver.md))
- [Hinting](class_textserver.md) **get_hinting**()

Font hinting mode.

----

[bool](class_bool.md) **keep_rounding_remainders** = `true` [🔗](class_systemfont.md)

- |void| **set_keep_rounding_remainders**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_keep_rounding_remainders**()

If set to `true`, when aligning glyphs to the pixel boundaries rounding remainders are accumulated to ensure more uniform glyph distribution. This setting has no effect if subpixel positioning is enabled.

----

[bool](class_bool.md) **modulate_color_glyphs** = `false` [🔗](class_systemfont.md)

- |void| **set_modulate_color_glyphs**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_modulate_color_glyphs**()

If set to `true`, color modulation is applied when drawing colored glyphs, otherwise it's applied to the monochrome glyphs only.

----

[int](class_int.md) **msdf_pixel_range** = `16` [🔗](class_systemfont.md)

- |void| **set_msdf_pixel_range**(value\: [int](class_int.md))
- [int](class_int.md) **get_msdf_pixel_range**()

The width of the range around the shape between the minimum and maximum representable signed distance. If using font outlines, [msdf_pixel_range](class_systemfont.md) must be set to at least *twice* the size of the largest font outline. The default [msdf_pixel_range](class_systemfont.md) value of `16` allows outline sizes up to `8` to look correct.

----

[int](class_int.md) **msdf_size** = `48` [🔗](class_systemfont.md)

- |void| **set_msdf_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_msdf_size**()

Source font size used to generate MSDF textures. Higher values allow for more precision, but are slower to render and require more memory. Only increase this value if you notice a visible lack of precision in glyph rendering.

----

[bool](class_bool.md) **multichannel_signed_distance_field** = `false` [🔗](class_systemfont.md)

- |void| **set_multichannel_signed_distance_field**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_multichannel_signed_distance_field**()

If set to `true`, glyphs of all sizes are rendered using single multichannel signed distance field generated from the dynamic font vector data.

----

[float](class_float.md) **oversampling** = `0.0` [🔗](class_systemfont.md)

- |void| **set_oversampling**(value\: [float](class_float.md))
- [float](class_float.md) **get_oversampling**()

If set to a positive value, overrides the oversampling factor of the viewport this font is used in. See [Viewport.oversampling](class_viewport.md). This value doesn't override the `oversampling` parameter of `draw_*` methods.

----

[SubpixelPositioning](class_textserver.md) **subpixel_positioning** = `1` [🔗](class_systemfont.md)

- |void| **set_subpixel_positioning**(value\: [SubpixelPositioning](class_textserver.md))
- [SubpixelPositioning](class_textserver.md) **get_subpixel_positioning**()

Font glyph subpixel positioning mode. Subpixel positioning provides shaper text and better kerning for smaller font sizes, at the cost of memory usage and font rasterization speed. Use [TextServer.SUBPIXEL_POSITIONING_AUTO](class_textserver.md) to automatically enable it based on the font size.
