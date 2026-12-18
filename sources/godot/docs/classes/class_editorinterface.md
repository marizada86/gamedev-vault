---
title: "EditorInterface"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorinterface.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorinterface.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorinterface.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0da33d7f75f8d4cf2606d905488198de9966be0635db14c4739a7bee4e64623e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorInterface

**Inherits:** [Object](class_object.md)

Godot editor's interface.

## Description

**EditorInterface** gives you control over Godot editor's window. It allows customizing the window, saving and (re-)loading scenes, rendering mesh previews, inspecting and editing resources and objects, and provides access to [EditorSettings](class_editorsettings.md), [EditorFileSystem](class_editorfilesystem.md), [EditorResourcePreview](class_editorresourcepreview.md), [ScriptEditor](class_scripteditor.md), the editor viewport, and information about scenes.

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton directly by its name.

```gdscript
var editor_settings = EditorInterface.get_editor_settings()
```

```csharp
// In C# you can access it via the static Singleton property.
EditorSettings settings = EditorInterface.Singleton.GetEditorSettings();
```

## Properties

| [bool](class_bool.md) | [distraction_free_mode](class_editorinterface.md) |
| --- | --- |
| [bool](class_bool.md) | [movie_maker_enabled](class_editorinterface.md) |

## Methods

| \|void\| | [add_root_node](class_editorinterface.md)(node\: [Node](class_node.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [close_scene](class_editorinterface.md)() |
| \|void\| | [edit_node](class_editorinterface.md)(node\: [Node](class_node.md)) |
| \|void\| | [edit_resource](class_editorinterface.md)(resource\: [Resource](class_resource.md)) |
| \|void\| | [edit_script](class_editorinterface.md)(script\: [Script](class_script.md), line\: [int](class_int.md) = -1, column\: [int](class_int.md) = 0, grab_focus\: [bool](class_bool.md) = true) |
| [Control](class_control.md) | [get_base_control](class_editorinterface.md)() \|const\| |
| [EditorCommandPalette](class_editorcommandpalette.md) | [get_command_palette](class_editorinterface.md)() \|const\| |
| [String](class_string.md) | [get_current_directory](class_editorinterface.md)() \|const\| |
| [String](class_string.md) | [get_current_feature_profile](class_editorinterface.md)() \|const\| |
| [String](class_string.md) | [get_current_path](class_editorinterface.md)() \|const\| |
| [EditorDock](class_editordock.md) | [get_dock_by_name](class_editorinterface.md)(name\: [String](class_string.md)) |
| [Node](class_node.md) | [get_edited_scene_root](class_editorinterface.md)() \|const\| |
| [String](class_string.md) | [get_editor_language](class_editorinterface.md)() \|const\| |
| [VBoxContainer](class_vboxcontainer.md) | [get_editor_main_screen](class_editorinterface.md)() \|const\| |
| [EditorPaths](class_editorpaths.md) | [get_editor_paths](class_editorinterface.md)() \|const\| |
| [float](class_float.md) | [get_editor_scale](class_editorinterface.md)() \|const\| |
| [EditorSettings](class_editorsettings.md) | [get_editor_settings](class_editorinterface.md)() \|const\| |
| [Theme](class_theme.md) | [get_editor_theme](class_editorinterface.md)() \|const\| |
| [EditorToaster](class_editortoaster.md) | [get_editor_toaster](class_editorinterface.md)() \|const\| |
| [EditorUndoRedoManager](class_editorundoredomanager.md) | [get_editor_undo_redo](class_editorinterface.md)() \|const\| |
| [SubViewport](class_subviewport.md) | [get_editor_viewport_2d](class_editorinterface.md)() \|const\| |
| [SubViewport](class_subviewport.md) | [get_editor_viewport_3d](class_editorinterface.md)(idx\: [int](class_int.md) = 0) \|const\| |
| [FileSystemDock](class_filesystemdock.md) | [get_file_system_dock](class_editorinterface.md)() \|const\| |
| [EditorInspector](class_editorinspector.md) | [get_inspector](class_editorinterface.md)() \|const\| |
| [float](class_float.md) | [get_node_3d_rotate_snap](class_editorinterface.md)() \|const\| |
| [float](class_float.md) | [get_node_3d_scale_snap](class_editorinterface.md)() \|const\| |
| [float](class_float.md) | [get_node_3d_translate_snap](class_editorinterface.md)() \|const\| |
| [Array](class_array.md)\[[Node](class_node.md)\] | [get_open_scene_roots](class_editorinterface.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_open_scenes](class_editorinterface.md)() \|const\| |
| [String](class_string.md) | [get_playing_scene](class_editorinterface.md)() \|const\| |
| [EditorFileSystem](class_editorfilesystem.md) | [get_resource_filesystem](class_editorinterface.md)() \|const\| |
| [EditorResourcePreview](class_editorresourcepreview.md) | [get_resource_previewer](class_editorinterface.md)() \|const\| |
| [ScenePaint2DEditor](class_scenepaint2deditor.md) | [get_scene_paint_2d](class_editorinterface.md)() \|const\| |
| [ScriptEditor](class_scripteditor.md) | [get_script_editor](class_editorinterface.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_selected_paths](class_editorinterface.md)() \|const\| |
| [EditorSelection](class_editorselection.md) | [get_selection](class_editorinterface.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_unsaved_scenes](class_editorinterface.md)() \|const\| |
| \|void\| | [inspect_object](class_editorinterface.md)(object\: [Object](class_object.md), for_property\: [String](class_string.md) = "", inspector_only\: [bool](class_bool.md) = false) |
| [bool](class_bool.md) | [is_exiting](class_editorinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_multi_window_enabled](class_editorinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_node_3d_snap_enabled](class_editorinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_object_edited](class_editorinterface.md)(object\: [Object](class_object.md)) \|const\| |
| [bool](class_bool.md) | [is_playing_scene](class_editorinterface.md)() \|const\| |
| [bool](class_bool.md) | [is_plugin_enabled](class_editorinterface.md)(plugin\: [String](class_string.md)) \|const\| |
| [Array](class_array.md)\[[Texture2D](class_texture2d.md)\] | [make_mesh_previews](class_editorinterface.md)(meshes\: [Array](class_array.md)\[[Mesh](class_mesh.md)\], preview_size\: [int](class_int.md)) |
| \|void\| | [mark_scene_as_unsaved](class_editorinterface.md)() |
| \|void\| | [open_scene_from_path](class_editorinterface.md)(scene_filepath\: [String](class_string.md), set_inherited\: [bool](class_bool.md) = false) |
| \|void\| | [play_current_scene](class_editorinterface.md)() |
| \|void\| | [play_custom_scene](class_editorinterface.md)(scene_filepath\: [String](class_string.md)) |
| \|void\| | [play_main_scene](class_editorinterface.md)() |
| \|void\| | [popup_create_dialog](class_editorinterface.md)(callback\: [Callable](class_callable.md), base_type\: [StringName](class_stringname.md) = "", current_type\: [String](class_string.md) = "", dialog_title\: [String](class_string.md) = "", type_blocklist\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) |
| \|void\| | [popup_dialog](class_editorinterface.md)(dialog\: [Window](class_window.md), rect\: [Rect2i](class_rect2i.md) = Rect2i(0, 0, 0, 0)) |
| \|void\| | [popup_dialog_centered](class_editorinterface.md)(dialog\: [Window](class_window.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0)) |
| \|void\| | [popup_dialog_centered_clamped](class_editorinterface.md)(dialog\: [Window](class_window.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0), fallback_ratio\: [float](class_float.md) = 0.75) |
| \|void\| | [popup_dialog_centered_ratio](class_editorinterface.md)(dialog\: [Window](class_window.md), ratio\: [float](class_float.md) = 0.8) |
| \|void\| | [popup_method_selector](class_editorinterface.md)(object\: [Object](class_object.md), callback\: [Callable](class_callable.md), current_value\: [String](class_string.md) = "") |
| \|void\| | [popup_node_selector](class_editorinterface.md)(callback\: [Callable](class_callable.md), valid_types\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = [], current_value\: [Node](class_node.md) = null) |
| \|void\| | [popup_property_selector](class_editorinterface.md)(object\: [Object](class_object.md), callback\: [Callable](class_callable.md), type_filter\: [PackedInt32Array](class_packedint32array.md) = PackedInt32Array(), current_value\: [String](class_string.md) = "") |
| \|void\| | [popup_quick_open](class_editorinterface.md)(callback\: [Callable](class_callable.md), base_types\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) |
| \|void\| | [reload_scene_from_path](class_editorinterface.md)(scene_filepath\: [String](class_string.md)) |
| \|void\| | [restart_editor](class_editorinterface.md)(save\: [bool](class_bool.md) = true) |
| \|void\| | [save_all_scenes](class_editorinterface.md)() |
| [Error](class_@globalscope.md) | [save_scene](class_editorinterface.md)() |
| \|void\| | [save_scene_as](class_editorinterface.md)(path\: [String](class_string.md), with_preview\: [bool](class_bool.md) = true) |
| \|void\| | [select_file](class_editorinterface.md)(file\: [String](class_string.md)) |
| \|void\| | [set_current_feature_profile](class_editorinterface.md)(profile_name\: [String](class_string.md)) |
| \|void\| | [set_main_screen_editor](class_editorinterface.md)(name\: [String](class_string.md)) |
| \|void\| | [set_object_edited](class_editorinterface.md)(object\: [Object](class_object.md), edited\: [bool](class_bool.md)) |
| \|void\| | [set_plugin_enabled](class_editorinterface.md)(plugin\: [String](class_string.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [stop_playing_scene](class_editorinterface.md)() |

----

## Property Descriptions

[bool](class_bool.md) **distraction_free_mode** [🔗](class_editorinterface.md)

- |void| **set_distraction_free_mode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_distraction_free_mode_enabled**()

If `true`, enables distraction-free mode which hides side docks to increase the space available for the main view.

----

[bool](class_bool.md) **movie_maker_enabled** [🔗](class_editorinterface.md)

- |void| **set_movie_maker_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_movie_maker_enabled**()

If `true`, the Movie Maker mode is enabled in the editor. See [MovieWriter](class_moviewriter.md) for more information.

----

## Method Descriptions

|void| **add_root_node**(node\: [Node](class_node.md)) [🔗](class_editorinterface.md)

Makes `node` root of the currently opened scene. Only works if the scene is empty. If the `node` is a scene instance, an inheriting scene will be created.

----

[Error](class_@globalscope.md) **close_scene**() [🔗](class_editorinterface.md)

Closes the currently active scene, discarding any pending changes in the process. Returns [@GlobalScope.OK](class_@globalscope.md) on success or [@GlobalScope.ERR_DOES_NOT_EXIST](class_@globalscope.md) if there is no scene to close.

----

|void| **edit_node**(node\: [Node](class_node.md)) [🔗](class_editorinterface.md)

Edits the given [Node](class_node.md). The node will be also selected if it's inside the scene tree.

----

|void| **edit_resource**(resource\: [Resource](class_resource.md)) [🔗](class_editorinterface.md)

Edits the given [Resource](class_resource.md). If the resource is a [Script](class_script.md) you can also edit it with [edit_script()](class_editorinterface.md) to specify the line and column position.

----

|void| **edit_script**(script\: [Script](class_script.md), line\: [int](class_int.md) = -1, column\: [int](class_int.md) = 0, grab_focus\: [bool](class_bool.md) = true) [🔗](class_editorinterface.md)

Edits the given [Script](class_script.md). The line and column on which to open the script can also be specified. The script will be open with the user-configured editor for the script's language which may be an external editor.

----

[Control](class_control.md) **get_base_control**() |const| [🔗](class_editorinterface.md)

Returns the main container of Godot editor's window. For example, you can use it to retrieve the size of the container and place your controls accordingly.

**Warning:** Removing and freeing this node will render the editor useless and may cause a crash.

----

[EditorCommandPalette](class_editorcommandpalette.md) **get_command_palette**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorCommandPalette](class_editorcommandpalette.md) instance.

**Warning:** Removing and freeing this node will render a part of the editor useless and may cause a crash.

----

[String](class_string.md) **get_current_directory**() |const| [🔗](class_editorinterface.md)

Returns the current directory being viewed in the [FileSystemDock](class_filesystemdock.md). If a file is selected, its base directory will be returned using [String.get_base_dir()](class_string.md) instead.

----

[String](class_string.md) **get_current_feature_profile**() |const| [🔗](class_editorinterface.md)

Returns the name of the currently activated feature profile. If the default profile is currently active, an empty string is returned instead.

In order to get a reference to the [EditorFeatureProfile](class_editorfeatureprofile.md), you must load the feature profile using [EditorFeatureProfile.load_from_file()](class_editorfeatureprofile.md).

**Note:** Feature profiles created via the user interface are loaded from the `feature_profiles` directory, as a file with the `.profile` extension. The editor configuration folder can be found by using [EditorPaths.get_config_dir()](class_editorpaths.md).

----

[String](class_string.md) **get_current_path**() |const| [🔗](class_editorinterface.md)

Returns the current path being viewed in the [FileSystemDock](class_filesystemdock.md).

----

[EditorDock](class_editordock.md) **get_dock_by_name**(name\: [String](class_string.md)) [🔗](class_editorinterface.md)

Returns an [EditorDock](class_editordock.md) with the specified `name`. `name` must match the original (untranslated) title of the tab in question exactly (e.g., `2D`, `Scene`, `Audio`). Returns `null` if the dock was not found.

----

[Node](class_node.md) **get_edited_scene_root**() |const| [🔗](class_editorinterface.md)

Returns the edited (current) scene's root [Node](class_node.md).

----

[String](class_string.md) **get_editor_language**() |const| [🔗](class_editorinterface.md)

Returns the language currently used for the editor interface.

----

[VBoxContainer](class_vboxcontainer.md) **get_editor_main_screen**() |const| [🔗](class_editorinterface.md)

**Deprecated:** This method no longer returns the main screen. Only used for legacy main screen plugins.

Returns the editor control responsible for legacy main screen plugins and tools.

----

[EditorPaths](class_editorpaths.md) **get_editor_paths**() |const| [🔗](class_editorinterface.md)

Returns the [EditorPaths](class_editorpaths.md) singleton.

----

[float](class_float.md) **get_editor_scale**() |const| [🔗](class_editorinterface.md)

Returns the actual scale of the editor UI (`1.0` being 100% scale). This can be used to adjust position and dimensions of the UI added by plugins.

**Note:** This value is set via the [EditorSettings.interface/editor/appearance/display_scale](class_editorsettings.md) and [EditorSettings.interface/editor/appearance/custom_display_scale](class_editorsettings.md) settings. The editor must be restarted for changes to be properly applied.

----

[EditorSettings](class_editorsettings.md) **get_editor_settings**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorSettings](class_editorsettings.md) instance.

----

[Theme](class_theme.md) **get_editor_theme**() |const| [🔗](class_editorinterface.md)

Returns the editor's [Theme](class_theme.md).

**Note:** When creating custom editor UI, prefer accessing theme items directly from your GUI nodes using the `get_theme_*` methods.

----

[EditorToaster](class_editortoaster.md) **get_editor_toaster**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorToaster](class_editortoaster.md).

----

[EditorUndoRedoManager](class_editorundoredomanager.md) **get_editor_undo_redo**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorUndoRedoManager](class_editorundoredomanager.md).

----

[SubViewport](class_subviewport.md) **get_editor_viewport_2d**() |const| [🔗](class_editorinterface.md)

Returns the 2D editor [SubViewport](class_subviewport.md). It does not have a camera. Instead, the view transforms are done directly and can be accessed with [Viewport.global_canvas_transform](class_viewport.md).

----

[SubViewport](class_subviewport.md) **get_editor_viewport_3d**(idx\: [int](class_int.md) = 0) |const| [🔗](class_editorinterface.md)

Returns the specified 3D editor [SubViewport](class_subviewport.md), from `0` to `3`. The viewport can be used to access the active editor cameras with [Viewport.get_camera_3d()](class_viewport.md).

----

[FileSystemDock](class_filesystemdock.md) **get_file_system_dock**() |const| [🔗](class_editorinterface.md)

Returns the editor's [FileSystemDock](class_filesystemdock.md) instance.

**Warning:** Removing and freeing this node will render a part of the editor useless and may cause a crash.

----

[EditorInspector](class_editorinspector.md) **get_inspector**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorInspector](class_editorinspector.md) instance.

**Warning:** Removing and freeing this node will render a part of the editor useless and may cause a crash.

----

[float](class_float.md) **get_node_3d_rotate_snap**() |const| [🔗](class_editorinterface.md)

Returns the amount of degrees the 3D editor's rotational snapping is set to.

----

[float](class_float.md) **get_node_3d_scale_snap**() |const| [🔗](class_editorinterface.md)

Returns the amount of units the 3D editor's scale snapping is set to.

----

[float](class_float.md) **get_node_3d_translate_snap**() |const| [🔗](class_editorinterface.md)

Returns the amount of units the 3D editor's translation snapping is set to.

----

[Array](class_array.md)\[[Node](class_node.md)\] **get_open_scene_roots**() |const| [🔗](class_editorinterface.md)

Returns an array with references to the root nodes of the currently opened scenes.

----

[PackedStringArray](class_packedstringarray.md) **get_open_scenes**() |const| [🔗](class_editorinterface.md)

Returns an array with the file paths of the currently opened scenes.

----

[String](class_string.md) **get_playing_scene**() |const| [🔗](class_editorinterface.md)

Returns the name of the scene that is being played. If no scene is currently being played, returns an empty string.

----

[EditorFileSystem](class_editorfilesystem.md) **get_resource_filesystem**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorFileSystem](class_editorfilesystem.md) instance.

----

[EditorResourcePreview](class_editorresourcepreview.md) **get_resource_previewer**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorResourcePreview](class_editorresourcepreview.md) instance.

----

[ScenePaint2DEditor](class_scenepaint2deditor.md) **get_scene_paint_2d**() |const| [🔗](class_editorinterface.md)

Returns the editor's [ScenePaint2DEditor](class_scenepaint2deditor.md) instance.

**Warning:** Removing and freeing this node will render a part of the editor useless and may cause a crash.

----

[ScriptEditor](class_scripteditor.md) **get_script_editor**() |const| [🔗](class_editorinterface.md)

Returns the editor's [ScriptEditor](class_scripteditor.md) instance.

**Warning:** Removing and freeing this node will render a part of the editor useless and may cause a crash.

----

[PackedStringArray](class_packedstringarray.md) **get_selected_paths**() |const| [🔗](class_editorinterface.md)

Returns an array containing the paths of the currently selected files (and directories) in the [FileSystemDock](class_filesystemdock.md).

----

[EditorSelection](class_editorselection.md) **get_selection**() |const| [🔗](class_editorinterface.md)

Returns the editor's [EditorSelection](class_editorselection.md) instance.

----

[PackedStringArray](class_packedstringarray.md) **get_unsaved_scenes**() |const| [🔗](class_editorinterface.md)

Returns an array of file paths of currently unsaved scenes.

----

|void| **inspect_object**(object\: [Object](class_object.md), for_property\: [String](class_string.md) = "", inspector_only\: [bool](class_bool.md) = false) [🔗](class_editorinterface.md)

Shows the given property on the given `object` in the editor's Inspector dock. If `inspector_only` is `true`, plugins will not attempt to edit `object`.

----

[bool](class_bool.md) **is_exiting**() |const| [🔗](class_editorinterface.md)

Returns `true` if the editor is currently exiting.

----

[bool](class_bool.md) **is_multi_window_enabled**() |const| [🔗](class_editorinterface.md)

Returns `true` if multiple window support is enabled in the editor. Multiple window support is enabled if *all* of these statements are true:

- [EditorSettings.interface/multi_window/enable](class_editorsettings.md) is `true`.

- [EditorSettings.interface/editor/display/single_window_mode](class_editorsettings.md) is `false`.

- [Viewport.gui_embed_subwindows](class_viewport.md) is `false`. This is forced to `true` on platforms that don't support multiple windows such as Web, or when the `--single-window` [command line argument](../tutorials/editor/command_line_tutorial.md) is used.

----

[bool](class_bool.md) **is_node_3d_snap_enabled**() |const| [🔗](class_editorinterface.md)

Returns `true` if the 3D editor currently has snapping mode enabled, and `false` otherwise.

----

[bool](class_bool.md) **is_object_edited**(object\: [Object](class_object.md)) |const| [🔗](class_editorinterface.md)

Returns `true` if the object has been marked as edited through [set_object_edited()](class_editorinterface.md).

----

[bool](class_bool.md) **is_playing_scene**() |const| [🔗](class_editorinterface.md)

Returns `true` if a scene is currently being played, `false` otherwise. Paused scenes are considered as being played.

----

[bool](class_bool.md) **is_plugin_enabled**(plugin\: [String](class_string.md)) |const| [🔗](class_editorinterface.md)

Returns `true` if the specified `plugin` is enabled. The plugin name is the same as its directory name.

----

[Array](class_array.md)\[[Texture2D](class_texture2d.md)\] **make_mesh_previews**(meshes\: [Array](class_array.md)\[[Mesh](class_mesh.md)\], preview_size\: [int](class_int.md)) [🔗](class_editorinterface.md)

Returns mesh previews rendered at the given size as an [Array](class_array.md) of [Texture2D](class_texture2d.md)s.

----

|void| **mark_scene_as_unsaved**() [🔗](class_editorinterface.md)

Marks the current scene tab as unsaved.

----

|void| **open_scene_from_path**(scene_filepath\: [String](class_string.md), set_inherited\: [bool](class_bool.md) = false) [🔗](class_editorinterface.md)

Opens the scene at the given path. If `set_inherited` is `true`, creates a new inherited scene.

----

|void| **play_current_scene**() [🔗](class_editorinterface.md)

Plays the currently active scene.

----

|void| **play_custom_scene**(scene_filepath\: [String](class_string.md)) [🔗](class_editorinterface.md)

Plays the scene specified by its filepath.

----

|void| **play_main_scene**() [🔗](class_editorinterface.md)

Plays the main scene.

----

|void| **popup_create_dialog**(callback\: [Callable](class_callable.md), base_type\: [StringName](class_stringname.md) = "", current_type\: [String](class_string.md) = "", dialog_title\: [String](class_string.md) = "", type_blocklist\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) [🔗](class_editorinterface.md)

**Experimental:** This method may be changed or removed in future versions.

Pops up an editor dialog for creating an object.

The `callback` must take a single argument of type [String](class_string.md), which will contain the type name of the selected object (or the script path of the type, if the type is created from a script), or be an empty string if no item is selected.

The `base_type` specifies the base type of objects to display. For example, if you set this to "Resource", all types derived from [Resource](class_resource.md) will display in the create dialog.

The `current_type` will be passed in the search box of the create dialog, and the specified type can be immediately selected when the dialog pops up. If the `current_type` is not derived from `base_type`, there will be no result of the type in the dialog.

The `dialog_title` allows you to define a custom title for the dialog. This is useful if you want to accurately hint the usage of the dialog. If the `dialog_title` is an empty string, the dialog will use "Create New 'Base Type'" as the default title.

The `type_blocklist` contains a list of type names, and the types in the blocklist will be hidden from the create dialog.

**Note:** Trying to list the base type in the `type_blocklist` will hide all types derived from the base type from the create dialog.

----

|void| **popup_dialog**(dialog\: [Window](class_window.md), rect\: [Rect2i](class_rect2i.md) = Rect2i(0, 0, 0, 0)) [🔗](class_editorinterface.md)

Pops up the `dialog` in the editor UI with [Window.popup_exclusive()](class_window.md). The dialog must have no current parent, otherwise the method fails.

See also [Window.set_unparent_when_invisible()](class_window.md).

----

|void| **popup_dialog_centered**(dialog\: [Window](class_window.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0)) [🔗](class_editorinterface.md)

Pops up the `dialog` in the editor UI with [Window.popup_exclusive_centered()](class_window.md). The dialog must have no current parent, otherwise the method fails.

See also [Window.set_unparent_when_invisible()](class_window.md).

----

|void| **popup_dialog_centered_clamped**(dialog\: [Window](class_window.md), minsize\: [Vector2i](class_vector2i.md) = Vector2i(0, 0), fallback_ratio\: [float](class_float.md) = 0.75) [🔗](class_editorinterface.md)

Pops up the `dialog` in the editor UI with [Window.popup_exclusive_centered_clamped()](class_window.md). The dialog must have no current parent, otherwise the method fails.

See also [Window.set_unparent_when_invisible()](class_window.md).

----

|void| **popup_dialog_centered_ratio**(dialog\: [Window](class_window.md), ratio\: [float](class_float.md) = 0.8) [🔗](class_editorinterface.md)

Pops up the `dialog` in the editor UI with [Window.popup_exclusive_centered_ratio()](class_window.md). The dialog must have no current parent, otherwise the method fails.

See also [Window.set_unparent_when_invisible()](class_window.md).

----

|void| **popup_method_selector**(object\: [Object](class_object.md), callback\: [Callable](class_callable.md), current_value\: [String](class_string.md) = "") [🔗](class_editorinterface.md)

Pops up an editor dialog for selecting a method from `object`. The `callback` must take a single argument of type [String](class_string.md) which will contain the name of the selected method or be empty if the dialog is canceled. If `current_value` is provided, the method will be selected automatically in the method list, if it exists.

----

|void| **popup_node_selector**(callback\: [Callable](class_callable.md), valid_types\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = [], current_value\: [Node](class_node.md) = null) [🔗](class_editorinterface.md)

Pops up an editor dialog for selecting a [Node](class_node.md) from the edited scene. The `callback` must take a single argument of type [NodePath](class_nodepath.md). It is called on the selected [NodePath](class_nodepath.md) or the empty path `^""` if the dialog is canceled. If `valid_types` is provided, the dialog will only show Nodes that match one of the listed Node types. If `current_value` is provided, the Node will be automatically selected in the tree, if it exists.

**Example:** Display the node selection dialog as soon as this node is added to the tree for the first time:

```
func _ready():
    if Engine.is_editor_hint():
        EditorInterface.popup_node_selector(_on_node_selected, ["Button"])

func _on_node_selected(node_path):
    if node_path.is_empty():
        print("node selection canceled")
    else:
        print("selected ", node_path)
```

----

|void| **popup_property_selector**(object\: [Object](class_object.md), callback\: [Callable](class_callable.md), type_filter\: [PackedInt32Array](class_packedint32array.md) = PackedInt32Array(), current_value\: [String](class_string.md) = "") [🔗](class_editorinterface.md)

Pops up an editor dialog for selecting properties from `object`. The `callback` must take a single argument of type [NodePath](class_nodepath.md). It is called on the selected property path (see [NodePath.get_as_property_path()](class_nodepath.md)) or the empty path `^""` if the dialog is canceled. If `type_filter` is provided, the dialog will only show properties that match one of the listed [Variant.Type](class_@globalscope.md) values. If `current_value` is provided, the property will be selected automatically in the property list, if it exists.

```
func _ready():
    if Engine.is_editor_hint():
        EditorInterface.popup_property_selector(this, _on_property_selected, [TYPE_INT])

func _on_property_selected(property_path):
    if property_path.is_empty():
        print("property selection canceled")
    else:
        print("selected ", property_path)
```

----

|void| **popup_quick_open**(callback\: [Callable](class_callable.md), base_types\: [Array](class_array.md)\[[StringName](class_stringname.md)\] = []) [🔗](class_editorinterface.md)

Pops up an editor dialog for quick selecting a resource file. The `callback` must take a single argument of type [String](class_string.md) which will contain the path of the selected resource or be empty if the dialog is canceled. If `base_types` is provided, the dialog will only show resources that match these types. Only types deriving from [Resource](class_resource.md) are supported.

----

|void| **reload_scene_from_path**(scene_filepath\: [String](class_string.md)) [🔗](class_editorinterface.md)

Reloads the scene at the given path. Fails if the scene is not open.

----

|void| **restart_editor**(save\: [bool](class_bool.md) = true) [🔗](class_editorinterface.md)

Restarts the editor. This closes the editor and then opens the same project. If `save` is `true`, the project will be saved before restarting.

----

|void| **save_all_scenes**() [🔗](class_editorinterface.md)

Saves all opened scenes in the editor.

----

[Error](class_@globalscope.md) **save_scene**() [🔗](class_editorinterface.md)

Saves the currently active scene. Returns either [@GlobalScope.OK](class_@globalscope.md) or [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md).

----

|void| **save_scene_as**(path\: [String](class_string.md), with_preview\: [bool](class_bool.md) = true) [🔗](class_editorinterface.md)

Saves the currently active scene as a file at `path`.

----

|void| **select_file**(file\: [String](class_string.md)) [🔗](class_editorinterface.md)

Selects the file, with the path provided by `file`, in the FileSystem dock.

----

|void| **set_current_feature_profile**(profile_name\: [String](class_string.md)) [🔗](class_editorinterface.md)

Selects and activates the specified feature profile with the given `profile_name`. Set `profile_name` to an empty string to reset to the default feature profile.

A feature profile can be created programmatically using the [EditorFeatureProfile](class_editorfeatureprofile.md) class.

**Note:** The feature profile that gets activated must be located in the `feature_profiles` directory, as a file with the `.profile` extension. If a profile could not be found, an error occurs. The editor configuration folder can be found by using [EditorPaths.get_config_dir()](class_editorpaths.md).

----

|void| **set_main_screen_editor**(name\: [String](class_string.md)) [🔗](class_editorinterface.md)

**Deprecated:** Use [get_dock_by_name()](class_editorinterface.md) with [EditorDock.make_visible()](class_editordock.md) instead.

Sets the editor's current main screen to the one specified in `name`. `name` must match the title of the tab in question exactly (e.g. `2D`, `3D`, `Script`, `Game`, or `Asset Store` for default tabs).

----

|void| **set_object_edited**(object\: [Object](class_object.md), edited\: [bool](class_bool.md)) [🔗](class_editorinterface.md)

If `edited` is `true`, the object is marked as edited.

**Note:** This is primarily used by the editor for [Resource](class_resource.md) based objects to track their modified state. For example, any changes to an open scene, a resource in the inspector, or an edited script will cause this method to be called with `true`. Saving the scene, script, or resource resets the edited state by calling this method with `false`.

**Note:** Each call to this method increments the object's edited version. This is used to track changes in the editor and to trigger when thumbnails should be regenerated for resources.

----

|void| **set_plugin_enabled**(plugin\: [String](class_string.md), enabled\: [bool](class_bool.md)) [🔗](class_editorinterface.md)

Sets the enabled status of a plugin. The plugin name is the same as its directory name.

----

|void| **stop_playing_scene**() [🔗](class_editorinterface.md)

Stops the scene that is currently playing.
