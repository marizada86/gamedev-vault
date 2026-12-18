---
title: "GridMapEditorPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gridmapeditorplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gridmapeditorplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gridmapeditorplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 47336d4bc3315aba09e2a4dc66499da88d70154db5f9e0d740de7b47f5700b66
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GridMapEditorPlugin

**Inherits:** [EditorPlugin](class_editorplugin.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Editor for [GridMap](class_gridmap.md) nodes.

## Description

GridMapEditorPlugin provides access to the [GridMap](class_gridmap.md) editor functionality.

## Methods

| \|void\| | [clear_selection](class_gridmapeditorplugin.md)() |
| --- | --- |
| [GridMap](class_gridmap.md) | [get_current_grid_map](class_gridmapeditorplugin.md)() \|const\| |
| [Array](class_array.md) | [get_selected_cells](class_gridmapeditorplugin.md)() \|const\| |
| [int](class_int.md) | [get_selected_palette_item](class_gridmapeditorplugin.md)() \|const\| |
| [AABB](class_aabb.md) | [get_selection](class_gridmapeditorplugin.md)() \|const\| |
| [bool](class_bool.md) | [has_selection](class_gridmapeditorplugin.md)() \|const\| |
| \|void\| | [set_selected_palette_item](class_gridmapeditorplugin.md)(item\: [int](class_int.md)) \|const\| |
| \|void\| | [set_selection](class_gridmapeditorplugin.md)(begin\: [Vector3i](class_vector3i.md), end\: [Vector3i](class_vector3i.md)) |

----

## Method Descriptions

|void| **clear_selection**() [🔗](class_gridmapeditorplugin.md)

Deselects any currently selected cells.

----

[GridMap](class_gridmap.md) **get_current_grid_map**() |const| [🔗](class_gridmapeditorplugin.md)

Returns the [GridMap](class_gridmap.md) node currently edited by the grid map editor.

----

[Array](class_array.md) **get_selected_cells**() |const| [🔗](class_gridmapeditorplugin.md)

Returns an array of [Vector3i](class_vector3i.md)s with the selected cells' coordinates.

----

[int](class_int.md) **get_selected_palette_item**() |const| [🔗](class_gridmapeditorplugin.md)

Returns the index of the selected [MeshLibrary](class_meshlibrary.md) item in the grid map editor's palette or `-1` if no item is selected.

**Note:** The indices might not be in the same order as they appear in the editor's interface.

----

[AABB](class_aabb.md) **get_selection**() |const| [🔗](class_gridmapeditorplugin.md)

Returns the cell coordinate bounds of the current selection. Use [has_selection()](class_gridmapeditorplugin.md) to check if there is an active selection.

----

[bool](class_bool.md) **has_selection**() |const| [🔗](class_gridmapeditorplugin.md)

Returns `true` if there are selected cells.

----

|void| **set_selected_palette_item**(item\: [int](class_int.md)) |const| [🔗](class_gridmapeditorplugin.md)

Selects the [MeshLibrary](class_meshlibrary.md) item with the given index in the grid map editor's palette. If a negative index is given, no item will be selected. If a value greater than the last index is given, the last item will be selected.

**Note:** The indices might not be in the same order as they appear in the editor's interface.

----

|void| **set_selection**(begin\: [Vector3i](class_vector3i.md), end\: [Vector3i](class_vector3i.md)) [🔗](class_gridmapeditorplugin.md)

Selects the cells inside the given bounds from `begin` to `end`.
