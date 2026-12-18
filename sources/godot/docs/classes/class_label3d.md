---
title: "Label3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_label3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_label3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_label3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ff2968cddb854c032d36a929ac5045dbd171672ac9d20e38beca5c3ae1b188a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Label3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node for displaying plain text in 3D space.

## Description

A node for displaying plain text in 3D space. By adjusting various properties of this node, you can configure things such as the text's appearance and whether it always faces the camera.

## Tutorials

- [3D text](../tutorials/3d/3d_text.md)

## Properties

| [float](class_float.md) | [alpha_antialiasing_edge](class_label3d.md) | `0.0` |
| --- | --- | --- |
| [AlphaAntiAliasing](class_basematerial3d.md) | [alpha_antialiasing_mode](class_label3d.md) | `0` |
| [AlphaCutMode](class_label3d.md) | [alpha_cut](class_label3d.md) | `0` |
| [float](class_float.md) | [alpha_hash_scale](class_label3d.md) | `1.0` |
| [float](class_float.md) | [alpha_scissor_threshold](class_label3d.md) | `0.5` |
| [AutowrapMode](class_textserver.md) | [autowrap_mode](class_label3d.md) | `0` |
| \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] | [autowrap_trim_flags](class_label3d.md) | `192` |
| [BillboardMode](class_basematerial3d.md) | [billboard](class_label3d.md) | `0` |
| [ShadowCastingSetting](class_geometryinstance3d.md) | cast_shadow | `0` (overrides [GeometryInstance3D](class_geometryinstance3d.md)) |
| [bool](class_bool.md) | [double_sided](class_label3d.md) | `true` |
| [bool](class_bool.md) | [fixed_size](class_label3d.md) | `false` |
| [Font](class_font.md) | [font](class_label3d.md) |  |
| [int](class_int.md) | [font_size](class_label3d.md) | `32` |
| [GIMode](class_geometryinstance3d.md) | gi_mode | `0` (overrides [GeometryInstance3D](class_geometryinstance3d.md)) |
| [HorizontalAlignment](class_@globalscope.md) | [horizontal_alignment](class_label3d.md) | `1` |
| \|bitfield\|\[[JustificationFlag](class_textserver.md)\] | [justification_flags](class_label3d.md) | `163` |
| [String](class_string.md) | [language](class_label3d.md) | `""` |
| [float](class_float.md) | [line_spacing](class_label3d.md) | `0.0` |
| [Color](class_color.md) | [modulate](class_label3d.md) | `Color(1, 1, 1, 1)` |
| [bool](class_bool.md) | [no_depth_test](class_label3d.md) | `false` |
| [Vector2](class_vector2.md) | [offset](class_label3d.md) | `Vector2(0, 0)` |
| [Color](class_color.md) | [outline_modulate](class_label3d.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [outline_render_priority](class_label3d.md) | `-1` |
| [int](class_int.md) | [outline_size](class_label3d.md) | `12` |
| [float](class_float.md) | [pixel_size](class_label3d.md) | `0.005` |
| [int](class_int.md) | [render_priority](class_label3d.md) | `0` |
| [bool](class_bool.md) | [shaded](class_label3d.md) | `false` |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_label3d.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_label3d.md) | `[]` |
| [String](class_string.md) | [text](class_label3d.md) | `""` |
| [Direction](class_textserver.md) | [text_direction](class_label3d.md) | `0` |
| [TextureFilter](class_basematerial3d.md) | [texture_filter](class_label3d.md) | `3` |
| [bool](class_bool.md) | [uppercase](class_label3d.md) | `false` |
| [VerticalAlignment](class_@globalscope.md) | [vertical_alignment](class_label3d.md) | `1` |
| [float](class_float.md) | [width](class_label3d.md) | `500.0` |

## Methods

| [TriangleMesh](class_trianglemesh.md) | [generate_triangle_mesh](class_label3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [get_draw_flag](class_label3d.md)(flag\: [DrawFlags](class_label3d.md)) \|const\| |
| \|void\| | [set_draw_flag](class_label3d.md)(flag\: [DrawFlags](class_label3d.md), enabled\: [bool](class_bool.md)) |

----

## Enumerations

enum **DrawFlags**: [🔗](class_label3d.md)

[DrawFlags](class_label3d.md) **FLAG_SHADED** = `0`

If set, lights in the environment affect the label.

[DrawFlags](class_label3d.md) **FLAG_DOUBLE_SIDED** = `1`

If set, text can be seen from the back as well. If not, the text is invisible when looking at it from behind.

[DrawFlags](class_label3d.md) **FLAG_DISABLE_DEPTH_TEST** = `2`

Disables the depth test, so this object is drawn on top of all others. However, objects drawn after it in the draw order may cover it.

[DrawFlags](class_label3d.md) **FLAG_FIXED_SIZE** = `3`

Label is scaled by depth so that it always appears the same size on screen.

[DrawFlags](class_label3d.md) **FLAG_MAX** = `4`

Represents the size of the [DrawFlags](class_label3d.md) enum.

----

enum **AlphaCutMode**: [🔗](class_label3d.md)

[AlphaCutMode](class_label3d.md) **ALPHA_CUT_DISABLED** = `0`

This mode performs standard alpha blending. It can display translucent areas, but transparency sorting issues may be visible when multiple transparent materials are overlapping. [GeometryInstance3D.cast_shadow](class_geometryinstance3d.md) has no effect when this transparency mode is used; the **Label3D** will never cast shadows.

[AlphaCutMode](class_label3d.md) **ALPHA_CUT_DISCARD** = `1`

This mode only allows fully transparent or fully opaque pixels. Harsh edges will be visible unless some form of screen-space antialiasing is enabled (see [ProjectSettings.rendering/anti_aliasing/quality/screen_space_aa](class_projectsettings.md)). This mode is also known as *alpha testing* or *1-bit transparency*.

**Note:** This mode might have issues with anti-aliased fonts and outlines, try adjusting [alpha_scissor_threshold](class_label3d.md) or using MSDF font.

**Note:** When using text with overlapping glyphs (e.g., cursive scripts), this mode might have transparency sorting issues between the main text and the outline.

[AlphaCutMode](class_label3d.md) **ALPHA_CUT_OPAQUE_PREPASS** = `2`

This mode draws fully opaque pixels in the depth prepass. This is slower than [ALPHA_CUT_DISABLED](class_label3d.md) or [ALPHA_CUT_DISCARD](class_label3d.md), but it allows displaying translucent areas and smooth edges while using proper sorting.

**Note:** When using text with overlapping glyphs (e.g., cursive scripts), this mode might have transparency sorting issues between the main text and the outline.

[AlphaCutMode](class_label3d.md) **ALPHA_CUT_HASH** = `3`

This mode draws cuts off all values below a spatially-deterministic threshold, the rest will remain opaque.

----

## Property Descriptions

[float](class_float.md) **alpha_antialiasing_edge** = `0.0` [🔗](class_label3d.md)

- |void| **set_alpha_antialiasing_edge**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_antialiasing_edge**()

Threshold at which antialiasing will be applied on the alpha channel.

----

[AlphaAntiAliasing](class_basematerial3d.md) **alpha_antialiasing_mode** = `0` [🔗](class_label3d.md)

- |void| **set_alpha_antialiasing**(value\: [AlphaAntiAliasing](class_basematerial3d.md))
- [AlphaAntiAliasing](class_basematerial3d.md) **get_alpha_antialiasing**()

The type of alpha antialiasing to apply.

----

[AlphaCutMode](class_label3d.md) **alpha_cut** = `0` [🔗](class_label3d.md)

- |void| **set_alpha_cut_mode**(value\: [AlphaCutMode](class_label3d.md))
- [AlphaCutMode](class_label3d.md) **get_alpha_cut_mode**()

The alpha cutting mode to use for the sprite.

----

[float](class_float.md) **alpha_hash_scale** = `1.0` [🔗](class_label3d.md)

- |void| **set_alpha_hash_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_hash_scale**()

The hashing scale for Alpha Hash. Recommended values between `0` and `2`.

----

[float](class_float.md) **alpha_scissor_threshold** = `0.5` [🔗](class_label3d.md)

- |void| **set_alpha_scissor_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_scissor_threshold**()

Threshold at which the alpha scissor will discard values.

----

[AutowrapMode](class_textserver.md) **autowrap_mode** = `0` [🔗](class_label3d.md)

- |void| **set_autowrap_mode**(value\: [AutowrapMode](class_textserver.md))
- [AutowrapMode](class_textserver.md) **get_autowrap_mode**()

If set to something other than [TextServer.AUTOWRAP_OFF](class_textserver.md), the text gets wrapped inside the node's bounding rectangle. If you resize the node, it will change its height automatically to show all the text.

----

|bitfield|\[[LineBreakFlag](class_textserver.md)\] **autowrap_trim_flags** = `192` [🔗](class_label3d.md)

- |void| **set_autowrap_trim_flags**(value\: |bitfield|\[[LineBreakFlag](class_textserver.md)\])
- |bitfield|\[[LineBreakFlag](class_textserver.md)\] **get_autowrap_trim_flags**()

Autowrap space trimming flags. See [TextServer.BREAK_TRIM_START_EDGE_SPACES](class_textserver.md) and [TextServer.BREAK_TRIM_END_EDGE_SPACES](class_textserver.md) for more info.

----

[BillboardMode](class_basematerial3d.md) **billboard** = `0` [🔗](class_label3d.md)

- |void| **set_billboard_mode**(value\: [BillboardMode](class_basematerial3d.md))
- [BillboardMode](class_basematerial3d.md) **get_billboard_mode**()

The billboard mode to use for the label.

----

[bool](class_bool.md) **double_sided** = `true` [🔗](class_label3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_label3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_label3d.md)) |const|

If `true`, text can be seen from the back as well, if `false`, it is invisible when looking at it from behind.

----

[bool](class_bool.md) **fixed_size** = `false` [🔗](class_label3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_label3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_label3d.md)) |const|

If `true`, the label is rendered at the same size regardless of distance. The label's size on screen is the same as if the camera was `1.0` units away from the label's origin, regardless of the actual distance from the camera. The [Camera3D](class_camera3d.md)'s field of view (or [Camera3D.size](class_camera3d.md) when in orthogonal/frustum mode) still affects the size the label is drawn at.

----

[Font](class_font.md) **font** [🔗](class_label3d.md)

- |void| **set_font**(value\: [Font](class_font.md))
- [Font](class_font.md) **get_font**()

Font configuration used to display text.

----

[int](class_int.md) **font_size** = `32` [🔗](class_label3d.md)

- |void| **set_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_size**()

Font size of the **Label3D**'s text. To make the font look more detailed when up close, increase [font_size](class_label3d.md) while decreasing [pixel_size](class_label3d.md) at the same time.

Higher font sizes require more time to render new characters, which can cause stuttering during gameplay.

----

[HorizontalAlignment](class_@globalscope.md) **horizontal_alignment** = `1` [🔗](class_label3d.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).

----

|bitfield|\[[JustificationFlag](class_textserver.md)\] **justification_flags** = `163` [🔗](class_label3d.md)

- |void| **set_justification_flags**(value\: |bitfield|\[[JustificationFlag](class_textserver.md)\])
- |bitfield|\[[JustificationFlag](class_textserver.md)\] **get_justification_flags**()

Line fill alignment rules.

----

[String](class_string.md) **language** = `""` [🔗](class_label3d.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[float](class_float.md) **line_spacing** = `0.0` [🔗](class_label3d.md)

- |void| **set_line_spacing**(value\: [float](class_float.md))
- [float](class_float.md) **get_line_spacing**()

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[Color](class_color.md) **modulate** = `Color(1, 1, 1, 1)` [🔗](class_label3d.md)

- |void| **set_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_modulate**()

Text [Color](class_color.md) of the **Label3D**.

----

[bool](class_bool.md) **no_depth_test** = `false` [🔗](class_label3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_label3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_label3d.md)) |const|

If `true`, depth testing is disabled and the object will be drawn in render order.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_label3d.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The text drawing offset (in pixels).

----

[Color](class_color.md) **outline_modulate** = `Color(0, 0, 0, 1)` [🔗](class_label3d.md)

- |void| **set_outline_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_outline_modulate**()

The tint of text outline.

----

[int](class_int.md) **outline_render_priority** = `-1` [🔗](class_label3d.md)

- |void| **set_outline_render_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_outline_render_priority**()

Sets the render priority for the text outline. Higher priority objects will be sorted in front of lower priority objects.

**Note:** This only applies if [alpha_cut](class_label3d.md) is set to [ALPHA_CUT_DISABLED](class_label3d.md) (default value).

**Note:** This only applies to sorting of transparent objects. This will not impact how transparent objects are sorted relative to opaque objects. This is because opaque objects are not sorted, while transparent objects are sorted from back to front (subject to priority).

----

[int](class_int.md) **outline_size** = `12` [🔗](class_label3d.md)

- |void| **set_outline_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_outline_size**()

Text outline size.

----

[float](class_float.md) **pixel_size** = `0.005` [🔗](class_label3d.md)

- |void| **set_pixel_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_pixel_size**()

The size of one pixel's width on the label to scale it in 3D. To make the font look more detailed when up close, increase [font_size](class_label3d.md) while decreasing [pixel_size](class_label3d.md) at the same time.

----

[int](class_int.md) **render_priority** = `0` [🔗](class_label3d.md)

- |void| **set_render_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_render_priority**()

Sets the render priority for the text. Higher priority objects will be sorted in front of lower priority objects.

**Note:** This only applies if [alpha_cut](class_label3d.md) is set to [ALPHA_CUT_DISABLED](class_label3d.md) (default value).

**Note:** This only applies to sorting of transparent objects. This will not impact how transparent objects are sorted relative to opaque objects. This is because opaque objects are not sorted, while transparent objects are sorted from back to front (subject to priority).

----

[bool](class_bool.md) **shaded** = `false` [🔗](class_label3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_label3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_label3d.md)) |const|

If `true`, the [Light3D](class_light3d.md) in the [Environment](class_environment.md) has effects on the label.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_label3d.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_label3d.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[String](class_string.md) **text** = `""` [🔗](class_label3d.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The text to display on screen.

----

[Direction](class_textserver.md) **text_direction** = `0` [🔗](class_label3d.md)

- |void| **set_text_direction**(value\: [Direction](class_textserver.md))
- [Direction](class_textserver.md) **get_text_direction**()

Base text writing direction.

----

[TextureFilter](class_basematerial3d.md) **texture_filter** = `3` [🔗](class_label3d.md)

- |void| **set_texture_filter**(value\: [TextureFilter](class_basematerial3d.md))
- [TextureFilter](class_basematerial3d.md) **get_texture_filter**()

Filter flags for the texture.

----

[bool](class_bool.md) **uppercase** = `false` [🔗](class_label3d.md)

- |void| **set_uppercase**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_uppercase**()

If `true`, all the text displays as UPPERCASE.

----

[VerticalAlignment](class_@globalscope.md) **vertical_alignment** = `1` [🔗](class_label3d.md)

- |void| **set_vertical_alignment**(value\: [VerticalAlignment](class_@globalscope.md))
- [VerticalAlignment](class_@globalscope.md) **get_vertical_alignment**()

Controls the text's vertical alignment. Supports top, center, and bottom.

----

[float](class_float.md) **width** = `500.0` [🔗](class_label3d.md)

- |void| **set_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_width**()

Text width (in pixels), used for autowrap and fill alignment.

----

## Method Descriptions

[TriangleMesh](class_trianglemesh.md) **generate_triangle_mesh**() |const| [🔗](class_label3d.md)

Returns a [TriangleMesh](class_trianglemesh.md) with the label's vertices following its current configuration (such as its [pixel_size](class_label3d.md)).

----

[bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_label3d.md)) |const| [🔗](class_label3d.md)

Returns the value of the specified flag.

----

|void| **set_draw_flag**(flag\: [DrawFlags](class_label3d.md), enabled\: [bool](class_bool.md)) [🔗](class_label3d.md)

If `true`, the specified `flag` will be enabled.
