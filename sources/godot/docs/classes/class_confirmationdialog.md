---
title: "ConfirmationDialog"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_confirmationdialog.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_confirmationdialog.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_confirmationdialog.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 648c1886ef5c842ed62b7c07fdf30623fa231dbf83573577e5ed3d6f3936ca2b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ConfirmationDialog

**Inherits:** [AcceptDialog](class_acceptdialog.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [EditorCommandPalette](class_editorcommandpalette.md), [FileDialog](class_filedialog.md), [ScriptCreateDialog](class_scriptcreatedialog.md)

A dialog used for confirmation of actions.

## Description

A dialog used for confirmation of actions. This window is similar to [AcceptDialog](class_acceptdialog.md), but pressing its Cancel button can have a different outcome from pressing the OK button. The order of the two buttons varies depending on the host OS.

**Note:** The dialog controls the size of its buttons, any manual size changes will be overridden. Use the [AcceptDialog.buttons_min_width](class_acceptdialog.md) and [AcceptDialog.buttons_min_height](class_acceptdialog.md) theme constants instead.

To get cancel action, you can use:

```gdscript
get_cancel_button().pressed.connect(_on_canceled)
```

```csharp
GetCancelButton().Pressed += OnCanceled;
```

**Note:** [AcceptDialog](class_acceptdialog.md) is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.md) on the node, such as [Window.popup_centered_clamped()](class_window.md).

## Properties

| [String](class_string.md) | [cancel_button_text](class_confirmationdialog.md) | `"Cancel"` |
| --- | --- | --- |
| [Vector2i](class_vector2i.md) | min_size | `Vector2i(200, 70)` (overrides [Window](class_window.md)) |
| [Vector2i](class_vector2i.md) | size | `Vector2i(200, 100)` (overrides [Window](class_window.md)) |

## Methods

| [Button](class_button.md) | [get_cancel_button](class_confirmationdialog.md)() |
| --- | --- |

----

## Property Descriptions

[String](class_string.md) **cancel_button_text** = `"Cancel"` [🔗](class_confirmationdialog.md)

- |void| **set_cancel_button_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_cancel_button_text**()

The text displayed by the cancel button (see [get_cancel_button()](class_confirmationdialog.md)).

----

## Method Descriptions

[Button](class_button.md) **get_cancel_button**() [🔗](class_confirmationdialog.md)

Returns the cancel button.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.
