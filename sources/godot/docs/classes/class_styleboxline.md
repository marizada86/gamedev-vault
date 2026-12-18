---
title: "StyleBoxLine"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_styleboxline.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_styleboxline.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_styleboxline.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 41c4b0ae0c3be6a82251cbc963302a95852ab5b923cb94663625c27a5912a2e1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StyleBoxLine

**Inherits:** [StyleBox](class_stylebox.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [StyleBox](class_stylebox.md) that displays a single line of a given color and thickness.

## Description

A [StyleBox](class_stylebox.md) that displays a single line of a given color and thickness. The line can be either horizontal or vertical. Useful for separators.

## Properties

| [Color](class_color.md) | [color](class_styleboxline.md) | `Color(0, 0, 0, 1)` |
| --- | --- | --- |
| [float](class_float.md) | [grow_begin](class_styleboxline.md) | `1.0` |
| [float](class_float.md) | [grow_end](class_styleboxline.md) | `1.0` |
| [int](class_int.md) | [thickness](class_styleboxline.md) | `1` |
| [bool](class_bool.md) | [vertical](class_styleboxline.md) | `false` |

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(0, 0, 0, 1)` [🔗](class_styleboxline.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The line's color.

----

[float](class_float.md) **grow_begin** = `1.0` [🔗](class_styleboxline.md)

- |void| **set_grow_begin**(value\: [float](class_float.md))
- [float](class_float.md) **get_grow_begin**()

The number of pixels the line will extend before the **StyleBoxLine**'s bounds. If set to a negative value, the line will begin inside the **StyleBoxLine**'s bounds.

----

[float](class_float.md) **grow_end** = `1.0` [🔗](class_styleboxline.md)

- |void| **set_grow_end**(value\: [float](class_float.md))
- [float](class_float.md) **get_grow_end**()

The number of pixels the line will extend past the **StyleBoxLine**'s bounds. If set to a negative value, the line will end inside the **StyleBoxLine**'s bounds.

----

[int](class_int.md) **thickness** = `1` [🔗](class_styleboxline.md)

- |void| **set_thickness**(value\: [int](class_int.md))
- [int](class_int.md) **get_thickness**()

The line's thickness in pixels.

----

[bool](class_bool.md) **vertical** = `false` [🔗](class_styleboxline.md)

- |void| **set_vertical**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_vertical**()

If `true`, the line will be vertical. If `false`, the line will be horizontal.
