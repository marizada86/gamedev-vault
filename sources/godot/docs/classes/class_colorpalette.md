---
title: "ColorPalette"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_colorpalette.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_colorpalette.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_colorpalette.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4c99a2ece848dca600e1e43ecc79858782ff7717de9cb341396ebf1a4c98b038
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ColorPalette

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A resource class for managing a palette of colors, which can be loaded and saved using [ColorPicker](class_colorpicker.md).

## Description

The **ColorPalette** resource is designed to store and manage a collection of colors. This resource is useful in scenarios where a predefined set of colors is required, such as for creating themes, designing user interfaces, or managing game assets. The built-in [ColorPicker](class_colorpicker.md) control can also make use of **ColorPalette** without additional code.

## Properties

| [PackedColorArray](class_packedcolorarray.md) | [colors](class_colorpalette.md) | `PackedColorArray()` |
| --- | --- | --- |

----

## Property Descriptions

[PackedColorArray](class_packedcolorarray.md) **colors** = `PackedColorArray()` [🔗](class_colorpalette.md)

- |void| **set_colors**(value\: [PackedColorArray](class_packedcolorarray.md))
- [PackedColorArray](class_packedcolorarray.md) **get_colors**()

A [PackedColorArray](class_packedcolorarray.md) containing the colors in the palette.

