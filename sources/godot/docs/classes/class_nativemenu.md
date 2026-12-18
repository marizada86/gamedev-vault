---
title: "NativeMenu"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_nativemenu.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_nativemenu.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_nativemenu.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9876db1e00726cd8058e64a62414da25e3289795aa91fd2443a8f2ee66204921
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NativeMenu

**Inherits:** [Object](class_object.md)

A server interface for OS native menus.

## Description

**NativeMenu** handles low-level access to the OS native global menu bar and popup menus.

**Note:** This is low-level API, consider using [MenuBar](class_menubar.md) with [MenuBar.prefer_global_menu](class_menubar.md) set to `true`, and [PopupMenu](class_popupmenu.md) with [PopupMenu.prefer_native_menu](class_popupmenu.md) set to `true`.

To create a menu, use [create_menu()](class_nativemenu.md), add menu items using `add_*_item` methods. To remove a menu, use [free_menu()](class_nativemenu.md).

```
var menu

func _menu_callback(item_id):
    if item_id == "ITEM_CUT":
        cut()
    elif item_id == "ITEM_COPY":
        copy()
    elif item_id == "ITEM_PASTE":
        paste()

func _enter_tree():
    # Create new menu and add items:
    menu = NativeMenu.create_menu()
    NativeMenu.add_item(menu, "Cut", _menu_callback, Callable(), "ITEM_CUT")
    NativeMenu.add_item(menu, "Copy", _menu_callback, Callable(), "ITEM_COPY")
    NativeMenu.add_separator(menu)
    NativeMenu.add_item(menu, "Paste", _menu_callback, Callable(), "ITEM_PASTE")

func _on_button_pressed():
    # Show popup menu at mouse position:
    NativeMenu.popup(menu, DisplayServer.mouse_get_position())

func _exit_tree():
    # Remove menu when it's no longer needed:
    NativeMenu.free_menu(menu)
```

## Methods

| [int](class_int.md) | [add_check_item](class_nativemenu.md)(rid\: [RID](class_rid.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| --- | --- |
| [int](class_int.md) | [add_icon_check_item](class_nativemenu.md)(rid\: [RID](class_rid.md), icon\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_icon_item](class_nativemenu.md)(rid\: [RID](class_rid.md), icon\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_icon_radio_check_item](class_nativemenu.md)(rid\: [RID](class_rid.md), icon\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_item](class_nativemenu.md)(rid\: [RID](class_rid.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_multistate_item](class_nativemenu.md)(rid\: [RID](class_rid.md), label\: [String](class_string.md), max_states\: [int](class_int.md), default_state\: [int](class_int.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_radio_check_item](class_nativemenu.md)(rid\: [RID](class_rid.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_separator](class_nativemenu.md)(rid\: [RID](class_rid.md), index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [add_submenu_item](class_nativemenu.md)(rid\: [RID](class_rid.md), label\: [String](class_string.md), submenu_rid\: [RID](class_rid.md), tag\: [Variant](class_variant.md) = null, index\: [int](class_int.md) = -1) |
| \|void\| | [clear](class_nativemenu.md)(rid\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [create_menu](class_nativemenu.md)() |
| [int](class_int.md) | [find_item_index_with_submenu](class_nativemenu.md)(rid\: [RID](class_rid.md), submenu_rid\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [find_item_index_with_tag](class_nativemenu.md)(rid\: [RID](class_rid.md), tag\: [Variant](class_variant.md)) \|const\| |
| [int](class_int.md) | [find_item_index_with_text](class_nativemenu.md)(rid\: [RID](class_rid.md), text\: [String](class_string.md)) \|const\| |
| \|void\| | [free_menu](class_nativemenu.md)(rid\: [RID](class_rid.md)) |
| [Key](class_@globalscope.md) | [get_item_accelerator](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [Callable](class_callable.md) | [get_item_callback](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_count](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_item_icon](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_indentation_level](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [Callable](class_callable.md) | [get_item_key_callback](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_max_states](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_state](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_item_submenu](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_item_tag](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_text](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_tooltip](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_minimum_width](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [Callable](class_callable.md) | [get_popup_close_callback](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [Callable](class_callable.md) | [get_popup_open_callback](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_size](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [get_system_menu](class_nativemenu.md)(menu_id\: [SystemMenus](class_nativemenu.md)) \|const\| |
| [String](class_string.md) | [get_system_menu_name](class_nativemenu.md)(menu_id\: [SystemMenus](class_nativemenu.md)) \|const\| |
| [String](class_string.md) | [get_system_menu_text](class_nativemenu.md)(menu_id\: [SystemMenus](class_nativemenu.md)) \|const\| |
| [bool](class_bool.md) | [has_feature](class_nativemenu.md)(feature\: [Feature](class_nativemenu.md)) \|const\| |
| [bool](class_bool.md) | [has_menu](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [has_system_menu](class_nativemenu.md)(menu_id\: [SystemMenus](class_nativemenu.md)) \|const\| |
| [bool](class_bool.md) | [is_item_checkable](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_checked](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_disabled](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_hidden](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_indeterminate](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_radio_checkable](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_opened](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [is_system_menu](class_nativemenu.md)(rid\: [RID](class_rid.md)) \|const\| |
| \|void\| | [popup](class_nativemenu.md)(rid\: [RID](class_rid.md), position\: [Vector2i](class_vector2i.md)) |
| \|void\| | [remove_item](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |
| \|void\| | [set_interface_direction](class_nativemenu.md)(rid\: [RID](class_rid.md), is_rtl\: [bool](class_bool.md)) |
| \|void\| | [set_item_accelerator](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), keycode\: [Key](class_@globalscope.md)) |
| \|void\| | [set_item_callback](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [set_item_checkable](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), checkable\: [bool](class_bool.md)) |
| \|void\| | [set_item_checked](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), checked\: [bool](class_bool.md)) |
| \|void\| | [set_item_disabled](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_item_hidden](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), hidden\: [bool](class_bool.md)) |
| \|void\| | [set_item_hover_callbacks](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [set_item_icon](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_item_indentation_level](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), level\: [int](class_int.md)) |
| \|void\| | [set_item_indeterminate](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), indeterminate\: [bool](class_bool.md)) |
| [int](class_int.md) | [set_item_index](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), target_idx\: [int](class_int.md)) |
| \|void\| | [set_item_key_callback](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), key_callback\: [Callable](class_callable.md)) |
| \|void\| | [set_item_max_states](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), max_states\: [int](class_int.md)) |
| \|void\| | [set_item_radio_checkable](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), checkable\: [bool](class_bool.md)) |
| \|void\| | [set_item_state](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), state\: [int](class_int.md)) |
| \|void\| | [set_item_submenu](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), submenu_rid\: [RID](class_rid.md)) |
| \|void\| | [set_item_tag](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), tag\: [Variant](class_variant.md)) |
| \|void\| | [set_item_text](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_item_tooltip](class_nativemenu.md)(rid\: [RID](class_rid.md), idx\: [int](class_int.md), tooltip\: [String](class_string.md)) |
| \|void\| | [set_minimum_width](class_nativemenu.md)(rid\: [RID](class_rid.md), width\: [float](class_float.md)) |
| \|void\| | [set_popup_close_callback](class_nativemenu.md)(rid\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [set_popup_open_callback](class_nativemenu.md)(rid\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [set_system_menu_text](class_nativemenu.md)(menu_id\: [SystemMenus](class_nativemenu.md), name\: [String](class_string.md)) |

----

## Enumerations

enum **Feature**: [🔗](class_nativemenu.md)

[Feature](class_nativemenu.md) **FEATURE_GLOBAL_MENU** = `0`

**NativeMenu** supports native global main menu.

[Feature](class_nativemenu.md) **FEATURE_POPUP_MENU** = `1`

**NativeMenu** supports native popup menus.

[Feature](class_nativemenu.md) **FEATURE_OPEN_CLOSE_CALLBACK** = `2`

**NativeMenu** supports menu open and close callbacks.

[Feature](class_nativemenu.md) **FEATURE_HOVER_CALLBACK** = `3`

**NativeMenu** supports menu item hover callback.

[Feature](class_nativemenu.md) **FEATURE_KEY_CALLBACK** = `4`

**NativeMenu** supports menu item accelerator/key callback.

----

enum **SystemMenus**: [🔗](class_nativemenu.md)

[SystemMenus](class_nativemenu.md) **INVALID_MENU_ID** = `0`

Invalid special system menu ID.

[SystemMenus](class_nativemenu.md) **MAIN_MENU_ID** = `1`

Global main menu ID.

[SystemMenus](class_nativemenu.md) **APPLICATION_MENU_ID** = `2`

Application (first menu after "Apple" menu on macOS) menu ID.

[SystemMenus](class_nativemenu.md) **WINDOW_MENU_ID** = `3`

"Window" menu ID (on macOS this menu includes standard window control items and a list of open windows).

[SystemMenus](class_nativemenu.md) **HELP_MENU_ID** = `4`

"Help" menu ID (on macOS this menu includes help search bar).

[SystemMenus](class_nativemenu.md) **DOCK_MENU_ID** = `5`

Dock icon right-click menu ID (on macOS this menu include standard application control items and a list of open windows).

----

## Method Descriptions

[int](class_int.md) **add_check_item**(rid\: [RID](class_rid.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new checkable item with text `label` to the global menu `rid`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_icon_check_item**(rid\: [RID](class_rid.md), icon\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new checkable item with text `label` and icon `icon` to the global menu `rid`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_icon_item**(rid\: [RID](class_rid.md), icon\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new item with text `label` and icon `icon` to the global menu `rid`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_icon_radio_check_item**(rid\: [RID](class_rid.md), icon\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new radio-checkable item with text `label` and icon `icon` to the global menu `rid`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** Radio-checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_nativemenu.md) for more info on how to control it.

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_item**(rid\: [RID](class_rid.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new item with text `label` to the global menu `rid`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_multistate_item**(rid\: [RID](class_rid.md), label\: [String](class_string.md), max_states\: [int](class_int.md), default_state\: [int](class_int.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new item with text `label` to the global menu `rid`.

Contrarily to normal binary items, multistate items can have more than two states, as defined by `max_states`. Each press or activate of the item will increase the state by one. The default value is defined by `default_state`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** By default, there's no indication of the current item state, it should be changed manually.

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_radio_check_item**(rid\: [RID](class_rid.md), label\: [String](class_string.md), callback\: [Callable](class_callable.md) = Callable(), key_callback\: [Callable](class_callable.md) = Callable(), tag\: [Variant](class_variant.md) = null, accelerator\: [Key](class_@globalscope.md) = 0, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a new radio-checkable item with text `label` to the global menu `rid`.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

An `accelerator` can optionally be defined, which is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The `accelerator` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** Radio-checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_nativemenu.md) for more info on how to control it.

**Note:** The `callback` and `key_callback` Callables need to accept exactly one Variant parameter, the parameter passed to the Callables will be the value passed to `tag`.

**Note:** This method is implemented on macOS and Windows.

**Note:** On Windows, `accelerator` and `key_callback` are ignored.

----

[int](class_int.md) **add_separator**(rid\: [RID](class_rid.md), index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds a separator between items to the global menu `rid`. Separators also occupy an index.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **add_submenu_item**(rid\: [RID](class_rid.md), label\: [String](class_string.md), submenu_rid\: [RID](class_rid.md), tag\: [Variant](class_variant.md) = null, index\: [int](class_int.md) = -1) [🔗](class_nativemenu.md)

Adds an item that will act as a submenu of the global menu `rid`. The `submenu_rid` argument is the RID of the global menu that will be shown when the item is clicked.

Returns index of the inserted item, it's not guaranteed to be the same as `index` value.

**Note:** This method is implemented on macOS and Windows.

----

|void| **clear**(rid\: [RID](class_rid.md)) [🔗](class_nativemenu.md)

Removes all items from the global menu `rid`.

**Note:** This method is implemented on macOS and Windows.

----

[RID](class_rid.md) **create_menu**() [🔗](class_nativemenu.md)

Creates a new global menu object.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **find_item_index_with_submenu**(rid\: [RID](class_rid.md), submenu_rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns the index of the item with the submenu specified by `submenu_rid`. Indices are automatically assigned to each item by the engine.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **find_item_index_with_tag**(rid\: [RID](class_rid.md), tag\: [Variant](class_variant.md)) |const| [🔗](class_nativemenu.md)

Returns the index of the item with the specified `tag`. Indices are automatically assigned to each item by the engine.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **find_item_index_with_text**(rid\: [RID](class_rid.md), text\: [String](class_string.md)) |const| [🔗](class_nativemenu.md)

Returns the index of the item with the specified `text`. Indices are automatically assigned to each item by the engine.

**Note:** This method is implemented on macOS and Windows.

----

|void| **free_menu**(rid\: [RID](class_rid.md)) [🔗](class_nativemenu.md)

Frees a global menu object created by this **NativeMenu**.

**Note:** This method is implemented on macOS and Windows.

----

[Key](class_@globalscope.md) **get_item_accelerator**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the accelerator of the item at index `idx`. Accelerators are special combinations of keys that activate the item, no matter which control is focused.

**Note:** This method is implemented only on macOS.

----

[Callable](class_callable.md) **get_item_callback**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the callback of the item at index `idx`.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **get_item_count**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns number of items in the global menu `rid`.

**Note:** This method is implemented on macOS and Windows.

----

[Texture2D](class_texture2d.md) **get_item_icon**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the icon of the item at index `idx`.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **get_item_indentation_level**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the horizontal offset of the item at the given `idx`.

**Note:** This method is implemented only on macOS.

----

[Callable](class_callable.md) **get_item_key_callback**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the callback of the item accelerator at index `idx`.

**Note:** This method is implemented only on macOS.

----

[int](class_int.md) **get_item_max_states**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns number of states of a multistate item. See [add_multistate_item()](class_nativemenu.md) for details.

**Note:** This method is implemented on macOS and Windows.

----

[int](class_int.md) **get_item_state**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the state of a multistate item. See [add_multistate_item()](class_nativemenu.md) for details.

**Note:** This method is implemented on macOS and Windows.

----

[RID](class_rid.md) **get_item_submenu**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the submenu ID of the item at index `idx`. See [add_submenu_item()](class_nativemenu.md) for more info on how to add a submenu.

**Note:** This method is implemented on macOS and Windows.

----

[Variant](class_variant.md) **get_item_tag**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the metadata of the specified item, which might be of any type. You can set it with [set_item_tag()](class_nativemenu.md), which provides a simple way of assigning context data to items.

**Note:** This method is implemented on macOS and Windows.

----

[String](class_string.md) **get_item_text**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the text of the item at index `idx`.

**Note:** This method is implemented on macOS and Windows.

----

[String](class_string.md) **get_item_tooltip**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns the tooltip associated with the specified index `idx`.

**Note:** This method is implemented only on macOS.

----

[float](class_float.md) **get_minimum_width**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns global menu minimum width.

**Note:** This method is implemented only on macOS.

----

[Callable](class_callable.md) **get_popup_close_callback**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns global menu close callback.

**Note:** This method is implemented on macOS and Windows.

----

[Callable](class_callable.md) **get_popup_open_callback**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns global menu open callback.

**Note:** This method is implemented only on macOS.

----

[Vector2](class_vector2.md) **get_size**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns global menu size.

**Note:** This method is implemented on macOS and Windows.

----

[RID](class_rid.md) **get_system_menu**(menu_id\: [SystemMenus](class_nativemenu.md)) |const| [🔗](class_nativemenu.md)

Returns RID of a special system menu.

**Note:** This method is implemented only on macOS.

----

[String](class_string.md) **get_system_menu_name**(menu_id\: [SystemMenus](class_nativemenu.md)) |const| [🔗](class_nativemenu.md)

Returns readable name of a special system menu.

**Note:** This method is implemented only on macOS.

----

[String](class_string.md) **get_system_menu_text**(menu_id\: [SystemMenus](class_nativemenu.md)) |const| [🔗](class_nativemenu.md)

Returns the text of the system menu item.

**Note:** This method is implemented on macOS.

----

[bool](class_bool.md) **has_feature**(feature\: [Feature](class_nativemenu.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the specified `feature` is supported by the current **NativeMenu**, `false` otherwise.

**Note:** This method is implemented on macOS and Windows.

----

[bool](class_bool.md) **has_menu**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if `rid` is valid global menu.

**Note:** This method is implemented on macOS and Windows.

----

[bool](class_bool.md) **has_system_menu**(menu_id\: [SystemMenus](class_nativemenu.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if a special system menu is supported.

**Note:** This method is implemented only on macOS.

----

[bool](class_bool.md) **is_item_checkable**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the item at index `idx` is checkable in some way, i.e. if it has a checkbox or radio button.

**Note:** This method is implemented on macOS and Windows.

----

[bool](class_bool.md) **is_item_checked**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the item at index `idx` is checked.

**Note:** This method is implemented on macOS and Windows.

----

[bool](class_bool.md) **is_item_disabled**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the item at index `idx` is disabled. When it is disabled it can't be selected, or its action invoked.

See [set_item_disabled()](class_nativemenu.md) for more info on how to disable an item.

**Note:** This method is implemented on macOS and Windows.

----

[bool](class_bool.md) **is_item_hidden**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the item at index `idx` is hidden.

See [set_item_hidden()](class_nativemenu.md) for more info on how to hide an item.

**Note:** This method is implemented only on macOS.

----

[bool](class_bool.md) **is_item_indeterminate**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the item at index `idx` is indeterminate.

See [set_item_indeterminate()](class_nativemenu.md) for more info on how to set an item.

**Note:** This method is implemented only on macOS.

----

[bool](class_bool.md) **is_item_radio_checkable**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the item at index `idx` has radio button-style checkability.

**Note:** This is purely cosmetic; you must add the logic for checking/unchecking items in radio groups.

**Note:** This method is implemented on macOS and Windows.

----

[bool](class_bool.md) **is_opened**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Returns `true` if the menu is currently opened.

**Note:** This method is implemented only on macOS.

----

[bool](class_bool.md) **is_system_menu**(rid\: [RID](class_rid.md)) |const| [🔗](class_nativemenu.md)

Return `true` is global menu is a special system menu.

**Note:** This method is implemented only on macOS.

----

|void| **popup**(rid\: [RID](class_rid.md), position\: [Vector2i](class_vector2i.md)) [🔗](class_nativemenu.md)

Shows the global menu at `position` in the screen coordinates.

**Note:** This method is implemented on macOS and Windows.

----

|void| **remove_item**(rid\: [RID](class_rid.md), idx\: [int](class_int.md)) [🔗](class_nativemenu.md)

Removes the item at index `idx` from the global menu `rid`.

**Note:** The indices of items after the removed item will be shifted by one.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_interface_direction**(rid\: [RID](class_rid.md), is_rtl\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Sets the menu text layout direction from right-to-left if `is_rtl` is `true`.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_accelerator**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), keycode\: [Key](class_@globalscope.md)) [🔗](class_nativemenu.md)

Sets the accelerator of the item at index `idx`. `keycode` can be a single [Key](class_@globalscope.md), or a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

**Note:** This method is implemented only on macOS.

----

|void| **set_item_callback**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), callback\: [Callable](class_callable.md)) [🔗](class_nativemenu.md)

Sets the callback of the item at index `idx`. Callback is emitted when an item is pressed.

**Note:** The `callback` Callable needs to accept exactly one Variant parameter, the parameter passed to the Callable will be the value passed to the `tag` parameter when the menu item was created.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_checkable**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), checkable\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Sets whether the item at index `idx` has a checkbox. If `false`, sets the type of the item to plain text.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_checked**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), checked\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Sets the checkstate status of the item at index `idx`.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_disabled**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Enables/disables the item at index `idx`. When it is disabled, it can't be selected and its action can't be invoked.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_hidden**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), hidden\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Hides/shows the item at index `idx`. When it is hidden, an item does not appear in a menu and its action cannot be invoked.

**Note:** This method is implemented only on macOS.

----

|void| **set_item_hover_callbacks**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), callback\: [Callable](class_callable.md)) [🔗](class_nativemenu.md)

Sets the callback of the item at index `idx`. The callback is emitted when an item is hovered.

**Note:** The `callback` Callable needs to accept exactly one Variant parameter, the parameter passed to the Callable will be the value passed to the `tag` parameter when the menu item was created.

**Note:** This method is implemented only on macOS.

----

|void| **set_item_icon**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_nativemenu.md)

Replaces the [Texture2D](class_texture2d.md) icon of the specified `idx`.

**Note:** This method is implemented on macOS and Windows.

**Note:** This method is not supported by macOS Dock menu items.

----

|void| **set_item_indentation_level**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), level\: [int](class_int.md)) [🔗](class_nativemenu.md)

Sets the horizontal offset of the item at the given `idx`.

**Note:** This method is implemented only on macOS.

----

|void| **set_item_indeterminate**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), indeterminate\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Sets the indeterminate status of the item at index `idx`.

**Note:** This method is implemented only on macOS.

----

[int](class_int.md) **set_item_index**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), target_idx\: [int](class_int.md)) [🔗](class_nativemenu.md)

Changes the index of the item at index `idx` to be at index `target_idx`. This can be used to move an item above other items.

Returns the new index of the moved item, it's not guaranteed to be the same as `target_idx`.

**Note:** The indices of any items between index `idx` and index `target_idx` will be shifted by one.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_key_callback**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), key_callback\: [Callable](class_callable.md)) [🔗](class_nativemenu.md)

Sets the callback of the item at index `idx`. Callback is emitted when its accelerator is activated.

**Note:** The `key_callback` Callable needs to accept exactly one Variant parameter, the parameter passed to the Callable will be the value passed to the `tag` parameter when the menu item was created.

**Note:** This method is implemented only on macOS.

----

|void| **set_item_max_states**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), max_states\: [int](class_int.md)) [🔗](class_nativemenu.md)

Sets number of state of a multistate item. See [add_multistate_item()](class_nativemenu.md) for details.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_radio_checkable**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), checkable\: [bool](class_bool.md)) [🔗](class_nativemenu.md)

Sets the type of the item at the specified index `idx` to radio button. If `false`, sets the type of the item to plain text.

**Note:** This is purely cosmetic; you must add the logic for checking/unchecking items in radio groups.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_state**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), state\: [int](class_int.md)) [🔗](class_nativemenu.md)

Sets the state of a multistate item. See [add_multistate_item()](class_nativemenu.md) for details.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_submenu**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), submenu_rid\: [RID](class_rid.md)) [🔗](class_nativemenu.md)

Sets the submenu RID of the item at index `idx`. The submenu is a global menu that would be shown when the item is clicked.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_tag**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), tag\: [Variant](class_variant.md)) [🔗](class_nativemenu.md)

Sets the metadata of an item, which may be of any type. You can later get it with [get_item_tag()](class_nativemenu.md), which provides a simple way of assigning context data to items.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_text**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_nativemenu.md)

Sets the text of the item at index `idx`.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_item_tooltip**(rid\: [RID](class_rid.md), idx\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_nativemenu.md)

Sets the [String](class_string.md) tooltip of the item at the specified index `idx`.

**Note:** This method is implemented only on macOS.

----

|void| **set_minimum_width**(rid\: [RID](class_rid.md), width\: [float](class_float.md)) [🔗](class_nativemenu.md)

Sets the minimum width of the global menu.

**Note:** This method is implemented only on macOS.

----

|void| **set_popup_close_callback**(rid\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) [🔗](class_nativemenu.md)

Registers callable to emit when the menu is about to show.

**Note:** The OS can simulate menu opening to track menu item changes and global shortcuts, in which case the corresponding close callback is not triggered. Use [is_opened()](class_nativemenu.md) to check if the menu is currently opened.

**Note:** This method is implemented on macOS and Windows.

----

|void| **set_popup_open_callback**(rid\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) [🔗](class_nativemenu.md)

Registers callable to emit after the menu is closed.

**Note:** This method is implemented only on macOS.

----

|void| **set_system_menu_text**(menu_id\: [SystemMenus](class_nativemenu.md), name\: [String](class_string.md)) [🔗](class_nativemenu.md)

Sets the text of the system menu item.

**Note:** This method is implemented on macOS.
