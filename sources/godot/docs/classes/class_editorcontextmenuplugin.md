---
title: "EditorContextMenuPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorcontextmenuplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorcontextmenuplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorcontextmenuplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 17864f0ee529d5e1d556e6f34feb3b22cfdf3e2681ef33324fc57124c1eb6982
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorContextMenuPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Plugin for adding custom context menus in the editor.

## Description

**EditorContextMenuPlugin** allows for the addition of custom options in the editor's context menu. Register them with [EditorPlugin.add_context_menu_plugin()](class_editorplugin.md).

See [ContextMenuSlot](class_editorcontextmenuplugin.md) for the list of available areas where context menu plugins are supported.

## Methods

| \|void\| | [_get_menu_options](class_editorcontextmenuplugin.md)(data\: [Dictionary](class_dictionary.md)\[[StringName](class_stringname.md), [Variant](class_variant.md)\]) \|virtual\| |
| --- | --- |
| \|void\| | [_popup_menu](class_editorcontextmenuplugin.md)(paths\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| |
| \|void\| | [add_context_menu_item](class_editorcontextmenuplugin.md)(name\: [String](class_string.md), callback\: [Callable](class_callable.md), icon\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [add_context_menu_item_from_shortcut](class_editorcontextmenuplugin.md)(name\: [String](class_string.md), shortcut\: [Shortcut](class_shortcut.md), icon\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [add_context_submenu_item](class_editorcontextmenuplugin.md)(name\: [String](class_string.md), menu\: [PopupMenu](class_popupmenu.md), icon\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [add_menu_shortcut](class_editorcontextmenuplugin.md)(shortcut\: [Shortcut](class_shortcut.md), callback\: [Callable](class_callable.md)) |

----

## Enumerations

enum **ContextMenuSlot**: [🔗](class_editorcontextmenuplugin.md)

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_SCENE_TREE** = `0`

Context menu of Scene dock. The data [Dictionary](class_dictionary.md) contains:

`&"selected_nodes": Array[Node]` - The list of currently selected nodes (same as [EditorSelection.get_top_selected_nodes()](class_editorselection.md)).

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_FILESYSTEM** = `1`

Context menu of FileSystem dock. The data [Dictionary](class_dictionary.md) contains:

`&"selected_files": PackedStringArray` - The list of selected files.

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_SCRIPT_EDITOR** = `2`

Context menu of Script editor's script tabs and Shader editor's shader tabs. The data [Dictionary](class_dictionary.md) contains:

`&"selected_resource": Resource` - The currently selected resource. Can be a [Script](class_script.md), a [Shader](class_shader.md), a text file, or `null` in case of help pages.

`&"path": String` - The path of the selected file. If a help page is selected, the path will be the name of the opened class, prefixed with `help:`.

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_FILESYSTEM_CREATE** = `3`

The "Create..." submenu of FileSystem dock's context menu, or the "New" section of the main context menu when empty space is clicked. The data [Dictionary](class_dictionary.md) contains:

`&"base_directory": String` - Path to the base directory where a file should be created.

`&"needs_prefix": bool` - Whether the option needs a "New" prefix (for consistency with native options).

```
func _get_menu_options(data):
    if data["needs_prefix"]:
        add_context_menu_item("New Image File...", create_image)
    else:
        add_context_menu_item("Image File...", create_image)
```

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_SCRIPT_EDITOR_CODE** = `4`

Context menu of Script editor's code editor. The data [Dictionary](class_dictionary.md) contains:

`&"code_edit": CodeEdit` - The code editor instance.

`&"file_path": String` - Path to the currently edited file.

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_SCENE_TABS** = `5`

Context menu of scene tabs. The data [Dictionary](class_dictionary.md) contains:

`&"selected_scene": String` - Scene path of the selected/clicked scene tab. Empty if empty space was clicked.

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_2D_EDITOR** = `6`

Context menu of the 2D editor's viewport. The data [Dictionary](class_dictionary.md) contains:

`&"hovered_nodes": Array[CanvasItem]` - The [CanvasItem](class_canvasitem.md) nodes under the cursor.

`&"mouse_position": Vector2` - The local mouse position in the 2D scene.

[ContextMenuSlot](class_editorcontextmenuplugin.md) **CONTEXT_SLOT_INSPECTOR_PROPERTY** = `7`

Context menu of an editor property in the inspector. The data [Dictionary](class_dictionary.md) contains:

`&"property": EditorProperty` - The clicked [EditorProperty](class_editorproperty.md) object.

`&"object": Object` - The object edited by the inspector.

`&"property_name": StringName` - The name of the object's property that was clicked.

----

## Method Descriptions

|void| **_get_menu_options**(data\: [Dictionary](class_dictionary.md)\[[StringName](class_stringname.md), [Variant](class_variant.md)\]) |virtual| [🔗](class_editorcontextmenuplugin.md)

Called when creating a context menu, custom options can be added by using the [add_context_menu_item()](class_editorcontextmenuplugin.md) or [add_context_menu_item_from_shortcut()](class_editorcontextmenuplugin.md) functions. `data` contains the context data, which differs depending on the context menu slot. See the descriptions of [ContextMenuSlot](class_editorcontextmenuplugin.md) for more information.

----

|void| **_popup_menu**(paths\: [PackedStringArray](class_packedstringarray.md)) |virtual| [🔗](class_editorcontextmenuplugin.md)

**Deprecated:** Use [_get_menu_options()](class_editorcontextmenuplugin.md) instead.

**Note:** Implementing this method makes the shortcut callbacks receive legacy data (for compatibility reasons).

----

|void| **add_context_menu_item**(name\: [String](class_string.md), callback\: [Callable](class_callable.md), icon\: [Texture2D](class_texture2d.md) = null) [🔗](class_editorcontextmenuplugin.md)

Add custom option to the context menu of the plugin's specified slot. `callback` should be a method that takes a single argument of type [Dictionary](class_dictionary.md). It will be called when the option is activated and the data received in the callback is the same as in [_get_menu_options()](class_editorcontextmenuplugin.md).

```
func _get_menu_options(data):
    add_context_menu_item("File Custom options", handle, ICON)
```

If you want to assign shortcut to the menu item, use [add_context_menu_item_from_shortcut()](class_editorcontextmenuplugin.md) instead.

----

|void| **add_context_menu_item_from_shortcut**(name\: [String](class_string.md), shortcut\: [Shortcut](class_shortcut.md), icon\: [Texture2D](class_texture2d.md) = null) [🔗](class_editorcontextmenuplugin.md)

Add custom option to the context menu of the plugin's specified slot. The option will have the `shortcut` assigned and reuse its callback. The shortcut has to be registered beforehand with [add_menu_shortcut()](class_editorcontextmenuplugin.md).

```
func _init():
    add_menu_shortcut(SHORTCUT, handle)

func _get_menu_options(paths):
    add_context_menu_item_from_shortcut("File Custom options", SHORTCUT, ICON)
```

----

|void| **add_context_submenu_item**(name\: [String](class_string.md), menu\: [PopupMenu](class_popupmenu.md), icon\: [Texture2D](class_texture2d.md) = null) [🔗](class_editorcontextmenuplugin.md)

Add a submenu to the context menu of the plugin's specified slot. The submenu is not automatically handled, you need to connect to its signals yourself. Also the submenu is freed on every popup, so provide a new [PopupMenu](class_popupmenu.md) every time.

```
func _get_menu_options(data):
    var popup_menu = PopupMenu.new()
    popup_menu.add_item("Blue")
    popup_menu.add_item("White")
    popup_menu.id_pressed.connect(_on_color_submenu_option)

    add_context_submenu_item("Set Node Color", popup_menu)
```

----

|void| **add_menu_shortcut**(shortcut\: [Shortcut](class_shortcut.md), callback\: [Callable](class_callable.md)) [🔗](class_editorcontextmenuplugin.md)

Registers a shortcut associated with the plugin's context menu. This method should be called once (e.g. in the plugin's [Object._init()](class_object.md)). `callback` will be called when user presses the specified `shortcut` while the menu's context is in effect (e.g. FileSystem dock is focused). Callback should take single data [Dictionary](class_dictionary.md), same as in [add_context_menu_item()](class_editorcontextmenuplugin.md).

```
func _init():
    add_menu_shortcut(SHORTCUT, handle)
```
