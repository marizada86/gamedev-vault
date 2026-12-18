---
title: "PopupPanel"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_popuppanel.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_popuppanel.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_popuppanel.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c1636a2855259ad2a198439fa21632e6d9ab42fb0e9d0ef3fcc6dcc730c18368
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PopupPanel

**Inherits:** [Popup](class_popup.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A popup with a panel background.

## Description

A popup with a configurable panel background. Any child controls added to this node will be stretched to fit the panel's size (similar to how [PanelContainer](class_panelcontainer.md) works). If you are making windows, see [Window](class_window.md).

## Properties

| [DefaultCanvasItemTextureFilter](class_viewport.md) | canvas_item_default_texture_filter | `4` (overrides [Viewport](class_viewport.md)) |
| --- | --- | --- |
| [DefaultCanvasItemTextureRepeat](class_viewport.md) | canvas_item_default_texture_repeat | `3` (overrides [Viewport](class_viewport.md)) |
| [bool](class_bool.md) | transparent | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | transparent_bg | `true` (overrides [Viewport](class_viewport.md)) |

## Theme Properties

| [StyleBox](class_stylebox.md) | [panel](class_popuppanel.md) |
| --- | --- |

----

## Theme Property Descriptions

[StyleBox](class_stylebox.md) **panel** [🔗](class_popuppanel.md)

[StyleBox](class_stylebox.md) for the background panel.
