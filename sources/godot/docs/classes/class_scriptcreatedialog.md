---
title: "ScriptCreateDialog"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scriptcreatedialog.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scriptcreatedialog.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scriptcreatedialog.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b68a59a2d7a51267498aaf1335b9e5ffd313c78122ff01b5f7535cb9c25feed1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScriptCreateDialog

**Inherits:** [ConfirmationDialog](class_confirmationdialog.md) **<** [AcceptDialog](class_acceptdialog.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Godot editor's popup dialog for creating new [Script](class_script.md) files.

## Description

The **ScriptCreateDialog** creates script files according to a given template for a given scripting language. The standard use is to configure its fields prior to calling one of the [Window.popup()](class_window.md) methods.

```gdscript
func _ready():
    var dialog = ScriptCreateDialog.new();
    dialog.config("Node", "res://new_node.gd") # For in-engine types.
    dialog.config("\"res://base_node.gd\"", "res://derived_node.gd") # For script types.
    dialog.popup_centered()
```

```csharp
public override void _Ready()
{
    var dialog = new ScriptCreateDialog();
    dialog.Config("Node", "res://NewNode.cs"); // For in-engine types.
    dialog.Config("\"res://BaseNode.cs\"", "res://DerivedNode.cs"); // For script types.
    dialog.PopupCentered();
}
```

## Properties

| [bool](class_bool.md) | dialog_hide_on_ok | `false` (overrides [AcceptDialog](class_acceptdialog.md)) |
| --- | --- | --- |
| [String](class_string.md) | ok_button_text | `"Create"` (overrides [AcceptDialog](class_acceptdialog.md)) |
| [String](class_string.md) | title | `"Attach Node Script"` (overrides [Window](class_window.md)) |

## Methods

| \|void\| | [config](class_scriptcreatedialog.md)(inherits\: [String](class_string.md), path\: [String](class_string.md), built_in_enabled\: [bool](class_bool.md) = true, load_enabled\: [bool](class_bool.md) = true) |
| --- | --- |

----

## Signals

**script_created**(script\: [Script](class_script.md)) [🔗](class_scriptcreatedialog.md)

Emitted when the user clicks the OK button.

----

## Method Descriptions

|void| **config**(inherits\: [String](class_string.md), path\: [String](class_string.md), built_in_enabled\: [bool](class_bool.md) = true, load_enabled\: [bool](class_bool.md) = true) [🔗](class_scriptcreatedialog.md)

Prefills required fields to configure the ScriptCreateDialog for use.
