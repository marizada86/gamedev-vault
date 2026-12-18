---
title: "OptionButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_optionbutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_optionbutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_optionbutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4722175cca7825757540b63bbfe5908f5392c028c5b561d68e10cfeab4035f59
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OptionButton

**Inherits:** [Button](class_button.md) **<** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A button that brings up a dropdown with selectable options when pressed.

## Description

**OptionButton** is a type of button that brings up a dropdown with selectable items when pressed. The item selected becomes the "current" item and is displayed as the button text.

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

**Note:** The IDs used for items are limited to signed 32-bit integers, not the full 64 bits of [int](class_int.md). These have a range of `-2^31` to `2^31 - 1`, that is, `-2147483648` to `2147483647`.

**Note:** The [Button.text](class_button.md) and [Button.icon](class_button.md) properties are set automatically based on the selected item. They shouldn't be changed manually.

## Properties

| [ActionMode](class_basebutton.md) | action_mode | `0` (overrides [BaseButton](class_basebutton.md)) |
| --- | --- | --- |
| [HorizontalAlignment](class_@globalscope.md) | alignment | `0` (overrides [Button](class_button.md)) |
| [bool](class_bool.md) | [allow_reselect](class_optionbutton.md) | `false` |
| [bool](class_bool.md) | [fit_to_longest_item](class_optionbutton.md) | `true` |
| [int](class_int.md) | [item_count](class_optionbutton.md) | `0` |
| [bool](class_bool.md) | [popup/item_{index}/disabled](class_optionbutton.md) | `false` |
| [Texture2D](class_texture2d.md) | [popup/item_{index}/icon](class_optionbutton.md) |  |
| [int](class_int.md) | [popup/item_{index}/id](class_optionbutton.md) | `0` |
| [bool](class_bool.md) | [popup/item_{index}/separator](class_optionbutton.md) | `false` |
| [String](class_string.md) | [popup/item_{index}/text](class_optionbutton.md) | `""` |
| [bool](class_bool.md) | [search_bar_enabled](class_optionbutton.md) | `false` |
| [bool](class_bool.md) | [search_bar_fuzzy_search_enabled](class_optionbutton.md) | `true` |
| [int](class_int.md) | [search_bar_fuzzy_search_max_misses](class_optionbutton.md) | `2` |
| [int](class_int.md) | [search_bar_min_item_count](class_optionbutton.md) | `0` |
| [int](class_int.md) | [selected](class_optionbutton.md) | `-1` |
| [bool](class_bool.md) | toggle_mode | `true` (overrides [BaseButton](class_basebutton.md)) |

## Methods

| \|void\| | [add_icon_item](class_optionbutton.md)(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1) |
| --- | --- |
| \|void\| | [add_item](class_optionbutton.md)(label\: [String](class_string.md), id\: [int](class_int.md) = -1) |
| \|void\| | [add_separator](class_optionbutton.md)(text\: [String](class_string.md) = "") |
| \|void\| | [clear](class_optionbutton.md)() |
| [AutoTranslateMode](class_node.md) | [get_item_auto_translate_mode](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_item_icon](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_id](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_item_index](class_optionbutton.md)(id\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_item_metadata](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_text](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_tooltip](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [PopupMenu](class_popupmenu.md) | [get_popup](class_optionbutton.md)() \|const\| |
| [int](class_int.md) | [get_selectable_item](class_optionbutton.md)(from_last\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [get_selected_id](class_optionbutton.md)() \|const\| |
| [Variant](class_variant.md) | [get_selected_metadata](class_optionbutton.md)() \|const\| |
| [bool](class_bool.md) | [has_selectable_items](class_optionbutton.md)() \|const\| |
| [bool](class_bool.md) | [is_item_disabled](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_separator](class_optionbutton.md)(idx\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_item](class_optionbutton.md)(idx\: [int](class_int.md)) |
| \|void\| | [select](class_optionbutton.md)(idx\: [int](class_int.md)) |
| \|void\| | [set_disable_shortcuts](class_optionbutton.md)(disabled\: [bool](class_bool.md)) |
| \|void\| | [set_item_auto_translate_mode](class_optionbutton.md)(idx\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) |
| \|void\| | [set_item_disabled](class_optionbutton.md)(idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_item_icon](class_optionbutton.md)(idx\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_item_id](class_optionbutton.md)(idx\: [int](class_int.md), id\: [int](class_int.md)) |
| \|void\| | [set_item_metadata](class_optionbutton.md)(idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) |
| \|void\| | [set_item_text](class_optionbutton.md)(idx\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_item_tooltip](class_optionbutton.md)(idx\: [int](class_int.md), tooltip\: [String](class_string.md)) |
| \|void\| | [show_popup](class_optionbutton.md)() |

## Theme Properties

| [int](class_int.md) | [arrow_margin](class_optionbutton.md) | `4` |
| --- | --- | --- |
| [int](class_int.md) | [modulate_arrow](class_optionbutton.md) | `0` |
| [Texture2D](class_texture2d.md) | [arrow](class_optionbutton.md) |  |

----

## Signals

**item_focused**(index\: [int](class_int.md)) [🔗](class_optionbutton.md)

Emitted when the user navigates to an item using the [ProjectSettings.input/ui_up](class_projectsettings.md) or [ProjectSettings.input/ui_down](class_projectsettings.md) input actions. The index of the item focused is passed as argument.

----

**item_selected**(index\: [int](class_int.md)) [🔗](class_optionbutton.md)

Emitted when the current item has been changed by the user. The index of the item selected is passed as argument.

[allow_reselect](class_optionbutton.md) must be enabled to reselect an item.

----

## Property Descriptions

[bool](class_bool.md) **allow_reselect** = `false` [🔗](class_optionbutton.md)

- |void| **set_allow_reselect**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_reselect**()

If `true`, the currently selected item can be selected again.

----

[bool](class_bool.md) **fit_to_longest_item** = `true` [🔗](class_optionbutton.md)

- |void| **set_fit_to_longest_item**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_fit_to_longest_item**()

If `true`, minimum size will be determined by the longest item's width, instead of the currently selected one's. It will also take the popup's margins into account, making the button match its total width.

**Note:** For performance reasons, the minimum size doesn't update immediately when adding, removing or modifying items.

----

[int](class_int.md) **item_count** = `0` [🔗](class_optionbutton.md)

- |void| **set_item_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_item_count**()

The number of items to select from.

----

[bool](class_bool.md) **popup/item_{index}/disabled** = `false` [🔗](class_optionbutton.md)

If `true`, the item at `index` is disabled.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[Texture2D](class_texture2d.md) **popup/item_{index}/icon** [🔗](class_optionbutton.md)

The icon of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[int](class_int.md) **popup/item_{index}/id** = `0` [🔗](class_optionbutton.md)

The ID of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **popup/item_{index}/separator** = `false` [🔗](class_optionbutton.md)

If `true`, the item at `index` is a separator.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[String](class_string.md) **popup/item_{index}/text** = `""` [🔗](class_optionbutton.md)

The text of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **search_bar_enabled** = `false` [🔗](class_optionbutton.md)

- |void| **set_search_bar_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_search_bar_enabled**()

If `true`, shows a search bar at the top of the [PopupMenu](class_popupmenu.md) for filtering items. See [search_bar_min_item_count](class_optionbutton.md) for dynamically controlling its visibility based on the number of items.

----

[bool](class_bool.md) **search_bar_fuzzy_search_enabled** = `true` [🔗](class_optionbutton.md)

- |void| **set_search_bar_fuzzy_search_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_search_bar_fuzzy_search_enabled**()

If `true`, enables fuzzy searching in the [PopupMenu](class_popupmenu.md) search bar. This allows the search results to include items that almost match the search query, as well items that match the individual characters of the search query, but not in sequence.

Use [search_bar_fuzzy_search_max_misses](class_optionbutton.md) to set the maximum number of mismatches allowed in the search results.

----

[int](class_int.md) **search_bar_fuzzy_search_max_misses** = `2` [🔗](class_optionbutton.md)

- |void| **set_search_bar_fuzzy_search_max_misses**(value\: [int](class_int.md))
- [int](class_int.md) **get_search_bar_fuzzy_search_max_misses**()

Sets the maximum number of mismatches allowed in each search result when fuzzy searching is enabled for the [PopupMenu](class_popupmenu.md) search bar. Any item with more mismatches will be hidden from the search results.

----

[int](class_int.md) **search_bar_min_item_count** = `0` [🔗](class_optionbutton.md)

- |void| **set_search_bar_min_item_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_search_bar_min_item_count**()

Sets the minimum number of items required for the [PopupMenu](class_popupmenu.md) search bar to be visible. [search_bar_enabled](class_optionbutton.md) must be `true` for this to have any effect.

----

[int](class_int.md) **selected** = `-1` [🔗](class_optionbutton.md)

- [int](class_int.md) **get_selected**()

The index of the currently selected item, or `-1` if no item is selected.

----

## Method Descriptions

|void| **add_icon_item**(texture\: [Texture2D](class_texture2d.md), label\: [String](class_string.md), id\: [int](class_int.md) = -1) [🔗](class_optionbutton.md)

Adds an item, with a `texture` icon, text `label` and (optionally) `id`. If no `id` is passed, the item index will be used as the item's ID. New items are appended at the end.

**Note:** The item will be selected if there are no other items.

----

|void| **add_item**(label\: [String](class_string.md), id\: [int](class_int.md) = -1) [🔗](class_optionbutton.md)

Adds an item, with text `label` and (optionally) `id`. If no `id` is passed, the item index will be used as the item's ID. New items are appended at the end.

**Note:** The item will be selected if there are no other items.

----

|void| **add_separator**(text\: [String](class_string.md) = "") [🔗](class_optionbutton.md)

Adds a separator to the list of items. Separators help to group items, and can optionally be given a `text` header. A separator also gets an index assigned, and is appended at the end of the item list.

----

|void| **clear**() [🔗](class_optionbutton.md)

Clears all the items in the **OptionButton**.

----

[AutoTranslateMode](class_node.md) **get_item_auto_translate_mode**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns the auto translate mode of the item at index `idx`.

----

[Texture2D](class_texture2d.md) **get_item_icon**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns the icon of the item at index `idx`.

----

[int](class_int.md) **get_item_id**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns the ID of the item at index `idx`.

----

[int](class_int.md) **get_item_index**(id\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns the index of the item with the given `id`.

----

[Variant](class_variant.md) **get_item_metadata**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Retrieves the metadata of an item. Metadata may be any type and can be used to store extra information about an item, such as an external string ID.

----

[String](class_string.md) **get_item_text**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns the text of the item at index `idx`.

----

[String](class_string.md) **get_item_tooltip**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns the tooltip of the item at index `idx`.

----

[PopupMenu](class_popupmenu.md) **get_popup**() |const| [🔗](class_optionbutton.md)

Returns the [PopupMenu](class_popupmenu.md) contained in this button.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

[int](class_int.md) **get_selectable_item**(from_last\: [bool](class_bool.md) = false) |const| [🔗](class_optionbutton.md)

Returns the index of the first item which is not disabled, or marked as a separator. If `from_last` is `true`, the items will be searched in reverse order.

Returns `-1` if no item is found.

----

[int](class_int.md) **get_selected_id**() |const| [🔗](class_optionbutton.md)

Returns the ID of the selected item, or `-1` if no item is selected.

----

[Variant](class_variant.md) **get_selected_metadata**() |const| [🔗](class_optionbutton.md)

Gets the metadata of the selected item. Metadata for items can be set using [set_item_metadata()](class_optionbutton.md).

----

[bool](class_bool.md) **has_selectable_items**() |const| [🔗](class_optionbutton.md)

Returns `true` if this button contains at least one item which is not disabled, or marked as a separator.

----

[bool](class_bool.md) **is_item_disabled**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns `true` if the item at index `idx` is disabled.

----

[bool](class_bool.md) **is_item_separator**(idx\: [int](class_int.md)) |const| [🔗](class_optionbutton.md)

Returns `true` if the item at index `idx` is marked as a separator.

----

|void| **remove_item**(idx\: [int](class_int.md)) [🔗](class_optionbutton.md)

Removes the item at index `idx`.

----

|void| **select**(idx\: [int](class_int.md)) [🔗](class_optionbutton.md)

Selects an item by index and makes it the current item. This will work even if the item is disabled.

Passing `-1` as the index deselects any currently selected item.

----

|void| **set_disable_shortcuts**(disabled\: [bool](class_bool.md)) [🔗](class_optionbutton.md)

If `true`, shortcuts are disabled and cannot be used to trigger the button.

----

|void| **set_item_auto_translate_mode**(idx\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) [🔗](class_optionbutton.md)

Sets the auto translate mode of the item at index `idx`.

Items use [Node.AUTO_TRANSLATE_MODE_INHERIT](class_node.md) by default, which uses the same auto translate mode as the **OptionButton** itself.

----

|void| **set_item_disabled**(idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_optionbutton.md)

Sets whether the item at index `idx` is disabled.

Disabled items are drawn differently in the dropdown and are not selectable by the user. If the current selected item is set as disabled, it will remain selected.

----

|void| **set_item_icon**(idx\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_optionbutton.md)

Sets the icon of the item at index `idx`.

----

|void| **set_item_id**(idx\: [int](class_int.md), id\: [int](class_int.md)) [🔗](class_optionbutton.md)

Sets the ID of the item at index `idx`.

----

|void| **set_item_metadata**(idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) [🔗](class_optionbutton.md)

Sets the metadata of an item. Metadata may be of any type and can be used to store extra information about an item, such as an external string ID.

----

|void| **set_item_text**(idx\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_optionbutton.md)

Sets the text of the item at index `idx`.

----

|void| **set_item_tooltip**(idx\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_optionbutton.md)

Sets the tooltip of the item at index `idx`.

----

|void| **show_popup**() [🔗](class_optionbutton.md)

Adjusts popup position and sizing for the **OptionButton**, then shows the [PopupMenu](class_popupmenu.md). Prefer this over using `get_popup().popup()`.

----

## Theme Property Descriptions

[int](class_int.md) **arrow_margin** = `4` [🔗](class_optionbutton.md)

The horizontal space between the arrow icon and the right edge of the button.

----

[int](class_int.md) **modulate_arrow** = `0` [🔗](class_optionbutton.md)

If different than `0`, the arrow icon will be modulated to the font color.

----

[Texture2D](class_texture2d.md) **arrow** [🔗](class_optionbutton.md)

The arrow icon to be drawn on the right end of the button.
