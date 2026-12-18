---
title: "EditorSelection"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorselection.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorselection.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorselection.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e8eed8e3cb7d7a06fcecf8aa3fec7699e18f2630149dd71725e3604cefccede0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSelection

**Inherits:** [Object](class_object.md)

Manages the SceneTree selection in the editor.

## Description

This object manages the SceneTree selection in the editor.

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton using [EditorInterface.get_selection()](class_editorinterface.md).

## Methods

| \|void\| | [add_node](class_editorselection.md)(node\: [Node](class_node.md)) |
| --- | --- |
| \|void\| | [clear](class_editorselection.md)() |
| [Array](class_array.md)\[[Node](class_node.md)\] | [get_selected_nodes](class_editorselection.md)() |
| [Array](class_array.md)\[[Node](class_node.md)\] | [get_top_selected_nodes](class_editorselection.md)() |
| [Array](class_array.md)\[[Node](class_node.md)\] | [get_transformable_selected_nodes](class_editorselection.md)() |
| \|void\| | [remove_node](class_editorselection.md)(node\: [Node](class_node.md)) |

----

## Signals

**selection_changed**() [🔗](class_editorselection.md)

Emitted when the selection changes.

----

## Method Descriptions

|void| **add_node**(node\: [Node](class_node.md)) [🔗](class_editorselection.md)

Adds a node to the selection.

**Note:** The newly selected node will not be automatically edited in the inspector. If you want to edit a node, use [EditorInterface.edit_node()](class_editorinterface.md).

----

|void| **clear**() [🔗](class_editorselection.md)

Clear the selection.

----

[Array](class_array.md)\[[Node](class_node.md)\] **get_selected_nodes**() [🔗](class_editorselection.md)

Returns the list of selected nodes.

----

[Array](class_array.md)\[[Node](class_node.md)\] **get_top_selected_nodes**() [🔗](class_editorselection.md)

Returns the list of top selected nodes only, excluding any children. This is useful for performing transform operations (moving them, rotating, etc.).

For example, if there is a node A with a child B and a sibling C, then selecting all three will cause this method to return only A and C. Changing the global transform of A will affect the global transform of B, so there is no need to change B separately.

----

[Array](class_array.md)\[[Node](class_node.md)\] **get_transformable_selected_nodes**() [🔗](class_editorselection.md)

**Deprecated:** Use [get_top_selected_nodes()](class_editorselection.md) instead.

Returns the list of top selected nodes only, excluding any children. This is useful for performing transform operations (moving them, rotating, etc.). See [get_top_selected_nodes()](class_editorselection.md).

----

|void| **remove_node**(node\: [Node](class_node.md)) [🔗](class_editorselection.md)

Removes a node from the selection.
