---
title: "ScriptEditor"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scripteditor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scripteditor.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scripteditor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2cdb06f6736e528e1ce1803e79afc3dfc0e19b82b22a635e581154dd291451f0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScriptEditor

**Inherits:** [EditorDock](class_editordock.md) **<** [MarginContainer](class_margincontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Godot editor's script editor.

## Description

Godot editor's script editor.

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton using [EditorInterface.get_script_editor()](class_editorinterface.md).

## Methods

| \|void\| | [clear_docs_from_script](class_scripteditor.md)(script\: [Script](class_script.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [close_file](class_scripteditor.md)(path\: [String](class_string.md)) |
| [PackedStringArray](class_packedstringarray.md) | [get_breakpoints](class_scripteditor.md)() |
| [ScriptEditorBase](class_scripteditorbase.md) | [get_current_editor](class_scripteditor.md)() \|const\| |
| [Script](class_script.md) | [get_current_script](class_scripteditor.md)() |
| [Array](class_array.md)\[[ScriptEditorBase](class_scripteditorbase.md)\] | [get_open_script_editors](class_scripteditor.md)() \|const\| |
| [Array](class_array.md)\[[Script](class_script.md)\] | [get_open_scripts](class_scripteditor.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_unsaved_files](class_scripteditor.md)() \|const\| |
| \|void\| | [goto_help](class_scripteditor.md)(topic\: [String](class_string.md)) |
| \|void\| | [goto_line](class_scripteditor.md)(line_number\: [int](class_int.md)) |
| \|void\| | [open_script_create_dialog](class_scripteditor.md)(base_name\: [String](class_string.md), base_path\: [String](class_string.md)) |
| \|void\| | [register_syntax_highlighter](class_scripteditor.md)(syntax_highlighter\: [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)) |
| \|void\| | [reload_open_files](class_scripteditor.md)() |
| \|void\| | [save_all_scripts](class_scripteditor.md)() |
| \|void\| | [unregister_syntax_highlighter](class_scripteditor.md)(syntax_highlighter\: [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)) |
| \|void\| | [update_docs_from_script](class_scripteditor.md)(script\: [Script](class_script.md)) |

----

## Signals

**editor_script_changed**(script\: [Script](class_script.md)) [🔗](class_scripteditor.md)

Emitted when user changed active script. Argument is a freshly activated [Script](class_script.md).

----

**script_close**(script\: [Script](class_script.md)) [🔗](class_scripteditor.md)

Emitted when editor is about to close the active script. Argument is a [Script](class_script.md) that is going to be closed.

----

## Method Descriptions

|void| **clear_docs_from_script**(script\: [Script](class_script.md)) [🔗](class_scripteditor.md)

Removes the documentation for the given `script`.

**Note:** This should be called whenever the script is changed to keep the open documentation state up to date.

----

[Error](class_@globalscope.md) **close_file**(path\: [String](class_string.md)) [🔗](class_scripteditor.md)

Closes the file at the given `path`, discarding any unsaved changes.

Returns [@GlobalScope.OK](class_@globalscope.md) on success or [@GlobalScope.ERR_FILE_NOT_FOUND](class_@globalscope.md) if the file is not found.

----

[PackedStringArray](class_packedstringarray.md) **get_breakpoints**() [🔗](class_scripteditor.md)

Returns array of breakpoints.

----

[ScriptEditorBase](class_scripteditorbase.md) **get_current_editor**() |const| [🔗](class_scripteditor.md)

Returns the [ScriptEditorBase](class_scripteditorbase.md) object that the user is currently editing.

----

[Script](class_script.md) **get_current_script**() [🔗](class_scripteditor.md)

Returns a [Script](class_script.md) that is currently active in editor.

----

[Array](class_array.md)\[[ScriptEditorBase](class_scripteditorbase.md)\] **get_open_script_editors**() |const| [🔗](class_scripteditor.md)

Returns an array with all [ScriptEditorBase](class_scripteditorbase.md) objects which are currently open in editor.

----

[Array](class_array.md)\[[Script](class_script.md)\] **get_open_scripts**() |const| [🔗](class_scripteditor.md)

Returns an array with all [Script](class_script.md) objects which are currently open in editor.

----

[PackedStringArray](class_packedstringarray.md) **get_unsaved_files**() |const| [🔗](class_scripteditor.md)

Returns an array of file paths of scripts with unsaved changes open in the editor.

----

|void| **goto_help**(topic\: [String](class_string.md)) [🔗](class_scripteditor.md)

Opens help for the given topic. The `topic` is an encoded string that controls which class, method, constant, signal, annotation, property, or theme item should be focused.

The supported `topic` formats include `class_name:class`, `class_method:class:method`, `class_constant:class:constant`, `class_signal:class:signal`, `class_annotation:class:@annotation`, `class_property:class:property`, and `class_theme_item:class:item`, where `class` is the class name, `method` is the method name, `constant` is the constant name, `signal` is the signal name, `annotation` is the annotation name, `property` is the property name, and `item` is the theme item.

```
# Shows help for the Node class.
class_name:Node
# Shows help for the global min function.
# Global objects are accessible in the `@GlobalScope` namespace, shown here.
class_method:@GlobalScope:min
# Shows help for get_viewport in the Node class.
class_method:Node:get_viewport
# Shows help for the Input constant MOUSE_BUTTON_MIDDLE.
class_constant:Input:MOUSE_BUTTON_MIDDLE
# Shows help for the BaseButton signal pressed.
class_signal:BaseButton:pressed
# Shows help for the CanvasItem property visible.
class_property:CanvasItem:visible
# Shows help for the GDScript annotation export.
# Annotations should be prefixed with the `@` symbol in the descriptor, as shown here.
class_annotation:@GDScript:@export
# Shows help for the GraphNode theme item named panel_selected.
class_theme_item:GraphNode:panel_selected
```

----

|void| **goto_line**(line_number\: [int](class_int.md)) [🔗](class_scripteditor.md)

Goes to the specified line in the current script.

----

|void| **open_script_create_dialog**(base_name\: [String](class_string.md), base_path\: [String](class_string.md)) [🔗](class_scripteditor.md)

Opens the script create dialog. The script will extend `base_name`. The file extension can be omitted from `base_path`. It will be added based on the selected scripting language.

----

|void| **register_syntax_highlighter**(syntax_highlighter\: [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)) [🔗](class_scripteditor.md)

Registers the [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) to the editor, the [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) will be available on all open scripts.

**Note:** Does not apply to scripts that are already opened.

----

|void| **reload_open_files**() [🔗](class_scripteditor.md)

Reloads all currently opened files. This should be used when opened files are changed outside of the script editor. The user may be prompted to resolve file conflicts, see [EditorSettings.text_editor/behavior/files/auto_reload_scripts_on_external_change](class_editorsettings.md).

----

|void| **save_all_scripts**() [🔗](class_scripteditor.md)

Saves all open scripts.

----

|void| **unregister_syntax_highlighter**(syntax_highlighter\: [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md)) [🔗](class_scripteditor.md)

Unregisters the [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) from the editor.

**Note:** The [EditorSyntaxHighlighter](class_editorsyntaxhighlighter.md) will still be applied to scripts that are already opened.

----

|void| **update_docs_from_script**(script\: [Script](class_script.md)) [🔗](class_scripteditor.md)

Updates the documentation for the given `script`.

**Note:** This should be called whenever the script is changed to keep the open documentation state up to date.
