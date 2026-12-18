---
title: "EditorFileDialog"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorfiledialog.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorfiledialog.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorfiledialog.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e32b05a4ccf86f387debe51bd136ede90c71473333f3b8eadfae44e9cc223547
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorFileDialog

**Inherits:** [FileDialog](class_filedialog.md) **<** [ConfirmationDialog](class_confirmationdialog.md) **<** [AcceptDialog](class_acceptdialog.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A modified version of [FileDialog](class_filedialog.md) used by the editor.

## Description

**EditorFileDialog** is a [FileDialog](class_filedialog.md) tweaked to work in the editor. It automatically handles favorite and recent directory lists, and synchronizes some properties with their corresponding editor settings.

**EditorFileDialog** will automatically show a native dialog based on the [EditorSettings.interface/editor/appearance/use_native_file_dialogs](class_editorsettings.md) editor setting and ignores [FileDialog.use_native_dialog](class_filedialog.md).

**Note:** **EditorFileDialog** is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.md) on the node, such as [Window.popup_centered_clamped()](class_window.md).

**Note:** On Linux and macOS, sandboxed apps always use native dialogs to access the host file system.

## Properties

| [bool](class_bool.md) | [disable_overwrite_warning](class_editorfiledialog.md) | `false` |
| --- | --- | --- |

## Methods

| \|void\| | [add_side_menu](class_editorfiledialog.md)(menu\: [Control](class_control.md), title\: [String](class_string.md) = "") |
| --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **disable_overwrite_warning** = `false` [🔗](class_editorfiledialog.md)

- |void| **set_disable_overwrite_warning**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_overwrite_warning_disabled**()

**Deprecated:** Use [FileDialog.overwrite_warning_enabled](class_filedialog.md) instead.

If `true`, the **EditorFileDialog** will not warn the user before overwriting files.

----

## Method Descriptions

|void| **add_side_menu**(menu\: [Control](class_control.md), title\: [String](class_string.md) = "") [🔗](class_editorfiledialog.md)

**Deprecated:** This feature is no longer supported.

This method is kept for compatibility and does nothing. As an alternative, you can display another dialog after showing the file dialog.
