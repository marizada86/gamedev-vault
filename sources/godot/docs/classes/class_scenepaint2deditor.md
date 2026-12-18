---
title: "ScenePaint2DEditor"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scenepaint2deditor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scenepaint2deditor.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scenepaint2deditor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aad65101bbd650e20e2b1e9d34f611c3b6ed533f785eceb28c1afc2d662cfa60
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScenePaint2DEditor

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Class for interacting with the 2D editor's Scene Paint Mode.

## Description

This class is available only in the editor and cannot be instantiated. Access it using [EditorInterface.get_scene_paint_2d()](class_editorinterface.md).

It provides methods for editor plugins to interact with the scene painting tool.

Plugins can register custom scene providers, and set the scene to be painted.

## Methods

| [Node2D](class_node2d.md) | [get_painted_scene](class_scenepaint2deditor.md)() \|const\| |
| --- | --- |
| \|void\| | [register_scene_provider](class_scenepaint2deditor.md)(control\: [Control](class_control.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [set_painted_scene](class_scenepaint2deditor.md)(scene\: [Node2D](class_node2d.md)) |
| \|void\| | [unregister_scene_provider](class_scenepaint2deditor.md)(control\: [Control](class_control.md)) |

----

## Signals

**scene_painted**(node\: [Node2D](class_node2d.md)) [🔗](class_scenepaint2deditor.md)

Emitted for each new node created during drawing.

**Example:**

```gdscript
@tool
extends EditorPlugin

func _enter_tree():
    EditorInterface.get_scene_paint_2d().scene_painted.connect(_on_scene_painted)

func _on_scene_painted(node: Node2D):
    # Set random rotation when drawing nodes.
    node.rotation = randf_range(0, 360)
```

----

## Method Descriptions

[Node2D](class_node2d.md) **get_painted_scene**() |const| [🔗](class_scenepaint2deditor.md)

Returns the painted scene, or `null` if none is selected. The returned scene's properties can be edited.

**Warning:** Removing and freeing this node will render the editor useless and may cause a crash.

----

|void| **register_scene_provider**(control\: [Control](class_control.md), callback\: [Callable](class_callable.md)) [🔗](class_scenepaint2deditor.md)

Registers a custom scene provider.

When the scene picker tool is active and the user clicks on `control`, the `callback` is invoked and must return a [Node2D](class_node2d.md).

The returned scene becomes the new painting sample.

----

|void| **set_painted_scene**(scene\: [Node2D](class_node2d.md)) [🔗](class_scenepaint2deditor.md)

Sets the scene sample to be painted.

----

|void| **unregister_scene_provider**(control\: [Control](class_control.md)) [🔗](class_scenepaint2deditor.md)

Removes a previously registered scene provider.
