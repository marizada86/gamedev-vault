---
title: "VScrollBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vscrollbar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vscrollbar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vscrollbar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 420b0512d0794bbb29e5cc0ca28fe878a42b97b48070b2e482a41e1342786c82
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VScrollBar

**Inherits:** [ScrollBar](class_scrollbar.md) **<** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A vertical scrollbar that goes from top (min) to bottom (max).

## Description

A vertical scrollbar, typically used to navigate through content that extends beyond the visible height of a control. It is a [Range](class_range.md)-based control and goes from top (min) to bottom (max). Note that this direction is the opposite of [VSlider](class_vslider.md)'s.

## Properties

| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_horizontal | `0` (overrides [Control](class_control.md)) |
| --- | --- | --- |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `1` (overrides [Control](class_control.md)) |

## Theme Properties

| [int](class_int.md) | [padding_left](class_vscrollbar.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [padding_right](class_vscrollbar.md) | `0` |

----

## Theme Property Descriptions

[int](class_int.md) **padding_left** = `0` [🔗](class_vscrollbar.md)

Padding between the left of the [ScrollBar.scroll](class_scrollbar.md) element and the [ScrollBar.grabber](class_scrollbar.md).

**Note:** To apply vertical padding, modify the top/bottom content margins of [ScrollBar.scroll](class_scrollbar.md) instead.

----

[int](class_int.md) **padding_right** = `0` [🔗](class_vscrollbar.md)

Padding between the right of the [ScrollBar.scroll](class_scrollbar.md) element and the [ScrollBar.grabber](class_scrollbar.md).

**Note:** To apply vertical padding, modify the top/bottom content margins of [ScrollBar.scroll](class_scrollbar.md) instead.
