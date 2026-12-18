---
title: "ReferenceRect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_referencerect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_referencerect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_referencerect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05ba84b376165e18a9dec29b69bfba6623eaed3bde724e398e589299299e015c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ReferenceRect

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A rectangular box for designing UIs.

## Description

A rectangular box that displays only a colored border around its rectangle (see [Control.get_rect()](class_control.md)). It can be used to visualize the extents of a [Control](class_control.md) node, for testing purposes.

## Properties

| [Color](class_color.md) | [border_color](class_referencerect.md) | `Color(1, 0, 0, 1)` |
| --- | --- | --- |
| [float](class_float.md) | [border_width](class_referencerect.md) | `1.0` |
| [bool](class_bool.md) | [editor_only](class_referencerect.md) | `true` |

----

## Property Descriptions

[Color](class_color.md) **border_color** = `Color(1, 0, 0, 1)` [🔗](class_referencerect.md)

- |void| **set_border_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_border_color**()

Sets the border color of the **ReferenceRect**.

----

[float](class_float.md) **border_width** = `1.0` [🔗](class_referencerect.md)

- |void| **set_border_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_border_width**()

Sets the border width of the **ReferenceRect**. The border grows both inwards and outwards with respect to the rectangle box.

----

[bool](class_bool.md) **editor_only** = `true` [🔗](class_referencerect.md)

- |void| **set_editor_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_editor_only**()

If `true`, the **ReferenceRect** will only be visible while in editor. Otherwise, **ReferenceRect** will be visible in the running project.
