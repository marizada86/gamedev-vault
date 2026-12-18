---
title: "ResourceImporterBMFont"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterbmfont.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterbmfont.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterbmfont.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a7ae2e6566e4875c4dd9762002143fe21d05e5d8cedbc5e770364e3e2202588f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterBMFont

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports a bitmap font in the BMFont (`.fnt`) format.

## Description

The BMFont format is a format created by the [BMFont](https://www.angelcode.com/products/bmfont/) program. Many BMFont-compatible programs also exist, like [BMGlyph](https://www.bmglyph.com/).

Compared to [ResourceImporterImageFont](class_resourceimporterimagefont.md), **ResourceImporterBMFont** supports bitmap fonts with varying glyph widths/heights.

See also [ResourceImporterDynamicFont](class_resourceimporterdynamicfont.md).

## Tutorials

- [Bitmap fonts - Using fonts](../tutorials/ui/gui_using_fonts.html#bitmap-fonts)

## Properties

| [bool](class_bool.md) | [compress](class_resourceimporterbmfont.md) | `true` |
| --- | --- | --- |
| [Array](class_array.md) | [fallbacks](class_resourceimporterbmfont.md) | `[]` |
| [int](class_int.md) | [scaling_mode](class_resourceimporterbmfont.md) | `2` |

----

## Property Descriptions

[bool](class_bool.md) **compress** = `true` [🔗](class_resourceimporterbmfont.md)

If `true`, uses lossless compression for the resulting font.

----

[Array](class_array.md) **fallbacks** = `[]` [🔗](class_resourceimporterbmfont.md)

List of font fallbacks to use if a glyph isn't found in this bitmap font. Fonts at the beginning of the array are attempted first.

----

[int](class_int.md) **scaling_mode** = `2` [🔗](class_resourceimporterbmfont.md)

Font scaling mode.
