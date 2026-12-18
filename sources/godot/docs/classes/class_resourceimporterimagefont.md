---
title: "ResourceImporterImageFont"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterimagefont.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterimagefont.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterimagefont.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f1de9dbb34b14f8bc78300e48f6bb9931053d6a1bdc39818ab20327cba148aac
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterImageFont

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports a bitmap font where all glyphs have the same width and height.

## Description

This image-based workflow can be easier to use than [ResourceImporterBMFont](class_resourceimporterbmfont.md), but it requires all glyphs to have the same width and height, glyph advances and drawing offsets can be customized. This makes **ResourceImporterImageFont** most suited to fixed-width fonts.

See also [ResourceImporterDynamicFont](class_resourceimporterdynamicfont.md).

## Tutorials

- [Bitmap fonts - Using fonts](../tutorials/ui/gui_using_fonts.html#bitmap-fonts)

## Properties

| [int](class_int.md) | [ascent](class_resourceimporterimagefont.md) | `0` |
| --- | --- | --- |
| [Rect2i](class_rect2i.md) | [character_margin](class_resourceimporterimagefont.md) | `Rect2i(0, 0, 0, 0)` |
| [PackedStringArray](class_packedstringarray.md) | [character_ranges](class_resourceimporterimagefont.md) | `PackedStringArray()` |
| [int](class_int.md) | [columns](class_resourceimporterimagefont.md) | `1` |
| [bool](class_bool.md) | [compress](class_resourceimporterimagefont.md) | `true` |
| [int](class_int.md) | [descent](class_resourceimporterimagefont.md) | `0` |
| [Array](class_array.md) | [fallbacks](class_resourceimporterimagefont.md) | `[]` |
| [Rect2i](class_rect2i.md) | [image_margin](class_resourceimporterimagefont.md) | `Rect2i(0, 0, 0, 0)` |
| [PackedStringArray](class_packedstringarray.md) | [kerning_pairs](class_resourceimporterimagefont.md) | `PackedStringArray()` |
| [int](class_int.md) | [rows](class_resourceimporterimagefont.md) | `1` |
| [int](class_int.md) | [scaling_mode](class_resourceimporterimagefont.md) | `2` |

----

## Property Descriptions

[int](class_int.md) **ascent** = `0` [🔗](class_resourceimporterimagefont.md)

Font ascent (number of pixels above the baseline). If set to `0`, half of the character height is used.

----

[Rect2i](class_rect2i.md) **character_margin** = `Rect2i(0, 0, 0, 0)` [🔗](class_resourceimporterimagefont.md)

Margin applied around every imported glyph. If your font image contains guides (in the form of lines between glyphs) or if spacing between characters appears incorrect, try adjusting [character_margin](class_resourceimporterimagefont.md).

----

[PackedStringArray](class_packedstringarray.md) **character_ranges** = `PackedStringArray()` [🔗](class_resourceimporterimagefont.md)

The character ranges to import from the font image. This is an array that maps each position on the image (in tile coordinates, not pixels). The font atlas is traversed from left to right and top to bottom. Characters can be specified with decimal numbers (126), hexadecimal numbers (`0x007e` or `U+007e`), or between single quotes (`'~'`). Ranges can be specified with a hyphen between characters.

For example, `0-127` represents the full ASCII range. It can also be written as `0x0000-0x007f` (or `U+0000-U+007f`). As another example, `' '-'~'` is equivalent to `32-126` and represents the range of printable (visible) ASCII characters.

For any range, the character advance and offset can be customized by appending three space-separated integer values (additional advance, x offset, y offset) to the end. For example `'a'-'b' 4 5 2` sets the advance to `char_width + 4` and offset to `Vector2(5, 2)` for both `a` and `b` characters.

**Note:** The overall number of characters must not exceed the number of [columns](class_resourceimporterimagefont.md) multiplied by [rows](class_resourceimporterimagefont.md). Otherwise, the font will fail to import.

----

[int](class_int.md) **columns** = `1` [🔗](class_resourceimporterimagefont.md)

Number of columns in the font image. See also [rows](class_resourceimporterimagefont.md).

----

[bool](class_bool.md) **compress** = `true` [🔗](class_resourceimporterimagefont.md)

If `true`, uses lossless compression for the resulting font.

----

[int](class_int.md) **descent** = `0` [🔗](class_resourceimporterimagefont.md)

Font descent (number of pixels below the baseline). If set to `0`, half of the character height is used.

----

[Array](class_array.md) **fallbacks** = `[]` [🔗](class_resourceimporterimagefont.md)

List of font fallbacks to use if a glyph isn't found in this bitmap font. Fonts at the beginning of the array are attempted first.

----

[Rect2i](class_rect2i.md) **image_margin** = `Rect2i(0, 0, 0, 0)` [🔗](class_resourceimporterimagefont.md)

Margin to cut on the sides of the entire image. This can be used to cut parts of the image that contain attribution information or similar.

----

[PackedStringArray](class_packedstringarray.md) **kerning_pairs** = `PackedStringArray()` [🔗](class_resourceimporterimagefont.md)

Kerning pairs for the font. Kerning pair adjust the spacing between two characters.

Each string consist of three space separated values: "from" string, "to" string and integer offset. Each combination form the two string for a kerning pair, e.g, `ab cd -3` will create kerning pairs `ac`, `ad`, `bc`, and `bd` with offset `-3`. `\uXXXX` escape sequences can be used to add Unicode characters.

----

[int](class_int.md) **rows** = `1` [🔗](class_resourceimporterimagefont.md)

Number of rows in the font image. See also [columns](class_resourceimporterimagefont.md).

----

[int](class_int.md) **scaling_mode** = `2` [🔗](class_resourceimporterimagefont.md)

Font scaling mode.
