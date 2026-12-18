---
title: "ItemList"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_itemlist.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_itemlist.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_itemlist.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 412a1f9e298c9e891b42b01d786f0e7358aefc07c48b6f701abf1a17075c6f32
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ItemList

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A vertical list of selectable items with one or multiple columns.

## Description

This control provides a vertical list of selectable items that may be in a single or in multiple columns, with each item having options for text and an icon. Tooltips are supported and may be different for every item in the list.

Selectable items in the list may be selected or deselected and multiple selection may be enabled. Selection with right mouse button may also be enabled to allow use of popup context menus. Items may also be "activated" by double-clicking them or by pressing `Enter`.

Item text only supports single-line strings. Newline characters (e.g. `\n`) in the string won't produce a newline. Text wrapping is enabled in [ICON_MODE_TOP](class_itemlist.md) mode, but the column's width is adjusted to fully fit its content by default. You need to set [fixed_column_width](class_itemlist.md) greater than zero to wrap the text.

All `set_*` methods allow negative item indices, i.e. `-1` to access the last item, `-2` to select the second-to-last item, and so on.

**Incremental search:** Like [PopupMenu](class_popupmenu.md) and [Tree](class_tree.md), **ItemList** supports searching within the list while the control is focused. Press a key that matches the first letter of an item's name to select the first item starting with the given letter. After that point, there are two ways to perform incremental search: 1) Press the same key again before the timeout duration to select the next item starting with the same letter. 2) Press letter keys that match the rest of the word before the timeout duration to match to select the item in question directly. Both of these actions will be reset to the beginning of the list if the timeout duration has passed since the last keystroke was registered. You can adjust the timeout duration by changing [ProjectSettings.gui/timers/incremental_search_max_interval_msec](class_projectsettings.md).

## Properties

| [bool](class_bool.md) | [allow_reselect](class_itemlist.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [allow_rmb_select](class_itemlist.md) | `false` |
| [bool](class_bool.md) | [allow_search](class_itemlist.md) | `true` |
| [bool](class_bool.md) | [auto_height](class_itemlist.md) | `false` |
| [bool](class_bool.md) | [auto_width](class_itemlist.md) | `false` |
| [bool](class_bool.md) | clip_contents | `true` (overrides [Control](class_control.md)) |
| [int](class_int.md) | [fixed_column_width](class_itemlist.md) | `0` |
| [Vector2i](class_vector2i.md) | [fixed_icon_size](class_itemlist.md) | `Vector2i(0, 0)` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [IconMode](class_itemlist.md) | [icon_mode](class_itemlist.md) | `1` |
| [float](class_float.md) | [icon_scale](class_itemlist.md) | `1.0` |
| [int](class_int.md) | [item_count](class_itemlist.md) | `0` |
| [bool](class_bool.md) | [item_{index}/disabled](class_itemlist.md) | `false` |
| [Texture2D](class_texture2d.md) | [item_{index}/icon](class_itemlist.md) |  |
| [bool](class_bool.md) | [item_{index}/selectable](class_itemlist.md) | `true` |
| [String](class_string.md) | [item_{index}/text](class_itemlist.md) | `""` |
| [int](class_int.md) | [max_columns](class_itemlist.md) | `1` |
| [int](class_int.md) | [max_text_lines](class_itemlist.md) | `1` |
| [bool](class_bool.md) | [same_column_width](class_itemlist.md) | `false` |
| [ScrollHintMode](class_itemlist.md) | [scroll_hint_mode](class_itemlist.md) | `0` |
| [SelectMode](class_itemlist.md) | [select_mode](class_itemlist.md) | `0` |
| [OverrunBehavior](class_textserver.md) | [text_overrun_behavior](class_itemlist.md) | `3` |
| [bool](class_bool.md) | [tile_scroll_hint](class_itemlist.md) | `false` |
| [bool](class_bool.md) | [wraparound_items](class_itemlist.md) | `true` |

## Methods

| [int](class_int.md) | [add_icon_item](class_itemlist.md)(icon\: [Texture2D](class_texture2d.md), selectable\: [bool](class_bool.md) = true) |
| --- | --- |
| [int](class_int.md) | [add_item](class_itemlist.md)(text\: [String](class_string.md), icon\: [Texture2D](class_texture2d.md) = null, selectable\: [bool](class_bool.md) = true) |
| \|void\| | [center_on_current](class_itemlist.md)(center_verically\: [bool](class_bool.md) = true, center_horizontally\: [bool](class_bool.md) = true) |
| \|void\| | [clear](class_itemlist.md)() |
| \|void\| | [deselect](class_itemlist.md)(idx\: [int](class_int.md)) |
| \|void\| | [deselect_all](class_itemlist.md)() |
| \|void\| | [ensure_current_is_visible](class_itemlist.md)() |
| \|void\| | [force_update_list_size](class_itemlist.md)() |
| [HScrollBar](class_hscrollbar.md) | [get_h_scroll_bar](class_itemlist.md)() |
| [int](class_int.md) | [get_item_at_position](class_itemlist.md)(position\: [Vector2](class_vector2.md), exact\: [bool](class_bool.md) = false) \|const\| |
| [AutoTranslateMode](class_node.md) | [get_item_auto_translate_mode](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_item_custom_bg_color](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_item_custom_fg_color](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_item_icon](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_item_icon_modulate](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_item_icon_region](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_language](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_item_metadata](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_item_rect](class_itemlist.md)(idx\: [int](class_int.md), expand\: [bool](class_bool.md) = true) \|const\| |
| [String](class_string.md) | [get_item_text](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [TextDirection](class_control.md) | [get_item_text_direction](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_item_tooltip](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_selected_items](class_itemlist.md)() |
| [VScrollBar](class_vscrollbar.md) | [get_v_scroll_bar](class_itemlist.md)() |
| [bool](class_bool.md) | [is_anything_selected](class_itemlist.md)() |
| [bool](class_bool.md) | [is_item_disabled](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_icon_transposed](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_selectable](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_item_tooltip_enabled](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_selected](class_itemlist.md)(idx\: [int](class_int.md)) \|const\| |
| \|void\| | [move_item](class_itemlist.md)(from_idx\: [int](class_int.md), to_idx\: [int](class_int.md)) |
| \|void\| | [remove_item](class_itemlist.md)(idx\: [int](class_int.md)) |
| \|void\| | [select](class_itemlist.md)(idx\: [int](class_int.md), single\: [bool](class_bool.md) = true) |
| \|void\| | [set_item_auto_translate_mode](class_itemlist.md)(idx\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) |
| \|void\| | [set_item_custom_bg_color](class_itemlist.md)(idx\: [int](class_int.md), custom_bg_color\: [Color](class_color.md)) |
| \|void\| | [set_item_custom_fg_color](class_itemlist.md)(idx\: [int](class_int.md), custom_fg_color\: [Color](class_color.md)) |
| \|void\| | [set_item_disabled](class_itemlist.md)(idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_item_icon](class_itemlist.md)(idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_item_icon_modulate](class_itemlist.md)(idx\: [int](class_int.md), modulate\: [Color](class_color.md)) |
| \|void\| | [set_item_icon_region](class_itemlist.md)(idx\: [int](class_int.md), rect\: [Rect2](class_rect2.md)) |
| \|void\| | [set_item_icon_transposed](class_itemlist.md)(idx\: [int](class_int.md), transposed\: [bool](class_bool.md)) |
| \|void\| | [set_item_language](class_itemlist.md)(idx\: [int](class_int.md), language\: [String](class_string.md)) |
| \|void\| | [set_item_metadata](class_itemlist.md)(idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) |
| \|void\| | [set_item_selectable](class_itemlist.md)(idx\: [int](class_int.md), selectable\: [bool](class_bool.md)) |
| \|void\| | [set_item_text](class_itemlist.md)(idx\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_item_text_direction](class_itemlist.md)(idx\: [int](class_int.md), direction\: [TextDirection](class_control.md)) |
| \|void\| | [set_item_tooltip](class_itemlist.md)(idx\: [int](class_int.md), tooltip\: [String](class_string.md)) |
| \|void\| | [set_item_tooltip_enabled](class_itemlist.md)(idx\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [sort_items_by_text](class_itemlist.md)() |

## Theme Properties

| [Color](class_color.md) | [font_color](class_itemlist.md) | `Color(0.65, 0.65, 0.65, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_disabled_color](class_itemlist.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_disabled_hovered_color](class_itemlist.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_hovered_color](class_itemlist.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hovered_selected_color](class_itemlist.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_outline_color](class_itemlist.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_selected_color](class_itemlist.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [guide_color](class_itemlist.md) | `Color(0.7, 0.7, 0.7, 0.25)` |
| [Color](class_color.md) | [scroll_hint_color](class_itemlist.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [h_separation](class_itemlist.md) | `4` |
| [int](class_int.md) | [icon_margin](class_itemlist.md) | `4` |
| [int](class_int.md) | [line_separation](class_itemlist.md) | `2` |
| [int](class_int.md) | [outline_size](class_itemlist.md) | `0` |
| [int](class_int.md) | [scrollbar_h_separation](class_itemlist.md) | `4` |
| [int](class_int.md) | [scrollbar_margin_bottom](class_itemlist.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_left](class_itemlist.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_right](class_itemlist.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_top](class_itemlist.md) | `-1` |
| [int](class_int.md) | [v_separation](class_itemlist.md) | `4` |
| [Font](class_font.md) | [font](class_itemlist.md) |  |
| [int](class_int.md) | [font_size](class_itemlist.md) |  |
| [Texture2D](class_texture2d.md) | [scroll_hint](class_itemlist.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_itemlist.md) |  |
| [AudioStream](class_audiostream.md) | [item_hovered_sound](class_itemlist.md) |  |
| [AudioStream](class_audiostream.md) | [item_selected_disabled_sound](class_itemlist.md) |  |
| [AudioStream](class_audiostream.md) | [item_selected_sound](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [cursor](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [cursor_unfocused](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [disabled](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [disabled_hovered](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [hovered](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [hovered_selected](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [hovered_selected_focus](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [selected](class_itemlist.md) |  |
| [StyleBox](class_stylebox.md) | [selected_focus](class_itemlist.md) |  |

----

## Signals

**empty_clicked**(at_position\: [Vector2](class_vector2.md), mouse_button_index\: [int](class_int.md)) [🔗](class_itemlist.md)

Emitted when any mouse click is issued within the rect of the list but on empty space.

`at_position` is the click position in this control's local coordinate system.

----

**item_activated**(index\: [int](class_int.md)) [🔗](class_itemlist.md)

Emitted when specified list item is activated via double-clicking or by pressing `Enter`.

----

**item_clicked**(index\: [int](class_int.md), at_position\: [Vector2](class_vector2.md), mouse_button_index\: [int](class_int.md)) [🔗](class_itemlist.md)

Emitted when specified list item has been clicked with any mouse button.

`at_position` is the click position in this control's local coordinate system.

----

**item_selected**(index\: [int](class_int.md)) [🔗](class_itemlist.md)

Emitted when specified item has been selected. Only applicable in single selection mode.

[allow_reselect](class_itemlist.md) must be enabled to reselect an item.

----

**multi_selected**(index\: [int](class_int.md), selected\: [bool](class_bool.md)) [🔗](class_itemlist.md)

Emitted when a multiple selection is altered on a list allowing multiple selection.

----

## Enumerations

enum **IconMode**: [🔗](class_itemlist.md)

[IconMode](class_itemlist.md) **ICON_MODE_TOP** = `0`

Icon is drawn above the text.

[IconMode](class_itemlist.md) **ICON_MODE_LEFT** = `1`

Icon is drawn to the left of the text.

----

enum **SelectMode**: [🔗](class_itemlist.md)

[SelectMode](class_itemlist.md) **SELECT_SINGLE** = `0`

Only allow selecting a single item.

[SelectMode](class_itemlist.md) **SELECT_MULTI** = `1`

Allows selecting multiple items by holding `Ctrl` or `Shift`.

[SelectMode](class_itemlist.md) **SELECT_TOGGLE** = `2`

Allows selecting multiple items by toggling them on and off.

----

enum **ScrollHintMode**: [🔗](class_itemlist.md)

[ScrollHintMode](class_itemlist.md) **SCROLL_HINT_MODE_DISABLED** = `0`

Scroll hints will never be shown.

[ScrollHintMode](class_itemlist.md) **SCROLL_HINT_MODE_BOTH** = `1`

Scroll hints will be shown at the top and bottom.

[ScrollHintMode](class_itemlist.md) **SCROLL_HINT_MODE_TOP** = `2`

Only the top scroll hint will be shown.

[ScrollHintMode](class_itemlist.md) **SCROLL_HINT_MODE_BOTTOM** = `3`

Only the bottom scroll hint will be shown.

----

## Property Descriptions

[bool](class_bool.md) **allow_reselect** = `false` [🔗](class_itemlist.md)

- |void| **set_allow_reselect**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_reselect**()

If `true`, the currently selected item can be selected again.

----

[bool](class_bool.md) **allow_rmb_select** = `false` [🔗](class_itemlist.md)

- |void| **set_allow_rmb_select**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_rmb_select**()

If `true`, right mouse button click can select items.

----

[bool](class_bool.md) **allow_search** = `true` [🔗](class_itemlist.md)

- |void| **set_allow_search**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_search**()

If `true`, allows navigating the **ItemList** with letter keys through incremental search.

----

[bool](class_bool.md) **auto_height** = `false` [🔗](class_itemlist.md)

- |void| **set_auto_height**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_auto_height**()

If `true`, the control will automatically resize the height to fit its content.

----

[bool](class_bool.md) **auto_width** = `false` [🔗](class_itemlist.md)

- |void| **set_auto_width**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_auto_width**()

If `true`, the control will automatically resize the width to fit its content.

----

[int](class_int.md) **fixed_column_width** = `0` [🔗](class_itemlist.md)

- |void| **set_fixed_column_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_fixed_column_width**()

The width all columns will be adjusted to.

A value of zero disables the adjustment, each item will have a width equal to the width of its content and the columns will have an uneven width.

----

[Vector2i](class_vector2i.md) **fixed_icon_size** = `Vector2i(0, 0)` [🔗](class_itemlist.md)

- |void| **set_fixed_icon_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_fixed_icon_size**()

The size all icons will be adjusted to.

If either X or Y component is not greater than zero, icon size won't be affected.

----

[IconMode](class_itemlist.md) **icon_mode** = `1` [🔗](class_itemlist.md)

- |void| **set_icon_mode**(value\: [IconMode](class_itemlist.md))
- [IconMode](class_itemlist.md) **get_icon_mode**()

The icon position, whether above or to the left of the text. See the [IconMode](class_itemlist.md) constants.

----

[float](class_float.md) **icon_scale** = `1.0` [🔗](class_itemlist.md)

- |void| **set_icon_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_icon_scale**()

The scale of icon applied after [fixed_icon_size](class_itemlist.md) and transposing takes effect.

----

[int](class_int.md) **item_count** = `0` [🔗](class_itemlist.md)

- |void| **set_item_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_item_count**()

The number of items currently in the list.

----

[bool](class_bool.md) **item_{index}/disabled** = `false` [🔗](class_itemlist.md)

If `true`, the item at `index` is disabled.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[Texture2D](class_texture2d.md) **item_{index}/icon** [🔗](class_itemlist.md)

The icon of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[bool](class_bool.md) **item_{index}/selectable** = `true` [🔗](class_itemlist.md)

If `true`, the item at `index` is selectable.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[String](class_string.md) **item_{index}/text** = `""` [🔗](class_itemlist.md)

The text of the item at `index`.

**Note:** `index` is a value in the `0 .. item_count - 1` range.

----

[int](class_int.md) **max_columns** = `1` [🔗](class_itemlist.md)

- |void| **set_max_columns**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_columns**()

Maximum columns the list will have.

If greater than zero, the content will be split among the specified columns.

A value of zero means unlimited columns, i.e. all items will be put in the same row.

----

[int](class_int.md) **max_text_lines** = `1` [🔗](class_itemlist.md)

- |void| **set_max_text_lines**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_text_lines**()

Maximum lines of text allowed in each item. Space will be reserved even when there is not enough lines of text to display.

**Note:** This property takes effect only when [icon_mode](class_itemlist.md) is [ICON_MODE_TOP](class_itemlist.md). To make the text wrap, [fixed_column_width](class_itemlist.md) should be greater than zero.

----

[bool](class_bool.md) **same_column_width** = `false` [🔗](class_itemlist.md)

- |void| **set_same_column_width**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_same_column_width**()

Whether all columns will have the same width.

If `true`, the width is equal to the largest column width of all columns.

----

[ScrollHintMode](class_itemlist.md) **scroll_hint_mode** = `0` [🔗](class_itemlist.md)

- |void| **set_scroll_hint_mode**(value\: [ScrollHintMode](class_itemlist.md))
- [ScrollHintMode](class_itemlist.md) **get_scroll_hint_mode**()

The way which scroll hints (indicators that show that the content can still be scrolled in a certain direction) will be shown.

----

[SelectMode](class_itemlist.md) **select_mode** = `0` [🔗](class_itemlist.md)

- |void| **set_select_mode**(value\: [SelectMode](class_itemlist.md))
- [SelectMode](class_itemlist.md) **get_select_mode**()

Allows single or multiple item selection. See the [SelectMode](class_itemlist.md) constants.

----

[OverrunBehavior](class_textserver.md) **text_overrun_behavior** = `3` [🔗](class_itemlist.md)

- |void| **set_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**()

The clipping behavior when the text exceeds an item's bounding rectangle.

----

[bool](class_bool.md) **tile_scroll_hint** = `false` [🔗](class_itemlist.md)

- |void| **set_tile_scroll_hint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_hint_tiled**()

If `true`, the scroll hint texture will be tiled instead of stretched. See [scroll_hint_mode](class_itemlist.md).

----

[bool](class_bool.md) **wraparound_items** = `true` [🔗](class_itemlist.md)

- |void| **set_wraparound_items**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **has_wraparound_items**()

If `true`, the control will automatically move items into a new row to fit its content. See also [HFlowContainer](class_hflowcontainer.md) for this behavior.

If `false`, the control will add a horizontal scrollbar to make all items visible.

----

## Method Descriptions

[int](class_int.md) **add_icon_item**(icon\: [Texture2D](class_texture2d.md), selectable\: [bool](class_bool.md) = true) [🔗](class_itemlist.md)

Adds an item to the item list with no text, only an icon. Returns the index of an added item.

----

[int](class_int.md) **add_item**(text\: [String](class_string.md), icon\: [Texture2D](class_texture2d.md) = null, selectable\: [bool](class_bool.md) = true) [🔗](class_itemlist.md)

Adds an item to the item list with specified text. Returns the index of an added item.

Specify an `icon`, or use `null` as the `icon` for a list item with no icon.

If `selectable` is `true`, the list item will be selectable.

----

|void| **center_on_current**(center_verically\: [bool](class_bool.md) = true, center_horizontally\: [bool](class_bool.md) = true) [🔗](class_itemlist.md)

Ensures the currently selected item (the first selected item if multiple selection is enabled) is visible, adjusting the scroll position as necessary to place the item at the center of the list if possible. See also [ensure_current_is_visible()](class_itemlist.md).

Fails and prints an error if both arguments are `false`.

----

|void| **clear**() [🔗](class_itemlist.md)

Removes all items from the list.

----

|void| **deselect**(idx\: [int](class_int.md)) [🔗](class_itemlist.md)

Ensures the item associated with the specified index is not selected.

----

|void| **deselect_all**() [🔗](class_itemlist.md)

Ensures there are no items selected.

----

|void| **ensure_current_is_visible**() [🔗](class_itemlist.md)

Ensures the currently selected item (the first selected item if multiple selection is enabled) is visible, adjusting the scroll position as necessary. See also [center_on_current()](class_itemlist.md).

----

|void| **force_update_list_size**() [🔗](class_itemlist.md)

Forces an update to the list size based on its items. This happens automatically whenever size of the items, or other relevant settings like [auto_height](class_itemlist.md), change. The method can be used to trigger the update ahead of next drawing pass.

----

[HScrollBar](class_hscrollbar.md) **get_h_scroll_bar**() [🔗](class_itemlist.md)

Returns the horizontal scrollbar.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

[int](class_int.md) **get_item_at_position**(position\: [Vector2](class_vector2.md), exact\: [bool](class_bool.md) = false) |const| [🔗](class_itemlist.md)

Returns the item index at the given `position`.

When there is no item at that point, -1 will be returned if `exact` is `true`, and the closest item index will be returned otherwise.

**Note:** The returned value is unreliable if called right after modifying the **ItemList**, before it redraws in the next frame.

----

[AutoTranslateMode](class_node.md) **get_item_auto_translate_mode**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns item's auto translate mode.

----

[Color](class_color.md) **get_item_custom_bg_color**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the custom background color of the item specified by `idx` index.

----

[Color](class_color.md) **get_item_custom_fg_color**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the custom foreground color of the item specified by `idx` index.

----

[Texture2D](class_texture2d.md) **get_item_icon**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the icon associated with the specified index.

----

[Color](class_color.md) **get_item_icon_modulate**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns a [Color](class_color.md) modulating item's icon at the specified index.

----

[Rect2](class_rect2.md) **get_item_icon_region**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the region of item's icon used. The whole icon will be used if the region has no area.

----

[String](class_string.md) **get_item_language**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns item's text language code.

----

[Variant](class_variant.md) **get_item_metadata**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the metadata value of the specified index.

----

[Rect2](class_rect2.md) **get_item_rect**(idx\: [int](class_int.md), expand\: [bool](class_bool.md) = true) |const| [🔗](class_itemlist.md)

Returns the position and size of the item with the specified index, in the coordinate system of the **ItemList** node. If `expand` is `true` the last column expands to fill the rest of the row.

**Note:** The returned value is unreliable if called right after modifying the **ItemList**, before it redraws in the next frame.

----

[String](class_string.md) **get_item_text**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the text associated with the specified index.

----

[TextDirection](class_control.md) **get_item_text_direction**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns item's text base writing direction.

----

[String](class_string.md) **get_item_tooltip**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns the tooltip hint associated with the specified index.

----

[PackedInt32Array](class_packedint32array.md) **get_selected_items**() [🔗](class_itemlist.md)

Returns an array with the indexes of the selected items.

----

[VScrollBar](class_vscrollbar.md) **get_v_scroll_bar**() [🔗](class_itemlist.md)

Returns the vertical scrollbar.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

[bool](class_bool.md) **is_anything_selected**() [🔗](class_itemlist.md)

Returns `true` if one or more items are selected.

----

[bool](class_bool.md) **is_item_disabled**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns `true` if the item at the specified index is disabled.

----

[bool](class_bool.md) **is_item_icon_transposed**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns `true` if the item icon will be drawn transposed, i.e. the X and Y axes are swapped.

----

[bool](class_bool.md) **is_item_selectable**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns `true` if the item at the specified index is selectable.

----

[bool](class_bool.md) **is_item_tooltip_enabled**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns `true` if the tooltip is enabled for specified item index.

----

[bool](class_bool.md) **is_selected**(idx\: [int](class_int.md)) |const| [🔗](class_itemlist.md)

Returns `true` if the item at the specified index is currently selected.

----

|void| **move_item**(from_idx\: [int](class_int.md), to_idx\: [int](class_int.md)) [🔗](class_itemlist.md)

Moves item from index `from_idx` to `to_idx`.

----

|void| **remove_item**(idx\: [int](class_int.md)) [🔗](class_itemlist.md)

Removes the item specified by `idx` index from the list.

----

|void| **select**(idx\: [int](class_int.md), single\: [bool](class_bool.md) = true) [🔗](class_itemlist.md)

Selects the item at the specified index.

**Note:** This method does not trigger the item selection signal.

----

|void| **set_item_auto_translate_mode**(idx\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) [🔗](class_itemlist.md)

Sets the auto translate mode of the item associated with the specified index.

Items use [Node.AUTO_TRANSLATE_MODE_INHERIT](class_node.md) by default, which uses the same auto translate mode as the **ItemList** itself.

----

|void| **set_item_custom_bg_color**(idx\: [int](class_int.md), custom_bg_color\: [Color](class_color.md)) [🔗](class_itemlist.md)

Sets the background color of the item specified by `idx` index to the specified [Color](class_color.md).

----

|void| **set_item_custom_fg_color**(idx\: [int](class_int.md), custom_fg_color\: [Color](class_color.md)) [🔗](class_itemlist.md)

Sets the foreground color of the item specified by `idx` index to the specified [Color](class_color.md).

----

|void| **set_item_disabled**(idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_itemlist.md)

Disables (or enables) the item at the specified index.

Disabled items cannot be selected and do not trigger activation signals (when double-clicking or pressing `Enter`).

----

|void| **set_item_icon**(idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_itemlist.md)

Sets (or replaces) the icon's [Texture2D](class_texture2d.md) associated with the specified index.

----

|void| **set_item_icon_modulate**(idx\: [int](class_int.md), modulate\: [Color](class_color.md)) [🔗](class_itemlist.md)

Sets a modulating [Color](class_color.md) of the item associated with the specified index.

----

|void| **set_item_icon_region**(idx\: [int](class_int.md), rect\: [Rect2](class_rect2.md)) [🔗](class_itemlist.md)

Sets the region of item's icon used. The whole icon will be used if the region has no area.

----

|void| **set_item_icon_transposed**(idx\: [int](class_int.md), transposed\: [bool](class_bool.md)) [🔗](class_itemlist.md)

Sets whether the item icon will be drawn transposed.

----

|void| **set_item_language**(idx\: [int](class_int.md), language\: [String](class_string.md)) [🔗](class_itemlist.md)

Sets the language code of the text for the item at the given index to `language`. This is used for line-breaking and text shaping algorithms. If `language` is empty, the current locale is used.

----

|void| **set_item_metadata**(idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) [🔗](class_itemlist.md)

Sets a value (of any type) to be stored with the item associated with the specified index.

----

|void| **set_item_selectable**(idx\: [int](class_int.md), selectable\: [bool](class_bool.md)) [🔗](class_itemlist.md)

Allows or disallows selection of the item associated with the specified index.

----

|void| **set_item_text**(idx\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_itemlist.md)

Sets text of the item associated with the specified index.

----

|void| **set_item_text_direction**(idx\: [int](class_int.md), direction\: [TextDirection](class_control.md)) [🔗](class_itemlist.md)

Sets item's text base writing direction.

----

|void| **set_item_tooltip**(idx\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_itemlist.md)

Sets the tooltip hint for the item associated with the specified index.

----

|void| **set_item_tooltip_enabled**(idx\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_itemlist.md)

Sets whether the tooltip hint is enabled for specified item index.

----

|void| **sort_items_by_text**() [🔗](class_itemlist.md)

Sorts items in the list by their text.

----

## Theme Property Descriptions

[Color](class_color.md) **font_color** = `Color(0.65, 0.65, 0.65, 1)` [🔗](class_itemlist.md)

Default text [Color](class_color.md) of the item.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_itemlist.md)

Text [Color](class_color.md) used when the item is disabled.

----

[Color](class_color.md) **font_disabled_hovered_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_itemlist.md)

Text [Color](class_color.md) used when the item is disabled and hovered.

----

[Color](class_color.md) **font_hovered_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_itemlist.md)

Text [Color](class_color.md) used when the item is hovered and not selected yet.

----

[Color](class_color.md) **font_hovered_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_itemlist.md)

Text [Color](class_color.md) used when the item is hovered and selected.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_itemlist.md)

The tint of text outline of the item.

----

[Color](class_color.md) **font_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_itemlist.md)

Text [Color](class_color.md) used when the item is selected, but not hovered.

----

[Color](class_color.md) **guide_color** = `Color(0.7, 0.7, 0.7, 0.25)` [🔗](class_itemlist.md)

[Color](class_color.md) of the guideline. The guideline is a line drawn between each row of items.

----

[Color](class_color.md) **scroll_hint_color** = `Color(0, 0, 0, 1)` [🔗](class_itemlist.md)

[Color](class_color.md) used to modulate the [scroll_hint](class_itemlist.md) texture.

----

[int](class_int.md) **h_separation** = `4` [🔗](class_itemlist.md)

The horizontal spacing between items.

----

[int](class_int.md) **icon_margin** = `4` [🔗](class_itemlist.md)

The spacing between item's icon and text.

----

[int](class_int.md) **line_separation** = `2` [🔗](class_itemlist.md)

The vertical spacing between each line of text.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_itemlist.md)

The size of the item text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_itemlist.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **scrollbar_h_separation** = `4` [🔗](class_itemlist.md)

The horizontal separation of items and the vertical scrollbar.

----

[int](class_int.md) **scrollbar_margin_bottom** = `-1` [🔗](class_itemlist.md)

The bottom margin of the horizontal scrollbar. When negative, uses [panel](class_itemlist.md)'s bottom margin.

----

[int](class_int.md) **scrollbar_margin_left** = `-1` [🔗](class_itemlist.md)

The left margin of the horizontal scrollbar. When negative, uses [panel](class_itemlist.md)'s left margin.

----

[int](class_int.md) **scrollbar_margin_right** = `-1` [🔗](class_itemlist.md)

The right margin of the horizontal scrollbar. When negative, uses [panel](class_itemlist.md)'s right margin.

----

[int](class_int.md) **scrollbar_margin_top** = `-1` [🔗](class_itemlist.md)

The top margin of the horizontal scrollbar. When negative, uses [panel](class_itemlist.md)'s top margin.

----

[int](class_int.md) **v_separation** = `4` [🔗](class_itemlist.md)

The vertical spacing between items.

----

[Font](class_font.md) **font** [🔗](class_itemlist.md)

[Font](class_font.md) of the item's text.

----

[int](class_int.md) **font_size** [🔗](class_itemlist.md)

Font size of the item's text.

----

[Texture2D](class_texture2d.md) **scroll_hint** [🔗](class_itemlist.md)

The indicator that will be shown when the content can still be scrolled. See [scroll_hint_mode](class_itemlist.md).

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_itemlist.md)

Played when this **ItemList** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **item_hovered_sound** [🔗](class_itemlist.md)

Played when an item is hovered. Disabled items do not play a hover sound.

----

[AudioStream](class_audiostream.md) **item_selected_disabled_sound** [🔗](class_itemlist.md)

Played when selecting a disabled item is attempted.

----

[AudioStream](class_audiostream.md) **item_selected_sound** [🔗](class_itemlist.md)

Played when an item is selected.

----

[StyleBox](class_stylebox.md) **cursor** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) used for the cursor, when the **ItemList** is being focused.

----

[StyleBox](class_stylebox.md) **cursor_unfocused** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) used for the cursor, when the **ItemList** is not being focused.

----

[StyleBox](class_stylebox.md) **disabled** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for items that are disabled.

----

[StyleBox](class_stylebox.md) **disabled_hovered** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for items that are disabled, hovered, but not selected.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_itemlist.md)

The focused style for the **ItemList**, drawn on top of everything.

----

[StyleBox](class_stylebox.md) **hovered** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for the hovered, but not selected items.

----

[StyleBox](class_stylebox.md) **hovered_selected** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for the hovered and selected items, used when the **ItemList** is not being focused.

----

[StyleBox](class_stylebox.md) **hovered_selected_focus** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for the hovered and selected items, used when the **ItemList** is being focused.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_itemlist.md)

The background style for the **ItemList**.

----

[StyleBox](class_stylebox.md) **selected** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for the selected items, used when the **ItemList** is not being focused.

----

[StyleBox](class_stylebox.md) **selected_focus** [🔗](class_itemlist.md)

[StyleBox](class_stylebox.md) for the selected items, used when the **ItemList** is being focused.
