---
title: "PopupMenu"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_popupmenu.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_popupmenu.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_popupmenu.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fec8133b2fd423a625c794e5d5182cbea580ba709b40bef9ac9fa55860498a30
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PopupMenu

**Inherits:** [Popup](class_popup.md) **<** [Window](class_window.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A modal window used to display a list of options.

## Description

**PopupMenu** is a modal window used to display a list of options. Useful for toolbars and context menus.

The size of a **PopupMenu** can be limited by using [Window.max_size](class_window.md). If the height of the list of items is larger than the maximum height of the **PopupMenu**, a [ScrollContainer](class_scrollcontainer.md) within the popup will allow the user to scroll the contents. If no maximum size is set, or if it is set to `0`, the **PopupMenu** height will be limited by its parent rect.

All `set_*` methods allow negative item indices, i.e. `-1` to access the last item, `-2` to select the second-to-last item, and so on.

**Incremental search:** Like [ItemList](class_itemlist.md) and [Tree](class_tree.md), **PopupMenu** supports searching within the list while the control is focused. Press a key that matches the first letter of an item's name to select the first item starting with the given letter. After that point, there are two ways to perform incremental search: 1) Press the same key again before the timeout duration to select the next item starting with the same letter. 2) Press letter keys that match the rest of the word before the timeout duration to match to select the item in question directly. Both of these actions will be reset to the beginning of the list if the timeout duration has passed since the last keystroke was registered. You can adjust the timeout duration by changing [ProjectSettings.gui/timers/incremental_search_max_interval_msec](class_projectsettings.md).

**Note:** **PopupMenu** is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.md) on the node, such as [Window.popup_centered_clamped()](class_window.md).

**Note:** The ID values used for items are limited to 32 bits, not full 64 bits of [int](class_int.md). This has a range of `-2^32` to `2^32 - 1`, i.e. `-2147483648` to `2147483647`.

## Properties

| [bool](class_bool.md) | [allow_search](class_popupmenu.md) | `true` |
| --- | --- | --- |
| [DefaultCanvasItemTextureFilter](class_viewport.md) | canvas_item_default_texture_filter | `4` (overrides [Viewport](class_viewport.md)) |
| [DefaultCanvasItemTextureRepeat](class_viewport.md) | canvas_item_default_texture_repeat | `3` (overrides [Viewport](class_viewport.md)) |
| [bool](class_bool.md) | [hide_on_checkable_item_selection](class_popupmenu.md) | `true` |
| [bool](class_bool.md) | [hide_on_item_selection](class_popupmenu.md) | `true` |
| [bool](class_bool.md) | [hide_on_state_item_selection](class_popupmenu.md) | `false` |
| [int](class_int.md) | [item_count](class_popupmenu.md) | `0` |
| [int](class_int.md) | [item_{index}/checkable](class_popupmenu.md) | `0` |
| [bool](class_bool.md) | [item_{index}/checked](class_popupmenu.md) | `false` |
| [bool](class_bool.md) | [item_{index}/disabled](class_popupmenu.md) | `false` |
| [Texture2D](class_texture2d.md) | [item_{index}/icon](class_popupmenu.md) |  |
| [int](class_int.md) | [item_{index}/id](class_popupmenu.md) | `0` |
| [bool](class_bool.md) | [item_{index}/indeterminate](class_popupmenu.md) | `false` |
| [bool](class_bool.md) | [item_{index}/separator](class_popupmenu.md) | `false` |
| [String](class_string.md) | [item_{index}/text](class_popupmenu.md) | `""` |
| [bool](class_bool.md) | [prefer_native_menu](class_popupmenu.md) | `false` |
| [bool](class_bool.md) | [search_bar_enabled](class_popupmenu.md) | `false` |
| [bool](class_bool.md) | [search_bar_fuzzy_search_enabled](class_popupmenu.md) | `true` |
| [int](class_int.md) | [search_bar_fuzzy_search_max_misses](class_popupmenu.md) | `2` |
| [int](class_int.md) | [search_bar_min_item_count](class_popupmenu.md) | `0` |
| [bool](class_bool.md) | [shrink_height](class_popupmenu.md) | `true` |
| [bool](class_bool.md) | [shrink_width](class_popupmenu.md) | `true` |
| [float](class_float.md) | [submenu_popup_delay](class_popupmenu.md) | `0.2` |
| [SystemMenus](class_nativemenu.md) | [system_menu_id](class_popupmenu.md) | `0` |
| [bool](class_bool.md) | transparent | `true` (overrides [Window](class_window.md)) |
| [bool](class_bool.md) | transparent_bg | `true` (overrides [Viewport](class_viewport.md)) |

## Methods

| [bool](class_bool.md) | [activate_item_by_event](class_popupmenu.md)(event\: [InputEvent](class_inputevent.md), for_global_only\: [bool](class_bool.md) = false) |
| --- | --- |
| \|void\| | [add_check_item](class_popupmenu.md)(label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_check_shortcut](class_popupmenu.md)(shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) |
| \|void\| | [add_icon_check_item](class_popupmenu.md)(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_icon_check_shortcut](class_popupmenu.md)(texture\: [Texture2D](class_texture2d.md), shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) |
| \|void\| | [add_icon_item](class_popupmenu.md)(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_icon_radio_check_item](class_popupmenu.md)(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_icon_radio_check_shortcut](class_popupmenu.md)(texture\: [Texture2D](class_texture2d.md), shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) |
| \|void\| | [add_icon_shortcut](class_popupmenu.md)(texture\: [Texture2D](class_texture2d.md), shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false, allow_echo\: [bool](class_bool.md) = false) |
| \|void\| | [add_item](class_popupmenu.md)(label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_multistate_item](class_popupmenu.md)(label\: [String](class_string.md), max_states\: [int](class_int.md), default_state\: [int](class_int.md) = 0, id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_radio_check_item](class_popupmenu.md)(label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) |
| \|void\| | [add_radio_check_shortcut](class_popupmenu.md)(shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) |
| \|void\| | [add_separator](class_popupmenu.md)(label\: [String](class_string.md) = "", id\: [int](class_int.md) = -1) |
| \|void\| | [add_shortcut](class_popupmenu.md)(shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false, allow_echo\: [bool](class_bool.md) = false) |
| \|void\| | [add_submenu_item](class_popupmenu.md)(label\: [String](class_string.md), submenu\: [String](class_string.md), id\: [int](class_int.md) = -1) |
| \|void\| | [add_submenu_node_item](class_popupmenu.md)(label\: [String](class_string.md), submenu\: [PopupMenu](class_popupmenu.md), id\: [int](class_int.md) = -1) |
| \|void\| | [clear](class_popupmenu.md)(free_submenus\: [bool](class_bool.md) = false) |
| [int](class_int.md) | [get_focused_item](class_popupmenu.md)() \|const\| |
| [Key](class_@globalscope.md) | [get_item_accelerator](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [AutoTranslateMode](class_node.md) | [get_item_auto_translate_mode](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_item_icon](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_icon_max_width](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_item_icon_modulate](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_id](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_indent](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_index](class_popupmenu.md)(id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_language](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_item_metadata](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_multistate](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_multistate_max](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [Shortcut](class_shortcut.md) | [get_item_shortcut](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_submenu](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [PopupMenu](class_popupmenu.md) | [get_item_submenu_node](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_text](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [TextDirection](class_control.md) | [get_item_text_direction](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_tooltip](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_checkable](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_checked](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_disabled](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_indeterminate](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_radio_checkable](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_separator](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_shortcut_disabled](class_popupmenu.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_native_menu](class_popupmenu.md)() \|const\| |
| [bool](class_bool.md) | [is_system_menu](class_popupmenu.md)() \|const\| |
| \|void\| | [remove_item](class_popupmenu.md)(index\: [int](class_int.md)) |
| \|void\| | [scroll_to_item](class_popupmenu.md)(index\: [int](class_int.md)) |
| \|void\| | [set_focused_item](class_popupmenu.md)(index\: [int](class_int.md)) |
| \|void\| | [set_item_accelerator](class_popupmenu.md)(index\: [int](class_int.md), accel\: [Key](class_@globalscope.md)) |
| \|void\| | [set_item_as_checkable](class_popupmenu.md)(index\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_item_as_radio_checkable](class_popupmenu.md)(index\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_item_as_separator](class_popupmenu.md)(index\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_item_auto_translate_mode](class_popupmenu.md)(index\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) |
| \|void\| | [set_item_checked](class_popupmenu.md)(index\: [int](class_int.md), checked\: [bool](class_bool.md)) |
| \|void\| | [set_item_disabled](class_popupmenu.md)(index\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_item_icon](class_popupmenu.md)(index\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_item_icon_max_width](class_popupmenu.md)(index\: [int](class_int.md), width\: [int](class_int.md)) |
| \|void\| | [set_item_icon_modulate](class_popupmenu.md)(index\: [int](class_int.md), modulate\: [Color](class_color.md)) |
| \|void\| | [set_item_id](class_popupmenu.md)(index\: [int](class_int.md), id\: [int](class_int.md)) |
| \|void\| | [set_item_indent](class_popupmenu.md)(index\: [int](class_int.md), indent\: [int](class_int.md)) |
| \|void\| | [set_item_indeterminate](class_popupmenu.md)(index\: [int](class_int.md), indeterminate\: [bool](class_bool.md)) |
| \|void\| | [set_item_index](class_popupmenu.md)(index\: [int](class_int.md), target_index\: [int](class_int.md)) |
| \|void\| | [set_item_language](class_popupmenu.md)(index\: [int](class_int.md), language\: [String](class_string.md)) |
| \|void\| | [set_item_metadata](class_popupmenu.md)(index\: [int](class_int.md), metadata\: [Variant](class_variant.md)) |
| \|void\| | [set_item_multistate](class_popupmenu.md)(index\: [int](class_int.md), state\: [int](class_int.md)) |
| \|void\| | [set_item_multistate_max](class_popupmenu.md)(index\: [int](class_int.md), max_states\: [int](class_int.md)) |
| \|void\| | [set_item_shortcut](class_popupmenu.md)(index\: [int](class_int.md), shortcut\: [Shortcut](class_shortcut.md), global\: [bool](class_bool.md) = false) |
| \|void\| | [set_item_shortcut_disabled](class_popupmenu.md)(index\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_item_submenu](class_popupmenu.md)(index\: [int](class_int.md), submenu\: [String](class_string.md)) |
| \|void\| | [set_item_submenu_node](class_popupmenu.md)(index\: [int](class_int.md), submenu\: [PopupMenu](class_popupmenu.md)) |
| \|void\| | [set_item_text](class_popupmenu.md)(index\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_item_text_direction](class_popupmenu.md)(index\: [int](class_int.md), direction\: [TextDirection](class_control.md)) |
| \|void\| | [set_item_tooltip](class_popupmenu.md)(index\: [int](class_int.md), tooltip\: [String](class_string.md)) |
| \|void\| | [toggle_item_checked](class_popupmenu.md)(index\: [int](class_int.md)) |
| \|void\| | [toggle_item_multistate](class_popupmenu.md)(index\: [int](class_int.md)) |

## Theme Properties

| [Color](class_color.md) | [font_accelerator_color](class_popupmenu.md) | `Color(0.7, 0.7, 0.7, 0.8)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_color](class_popupmenu.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_disabled_color](class_popupmenu.md) | `Color(0.4, 0.4, 0.4, 0.8)` |
| [Color](class_color.md) | [font_hover_color](class_popupmenu.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_outline_color](class_popupmenu.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_separator_color](class_popupmenu.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_separator_outline_color](class_popupmenu.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [gutter_compact](class_popupmenu.md) | `1` |
| [int](class_int.md) | [h_separation](class_popupmenu.md) | `4` |
| [int](class_int.md) | [icon_max_width](class_popupmenu.md) | `0` |
| [int](class_int.md) | [indent](class_popupmenu.md) | `10` |
| [int](class_int.md) | [item_end_padding](class_popupmenu.md) | `2` |
| [int](class_int.md) | [item_start_padding](class_popupmenu.md) | `2` |
| [int](class_int.md) | [outline_size](class_popupmenu.md) | `0` |
| [int](class_int.md) | [search_bar_separation](class_popupmenu.md) | `4` |
| [int](class_int.md) | [separator_outline_size](class_popupmenu.md) | `0` |
| [int](class_int.md) | [v_separation](class_popupmenu.md) | `4` |
| [Font](class_font.md) | [font](class_popupmenu.md) |  |
| [Font](class_font.md) | [font_separator](class_popupmenu.md) |  |
| [int](class_int.md) | [font_separator_size](class_popupmenu.md) |  |
| [int](class_int.md) | [font_size](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [checked](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [checked_disabled](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [indeterminate](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [indeterminate_disabled](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [radio_checked](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [radio_checked_disabled](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [radio_unchecked](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [radio_unchecked_disabled](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [search](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [submenu](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [submenu_mirrored](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked](class_popupmenu.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked_disabled](class_popupmenu.md) |  |
| [AudioStream](class_audiostream.md) | [item_activated_disabled_sound](class_popupmenu.md) |  |
| [AudioStream](class_audiostream.md) | [item_activated_sound](class_popupmenu.md) |  |
| [AudioStream](class_audiostream.md) | [item_hovered_sound](class_popupmenu.md) |  |
| [StyleBox](class_stylebox.md) | [hover](class_popupmenu.md) |  |
| [StyleBox](class_stylebox.md) | [labeled_separator_left](class_popupmenu.md) |  |
| [StyleBox](class_stylebox.md) | [labeled_separator_right](class_popupmenu.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_popupmenu.md) |  |
| [StyleBox](class_stylebox.md) | [separator](class_popupmenu.md) |  |

----

## Signals

**id_focused**(id\: [int](class_int.md)) [🔗](class_popupmenu.md)

Emitted when the user navigated to an item of some `id` using the [ProjectSettings.input/ui_up](class_projectsettings.md) or [ProjectSettings.input/ui_down](class_projectsettings.md) input action.

----

**id_pressed**(id\: [int](class_int.md)) [🔗](class_popupmenu.md)

Emitted when an item of some `id` is pressed. Also emitted when its accelerator is activated on macOS.

**Note:** If `id` is negative (either explicitly or due to overflow), this will return the corresponding index instead.

----

**index_pressed**(index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Emitted when an item of some `index` is pressed. Also emitted when its accelerator is activated on macOS.

----

**menu_changed**() [🔗](class_popupmenu.md)

Emitted when any item is added, modified or removed.

----

## Property Descriptions

[bool](class_bool.md) **allow_search** = `true` [🔗](class_popupmenu.md)

- |void| **set_allow_search**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_search**()

If `true`, allows navigating **PopupMenu** with letter keys.

----

[bool](class_bool.md) **hide_on_checkable_item_selection** = `true` [🔗](class_popupmenu.md)

- |void| **set_hide_on_checkable_item_selection**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hide_on_checkable_item_selection**()

If `true`, hides the **PopupMenu** when a checkbox or radio button is selected.

----

[bool](class_bool.md) **hide_on_item_selection** = `true` [🔗](class_popupmenu.md)

- |void| **set_hide_on_item_selection**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hide_on_item_selection**()

If `true`, hides the **PopupMenu** when an item is selected.

----

[bool](class_bool.md) **hide_on_state_item_selection** = `false` [🔗](class_popupmenu.md)

- |void| **set_hide_on_state_item_selection**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hide_on_state_item_selection**()

If `true`, hides the **PopupMenu** when a state item is selected.

----

[int](class_int.md) **item_count** = `0` [🔗](class_popupmenu.md)

- |void| **set_item_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_item_count**()

The number of items currently in the list.

----

[int](class_int.md) **item_{index}/checkable** = `0` [🔗](class_popupmenu.md)

The checkable item type of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **item_{index}/checked** = `false` [🔗](class_popupmenu.md)

If `true`, the item at `index` is checked.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **item_{index}/disabled** = `false` [🔗](class_popupmenu.md)

If `true`, the item at `index` is disabled.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[Texture2D](class_texture2d.md) **item_{index}/icon** [🔗](class_popupmenu.md)

The icon of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[int](class_int.md) **item_{index}/id** = `0` [🔗](class_popupmenu.md)

The ID of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **item_{index}/indeterminate** = `false` [🔗](class_popupmenu.md)

If `true`, the item at `index` is in an indeterminate state.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **item_{index}/separator** = `false` [🔗](class_popupmenu.md)

If `true`, the item at `index` is a separator.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[String](class_string.md) **item_{index}/text** = `""` [🔗](class_popupmenu.md)

The text of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **prefer_native_menu** = `false` [🔗](class_popupmenu.md)

- |void| **set_prefer_native_menu**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_prefer_native_menu**()

If `true`, [MenuBar](class_menubar.md) will use native menu when supported.

**Note:** If **PopupMenu** is linked to [StatusIndicator](class_statusindicator.md), [MenuBar](class_menubar.md), or another **PopupMenu** item it can use native menu regardless of this property, use [is_native_menu()](class_popupmenu.md) to check it.

----

[bool](class_bool.md) **search_bar_enabled** = `false` [🔗](class_popupmenu.md)

- |void| **set_search_bar_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_search_bar_enabled**()

If `true`, shows a search bar at the top of the **PopupMenu** for filtering items. See [search_bar_min_item_count](class_popupmenu.md) for dynamically controlling its visibility based on the number of items.

**Note:** When enabled, [allow_search](class_popupmenu.md) is ignored.

----

[bool](class_bool.md) **search_bar_fuzzy_search_enabled** = `true` [🔗](class_popupmenu.md)

- |void| **set_search_bar_fuzzy_search_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_search_bar_fuzzy_search_enabled**()

If `true`, enables fuzzy searching in the **PopupMenu** search bar. This allows the search results to include items that almost match the search query, as well items that match the individual characters of the search query, but not in sequence.

Use [search_bar_fuzzy_search_max_misses](class_popupmenu.md) to set the maximum number of mismatches allowed in the search results.

----

[int](class_int.md) **search_bar_fuzzy_search_max_misses** = `2` [🔗](class_popupmenu.md)

- |void| **set_search_bar_fuzzy_search_max_misses**(value\: [int](class_int.md))
- [int](class_int.md) **get_search_bar_fuzzy_search_max_misses**()

Sets the maximum number of mismatches allowed in each search result when fuzzy searching is enabled for the **PopupMenu** search bar. Any item with more mismatches will be hidden from the search results.

----

[int](class_int.md) **search_bar_min_item_count** = `0` [🔗](class_popupmenu.md)

- |void| **set_search_bar_min_item_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_search_bar_min_item_count**()

Sets the minimum number of items required for the search bar to be visible. [search_bar_enabled](class_popupmenu.md) must be `true` for this to have any effect. Separator items are not counted.

----

[bool](class_bool.md) **shrink_height** = `true` [🔗](class_popupmenu.md)

- |void| **set_shrink_height**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_shrink_height**()

If `true`, shrinks **PopupMenu** to minimum height when it's shown.

----

[bool](class_bool.md) **shrink_width** = `true` [🔗](class_popupmenu.md)

- |void| **set_shrink_width**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_shrink_width**()

If `true`, shrinks **PopupMenu** to minimum width when it's shown.

----

[float](class_float.md) **submenu_popup_delay** = `0.2` [🔗](class_popupmenu.md)

- |void| **set_submenu_popup_delay**(value\: [float](class_float.md))
- [float](class_float.md) **get_submenu_popup_delay**()

Sets the delay time in seconds for the submenu item to popup on mouse hovering. If the popup menu is added as a child of another (acting as a submenu), it will inherit the delay time of the parent menu item.

**Note:** If the mouse is exiting a submenu item with an open submenu and enters a different submenu item, the submenu popup delay time is affected by the direction of the mouse movement toward the open submenu. If the mouse is moving toward the submenu, the open submenu will wait approximately `0.5` seconds before closing, which then allows the hovered submenu item to open. This additional delay allows the mouse time to move to the open submenu across other menu items without prematurely closing. If the mouse is not moving toward the open submenu, for example in a downward direction, the open submenu will close immediately.

----

[SystemMenus](class_nativemenu.md) **system_menu_id** = `0` [🔗](class_popupmenu.md)

- |void| **set_system_menu**(value\: [SystemMenus](class_nativemenu.md))
- [SystemMenus](class_nativemenu.md) **get_system_menu**()

If set to one of the values of [SystemMenus](class_nativemenu.md), this **PopupMenu** is bound to the special system menu. Only one **PopupMenu** can be bound to each special menu at a time.

----

## Method Descriptions

[bool](class_bool.md) **activate_item_by_event**(event\: [InputEvent](class_inputevent.md), for_global_only\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Checks the provided `event` against the **PopupMenu**'s shortcuts and accelerators, and activates the first item with matching events. If `for_global_only` is `true`, only shortcuts and accelerators with `global` set to `true` will be called.

Returns `true` if an item was successfully activated.

**Note:** Certain [Control](class_control.md)s, such as [MenuButton](class_menubutton.md), will call this method automatically.

----

|void| **add_check_item**(label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Adds a new checkable item with text `label`.

An `id` can optionally be provided, as well as an accelerator (`accel`). If no `id` is provided, one will be created from the index. If no `accel` is provided, then the default value of 0 (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)) will be assigned to the item (which means it won't have any accelerator). See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_check_shortcut**(shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Adds a new checkable item and assigns the specified [Shortcut](class_shortcut.md) to it. Sets the label of the checkbox to the [Shortcut](class_shortcut.md)'s name.

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_icon_check_item**(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Adds a new checkable item with text `label` and icon `texture`.

An `id` can optionally be provided, as well as an accelerator (`accel`). If no `id` is provided, one will be created from the index. If no `accel` is provided, then the default value of 0 (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)) will be assigned to the item (which means it won't have any accelerator). See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_icon_check_shortcut**(texture\: [Texture2D](class_texture2d.md), shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Adds a new checkable item and assigns the specified [Shortcut](class_shortcut.md) and icon `texture` to it. Sets the label of the checkbox to the [Shortcut](class_shortcut.md)'s name.

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_icon_item**(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Adds a new item with text `label` and icon `texture`.

An `id` can optionally be provided, as well as an accelerator (`accel`). If no `id` is provided, one will be created from the index. If no `accel` is provided, then the default value of 0 (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)) will be assigned to the item (which means it won't have any accelerator). See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

----

|void| **add_icon_radio_check_item**(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Same as [add_icon_check_item()](class_popupmenu.md), but uses a radio check button.

----

|void| **add_icon_radio_check_shortcut**(texture\: [Texture2D](class_texture2d.md), shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Same as [add_icon_check_shortcut()](class_popupmenu.md), but uses a radio check button.

----

|void| **add_icon_shortcut**(texture\: [Texture2D](class_texture2d.md), shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false, allow_echo\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Adds a new item and assigns the specified [Shortcut](class_shortcut.md) and icon `texture` to it. Sets the label of the checkbox to the [Shortcut](class_shortcut.md)'s name.

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

If `allow_echo` is `true`, the shortcut can be activated with echo events.

----

|void| **add_item**(label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Adds a new item with text `label`.

An `id` can optionally be provided, as well as an accelerator (`accel`). If no `id` is provided, one will be created from the index. If no `accel` is provided, then the default value of 0 (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)) will be assigned to the item (which means it won't have any accelerator). See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

**Note:** The provided `id` is used only in [id_pressed](class_popupmenu.md) and [id_focused](class_popupmenu.md) signals. It's not related to the `index` arguments in e.g. [set_item_checked()](class_popupmenu.md).

----

|void| **add_multistate_item**(label\: [String](class_string.md), max_states\: [int](class_int.md), default_state\: [int](class_int.md) = 0, id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Adds a new multistate item with text `label`.

Contrarily to normal binary items, multistate items can have more than two states, as defined by `max_states`. The default value is defined by `default_state`.

An `id` can optionally be provided, as well as an accelerator (`accel`). If no `id` is provided, one will be created from the index. If no `accel` is provided, then the default value of 0 (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)) will be assigned to the item (which means it won't have any accelerator). See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

```
func _ready():
    add_multistate_item("Item", 3, 0)

    index_pressed.connect(func(index: int):
            toggle_item_multistate(index)
            match get_item_multistate(index):
                0:
                    print("First state")
                1:
                    print("Second state")
                2:
                    print("Third state")
        )
```

**Note:** Multistate items don't update their state automatically and must be done manually. See [toggle_item_multistate()](class_popupmenu.md), [set_item_multistate()](class_popupmenu.md) and [get_item_multistate()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_radio_check_item**(label\: [String](class_string.md), id\: [int](class_int.md) = -1, accel\: [Key](class_@globalscope.md) = 0) [🔗](class_popupmenu.md)

Adds a new radio check button with text `label`.

An `id` can optionally be provided, as well as an accelerator (`accel`). If no `id` is provided, one will be created from the index. If no `accel` is provided, then the default value of 0 (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)) will be assigned to the item (which means it won't have any accelerator). See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_radio_check_shortcut**(shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Adds a new radio check button and assigns a [Shortcut](class_shortcut.md) to it. Sets the label of the checkbox to the [Shortcut](class_shortcut.md)'s name.

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually. See [set_item_checked()](class_popupmenu.md) for more info on how to control it.

----

|void| **add_separator**(label\: [String](class_string.md) = "", id\: [int](class_int.md) = -1) [🔗](class_popupmenu.md)

Adds a separator between items. Separators also occupy an index, which you can set by using the `id` parameter.

A `label` can optionally be provided, which will appear at the center of the separator.

----

|void| **add_shortcut**(shortcut\: [Shortcut](class_shortcut.md), id\: [int](class_int.md) = -1, global\: [bool](class_bool.md) = false, allow_echo\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Adds a [Shortcut](class_shortcut.md).

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

If `allow_echo` is `true`, the shortcut can be activated with echo events.

----

|void| **add_submenu_item**(label\: [String](class_string.md), submenu\: [String](class_string.md), id\: [int](class_int.md) = -1) [🔗](class_popupmenu.md)

**Deprecated:** Prefer using [add_submenu_node_item()](class_popupmenu.md) instead.

Adds an item that will act as a submenu of the parent **PopupMenu** node when clicked. The `submenu` argument must be the name of an existing **PopupMenu** that has been added as a child to this node. This submenu will be shown when the item is clicked, hovered for long enough, or activated using the `ui_select` or `ui_right` input actions.

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

----

|void| **add_submenu_node_item**(label\: [String](class_string.md), submenu\: [PopupMenu](class_popupmenu.md), id\: [int](class_int.md) = -1) [🔗](class_popupmenu.md)

Adds an item that will act as a submenu of the parent **PopupMenu** node when clicked. This submenu will be shown when the item is clicked, hovered for long enough, or activated using the `ui_select` or `ui_right` input actions.

`submenu` must be either child of this **PopupMenu** or has no parent node (in which case it will be automatically added as a child). If the `submenu` popup has another parent, this method will fail.

An `id` can optionally be provided. If no `id` is provided, one will be created from the index.

----

|void| **clear**(free_submenus\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Removes all items from the **PopupMenu**. If `free_submenus` is `true`, the submenu nodes are automatically freed.

----

[int](class_int.md) **get_focused_item**() |const| [🔗](class_popupmenu.md)

Returns the index of the currently focused item. Returns `-1` if no item is focused.

----

[Key](class_@globalscope.md) **get_item_accelerator**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the accelerator of the item at the given `index`. An accelerator is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. The return value is an integer which is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`). If no accelerator is defined for the specified `index`, [get_item_accelerator()](class_popupmenu.md) returns `0` (corresponding to [@GlobalScope.KEY_NONE](class_@globalscope.md)).

----

[AutoTranslateMode](class_node.md) **get_item_auto_translate_mode**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the auto translate mode of the item at the given `index`.

----

[Texture2D](class_texture2d.md) **get_item_icon**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the icon of the item at the given `index`.

----

[int](class_int.md) **get_item_icon_max_width**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the maximum allowed width of the icon for the item at the given `index`.

----

[Color](class_color.md) **get_item_icon_modulate**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns a [Color](class_color.md) modulating the item's icon at the given `index`.

----

[int](class_int.md) **get_item_id**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the ID of the item at the given `index`.

----

[int](class_int.md) **get_item_indent**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the horizontal offset of the item at the given `index`.

----

[int](class_int.md) **get_item_index**(id\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the index of the item containing the specified `id`. The index is automatically assigned to each item by the engine when added and represents the order items will be displayed.

----

[String](class_string.md) **get_item_language**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns item's text language code.

----

[Variant](class_variant.md) **get_item_metadata**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the metadata of the specified item, which might be of any type. You can set it with [set_item_metadata()](class_popupmenu.md), which provides a simple way of assigning context data to items.

----

[int](class_int.md) **get_item_multistate**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the state of the item at the given `index`.

----

[int](class_int.md) **get_item_multistate_max**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the max states of the item at the given `index`.

----

[Shortcut](class_shortcut.md) **get_item_shortcut**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the [Shortcut](class_shortcut.md) associated with the item at the given `index`.

----

[String](class_string.md) **get_item_submenu**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

**Deprecated:** Prefer using [get_item_submenu_node()](class_popupmenu.md) instead.

Returns the submenu name of the item at the given `index`. See [add_submenu_item()](class_popupmenu.md) for more info on how to add a submenu.

----

[PopupMenu](class_popupmenu.md) **get_item_submenu_node**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the submenu of the item at the given `index`, or `null` if no submenu was added. See [add_submenu_node_item()](class_popupmenu.md) for more info on how to add a submenu.

----

[String](class_string.md) **get_item_text**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the text of the item at the given `index`.

----

[TextDirection](class_control.md) **get_item_text_direction**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns item's text base writing direction.

----

[String](class_string.md) **get_item_tooltip**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns the tooltip associated with the item at the given `index`.

----

[bool](class_bool.md) **is_item_checkable**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the item at the given `index` is checkable in some way, i.e. if it has a checkbox or radio button.

**Note:** Checkable items just display a checkmark or radio button, but don't have any built-in checking behavior and must be checked/unchecked manually.

----

[bool](class_bool.md) **is_item_checked**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the item at the given `index` is checked.

----

[bool](class_bool.md) **is_item_disabled**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the item at the given `index` is disabled. When it is disabled it can't be selected, or its action invoked.

See [set_item_disabled()](class_popupmenu.md) for more info on how to disable an item.

----

[bool](class_bool.md) **is_item_indeterminate**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the item at the given `index` is in an indeterminate state. This only applies to checkable items and is represented visually by a horizontal line instead of a checkmark or radio button.

See [set_item_indeterminate()](class_popupmenu.md) for more info on how to set an item as indeterminate.

**Note:** Indeterminate items just display a horizontal line, but don't have any built-in behavior and must be set as indeterminate manually.

----

[bool](class_bool.md) **is_item_radio_checkable**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the item at the given `index` has radio button-style checkability.

**Note:** This is purely cosmetic; you must add the logic for checking/unchecking items in radio groups.

----

[bool](class_bool.md) **is_item_separator**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the item is a separator. If it is, it will be displayed as a line. See [add_separator()](class_popupmenu.md) for more info on how to add a separator.

----

[bool](class_bool.md) **is_item_shortcut_disabled**(index\: [int](class_int.md)) |const| [🔗](class_popupmenu.md)

Returns `true` if the specified item's shortcut is disabled.

----

[bool](class_bool.md) **is_native_menu**() |const| [🔗](class_popupmenu.md)

Returns `true` if the system native menu is supported and currently used by this **PopupMenu**.

----

[bool](class_bool.md) **is_system_menu**() |const| [🔗](class_popupmenu.md)

Returns `true` if the menu is bound to the special system menu.

----

|void| **remove_item**(index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Removes the item at the given `index` from the menu.

**Note:** The indices of items after the removed item will be shifted by one.

----

|void| **scroll_to_item**(index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Moves the scroll view to make the item at the given `index` visible.

----

|void| **set_focused_item**(index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Sets the currently focused item as the given `index`.

Passing `-1` as the index makes so that no item is focused.

----

|void| **set_item_accelerator**(index\: [int](class_int.md), accel\: [Key](class_@globalscope.md)) [🔗](class_popupmenu.md)

Sets the accelerator of the item at the given `index`. An accelerator is a keyboard shortcut that can be pressed to trigger the menu button even if it's not currently open. `accel` is generally a combination of [KeyModifierMask](class_@globalscope.md)s and [Key](class_@globalscope.md)s using bitwise OR such as `KEY_MASK_CTRL | KEY_A` (`Ctrl + A`).

----

|void| **set_item_as_checkable**(index\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Sets whether the item at the given `index` has a checkbox. If `false`, sets the type of the item to plain text.

**Note:** Checkable items just display a checkmark, but don't have any built-in checking behavior and must be checked/unchecked manually.

----

|void| **set_item_as_radio_checkable**(index\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Sets the type of the item at the given `index` to radio button. If `false`, sets the type of the item to plain text.

----

|void| **set_item_as_separator**(index\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Mark the item at the given `index` as a separator, which means that it would be displayed as a line. If `false`, sets the type of the item to plain text.

----

|void| **set_item_auto_translate_mode**(index\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) [🔗](class_popupmenu.md)

Sets the auto translate mode of the item at the given `index`.

Items use [Node.AUTO_TRANSLATE_MODE_INHERIT](class_node.md) by default, which uses the same auto translate mode as the **PopupMenu** itself.

----

|void| **set_item_checked**(index\: [int](class_int.md), checked\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Sets the checkstate status of the item at the given `index`.

----

|void| **set_item_disabled**(index\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Enables/disables the item at the given `index`. When it is disabled, it can't be selected and its action can't be invoked.

----

|void| **set_item_icon**(index\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_popupmenu.md)

Replaces the [Texture2D](class_texture2d.md) icon of the item at the given `index`.

----

|void| **set_item_icon_max_width**(index\: [int](class_int.md), width\: [int](class_int.md)) [🔗](class_popupmenu.md)

Sets the maximum allowed width of the icon for the item at the given `index`. This limit is applied on top of the default size of the icon and on top of [icon_max_width](class_popupmenu.md). The height is adjusted according to the icon's ratio.

----

|void| **set_item_icon_modulate**(index\: [int](class_int.md), modulate\: [Color](class_color.md)) [🔗](class_popupmenu.md)

Sets a modulating [Color](class_color.md) of the item's icon at the given `index`.

----

|void| **set_item_id**(index\: [int](class_int.md), id\: [int](class_int.md)) [🔗](class_popupmenu.md)

Sets the `id` of the item at the given `index`.

The `id` is used in [id_pressed](class_popupmenu.md) and [id_focused](class_popupmenu.md) signals.

----

|void| **set_item_indent**(index\: [int](class_int.md), indent\: [int](class_int.md)) [🔗](class_popupmenu.md)

Sets the horizontal offset of the item at the given `index`.

----

|void| **set_item_indeterminate**(index\: [int](class_int.md), indeterminate\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Sets the indeterminate status of the item at the given `index`. This only applies to checkable items and is represented visually by a horizontal line instead of a checkmark or radio button.

**Note:** Indeterminate items just display a horizontal line, but don't have any built-in behavior and must be set as indeterminate manually.

----

|void| **set_item_index**(index\: [int](class_int.md), target_index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Changes the index of the item at index `index` to be at index `target_index`. This can be used to move an item above other items. The moved item will keep the same ID, even if it was generated from the original index.

**Note:** The indices of any items between index `index` and index `target_index` will be shifted by one.

----

|void| **set_item_language**(index\: [int](class_int.md), language\: [String](class_string.md)) [🔗](class_popupmenu.md)

Sets the language code of the text for the item at the given index to `language`. This is used for line-breaking and text shaping algorithms. If `language` is empty, the current locale is used.

----

|void| **set_item_metadata**(index\: [int](class_int.md), metadata\: [Variant](class_variant.md)) [🔗](class_popupmenu.md)

Sets the metadata of an item, which may be of any type. You can later get it with [get_item_metadata()](class_popupmenu.md), which provides a simple way of assigning context data to items.

----

|void| **set_item_multistate**(index\: [int](class_int.md), state\: [int](class_int.md)) [🔗](class_popupmenu.md)

Sets the state of a multistate item. See [add_multistate_item()](class_popupmenu.md) for details.

----

|void| **set_item_multistate_max**(index\: [int](class_int.md), max_states\: [int](class_int.md)) [🔗](class_popupmenu.md)

Sets the max states of a multistate item. See [add_multistate_item()](class_popupmenu.md) for details.

----

|void| **set_item_shortcut**(index\: [int](class_int.md), shortcut\: [Shortcut](class_shortcut.md), global\: [bool](class_bool.md) = false) [🔗](class_popupmenu.md)

Sets a [Shortcut](class_shortcut.md) for the item at the given `index`.

----

|void| **set_item_shortcut_disabled**(index\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_popupmenu.md)

Disables the [Shortcut](class_shortcut.md) of the item at the given `index`.

----

|void| **set_item_submenu**(index\: [int](class_int.md), submenu\: [String](class_string.md)) [🔗](class_popupmenu.md)

**Deprecated:** Prefer using [set_item_submenu_node()](class_popupmenu.md) instead.

Sets the submenu of the item at the given `index`. The submenu is the name of a child **PopupMenu** node that would be shown when the item is clicked.

----

|void| **set_item_submenu_node**(index\: [int](class_int.md), submenu\: [PopupMenu](class_popupmenu.md)) [🔗](class_popupmenu.md)

Sets the submenu of the item at the given `index`. The submenu is a **PopupMenu** node that would be shown when the item is clicked. It must either be a child of this **PopupMenu** or has no parent (in which case it will be automatically added as a child). If the `submenu` popup has another parent, this method will fail.

----

|void| **set_item_text**(index\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_popupmenu.md)

Sets the text of the item at the given `index`.

----

|void| **set_item_text_direction**(index\: [int](class_int.md), direction\: [TextDirection](class_control.md)) [🔗](class_popupmenu.md)

Sets item's text base writing direction.

----

|void| **set_item_tooltip**(index\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_popupmenu.md)

Sets the [String](class_string.md) tooltip of the item at the given `index`.

----

|void| **toggle_item_checked**(index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Toggles the check state of the item at the given `index`.

----

|void| **toggle_item_multistate**(index\: [int](class_int.md)) [🔗](class_popupmenu.md)

Cycle to the next state of a multistate item. See [add_multistate_item()](class_popupmenu.md) for details.

----

## Theme Property Descriptions

[Color](class_color.md) **font_accelerator_color** = `Color(0.7, 0.7, 0.7, 0.8)` [🔗](class_popupmenu.md)

The text [Color](class_color.md) used for shortcuts and accelerators that show next to the menu item name when defined. See [get_item_accelerator()](class_popupmenu.md) for more info on accelerators.

----

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_popupmenu.md)

The default text [Color](class_color.md) for menu items' names.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.4, 0.4, 0.4, 0.8)` [🔗](class_popupmenu.md)

[Color](class_color.md) used for disabled menu items' text.

----

[Color](class_color.md) **font_hover_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_popupmenu.md)

[Color](class_color.md) used for the hovered text.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_popupmenu.md)

The tint of text outline of the menu item.

----

[Color](class_color.md) **font_separator_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_popupmenu.md)

[Color](class_color.md) used for labeled separators' text. See [add_separator()](class_popupmenu.md).

----

[Color](class_color.md) **font_separator_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_popupmenu.md)

The tint of text outline of the labeled separator.

----

[int](class_int.md) **gutter_compact** = `1` [🔗](class_popupmenu.md)

If not `0`, the icon gutter will be merged with the checkbox gutter when possible. This acts as a boolean.

----

[int](class_int.md) **h_separation** = `4` [🔗](class_popupmenu.md)

The horizontal space between the item's elements.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_popupmenu.md)

The maximum allowed width of the item's icon. This limit is applied on top of the default size of the icon, but before the value set with [set_item_icon_max_width()](class_popupmenu.md). The height is adjusted according to the icon's ratio.

----

[int](class_int.md) **indent** = `10` [🔗](class_popupmenu.md)

Width of the single indentation level.

----

[int](class_int.md) **item_end_padding** = `2` [🔗](class_popupmenu.md)

Horizontal padding to the right of the items (or left, in RTL layout).

----

[int](class_int.md) **item_start_padding** = `2` [🔗](class_popupmenu.md)

Horizontal padding to the left of the items (or right, in RTL layout).

----

[int](class_int.md) **outline_size** = `0` [🔗](class_popupmenu.md)

The size of the item text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_popupmenu.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **search_bar_separation** = `4` [🔗](class_popupmenu.md)

The vertical space between search bar and menu items.

----

[int](class_int.md) **separator_outline_size** = `0` [🔗](class_popupmenu.md)

The size of the labeled separator text outline.

----

[int](class_int.md) **v_separation** = `4` [🔗](class_popupmenu.md)

The vertical space between each menu item.

----

[Font](class_font.md) **font** [🔗](class_popupmenu.md)

[Font](class_font.md) used for the menu items.

----

[Font](class_font.md) **font_separator** [🔗](class_popupmenu.md)

[Font](class_font.md) used for the labeled separator.

----

[int](class_int.md) **font_separator_size** [🔗](class_popupmenu.md)

Font size of the labeled separator.

----

[int](class_int.md) **font_size** [🔗](class_popupmenu.md)

Font size of the menu items.

----

[Texture2D](class_texture2d.md) **checked** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the checked checkbox items.

----

[Texture2D](class_texture2d.md) **checked_disabled** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the checked checkbox items when they are disabled.

----

[Texture2D](class_texture2d.md) **indeterminate** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the indeterminate checkbox items.

----

[Texture2D](class_texture2d.md) **indeterminate_disabled** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the indeterminate checkbox items when they are disabled.

----

[Texture2D](class_texture2d.md) **radio_checked** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the checked radio button items.

----

[Texture2D](class_texture2d.md) **radio_checked_disabled** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the checked radio button items when they are disabled.

----

[Texture2D](class_texture2d.md) **radio_unchecked** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the unchecked radio button items.

----

[Texture2D](class_texture2d.md) **radio_unchecked_disabled** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the unchecked radio button items when they are disabled.

----

[Texture2D](class_texture2d.md) **search** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the search bar's search icon.

----

[Texture2D](class_texture2d.md) **submenu** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the submenu arrow (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **submenu_mirrored** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the submenu arrow (for right-to-left layouts).

----

[Texture2D](class_texture2d.md) **unchecked** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the unchecked checkbox items.

----

[Texture2D](class_texture2d.md) **unchecked_disabled** [🔗](class_popupmenu.md)

[Texture2D](class_texture2d.md) icon for the unchecked checkbox items when they are disabled.

----

[AudioStream](class_audiostream.md) **item_activated_disabled_sound** [🔗](class_popupmenu.md)

Played when activating a disabled item is attempted.

----

[AudioStream](class_audiostream.md) **item_activated_sound** [🔗](class_popupmenu.md)

Played when an item is activated.

----

[AudioStream](class_audiostream.md) **item_hovered_sound** [🔗](class_popupmenu.md)

Played when an item is hovered. Disabled items do not play a hover sound.

----

[StyleBox](class_stylebox.md) **hover** [🔗](class_popupmenu.md)

[StyleBox](class_stylebox.md) displayed when the **PopupMenu** item is hovered.

----

[StyleBox](class_stylebox.md) **labeled_separator_left** [🔗](class_popupmenu.md)

[StyleBox](class_stylebox.md) for the left side of labeled separator. See [add_separator()](class_popupmenu.md).

----

[StyleBox](class_stylebox.md) **labeled_separator_right** [🔗](class_popupmenu.md)

[StyleBox](class_stylebox.md) for the right side of labeled separator. See [add_separator()](class_popupmenu.md).

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_popupmenu.md)

[StyleBox](class_stylebox.md) for the background panel.

----

[StyleBox](class_stylebox.md) **separator** [🔗](class_popupmenu.md)

[StyleBox](class_stylebox.md) used for the separators. See [add_separator()](class_popupmenu.md).
