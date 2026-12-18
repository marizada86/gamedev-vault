---
title: "HScrollBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_hscrollbar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_hscrollbar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_hscrollbar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 54afbfb35a81b79db71f226f1e4ebadf2536a7d6c23225af62ddceec66d15de0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# HScrollBar

**Inherits:** [ScrollBar](class_scrollbar.md) **<** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A horizontal scrollbar that goes from left (min) to right (max).

## Description

A horizontal scrollbar, typically used to navigate through content that extends beyond the visible width of a control. It is a [Range](class_range.md)-based control and goes from left (min) to right (max).

## Theme Properties

| [int](class_int.md) | [padding_bottom](class_hscrollbar.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [padding_top](class_hscrollbar.md) | `0` |

----

## Theme Property Descriptions

[int](class_int.md) **padding_bottom** = `0` [🔗](class_hscrollbar.md)

Padding between the bottom of the [ScrollBar.scroll](class_scrollbar.md) element and the [ScrollBar.grabber](class_scrollbar.md).

**Note:** To apply horizontal padding, modify the left/right content margins of [ScrollBar.scroll](class_scrollbar.md) instead.

----

[int](class_int.md) **padding_top** = `0` [🔗](class_hscrollbar.md)

Padding between the top of the [ScrollBar.scroll](class_scrollbar.md) element and the [ScrollBar.grabber](class_scrollbar.md).

**Note:** To apply horizontal padding, modify the left/right content margins of [ScrollBar.scroll](class_scrollbar.md) instead.
