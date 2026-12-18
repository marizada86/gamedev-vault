---
title: "CheckBox"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_checkbox.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_checkbox.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_checkbox.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 44db3a34ecf8d186ebf79deb7f89f9865abdce1ce54595212fd1f7046081d9fc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CheckBox

**Inherits:** [Button](class_button.md) **<** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A button that represents a binary choice.

## Description

**CheckBox** allows the user to choose one of only two possible options. It's similar to [CheckButton](class_checkbutton.md) in functionality, but it has a different appearance. To follow established UX patterns, it's recommended to use **CheckBox** when toggling it has **no** immediate effect on something. For example, it could be used when toggling it will only do something once a confirmation button is pressed.

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

When [BaseButton.button_group](class_basebutton.md) specifies a [ButtonGroup](class_buttongroup.md), **CheckBox** changes its appearance to that of a radio button and uses the various `radio_*` theme properties.

## Properties

| [HorizontalAlignment](class_@globalscope.md) | alignment | `0` (overrides [Button](class_button.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | toggle_mode | `true` (overrides [BaseButton](class_basebutton.md)) |

## Theme Properties

| [Color](class_color.md) | [checkbox_checked_color](class_checkbox.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [checkbox_unchecked_color](class_checkbox.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [check_v_offset](class_checkbox.md) | `0` |
| [Texture2D](class_texture2d.md) | [checked](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [checked_disabled](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [radio_checked](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [radio_checked_disabled](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [radio_unchecked](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [radio_unchecked_disabled](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked](class_checkbox.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked_disabled](class_checkbox.md) |  |

----

## Theme Property Descriptions

[Color](class_color.md) **checkbox_checked_color** = `Color(1, 1, 1, 1)` [🔗](class_checkbox.md)

The color of the checked icon when the checkbox is pressed.

----

[Color](class_color.md) **checkbox_unchecked_color** = `Color(1, 1, 1, 1)` [🔗](class_checkbox.md)

The color of the unchecked icon when the checkbox is not pressed.

----

[int](class_int.md) **check_v_offset** = `0` [🔗](class_checkbox.md)

The vertical offset used when rendering the check icons (in pixels).

----

[Texture2D](class_texture2d.md) **checked** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is checked.

----

[Texture2D](class_texture2d.md) **checked_disabled** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is checked and is disabled.

----

[Texture2D](class_texture2d.md) **radio_checked** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is configured as a radio button and is checked.

----

[Texture2D](class_texture2d.md) **radio_checked_disabled** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is configured as a radio button, is disabled, and is unchecked.

----

[Texture2D](class_texture2d.md) **radio_unchecked** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is configured as a radio button and is unchecked.

----

[Texture2D](class_texture2d.md) **radio_unchecked_disabled** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is configured as a radio button, is disabled, and is unchecked.

----

[Texture2D](class_texture2d.md) **unchecked** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is unchecked.

----

[Texture2D](class_texture2d.md) **unchecked_disabled** [🔗](class_checkbox.md)

The check icon to display when the **CheckBox** is unchecked and is disabled.
