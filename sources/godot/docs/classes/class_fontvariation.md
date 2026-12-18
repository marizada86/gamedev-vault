---
title: "FontVariation"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fontvariation.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fontvariation.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fontvariation.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc738a18552e6c24e04ca115a2dbd3ecf5f75f371c39221932e0dca0022b04a5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FontVariation

**Inherits:** [Font](class_font.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A variation of a font with additional settings.

## Description

Provides OpenType variations, simulated bold / slant, and additional font settings like OpenType features and extra spacing.

To use simulated bold font variant:

```gdscript
var fv = FontVariation.new()
fv.base_font = load("res://BarlowCondensed-Regular.ttf")
fv.variation_embolden = 1.2
$Label.add_theme_font_override("font", fv)
$Label.add_theme_font_size_override("font_size", 64)
```

```csharp
var fv = new FontVariation();
fv.SetBaseFont(ResourceLoader.Load<FontFile>("res://BarlowCondensed-Regular.ttf"));
fv.SetVariationEmbolden(1.2);
GetNode("Label").AddThemeFontOverride("font", fv);
GetNode("Label").AddThemeFontSizeOverride("font_size", 64);
```

To set the coordinate of multiple variation axes:

```
var fv = FontVariation.new();
var ts = TextServerManager.get_primary_interface()
fv.base_font = load("res://BarlowCondensed-Regular.ttf")
fv.variation_opentype = { ts.name_to_tag("wght"): 900, ts.name_to_tag("custom_hght"): 900 }
```

## Properties

| [Font](class_font.md) | [base_font](class_fontvariation.md) |  |
| --- | --- | --- |
| [float](class_float.md) | [baseline_offset](class_fontvariation.md) | `0.0` |
| [Dictionary](class_dictionary.md) | [opentype_features](class_fontvariation.md) | `{}` |
| [PackedColorArray](class_packedcolorarray.md) | [palette_custom_colors](class_fontvariation.md) | `PackedColorArray()` |
| [int](class_int.md) | [palette_index](class_fontvariation.md) | `0` |
| [int](class_int.md) | [spacing_bottom](class_fontvariation.md) | `0` |
| [int](class_int.md) | [spacing_glyph](class_fontvariation.md) | `0` |
| [int](class_int.md) | [spacing_space](class_fontvariation.md) | `0` |
| [int](class_int.md) | [spacing_top](class_fontvariation.md) | `0` |
| [float](class_float.md) | [variation_embolden](class_fontvariation.md) | `0.0` |
| [int](class_int.md) | [variation_face_index](class_fontvariation.md) | `0` |
| [Dictionary](class_dictionary.md) | [variation_opentype](class_fontvariation.md) | `{}` |
| [Transform2D](class_transform2d.md) | [variation_transform](class_fontvariation.md) | `Transform2D(1, 0, 0, 1, 0, 0)` |

## Methods

| \|void\| | [set_spacing](class_fontvariation.md)(spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) |
| --- | --- |

----

## Property Descriptions

[Font](class_font.md) **base_font** [🔗](class_fontvariation.md)

- |void| **set_base_font**(value\: [Font](class_font.md))
- [Font](class_font.md) **get_base_font**()

Base font used to create a variation. If not set, default [Theme](class_theme.md) font is used.

----

[float](class_float.md) **baseline_offset** = `0.0` [🔗](class_fontvariation.md)

- |void| **set_baseline_offset**(value\: [float](class_float.md))
- [float](class_float.md) **get_baseline_offset**()

Extra baseline offset (as a fraction of font height).

----

[Dictionary](class_dictionary.md) **opentype_features** = `{}` [🔗](class_fontvariation.md)

- |void| **set_opentype_features**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_opentype_features**()

A set of OpenType feature tags. More info: [OpenType feature tags](https://docs.microsoft.com/en-us/typography/opentype/spec/featuretags).

----

[PackedColorArray](class_packedcolorarray.md) **palette_custom_colors** = `PackedColorArray()` [🔗](class_fontvariation.md)

- |void| **set_palette_custom_colors**(value\: [PackedColorArray](class_packedcolorarray.md))
- [PackedColorArray](class_packedcolorarray.md) **get_palette_custom_colors**()

An array of colors to override predefined palette. Use `Color(0, 0, 0, 0)`, to keep predefined palette color at specific position.

----

[int](class_int.md) **palette_index** = `0` [🔗](class_fontvariation.md)

- |void| **set_palette_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_palette_index**()

A palette index.

----

[int](class_int.md) **spacing_bottom** = `0` [🔗](class_fontvariation.md)

- |void| **set_spacing**(spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md))
- [int](class_int.md) **get_spacing**()

Extra spacing at the bottom of the line in pixels.

----

[int](class_int.md) **spacing_glyph** = `0` [🔗](class_fontvariation.md)

- |void| **set_spacing**(spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md))
- [int](class_int.md) **get_spacing**()

Extra spacing between graphical glyphs.

----

[int](class_int.md) **spacing_space** = `0` [🔗](class_fontvariation.md)

- |void| **set_spacing**(spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md))
- [int](class_int.md) **get_spacing**()

Extra width of the space glyphs.

----

[int](class_int.md) **spacing_top** = `0` [🔗](class_fontvariation.md)

- |void| **set_spacing**(spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md))
- [int](class_int.md) **get_spacing**()

Extra spacing at the top of the line in pixels.

----

[float](class_float.md) **variation_embolden** = `0.0` [🔗](class_fontvariation.md)

- |void| **set_variation_embolden**(value\: [float](class_float.md))
- [float](class_float.md) **get_variation_embolden**()

If is not equal to zero, emboldens the font outlines. Negative values reduce the outline thickness.

**Note:** Emboldened fonts might have self-intersecting outlines, which will prevent MSDF fonts and [TextMesh](class_textmesh.md) from working correctly.

----

[int](class_int.md) **variation_face_index** = `0` [🔗](class_fontvariation.md)

- |void| **set_variation_face_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_variation_face_index**()

Active face index in the TrueType / OpenType collection file.

----

[Dictionary](class_dictionary.md) **variation_opentype** = `{}` [🔗](class_fontvariation.md)

- |void| **set_variation_opentype**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_variation_opentype**()

Font OpenType variation coordinates. More info: [OpenType variation tags](https://docs.microsoft.com/en-us/typography/opentype/spec/dvaraxisreg).

**Note:** This [Dictionary](class_dictionary.md) uses OpenType tags as keys. Variation axes can be identified both by tags ([int](class_int.md), e.g. `0x77678674`) and names ([String](class_string.md), e.g. `wght`). Some axes might be accessible by multiple names. For example, `wght` refers to the same axis as `weight`. Tags on the other hand are unique. To convert between names and tags, use [TextServer.name_to_tag()](class_textserver.md) and [TextServer.tag_to_name()](class_textserver.md).

**Note:** To get available variation axes of a font, use [Font.get_supported_variation_list()](class_font.md).

----

[Transform2D](class_transform2d.md) **variation_transform** = `Transform2D(1, 0, 0, 1, 0, 0)` [🔗](class_fontvariation.md)

- |void| **set_variation_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_variation_transform**()

2D transform, applied to the font outlines, can be used for slanting, flipping and rotating glyphs.

For example, to simulate italic typeface by slanting, apply the following transform `Transform2D(1.0, slant, 0.0, 1.0, 0.0, 0.0)`.

----

## Method Descriptions

|void| **set_spacing**(spacing\: [SpacingType](class_textserver.md), value\: [int](class_int.md)) [🔗](class_fontvariation.md)

Sets the spacing for `spacing` to `value` in pixels (not relative to the font size).
