---
title: "ScriptEditorBase"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scripteditorbase.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scripteditorbase.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scripteditorbase.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba28b93c9ee603662f4ab88eabed344e6bf4b72ddbfd81f2d1b361f2f0f8a03b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScriptEditorBase

**Inherits:** [VBoxContainer](class_vboxcontainer.md) **<** [BoxContainer](class_boxcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Base editor for editing scripts in the [ScriptEditor](class_scripteditor.md).

## Description

Base editor for editing scripts in the [ScriptEditor](class_scripteditor.md). This does not include documentation items.

## Methods

| \|void\| | [add_syntax_highlighter](class_scripteditorbase.md)(highlighter\: [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)) |
| --- | --- |
| [Control](class_control.md) | [get_base_editor](class_scripteditorbase.md)() \|const\| |

----

## Signals

**edited_script_changed**() [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted after script validation.

----

**go_to_help**(what\: [String](class_string.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally. See [ScriptEditor.goto_help()](class_scripteditor.md) instead.

Emitted when the user requests a specific documentation page.

----

**go_to_method**(script\: [Object](class_object.md), method\: [String](class_string.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted when the user requests to view a specific method of a script, similar to [request_open_script_at_line](class_scripteditorbase.md).

----

**name_changed**() [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted after script validation or when the edited resource has changed.

----

**replace_in_files_requested**(text\: [String](class_string.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted when the user request to find and replace text in the file system.

----

**request_help**(topic\: [String](class_string.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted when the user requests contextual help.

----

**request_open_script_at_line**(script\: [Object](class_object.md), line\: [int](class_int.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally. See [EditorInterface.edit_script()](class_editorinterface.md) instead.

Emitted when the user requests to view a specific line of a script, similar to [go_to_method](class_scripteditorbase.md).

----

**request_save_history**() [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted when the editor requests to save a new history navigation point.

----

**request_save_previous_state**(state\: [Dictionary](class_dictionary.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted when the editor requests an update to its navigation point.

----

**search_in_files_requested**(text\: [String](class_string.md)) [🔗](class_scripteditorbase.md)

**Deprecated:** This signal should only be used internally.

Emitted when the user request to search text in the file system.

----

## Method Descriptions

|void| **add_syntax_highlighter**(highlighter\: [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)) [🔗](class_scripteditorbase.md)

Adds an [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) to the open script.

----

[Control](class_control.md) **get_base_editor**() |const| [🔗](class_scripteditorbase.md)

Returns the underlying [Control](class_control.md) used for editing scripts. For text scripts, this is a [CodeEdit](class_codeedit.md).
