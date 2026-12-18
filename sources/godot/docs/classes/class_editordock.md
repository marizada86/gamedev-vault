---
title: "EditorDock"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editordock.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editordock.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editordock.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d98e529483d7ab0aae8875f756e9db23ed72ad2378686cc3f7e827ceef598318
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorDock

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [MarginContainer](class_margincontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [FileSystemDock](class_filesystemdock.md), [ScriptEditor](class_scripteditor.md)

Dockable container for the editor.

## Description

EditorDock is a [Container](class_container.md) node that can be docked in one of the editor's dock slots. Docks are added by plugins to provide space for controls related to an [EditorPlugin](class_editorplugin.md). The editor comes with a few built-in docks, such as the Scene dock, FileSystem dock, etc.

You can add a dock by using [EditorPlugin.add_dock()](class_editorplugin.md). The dock can be customized by changing its properties.

```
@tool
extends EditorPlugin

# Dock reference.
var dock

# Plugin initialization.
func _enter_tree():
    dock = EditorDock.new()
    dock.title = "My Dock"
    dock.dock_icon = preload("./dock_icon.png")
    dock.default_slot = EditorDock.DOCK_SLOT_RIGHT_UL
    var dock_content = preload("./dock_content.tscn").instantiate()
    dock.add_child(dock_content)
    add_dock(dock)

# Plugin clean-up.
func _exit_tree():
    remove_dock(dock)
    dock.queue_free()
    dock = null
```

## Tutorials

- [Making plugins](../tutorials/plugins/editor/making_plugins.md)

## Properties

| [bool](class_bool.md) | accessibility_region | `true` (overrides [Container](class_container.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | [allow_switch_screen](class_editordock.md) | `false` |
| \|bitfield\|\[[DockLayout](class_editordock.md)\] | [available_layouts](class_editordock.md) | `5` |
| [bool](class_bool.md) | [closable](class_editordock.md) | `false` |
| [DockSlot](class_editordock.md) | [default_slot](class_editordock.md) | `-1` |
| [Texture2D](class_texture2d.md) | [dock_icon](class_editordock.md) |  |
| [Shortcut](class_shortcut.md) | [dock_shortcut](class_editordock.md) |  |
| [bool](class_bool.md) | [force_show_icon](class_editordock.md) | `false` |
| [bool](class_bool.md) | [global](class_editordock.md) | `true` |
| [StringName](class_stringname.md) | [icon_name](class_editordock.md) | `&""` |
| [String](class_string.md) | [layout_key](class_editordock.md) | `""` |
| [String](class_string.md) | [title](class_editordock.md) | `""` |
| [Color](class_color.md) | [title_color](class_editordock.md) | `Color(0, 0, 0, 0)` |
| [bool](class_bool.md) | [transient](class_editordock.md) | `false` |

## Methods

| \|void\| | [_load_layout_from_config](class_editordock.md)(config\: [ConfigFile](class_configfile.md), section\: [String](class_string.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_save_layout_to_config](class_editordock.md)(config\: [ConfigFile](class_configfile.md), section\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_update_layout](class_editordock.md)(layout\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_update_layout_and_slot](class_editordock.md)(layout\: [int](class_int.md), slot\: [int](class_int.md)) \|virtual\| |
| \|void\| | [close](class_editordock.md)() |
| \|void\| | [make_visible](class_editordock.md)() |
| \|void\| | [open](class_editordock.md)() |

----

## Signals

**closed**() [🔗](class_editordock.md)

Emitted when the dock is closed, before it's removed from its parent. The dock can be closed using Close button in the dock popup, using [close()](class_editordock.md), or as a result of a layout change.

----

**opened**() [🔗](class_editordock.md)

Emitted when the dock is opened via the Editor > Editor Docks menu, before it's made visible.

----

## Enumerations

flags **DockLayout**: [🔗](class_editordock.md)

[DockLayout](class_editordock.md) **DOCK_LAYOUT_VERTICAL** = `1`

Allows placing the dock in the vertical dock slots on either side of the editor.

[DockLayout](class_editordock.md) **DOCK_LAYOUT_HORIZONTAL** = `2`

Allows placing the dock in the horizontal dock slots at the bottom.

[DockLayout](class_editordock.md) **DOCK_LAYOUT_FLOATING** = `4`

Allows making the dock floating (opened as a separate window).

[DockLayout](class_editordock.md) **DOCK_LAYOUT_MAIN_SCREEN** = `8`

Allows using the dock as main screen.

[DockLayout](class_editordock.md) **DOCK_LAYOUT_ALL** = `7`

Allows placing the dock in all available slots, except in main screen.

----

enum **DockSlot**: [🔗](class_editordock.md)

[DockSlot](class_editordock.md) **DOCK_SLOT_NONE** = `-1`

The dock is closed.

[DockSlot](class_editordock.md) **DOCK_SLOT_LEFT_UL** = `0`

Dock slot, left side, upper-left (empty in default layout).

[DockSlot](class_editordock.md) **DOCK_SLOT_LEFT_BL** = `1`

Dock slot, left side, bottom-left (empty in default layout).

[DockSlot](class_editordock.md) **DOCK_SLOT_LEFT_UR** = `2`

Dock slot, left side, upper-right (in default layout includes Scene and Import docks).

[DockSlot](class_editordock.md) **DOCK_SLOT_LEFT_BR** = `3`

Dock slot, left side, bottom-right (in default layout includes FileSystem and History docks).

[DockSlot](class_editordock.md) **DOCK_SLOT_RIGHT_UL** = `4`

Dock slot, right side, upper-left (in default layout includes Inspector, Signal, and Group docks).

[DockSlot](class_editordock.md) **DOCK_SLOT_RIGHT_BL** = `5`

Dock slot, right side, bottom-left (empty in default layout).

[DockSlot](class_editordock.md) **DOCK_SLOT_RIGHT_UR** = `6`

Dock slot, right side, upper-right (empty in default layout).

[DockSlot](class_editordock.md) **DOCK_SLOT_RIGHT_BR** = `7`

Dock slot, right side, bottom-right (empty in default layout).

[DockSlot](class_editordock.md) **DOCK_SLOT_BOTTOM** = `8`

Bottom panel.

[DockSlot](class_editordock.md) **DOCK_SLOT_BOTTOM_L** = `9`

Dock slot at the bottom, below bottom panel, on the left side.

[DockSlot](class_editordock.md) **DOCK_SLOT_BOTTOM_R** = `10`

Dock slot at the bottom, below bottom panel, on the right side.

[DockSlot](class_editordock.md) **DOCK_SLOT_MAIN_SCREEN** = `11`

The editor's main screen.

[DockSlot](class_editordock.md) **DOCK_SLOT_MAX** = `12`

Represents the size of the [DockSlot](class_editordock.md) enum.

----

## Property Descriptions

[bool](class_bool.md) **allow_switch_screen** = `false` [🔗](class_editordock.md)

- |void| **set_allow_switch_screen**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_switch_screen**()

If `true` and this dock is docked in the main screen, selecting a node in the scene tree can switch away from this dock. The selected node needs to be handled by another main screen dock (2D, 3D) for the switch to happen.

----

|bitfield|\[[DockLayout](class_editordock.md)\] **available_layouts** = `5` [🔗](class_editordock.md)

- |void| **set_available_layouts**(value\: |bitfield|\[[DockLayout](class_editordock.md)\])
- |bitfield|\[[DockLayout](class_editordock.md)\] **get_available_layouts**()

The available layouts for this dock, as a bitmask. By default, the dock allows vertical and floating layouts.

----

[bool](class_bool.md) **closable** = `false` [🔗](class_editordock.md)

- |void| **set_closable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_closable**()

If `true`, the dock can be closed with the Close button in the context popup. Docks with [global](class_editordock.md) enabled are always closable.

----

[DockSlot](class_editordock.md) **default_slot** = `-1` [🔗](class_editordock.md)

- |void| **set_default_slot**(value\: [DockSlot](class_editordock.md))
- [DockSlot](class_editordock.md) **get_default_slot**()

The default dock slot used when adding the dock with [EditorPlugin.add_dock()](class_editorplugin.md).

After the dock is added, it can be moved to a different slot and the editor will automatically remember its position between sessions. If you remove and re-add the dock, it will be reset to default.

----

[Texture2D](class_texture2d.md) **dock_icon** [🔗](class_editordock.md)

- |void| **set_dock_icon**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_dock_icon**()

The icon for the dock, as a texture. If specified, it will override [icon_name](class_editordock.md).

----

[Shortcut](class_shortcut.md) **dock_shortcut** [🔗](class_editordock.md)

- |void| **set_dock_shortcut**(value\: [Shortcut](class_shortcut.md))
- [Shortcut](class_shortcut.md) **get_dock_shortcut**()

The shortcut used to open the dock.

----

[bool](class_bool.md) **force_show_icon** = `false` [🔗](class_editordock.md)

- |void| **set_force_show_icon**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_force_show_icon**()

If `true`, the dock will always display an icon, regardless of [EditorSettings.interface/editor/docks/dock_tab_style](class_editorsettings.md) or [EditorSettings.interface/editor/docks/bottom_dock_tab_style](class_editorsettings.md).

----

[bool](class_bool.md) **global** = `true` [🔗](class_editordock.md)

- |void| **set_global**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_global**()

If `true`, the dock appears in the **Editor > Editor Docks** menu and can be closed. Non-global docks can still be closed using [close()](class_editordock.md) or when [closable](class_editordock.md) is `true`.

----

[StringName](class_stringname.md) **icon_name** = `&""` [🔗](class_editordock.md)

- |void| **set_icon_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_icon_name**()

The icon for the dock, as a name from the `EditorIcons` theme type in the editor theme. You can find the list of available icons [here](https://godot-editor-icons.github.io/).

----

[String](class_string.md) **layout_key** = `""` [🔗](class_editordock.md)

- |void| **set_layout_key**(value\: [String](class_string.md))
- [String](class_string.md) **get_layout_key**()

The key representing this dock in the editor's layout file. If empty, the dock's displayed name will be used instead.

----

[String](class_string.md) **title** = `""` [🔗](class_editordock.md)

- |void| **set_title**(value\: [String](class_string.md))
- [String](class_string.md) **get_title**()

The title of the dock's tab. If empty, the dock's [Node.name](class_node.md) will be used. If the name is auto-generated (contains `@`), the first child's name will be used instead.

----

[Color](class_color.md) **title_color** = `Color(0, 0, 0, 0)` [🔗](class_editordock.md)

- |void| **set_title_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_title_color**()

The color of the dock tab's title. If its alpha is `0.0`, the default font color will be used.

----

[bool](class_bool.md) **transient** = `false` [🔗](class_editordock.md)

- |void| **set_transient**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_transient**()

If `true`, the dock is not automatically opened or closed when loading an editor layout, only moved. It also can't be opened using a shortcut. This is meant for docks that are opened and closed in specific cases, such as when selecting a [TileMap](class_tilemap.md) or [AnimationTree](class_animationtree.md) node.

----

## Method Descriptions

|void| **_load_layout_from_config**(config\: [ConfigFile](class_configfile.md), section\: [String](class_string.md)) |virtual| [🔗](class_editordock.md)

Implement this method to handle loading this dock's layout. It's equivalent to [EditorPlugin._set_window_layout()](class_editorplugin.md). `section` is a unique section based on [layout_key](class_editordock.md).

----

|void| **_save_layout_to_config**(config\: [ConfigFile](class_configfile.md), section\: [String](class_string.md)) |virtual| |const| [🔗](class_editordock.md)

Implement this method to handle saving this dock's layout. It's equivalent to [EditorPlugin._get_window_layout()](class_editorplugin.md). `section` is a unique section based on [layout_key](class_editordock.md).

----

|void| **_update_layout**(layout\: [int](class_int.md)) |virtual| [🔗](class_editordock.md)

**Deprecated:** Use [_update_layout_and_slot()](class_editordock.md) instead.

Implement this method to handle the layout switching for this dock. `layout` is one of the [DockLayout](class_editordock.md) constants.

```
func _update_layout(layout):
    box_container.vertical = (layout == DOCK_LAYOUT_VERTICAL)
```

----

|void| **_update_layout_and_slot**(layout\: [int](class_int.md), slot\: [int](class_int.md)) |virtual| [🔗](class_editordock.md)

Implement this method to handle the layout/slot switching for this dock. `layout` is one of the [DockLayout](class_editordock.md) constants, and `slot` is one of the [DockSlot](class_editordock.md) ones.

```
func _update_layout_and_slot(layout, slot):
    box_container.vertical = (layout == DOCK_LAYOUT_VERTICAL)
```

----

|void| **close**() [🔗](class_editordock.md)

Closes the dock, making its tab hidden.

----

|void| **make_visible**() [🔗](class_editordock.md)

Focuses the dock's tab (or window if it's floating). If the dock was closed, it will be opened. If it's a bottom dock, makes the bottom panel visible.

----

|void| **open**() [🔗](class_editordock.md)

Opens the dock. It will appear in the last used dock slot. If the dock has no default slot, it will be opened floating.

**Note:** This does not focus the dock. If you want to open and focus the dock, use [make_visible()](class_editordock.md).
