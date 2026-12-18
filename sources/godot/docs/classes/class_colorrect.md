---
title: "ColorRect"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_colorrect.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_colorrect.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_colorrect.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c750ca93156c314c5330ec3b83d24aa16877dd81f51c7443c01fe6af19801172
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ColorRect

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control that displays a solid color rectangle.

## Description

Displays a rectangle filled with a solid [color](class_colorrect.md). If you need to display the border alone, consider using a [Panel](class_panel.md) instead.

## Tutorials

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

## Properties

| [Color](class_color.md) | [color](class_colorrect.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_colorrect.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The fill color of the rectangle.
