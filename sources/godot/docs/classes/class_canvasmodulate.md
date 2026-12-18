---
title: "CanvasModulate"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_canvasmodulate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_canvasmodulate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_canvasmodulate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 12fb46a970f75a0de05ede679384386d8479fa6b0c4c386e20da2aa65aa27dcf
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CanvasModulate

**Inherits:** [Node2D](class_node2d.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node that applies a color tint to a canvas.

## Description

**CanvasModulate** applies a color tint to all nodes on a canvas. Only one can be used to tint a canvas, but [CanvasLayer](class_canvaslayer.md)s can be used to render things independently.

## Tutorials

- [2D lights and shadows](../tutorials/2d/2d_lights_and_shadows.md)

## Properties

| [Color](class_color.md) | [color](class_canvasmodulate.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_canvasmodulate.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The tint color to apply.
