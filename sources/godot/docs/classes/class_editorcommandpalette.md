---
title: "EditorCommandPalette"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorcommandpalette.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorcommandpalette.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorcommandpalette.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b530f898c4a06747453dd276086e7eeb3b242461aedb20c10fccc38fdebad001
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorCommandPalette

**Inherits:** [ConfirmationDialog](class_confirmationdialog.md) **<** [AcceptDialog](class_acceptdialog.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Godot editor's command palette.

## Description

Object that holds all the available Commands and their shortcuts text. These Commands can be accessed through **Editor > Command Palette** menu.

Command key names use slash delimiters to distinguish sections, for example: `"example/command1"` then `example` will be the section name.

```gdscript
var command_palette = EditorInterface.get_command_palette()
# external_command is a function that will be called with the command is executed.
var command_callable = Callable(self, "external_command").bind(arguments)
command_palette.add_command("command", "test/command",command_callable)
```

```csharp
EditorCommandPalette commandPalette = EditorInterface.Singleton.GetCommandPalette();
// ExternalCommand is a function that will be called with the command is executed.
Callable commandCallable = new Callable(this, MethodName.ExternalCommand);
commandPalette.AddCommand("command", "test/command", commandCallable)
```

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton using [EditorInterface.get_command_palette()](class_editorinterface.md).

## Methods

| \|void\| | [add_command](class_editorcommandpalette.md)(command_name\: [String](class_string.md), key_name\: [String](class_string.md), binded_callable\: [Callable](class_callable.md), shortcut_text\: [String](class_string.md) = "None") |
| --- | --- |
| \|void\| | [remove_command](class_editorcommandpalette.md)(key_name\: [String](class_string.md)) |

----

## Method Descriptions

|void| **add_command**(command_name\: [String](class_string.md), key_name\: [String](class_string.md), binded_callable\: [Callable](class_callable.md), shortcut_text\: [String](class_string.md) = "None") [🔗](class_editorcommandpalette.md)

Adds a custom command to EditorCommandPalette.

- `command_name`: [String](class_string.md) (Name of the **Command**. This is displayed to the user.)

- `key_name`: [String](class_string.md) (Name of the key for a particular **Command**. This is used to uniquely identify the **Command**.)

- `binded_callable`: [Callable](class_callable.md) (Callable of the **Command**. This will be executed when the **Command** is selected.)

- `shortcut_text`: [String](class_string.md) (Shortcut text of the **Command** if available.)

----

|void| **remove_command**(key_name\: [String](class_string.md)) [🔗](class_editorcommandpalette.md)

Removes the custom command from EditorCommandPalette.

- `key_name`: [String](class_string.md) (Name of the key for a particular **Command**.)
