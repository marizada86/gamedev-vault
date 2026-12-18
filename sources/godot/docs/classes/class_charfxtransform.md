---
title: "CharFXTransform"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_charfxtransform.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_charfxtransform.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_charfxtransform.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8f8a86e116b6859b7b3790615b294ddeecbca58993865f19c7e7381e5d204ff5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CharFXTransform

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Controls how an individual character will be displayed in a [RichTextEffect](class_richtexteffect.md).

## Description

By setting various properties on this object, you can control how individual characters will be displayed in a [RichTextEffect](class_richtexteffect.md).

## Tutorials

- [BBCode in RichTextLabel](../tutorials/ui/bbcode_in_richtextlabel.md)

## Properties

| [Color](class_color.md) | [color](class_charfxtransform.md) | `Color(0, 0, 0, 1)` |
| --- | --- | --- |
| [float](class_float.md) | [elapsed_time](class_charfxtransform.md) | `0.0` |
| [Dictionary](class_dictionary.md) | [env](class_charfxtransform.md) | `{}` |
| [RID](class_rid.md) | [font](class_charfxtransform.md) | `RID()` |
| [int](class_int.md) | [glyph_count](class_charfxtransform.md) | `0` |
| [int](class_int.md) | [glyph_flags](class_charfxtransform.md) | `0` |
| [int](class_int.md) | [glyph_index](class_charfxtransform.md) | `0` |
| [Vector2](class_vector2.md) | [offset](class_charfxtransform.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [outline](class_charfxtransform.md) | `false` |
| [Vector2i](class_vector2i.md) | [range](class_charfxtransform.md) | `Vector2i(0, 0)` |
| [int](class_int.md) | [relative_index](class_charfxtransform.md) | `0` |
| [Transform2D](class_transform2d.md) | [transform](class_charfxtransform.md) | `Transform2D(1, 0, 0, 1, 0, 0)` |
| [bool](class_bool.md) | [visible](class_charfxtransform.md) | `true` |

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(0, 0, 0, 1)` [🔗](class_charfxtransform.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The color the character will be drawn with.

----

[float](class_float.md) **elapsed_time** = `0.0` [🔗](class_charfxtransform.md)

- |void| **set_elapsed_time**(value\: [float](class_float.md))
- [float](class_float.md) **get_elapsed_time**()

The time elapsed since the [RichTextLabel](class_richtextlabel.md) was added to the scene tree (in seconds). Time stops when the [RichTextLabel](class_richtextlabel.md) is paused (see [Node.process_mode](class_node.md)). Resets when the text in the [RichTextLabel](class_richtextlabel.md) is changed.

**Note:** Time still passes while the [RichTextLabel](class_richtextlabel.md) is hidden.

----

[Dictionary](class_dictionary.md) **env** = `{}` [🔗](class_charfxtransform.md)

- |void| **set_environment**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_environment**()

Contains the arguments passed in the opening BBCode tag. By default, arguments are strings; if their contents match a type such as [bool](class_bool.md), [int](class_int.md) or [float](class_float.md), they will be converted automatically. Color codes in the form `#rrggbb` or `#rgb` will be converted to an opaque [Color](class_color.md). String arguments may not contain spaces, even if they're quoted. If present, quotes will also be present in the final string.

For example, the opening BBCode tag `[example foo=hello bar=true baz=42 color=#ffffff]` will map to the following [Dictionary](class_dictionary.md):

```
{"foo": "hello", "bar": true, "baz": 42, "color": Color(1, 1, 1, 1)}
```

----

[RID](class_rid.md) **font** = `RID()` [🔗](class_charfxtransform.md)

- |void| **set_font**(value\: [RID](class_rid.md))
- [RID](class_rid.md) **get_font**()

[TextServer](class_textserver.md) RID of the font used to render glyph, this value can be used with `TextServer.font_*` methods to retrieve font information.

**Note:** Read-only. Setting this property won't affect drawing.

----

[int](class_int.md) **glyph_count** = `0` [🔗](class_charfxtransform.md)

- |void| **set_glyph_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_glyph_count**()

Number of glyphs in the grapheme cluster. This value is set in the first glyph of a cluster.

**Note:** Read-only. Setting this property won't affect drawing.

----

[int](class_int.md) **glyph_flags** = `0` [🔗](class_charfxtransform.md)

- |void| **set_glyph_flags**(value\: [int](class_int.md))
- [int](class_int.md) **get_glyph_flags**()

Glyph flags. See [GraphemeFlag](class_textserver.md) for more info.

**Note:** Read-only. Setting this property won't affect drawing.

----

[int](class_int.md) **glyph_index** = `0` [🔗](class_charfxtransform.md)

- |void| **set_glyph_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_glyph_index**()

Glyph index specific to the [font](class_charfxtransform.md). If you want to replace this glyph, use [TextServer.font_get_glyph_index()](class_textserver.md) with [font](class_charfxtransform.md) to get a new glyph index for a single character.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_charfxtransform.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The position offset the character will be drawn with (in pixels).

----

[bool](class_bool.md) **outline** = `false` [🔗](class_charfxtransform.md)

- |void| **set_outline**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_outline**()

If `true`, FX transform is called for outline drawing.

**Note:** Read-only. Setting this property won't affect drawing.

----

[Vector2i](class_vector2i.md) **range** = `Vector2i(0, 0)` [🔗](class_charfxtransform.md)

- |void| **set_range**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_range**()

Absolute character range in the string, corresponding to the glyph.

**Note:** Read-only. Setting this property won't affect drawing.

----

[int](class_int.md) **relative_index** = `0` [🔗](class_charfxtransform.md)

- |void| **set_relative_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_relative_index**()

The character offset of the glyph, relative to the current [RichTextEffect](class_richtexteffect.md) custom block.

**Note:** Read-only. Setting this property won't affect drawing.

----

[Transform2D](class_transform2d.md) **transform** = `Transform2D(1, 0, 0, 1, 0, 0)` [🔗](class_charfxtransform.md)

- |void| **set_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_transform**()

The current transform of the current glyph. It can be overridden (for example, by driving the position and rotation from a curve). You can also alter the existing value to apply transforms on top of other effects.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_charfxtransform.md)

- |void| **set_visibility**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `true`, the character will be drawn. If `false`, the character will be hidden. Characters around hidden characters will reflow to take the space of hidden characters. If this is not desired, set their [color](class_charfxtransform.md) to `Color(1, 1, 1, 0)` instead.
