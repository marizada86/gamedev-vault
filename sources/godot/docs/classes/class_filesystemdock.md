---
title: "FileSystemDock"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_filesystemdock.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_filesystemdock.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_filesystemdock.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4b6882284b91476968831ad97456c258dd941499d889dc30f436a6e2593c713a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FileSystemDock

**Inherits:** [EditorDock](class_editordock.md) **<** [MarginContainer](class_margincontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Godot editor's dock for managing files in the project.

## Description

This class is available only in [EditorPlugin](class_editorplugin.md)s and can't be instantiated. You can access it using [EditorInterface.get_file_system_dock()](class_editorinterface.md).

While **FileSystemDock** doesn't expose any methods for file manipulation, it can listen for various file-related signals.

## Methods

| \|void\| | [add_resource_tooltip_plugin](class_filesystemdock.md)(plugin\: [EditorResourceTooltipPlugin](class_editorresourcetooltipplugin.md)) |
| --- | --- |
| \|void\| | [navigate_to_path](class_filesystemdock.md)(path\: [String](class_string.md)) |
| \|void\| | [remove_resource_tooltip_plugin](class_filesystemdock.md)(plugin\: [EditorResourceTooltipPlugin](class_editorresourcetooltipplugin.md)) |

----

## Signals

**display_mode_changed**() [🔗](class_filesystemdock.md)

Emitted when the user switches file display mode or split mode.

----

**file_removed**(file\: [String](class_string.md)) [🔗](class_filesystemdock.md)

Emitted when the given `file` was removed.

----

**files_moved**(old_file\: [String](class_string.md), new_file\: [String](class_string.md)) [🔗](class_filesystemdock.md)

Emitted when a file is moved from `old_file` path to `new_file` path.

----

**folder_color_changed**() [🔗](class_filesystemdock.md)

Emitted when folders change color.

----

**folder_moved**(old_folder\: [String](class_string.md), new_folder\: [String](class_string.md)) [🔗](class_filesystemdock.md)

Emitted when a folder is moved from `old_folder` path to `new_folder` path.

----

**folder_removed**(folder\: [String](class_string.md)) [🔗](class_filesystemdock.md)

Emitted when the given `folder` was removed.

----

**inherit**(file\: [String](class_string.md)) [🔗](class_filesystemdock.md)

Emitted when a new scene is created that inherits the scene at `file` path.

----

**instantiate**(files\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_filesystemdock.md)

Emitted when the given scenes are being instantiated in the editor.

----

**resource_removed**(resource\: [Resource](class_resource.md)) [🔗](class_filesystemdock.md)

Emitted when an external `resource` had its file removed.

----

**selection_changed**() [🔗](class_filesystemdock.md)

Emitted when the selection changes. Use [EditorInterface.get_selected_paths()](class_editorinterface.md) in the connected method to get the selected paths.

----

## Method Descriptions

|void| **add_resource_tooltip_plugin**(plugin\: [EditorResourceTooltipPlugin](class_editorresourcetooltipplugin.md)) [🔗](class_filesystemdock.md)

Registers a new [EditorResourceTooltipPlugin](class_editorresourcetooltipplugin.md).

----

|void| **navigate_to_path**(path\: [String](class_string.md)) [🔗](class_filesystemdock.md)

Sets the given `path` as currently selected, ensuring that the selected file/directory is visible.

----

|void| **remove_resource_tooltip_plugin**(plugin\: [EditorResourceTooltipPlugin](class_editorresourcetooltipplugin.md)) [🔗](class_filesystemdock.md)

Removes an [EditorResourceTooltipPlugin](class_editorresourcetooltipplugin.md). Fails if the plugin wasn't previously added.
