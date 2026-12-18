---
title: "VSlider"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_vslider.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_vslider.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_vslider.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: eac6054e53e9a882809b8f90bc391606799c8fdcfcda335970be3bb1f4ab1e0f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VSlider

**Inherits:** [Slider](class_slider.md) **<** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A vertical slider that goes from bottom (min) to top (max).

## Description

A vertical slider, used to adjust a value by moving a grabber along a vertical axis. It is a [Range](class_range.md)-based control and goes from bottom (min) to top (max). Note that this direction is the opposite of [VScrollBar](class_vscrollbar.md)'s.

## Properties

| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_horizontal | `0` (overrides [Control](class_control.md)) |
| --- | --- | --- |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `1` (overrides [Control](class_control.md)) |
