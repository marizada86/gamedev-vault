---
title: "CheckButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_checkbutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_checkbutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_checkbutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b28f34cc112155c9d4e44228de2e084d811daea43f9e4212df32bc1b84a415c7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CheckButton

**Inherits:** [Button](class_button.md) **<** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A button that represents a binary choice.

## Description

**CheckButton** is a toggle button displayed as a check field. It's similar to [CheckBox](class_checkbox.md) in functionality, but it has a different appearance. To follow established UX patterns, it's recommended to use **CheckButton** when toggling it has an **immediate** effect on something. For example, it can be used when pressing it shows or hides advanced settings, without asking the user to confirm this action.

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

## Properties

| [HorizontalAlignment](class_@globalscope.md) | alignment | `0` (overrides [Button](class_button.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | toggle_mode | `true` (overrides [BaseButton](class_basebutton.md)) |

## Theme Properties

| [Color](class_color.md) | [button_checked_color](class_checkbutton.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [button_unchecked_color](class_checkbutton.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [check_v_offset](class_checkbutton.md) | `0` |
| [Texture2D](class_texture2d.md) | [checked](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [checked_disabled](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [checked_disabled_mirrored](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [checked_mirrored](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked_disabled](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked_disabled_mirrored](class_checkbutton.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked_mirrored](class_checkbutton.md) |  |

----

## Theme Property Descriptions

[Color](class_color.md) **button_checked_color** = `Color(1, 1, 1, 1)` [🔗](class_checkbutton.md)

The color of the checked icon when the checkbox is pressed.

----

[Color](class_color.md) **button_unchecked_color** = `Color(1, 1, 1, 1)` [🔗](class_checkbutton.md)

The color of the unchecked icon when the checkbox is not pressed.

----

[int](class_int.md) **check_v_offset** = `0` [🔗](class_checkbutton.md)

The vertical offset used when rendering the toggle icons (in pixels).

----

[Texture2D](class_texture2d.md) **checked** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is checked (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **checked_disabled** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is checked and disabled (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **checked_disabled_mirrored** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is checked and disabled (for right-to-left layouts).

----

[Texture2D](class_texture2d.md) **checked_mirrored** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is checked (for right-to-left layouts).

----

[Texture2D](class_texture2d.md) **unchecked** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is unchecked (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **unchecked_disabled** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is unchecked and disabled (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **unchecked_disabled_mirrored** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is unchecked and disabled (for right-to-left layouts).

----

[Texture2D](class_texture2d.md) **unchecked_mirrored** [🔗](class_checkbutton.md)

The icon to display when the **CheckButton** is unchecked (for right-to-left layouts).
