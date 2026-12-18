---
title: "GraphFrame"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_graphframe.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_graphframe.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_graphframe.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 213461da9b58e6f4e6f5786c01705aeb3151e4005e1bcb05387c8a9cd057c4db
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GraphFrame

**Inherits:** [GraphElement](class_graphelement.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

GraphFrame is a special [GraphElement](class_graphelement.md) that can be used to organize other [GraphElement](class_graphelement.md)s inside a [GraphEdit](class_graphedit.md).

## Description

GraphFrame is a special [GraphElement](class_graphelement.md) to which other [GraphElement](class_graphelement.md)s can be attached. It can be configured to automatically resize to enclose all attached [GraphElement](class_graphelement.md)s. If the frame is moved, all the attached [GraphElement](class_graphelement.md)s inside it will be moved as well.

A GraphFrame is always kept behind the connection layer and other [GraphElement](class_graphelement.md)s inside a [GraphEdit](class_graphedit.md).

## Properties

| [bool](class_bool.md) | [autoshrink_enabled](class_graphframe.md) | `true` |
| --- | --- | --- |
| [int](class_int.md) | [autoshrink_margin](class_graphframe.md) | `40` |
| [int](class_int.md) | [drag_margin](class_graphframe.md) | `16` |
| [MouseFilter](class_control.md) | mouse_filter | `0` (overrides [Control](class_control.md)) |
| [Color](class_color.md) | [tint_color](class_graphframe.md) | `Color(0.3, 0.3, 0.3, 0.75)` |
| [bool](class_bool.md) | [tint_color_enabled](class_graphframe.md) | `false` |
| [String](class_string.md) | [title](class_graphframe.md) | `""` |

## Methods

| [HBoxContainer](class_hboxcontainer.md) | [get_titlebar_hbox](class_graphframe.md)() |
| --- | --- |

## Theme Properties

| [Color](class_color.md) | [resizer_color](class_graphframe.md) | `Color(0.875, 0.875, 0.875, 1)` |
| --- | --- | --- |
| [StyleBox](class_stylebox.md) | [panel](class_graphframe.md) |  |
| [StyleBox](class_stylebox.md) | [panel_selected](class_graphframe.md) |  |
| [StyleBox](class_stylebox.md) | [titlebar](class_graphframe.md) |  |
| [StyleBox](class_stylebox.md) | [titlebar_selected](class_graphframe.md) |  |

----

## Signals

**autoshrink_changed**() [🔗](class_graphframe.md)

Emitted when [autoshrink_enabled](class_graphframe.md) or [autoshrink_margin](class_graphframe.md) changes.

----

## Property Descriptions

[bool](class_bool.md) **autoshrink_enabled** = `true` [🔗](class_graphframe.md)

- |void| **set_autoshrink_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_autoshrink_enabled**()

If `true`, the frame's rect will be adjusted automatically to enclose all attached [GraphElement](class_graphelement.md)s.

----

[int](class_int.md) **autoshrink_margin** = `40` [🔗](class_graphframe.md)

- |void| **set_autoshrink_margin**(value\: [int](class_int.md))
- [int](class_int.md) **get_autoshrink_margin**()

The margin around the attached nodes that is used to calculate the size of the frame when [autoshrink_enabled](class_graphframe.md) is `true`.

----

[int](class_int.md) **drag_margin** = `16` [🔗](class_graphframe.md)

- |void| **set_drag_margin**(value\: [int](class_int.md))
- [int](class_int.md) **get_drag_margin**()

The margin inside the frame that can be used to drag the frame.

----

[Color](class_color.md) **tint_color** = `Color(0.3, 0.3, 0.3, 0.75)` [🔗](class_graphframe.md)

- |void| **set_tint_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_tint_color**()

The color of the frame when [tint_color_enabled](class_graphframe.md) is `true`.

----

[bool](class_bool.md) **tint_color_enabled** = `false` [🔗](class_graphframe.md)

- |void| **set_tint_color_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_tint_color_enabled**()

If `true`, the tint color will be used to tint the frame.

----

[String](class_string.md) **title** = `""` [🔗](class_graphframe.md)

- |void| **set_title**(value\: [String](class_string.md))
- [String](class_string.md) **get_title**()

Title of the frame.

----

## Method Descriptions

[HBoxContainer](class_hboxcontainer.md) **get_titlebar_hbox**() [🔗](class_graphframe.md)

Returns the [HBoxContainer](class_hboxcontainer.md) used for the title bar, only containing a [Label](class_label.md) for displaying the title by default.

This can be used to add custom controls to the title bar such as option or close buttons.

----

## Theme Property Descriptions

[Color](class_color.md) **resizer_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_graphframe.md)

The color modulation applied to the resizer icon.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_graphframe.md)

The default [StyleBox](class_stylebox.md) used for the background of the **GraphFrame**.

----

[StyleBox](class_stylebox.md) **panel_selected** [🔗](class_graphframe.md)

The [StyleBox](class_stylebox.md) used for the background of the **GraphFrame** when it is selected.

----

[StyleBox](class_stylebox.md) **titlebar** [🔗](class_graphframe.md)

The [StyleBox](class_stylebox.md) used for the title bar of the **GraphFrame**.

----

[StyleBox](class_stylebox.md) **titlebar_selected** [🔗](class_graphframe.md)

The [StyleBox](class_stylebox.md) used for the title bar of the **GraphFrame** when it is selected.
