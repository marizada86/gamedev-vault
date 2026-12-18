---
title: "TextMesh"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textmesh.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textmesh.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textmesh.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 73e96147cb63ce587115ce99016c45cfe8a3dc37b0b4bc637e7df8d0adeb385f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextMesh

**Inherits:** [PrimitiveMesh](class_primitivemesh.md) **<** [Mesh](class_mesh.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Generate a [PrimitiveMesh](class_primitivemesh.md) from the text.

## Description

Generate a [PrimitiveMesh](class_primitivemesh.md) from the text.

TextMesh can be generated only when using dynamic fonts with vector glyph contours. Bitmap fonts (including bitmap data in the TrueType/OpenType containers, like color emoji fonts) are not supported.

The UV layout is arranged in 4 horizontal strips, top to bottom: 40% of the height for the front face, 40% for the back face, 10% for the outer edges and 10% for the inner edges.

## Tutorials

- [3D text](../tutorials/3d/3d_text.md)

## Properties

| [AutowrapMode](class_textserver.md) | [autowrap_mode](class_textmesh.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [curve_step](class_textmesh.md) | `0.5` |
| [float](class_float.md) | [depth](class_textmesh.md) | `0.05` |
| [Font](class_font.md) | [font](class_textmesh.md) |  |
| [int](class_int.md) | [font_size](class_textmesh.md) | `16` |
| [HorizontalAlignment](class_@globalscope.md) | [horizontal_alignment](class_textmesh.md) | `1` |
| \|bitfield\|\[[JustificationFlag](class_textserver.md)\] | [justification_flags](class_textmesh.md) | `163` |
| [String](class_string.md) | [language](class_textmesh.md) | `""` |
| [float](class_float.md) | [line_spacing](class_textmesh.md) | `0.0` |
| [Vector2](class_vector2.md) | [offset](class_textmesh.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [pixel_size](class_textmesh.md) | `0.01` |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_textmesh.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_textmesh.md) | `[]` |
| [String](class_string.md) | [text](class_textmesh.md) | `""` |
| [Direction](class_textserver.md) | [text_direction](class_textmesh.md) | `0` |
| [bool](class_bool.md) | [uppercase](class_textmesh.md) | `false` |
| [VerticalAlignment](class_@globalscope.md) | [vertical_alignment](class_textmesh.md) | `1` |
| [float](class_float.md) | [width](class_textmesh.md) | `500.0` |

----

## Property Descriptions

[AutowrapMode](class_textserver.md) **autowrap_mode** = `0` [🔗](class_textmesh.md)

- |void| **set_autowrap_mode**(value\: [AutowrapMode](class_textserver.md))
- [AutowrapMode](class_textserver.md) **get_autowrap_mode**()

If set to something other than [TextServer.AUTOWRAP_OFF](class_textserver.md), the text gets wrapped inside the node's bounding rectangle. If you resize the node, it will change its height automatically to show all the text.

----

[float](class_float.md) **curve_step** = `0.5` [🔗](class_textmesh.md)

- |void| **set_curve_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_curve_step**()

Step (in pixels) used to approximate Bézier curves. Lower values result in smoother curves, but is slower to generate and render. Consider adjusting this according to the font size and the typical viewing distance.

**Note:** Changing this property will regenerate the mesh, which is a slow operation, especially with large font sizes and long texts.

----

[float](class_float.md) **depth** = `0.05` [🔗](class_textmesh.md)

- |void| **set_depth**(value\: [float](class_float.md))
- [float](class_float.md) **get_depth**()

Depths of the mesh, if set to `0.0` only front surface, is generated, and UV layout is changed to use full texture for the front face only.

----

[Font](class_font.md) **font** [🔗](class_textmesh.md)

- |void| **set_font**(value\: [Font](class_font.md))
- [Font](class_font.md) **get_font**()

Font configuration used to display text.

----

[int](class_int.md) **font_size** = `16` [🔗](class_textmesh.md)

- |void| **set_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_font_size**()

Font size of the **TextMesh**'s text. This property works in tandem with [pixel_size](class_textmesh.md). Higher values will result in a more detailed font, regardless of [curve_step](class_textmesh.md) and [pixel_size](class_textmesh.md). Consider keeping this value below 63 (inclusive) for good performance, and adjust [pixel_size](class_textmesh.md) as needed to enlarge text.

**Note:** Changing this property will regenerate the mesh, which is a slow operation, especially with large font sizes and long texts. To change the text's size in real-time efficiently, change the node's [Node3D.scale](class_node3d.md) instead.

----

[HorizontalAlignment](class_@globalscope.md) **horizontal_alignment** = `1` [🔗](class_textmesh.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).

----

|bitfield|\[[JustificationFlag](class_textserver.md)\] **justification_flags** = `163` [🔗](class_textmesh.md)

- |void| **set_justification_flags**(value\: |bitfield|\[[JustificationFlag](class_textserver.md)\])
- |bitfield|\[[JustificationFlag](class_textserver.md)\] **get_justification_flags**()

Line fill alignment rules.

----

[String](class_string.md) **language** = `""` [🔗](class_textmesh.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[float](class_float.md) **line_spacing** = `0.0` [🔗](class_textmesh.md)

- |void| **set_line_spacing**(value\: [float](class_float.md))
- [float](class_float.md) **get_line_spacing**()

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_textmesh.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The text drawing offset (in pixels).

**Note:** Changing this property will regenerate the mesh, which is a slow operation. To change the text's position in real-time efficiently, change the node's [Node3D.position](class_node3d.md) instead.

----

[float](class_float.md) **pixel_size** = `0.01` [🔗](class_textmesh.md)

- |void| **set_pixel_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_pixel_size**()

The size of one pixel's width on the text to scale it in 3D. This property works in tandem with [font_size](class_textmesh.md).

**Note:** Changing this property will regenerate the mesh, which is a slow operation, especially with large font sizes and long texts. To change the text's size in real-time efficiently, change the node's [Node3D.scale](class_node3d.md) instead.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_textmesh.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_textmesh.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[String](class_string.md) **text** = `""` [🔗](class_textmesh.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The text to generate mesh from.

**Note:** Due to being a [Resource](class_resource.md), it doesn't follow the rules of [Node.auto_translate_mode](class_node.md). If disabling translation is desired, it should be done manually with [Object.set_message_translation()](class_object.md).

----

[Direction](class_textserver.md) **text_direction** = `0` [🔗](class_textmesh.md)

- |void| **set_text_direction**(value\: [Direction](class_textserver.md))
- [Direction](class_textserver.md) **get_text_direction**()

Base text writing direction.

----

[bool](class_bool.md) **uppercase** = `false` [🔗](class_textmesh.md)

- |void| **set_uppercase**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_uppercase**()

If `true`, all the text displays as UPPERCASE.

----

[VerticalAlignment](class_@globalscope.md) **vertical_alignment** = `1` [🔗](class_textmesh.md)

- |void| **set_vertical_alignment**(value\: [VerticalAlignment](class_@globalscope.md))
- [VerticalAlignment](class_@globalscope.md) **get_vertical_alignment**()

Controls the text's vertical alignment. Supports top, center, and bottom.

----

[float](class_float.md) **width** = `500.0` [🔗](class_textmesh.md)

- |void| **set_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_width**()

Text width (in pixels), used for fill alignment.
