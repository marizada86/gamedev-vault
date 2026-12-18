---
title: "EditorScenePostImport"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorscenepostimport.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorscenepostimport.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorscenepostimport.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 387064ae31d20103cf405c958b8268a065d6308f09f9e469074e44b23fa82e9c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorScenePostImport

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Post-processes scenes after import.

## Description

Imported scenes can be automatically modified right after import by setting their **Custom Script** Import property to a `tool` script that inherits from this class.

The [_post_import()](class_editorscenepostimport.md) callback receives the imported scene's root node and returns the modified version of the scene:

```gdscript
@tool # Needed so it runs in editor.
extends EditorScenePostImport

# This sample changes all node names.
# Called right after the scene is imported and gets the root node.
func _post_import(scene):
    # Change all node names to "modified_[oldnodename]"
    iterate(scene)
    return scene # Remember to return the imported scene

func iterate(node):
    if node != null:
        node.name = "modified_" + node.name
        for child in node.get_children():
            iterate(child)
```

```csharp
using Godot;

// This sample changes all node names.
// Called right after the scene is imported and gets the root node.
[Tool]
public partial class NodeRenamer : EditorScenePostImport
{
    public override GodotObject _PostImport(Node scene)
    {
        // Change all node names to "modified_[oldnodename]"
        Iterate(scene);
        return scene; // Remember to return the imported scene
    }

    public void Iterate(Node node)
    {
        if (node != null)
        {
            node.Name = $"modified_{node.Name}";
            foreach (Node child in node.GetChildren())
            {
                Iterate(child);
            }
        }
    }
}
```

## Tutorials

- [Importing 3D scenes: Configuration: Using import scripts for automation](../tutorials/assets_pipeline/importing_3d_scenes/import_configuration.html#using-import-scripts-for-automation)

## Methods

| [Object](class_object.md) | [_post_import](class_editorscenepostimport.md)(scene\: [Node](class_node.md)) \|virtual\| |
| --- | --- |
| [String](class_string.md) | [get_source_file](class_editorscenepostimport.md)() \|const\| |

----

## Method Descriptions

[Object](class_object.md) **_post_import**(scene\: [Node](class_node.md)) |virtual| [🔗](class_editorscenepostimport.md)

Called after the scene was imported. This method must return the modified version of the scene.

----

[String](class_string.md) **get_source_file**() |const| [🔗](class_editorscenepostimport.md)

Returns the source file path which got imported (e.g. `res://scene.dae`).
