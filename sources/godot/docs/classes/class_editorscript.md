---
title: "EditorScript"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorscript.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorscript.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorscript.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 339db17747045ce68bb24bd172fbc94abdce3a820582a05247b29c96d7419e3b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorScript

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base script that can be used to add extension functions to the editor.

## Description

Scripts extending this class and implementing its [_run()](class_editorscript.md) method can be executed from the Script Editor's **File > Run** menu option (or by pressing `Ctrl + Shift + X`) while the editor is running. This is useful for adding custom in-editor functionality to Godot. For more complex additions, consider using [EditorPlugin](class_editorplugin.md)s instead.

If a script extending this class also has a global class name, it will be included in the editor's command palette.

**Note:** Extending scripts need to have `tool` mode enabled.

**Example:** Running the following script prints "Hello from the Godot Editor!":

```gdscript
@tool
extends EditorScript

func _run():
    print("Hello from the Godot Editor!")
```

```csharp
using Godot;

[Tool]
public partial class HelloEditor : EditorScript
{
    public override void _Run()
    {
        GD.Print("Hello from the Godot Editor!");
    }
}
```

**Note:** EditorScript is [RefCounted](class_refcounted.md), meaning it is destroyed when nothing references it. This can cause errors during asynchronous operations if there are no references to the script.

## Methods

| \|void\| | [_run](class_editorscript.md)() \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [add_root_node](class_editorscript.md)(node\: [Node](class_node.md)) |
| [EditorInterface](class_editorinterface.md) | [get_editor_interface](class_editorscript.md)() \|const\| |
| [Node](class_node.md) | [get_scene](class_editorscript.md)() \|const\| |

----

## Method Descriptions

|void| **_run**() |virtual| |required| [🔗](class_editorscript.md)

This method is executed by the Editor when **File > Run** is used.

----

|void| **add_root_node**(node\: [Node](class_node.md)) [🔗](class_editorscript.md)

**Deprecated:** Use [EditorInterface.add_root_node()](class_editorinterface.md) instead.

Makes `node` root of the currently opened scene. Only works if the scene is empty. If the `node` is a scene instance, an inheriting scene will be created.

----

[EditorInterface](class_editorinterface.md) **get_editor_interface**() |const| [🔗](class_editorscript.md)

**Deprecated:** [EditorInterface](class_editorinterface.md) is a global singleton and can be accessed directly by its name.

Returns the [EditorInterface](class_editorinterface.md) singleton instance.

----

[Node](class_node.md) **get_scene**() |const| [🔗](class_editorscript.md)

**Deprecated:** Use [EditorInterface.get_edited_scene_root()](class_editorinterface.md) instead.

Returns the edited (current) scene's root [Node](class_node.md). Equivalent of [EditorInterface.get_edited_scene_root()](class_editorinterface.md).
