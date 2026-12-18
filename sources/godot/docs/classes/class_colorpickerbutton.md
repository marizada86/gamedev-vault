---
title: "ColorPickerButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_colorpickerbutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_colorpickerbutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_colorpickerbutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 29aa449cb08253637c423b5b44929ad3aea204cc8d34bc66f7ba44fc8589257e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ColorPickerButton

**Inherits:** [Button](class_button.md) **<** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A button that brings up a [ColorPicker](class_colorpicker.md) when pressed.

## Description

Encapsulates a [ColorPicker](class_colorpicker.md), making it accessible by pressing a button. Pressing the button will toggle the [ColorPicker](class_colorpicker.md)'s visibility.

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

**Note:** By default, the button may not be wide enough for the color preview swatch to be visible. Make sure to set [Control.custom_minimum_size](class_control.md) to a big enough value to give the button enough space.

## Tutorials

- [2D GD Paint Demo](https://store.godotengine.org/asset/godot-foundation/gd-paint-demo/)

- [GUI Drag And Drop Demo](https://store.godotengine.org/asset/godot-foundation/drag-and-drop-gui-demo/)

## Properties

| [Color](class_color.md) | [color](class_colorpickerbutton.md) | `Color(0, 0, 0, 1)` |
| --- | --- | --- |
| [bool](class_bool.md) | [edit_alpha](class_colorpickerbutton.md) | `true` |
| [bool](class_bool.md) | [edit_intensity](class_colorpickerbutton.md) | `true` |
| [bool](class_bool.md) | toggle_mode | `true` (overrides [BaseButton](class_basebutton.md)) |

## Methods

| [ColorPicker](class_colorpicker.md) | [get_picker](class_colorpickerbutton.md)() |
| --- | --- |
| [PopupPanel](class_popuppanel.md) | [get_popup](class_colorpickerbutton.md)() |

## Theme Properties

| [Texture2D](class_texture2d.md) | [bg](class_colorpickerbutton.md) |
| --- | --- |

----

## Signals

**color_changed**(color\: [Color](class_color.md)) [🔗](class_colorpickerbutton.md)

Emitted when the color changes.

----

**picker_created**() [🔗](class_colorpickerbutton.md)

Emitted when the [ColorPicker](class_colorpicker.md) is created (the button is pressed for the first time).

----

**popup_closed**() [🔗](class_colorpickerbutton.md)

Emitted when the [ColorPicker](class_colorpicker.md) is closed.

----

## Property Descriptions

[Color](class_color.md) **color** = `Color(0, 0, 0, 1)` [🔗](class_colorpickerbutton.md)

- |void| **set_pick_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_pick_color**()

The currently selected color.

----

[bool](class_bool.md) **edit_alpha** = `true` [🔗](class_colorpickerbutton.md)

- |void| **set_edit_alpha**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editing_alpha**()

If `true`, the alpha channel in the displayed [ColorPicker](class_colorpicker.md) will be visible.

----

[bool](class_bool.md) **edit_intensity** = `true` [🔗](class_colorpickerbutton.md)

- |void| **set_edit_intensity**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editing_intensity**()

If `true`, the intensity slider in the displayed [ColorPicker](class_colorpicker.md) will be visible.

----

## Method Descriptions

[ColorPicker](class_colorpicker.md) **get_picker**() [🔗](class_colorpickerbutton.md)

Returns the [ColorPicker](class_colorpicker.md) that this node toggles.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

[PopupPanel](class_popuppanel.md) **get_popup**() [🔗](class_colorpickerbutton.md)

Returns the control's [PopupPanel](class_popuppanel.md) which allows you to connect to popup signals. This allows you to handle events when the ColorPicker is shown or hidden.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

## Theme Property Descriptions

[Texture2D](class_texture2d.md) **bg** [🔗](class_colorpickerbutton.md)

The background of the color preview rect on the button.
