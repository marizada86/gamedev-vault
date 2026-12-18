---
title: "AcceptDialog"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_acceptdialog.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_acceptdialog.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_acceptdialog.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 43216c840a924154bc6b5d9e3530d8c55cd5170b2ca3293dcc0ca3988ec675de
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AcceptDialog

**Inherits:** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [ConfirmationDialog](class_confirmationdialog.md)

A base dialog used for user notification.

## Description

The default use of **AcceptDialog** is to allow it to only be accepted or closed, with the same result. However, the [confirmed](class_acceptdialog.md) and [canceled](class_acceptdialog.md) signals allow to make the two actions different, and the [add_button()](class_acceptdialog.md) method allows to add custom buttons and actions.

**Note:** The dialog controls the size of its buttons, any manual size changes will be overridden. Use the [buttons_min_width](class_acceptdialog.md) and [buttons_min_height](class_acceptdialog.md) theme constants instead.

**Note:** **AcceptDialog** is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.md) on the node, such as [Window.popup_centered_clamped()](class_window.md).

## Properties

| [bool](class_bool.md) | [dialog_autowrap](class_acceptdialog.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [dialog_close_on_escape](class_acceptdialog.md) | `true` |
| [bool](class_bool.md) | [dialog_hide_on_ok](class_acceptdialog.md) | `true` |
| [String](class_string.md) | [dialog_text](class_acceptdialog.md) | `""` |
| [bool](class_bool.md) | exclusive | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | keep_title_visible | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | maximize_disabled | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | minimize_disabled | `true` (overrides [Window](class_window.md)) |
| [String](class_string.md) | [ok_button_text](class_acceptdialog.md) | `""` |
| [bool](class_bool.md) | transient | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | visible | `false` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | wrap_controls | `true` (overrides [Window](class_window.md)) |

## Methods

| [Button](class_button.md) | [add_button](class_acceptdialog.md)(text\: [String](class_string.md), right\: [bool](class_bool.md) = false, action\: [String](class_string.md) = "") |
| --- | --- |
| [Button](class_button.md) | [add_cancel_button](class_acceptdialog.md)(name\: [String](class_string.md)) |
| [Label](class_label.md) | [get_label](class_acceptdialog.md)() |
| [Button](class_button.md) | [get_ok_button](class_acceptdialog.md)() |
| \|void\| | [register_text_enter](class_acceptdialog.md)(line_edit\: [LineEdit](class_lineedit.md)) |
| \|void\| | [remove_button](class_acceptdialog.md)(button\: [Button](class_button.md)) |

## Theme Properties

| [int](class_int.md) | [buttons_min_height](class_acceptdialog.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [buttons_min_width](class_acceptdialog.md) | `0` |
| [int](class_int.md) | [buttons_separation](class_acceptdialog.md) | `10` |
| [StyleBox](class_stylebox.md) | [panel](class_acceptdialog.md) |  |

----

## Signals

**canceled**() [🔗](class_acceptdialog.md)

Emitted when the dialog is closed or the button created with [add_cancel_button()](class_acceptdialog.md) is pressed.

----

**confirmed**() [🔗](class_acceptdialog.md)

Emitted when the dialog is accepted, i.e. the OK button is pressed.

----

**custom_action**(action\: [StringName](class_stringname.md)) [🔗](class_acceptdialog.md)

Emitted when a custom button with an action is pressed. See [add_button()](class_acceptdialog.md).

----

## Property Descriptions

[bool](class_bool.md) **dialog_autowrap** = `false` [🔗](class_acceptdialog.md)

- |void| **set_autowrap**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_autowrap**()

Sets autowrapping for the text in the dialog.

----

[bool](class_bool.md) **dialog_close_on_escape** = `true` [🔗](class_acceptdialog.md)

- |void| **set_close_on_escape**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_close_on_escape**()

If `true`, the dialog will be hidden when the `ui_close_dialog` action is pressed (by default, this action is bound to `Escape`, or `Cmd + W` on macOS).

----

[bool](class_bool.md) **dialog_hide_on_ok** = `true` [🔗](class_acceptdialog.md)

- |void| **set_hide_on_ok**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_hide_on_ok**()

If `true`, the dialog is hidden when the OK button is pressed. You can set it to `false` if you want to do e.g. input validation when receiving the [confirmed](class_acceptdialog.md) signal, and handle hiding the dialog in your own logic.

**Note:** Some nodes derived from this class can have a different default value, and potentially their own built-in logic overriding this setting. For example [FileDialog](class_filedialog.md) defaults to `false`, and has its own input validation code that is called when you press OK, which eventually hides the dialog if the input is valid. As such, this property can't be used in [FileDialog](class_filedialog.md) to disable hiding the dialog when pressing OK.

----

[String](class_string.md) **dialog_text** = `""` [🔗](class_acceptdialog.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The text displayed by the dialog.

----

[String](class_string.md) **ok_button_text** = `""` [🔗](class_acceptdialog.md)

- |void| **set_ok_button_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_ok_button_text**()

The text displayed by the OK button (see [get_ok_button()](class_acceptdialog.md)). If empty, a default text will be used.

----

## Method Descriptions

[Button](class_button.md) **add_button**(text\: [String](class_string.md), right\: [bool](class_bool.md) = false, action\: [String](class_string.md) = "") [🔗](class_acceptdialog.md)

Adds a button with label `text` and a custom `action` to the dialog and returns the created button.

If `action` is not empty, pressing the button will emit the [custom_action](class_acceptdialog.md) signal with the specified action string.

If `true`, `right` will place the button to the right of any sibling buttons.

You can use [remove_button()](class_acceptdialog.md) method to remove a button created with this method from the dialog.

----

[Button](class_button.md) **add_cancel_button**(name\: [String](class_string.md)) [🔗](class_acceptdialog.md)

Adds a button with label `name` and a cancel action to the dialog and returns the created button.

You can use [remove_button()](class_acceptdialog.md) method to remove a button created with this method from the dialog.

----

[Label](class_label.md) **get_label**() [🔗](class_acceptdialog.md)

Returns the label used for built-in text.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

[Button](class_button.md) **get_ok_button**() [🔗](class_acceptdialog.md)

Returns the OK [Button](class_button.md) instance.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

|void| **register_text_enter**(line_edit\: [LineEdit](class_lineedit.md)) [🔗](class_acceptdialog.md)

Registers a [LineEdit](class_lineedit.md) in the dialog. When the enter key is pressed, the dialog will be accepted.

----

|void| **remove_button**(button\: [Button](class_button.md)) [🔗](class_acceptdialog.md)

Removes the `button` from the dialog. Does NOT free the `button`. The `button` must be a [Button](class_button.md) added with [add_button()](class_acceptdialog.md) or [add_cancel_button()](class_acceptdialog.md) method. After removal, pressing the `button` will no longer emit this dialog's [custom_action](class_acceptdialog.md) or [canceled](class_acceptdialog.md) signals.

----

## Theme Property Descriptions

[int](class_int.md) **buttons_min_height** = `0` [🔗](class_acceptdialog.md)

The minimum height of each button in the bottom row (such as OK/Cancel) in pixels. This can be increased to make buttons with short texts easier to click/tap.

----

[int](class_int.md) **buttons_min_width** = `0` [🔗](class_acceptdialog.md)

The minimum width of each button in the bottom row (such as OK/Cancel) in pixels. This can be increased to make buttons with short texts easier to click/tap.

----

[int](class_int.md) **buttons_separation** = `10` [🔗](class_acceptdialog.md)

The size of the vertical space between the dialog's content and the button row.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_acceptdialog.md)

The panel that fills the background of the window.
