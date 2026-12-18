---
title: "MenuBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_menubar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_menubar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_menubar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fa517203eb3f33fc0795c7c0de315dadfd6cc788c37d320a5ec95a56753a4436
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MenuBar

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A horizontal menu bar that creates a menu for each [PopupMenu](class_popupmenu.md) child.

## Description

A horizontal menu bar that creates a menu for each [PopupMenu](class_popupmenu.md) child. New items are created by adding [PopupMenu](class_popupmenu.md)s to this node. Item title is determined by [Window.title](class_window.md), or node name if [Window.title](class_window.md) is empty. Item title can be overridden using [set_menu_title()](class_menubar.md).

## Properties

| [bool](class_bool.md) | [flat](class_menubar.md) | `false` |
| --- | --- | --- |
| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| [String](class_string.md) | [language](class_menubar.md) | `""` |
| [bool](class_bool.md) | [prefer_global_menu](class_menubar.md) | `true` |
| [int](class_int.md) | [start_index](class_menubar.md) | `-1` |
| [bool](class_bool.md) | [switch_on_hover](class_menubar.md) | `true` |
| [TextDirection](class_control.md) | [text_direction](class_menubar.md) | `0` |

## Methods

| [int](class_int.md) | [get_menu_count](class_menubar.md)() \|const\| |
| --- | --- |
| [PopupMenu](class_popupmenu.md) | [get_menu_popup](class_menubar.md)(menu\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_menu_title](class_menubar.md)(menu\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_menu_tooltip](class_menubar.md)(menu\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_menu_disabled](class_menubar.md)(menu\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_menu_hidden](class_menubar.md)(menu\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_native_menu](class_menubar.md)() \|const\| |
| \|void\| | [set_disable_shortcuts](class_menubar.md)(disabled\: [bool](class_bool.md)) |
| \|void\| | [set_menu_disabled](class_menubar.md)(menu\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_menu_hidden](class_menubar.md)(menu\: [int](class_int.md), hidden\: [bool](class_bool.md)) |
| \|void\| | [set_menu_title](class_menubar.md)(menu\: [int](class_int.md), title\: [String](class_string.md)) |
| \|void\| | [set_menu_tooltip](class_menubar.md)(menu\: [int](class_int.md), tooltip\: [String](class_string.md)) |

## Theme Properties

| [Color](class_color.md) | [font_color](class_menubar.md) | `Color(0.875, 0.875, 0.875, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_disabled_color](class_menubar.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_focus_color](class_menubar.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hover_color](class_menubar.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hover_pressed_color](class_menubar.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_outline_color](class_menubar.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_pressed_color](class_menubar.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [h_separation](class_menubar.md) | `4` |
| [int](class_int.md) | [outline_size](class_menubar.md) | `0` |
| [Font](class_font.md) | [font](class_menubar.md) |  |
| [int](class_int.md) | [font_size](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [disabled](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [disabled_mirrored](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [hover](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [hover_mirrored](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [hover_pressed](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [hover_pressed_mirrored](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [normal](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [normal_mirrored](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [pressed](class_menubar.md) |  |
| [StyleBox](class_stylebox.md) | [pressed_mirrored](class_menubar.md) |  |

----

## Property Descriptions

[bool](class_bool.md) **flat** = `false` [🔗](class_menubar.md)

- |void| **set_flat**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flat**()

Flat **MenuBar** don't display item decoration.

----

[String](class_string.md) **language** = `""` [🔗](class_menubar.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[bool](class_bool.md) **prefer_global_menu** = `true` [🔗](class_menubar.md)

- |void| **set_prefer_global_menu**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_prefer_global_menu**()

If `true`, **MenuBar** will use system global menu when supported.

**Note:** If `true` and global menu is supported, this node is not displayed, has zero size, and all its child nodes except [PopupMenu](class_popupmenu.md)s are inaccessible.

**Note:** This property overrides the value of the [PopupMenu.prefer_native_menu](class_popupmenu.md) property of the child nodes.

----

[int](class_int.md) **start_index** = `-1` [🔗](class_menubar.md)

- |void| **set_start_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_start_index**()

Position order in the global menu to insert **MenuBar** items at. All menu items in the **MenuBar** are always inserted as a continuous range. Menus with lower [start_index](class_menubar.md) are inserted first. Menus with [start_index](class_menubar.md) equal to `-1` are inserted last.

----

[bool](class_bool.md) **switch_on_hover** = `true` [🔗](class_menubar.md)

- |void| **set_switch_on_hover**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_switch_on_hover**()

If `true`, when the cursor hovers above menu item, it will close the current [PopupMenu](class_popupmenu.md) and open the other one.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_menubar.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

## Method Descriptions

[int](class_int.md) **get_menu_count**() |const| [🔗](class_menubar.md)

Returns number of menu items.

----

[PopupMenu](class_popupmenu.md) **get_menu_popup**(menu\: [int](class_int.md)) |const| [🔗](class_menubar.md)

Returns [PopupMenu](class_popupmenu.md) associated with menu item.

----

[String](class_string.md) **get_menu_title**(menu\: [int](class_int.md)) |const| [🔗](class_menubar.md)

Returns menu item title.

----

[String](class_string.md) **get_menu_tooltip**(menu\: [int](class_int.md)) |const| [🔗](class_menubar.md)

Returns menu item tooltip.

----

[bool](class_bool.md) **is_menu_disabled**(menu\: [int](class_int.md)) |const| [🔗](class_menubar.md)

Returns `true` if the menu item is disabled.

----

[bool](class_bool.md) **is_menu_hidden**(menu\: [int](class_int.md)) |const| [🔗](class_menubar.md)

Returns `true` if the menu item is hidden.

----

[bool](class_bool.md) **is_native_menu**() |const| [🔗](class_menubar.md)

Returns `true` if the current system's global menu is supported and used by this **MenuBar**.

----

|void| **set_disable_shortcuts**(disabled\: [bool](class_bool.md)) [🔗](class_menubar.md)

If `true`, shortcuts are disabled and cannot be used to trigger the button.

----

|void| **set_menu_disabled**(menu\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_menubar.md)

If `true`, menu item is disabled.

----

|void| **set_menu_hidden**(menu\: [int](class_int.md), hidden\: [bool](class_bool.md)) [🔗](class_menubar.md)

If `true`, menu item is hidden.

----

|void| **set_menu_title**(menu\: [int](class_int.md), title\: [String](class_string.md)) [🔗](class_menubar.md)

Sets menu item title.

----

|void| **set_menu_tooltip**(menu\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_menubar.md)

Sets menu item tooltip.

----

## Theme Property Descriptions

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_menubar.md)

Default text [Color](class_color.md) of the menu item.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_menubar.md)

Text [Color](class_color.md) used when the menu item is disabled.

----

[Color](class_color.md) **font_focus_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_menubar.md)

Text [Color](class_color.md) used when the menu item is focused. Only replaces the normal text color of the menu item. Disabled, hovered, and pressed states take precedence over this color.

----

[Color](class_color.md) **font_hover_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_menubar.md)

Text [Color](class_color.md) used when the menu item is being hovered.

----

[Color](class_color.md) **font_hover_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_menubar.md)

Text [Color](class_color.md) used when the menu item is being hovered and pressed.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_menubar.md)

The tint of text outline of the menu item.

----

[Color](class_color.md) **font_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_menubar.md)

Text [Color](class_color.md) used when the menu item is being pressed.

----

[int](class_int.md) **h_separation** = `4` [🔗](class_menubar.md)

The horizontal space between menu items.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_menubar.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_menubar.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[Font](class_font.md) **font** [🔗](class_menubar.md)

[Font](class_font.md) of the menu item's text.

----

[int](class_int.md) **font_size** [🔗](class_menubar.md)

Font size of the menu item's text.

----

[StyleBox](class_stylebox.md) **disabled** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is disabled.

----

[StyleBox](class_stylebox.md) **disabled_mirrored** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is disabled (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **hover** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is being hovered.

----

[StyleBox](class_stylebox.md) **hover_mirrored** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is being hovered (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **hover_pressed** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is being pressed and hovered at the same time.

----

[StyleBox](class_stylebox.md) **hover_pressed_mirrored** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is being pressed and hovered at the same time (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **normal** [🔗](class_menubar.md)

Default [StyleBox](class_stylebox.md) for the menu item.

----

[StyleBox](class_stylebox.md) **normal_mirrored** [🔗](class_menubar.md)

Default [StyleBox](class_stylebox.md) for the menu item (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **pressed** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is being pressed.

----

[StyleBox](class_stylebox.md) **pressed_mirrored** [🔗](class_menubar.md)

[StyleBox](class_stylebox.md) used when the menu item is being pressed (for right-to-left layouts).
