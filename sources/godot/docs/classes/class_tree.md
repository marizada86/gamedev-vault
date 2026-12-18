---
title: "Tree"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tree.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tree.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tree.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7cfe93cbb459d90926d084c7cb3c38029f3ced1f36716d92ee19c80b25015219
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Tree

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control used to show a set of internal [TreeItem](class_treeitem.md)s in a hierarchical structure.

## Description

A control used to show a set of internal [TreeItem](class_treeitem.md)s in a hierarchical structure. The tree items can be selected, expanded and collapsed. The tree can have multiple columns with custom controls like [LineEdit](class_lineedit.md)s, buttons and popups. It can be useful for structured displays and interactions.

Trees are built via code, using [TreeItem](class_treeitem.md) objects to create the structure. They have a single root, but multiple roots can be simulated with [hide_root](class_tree.md):

```gdscript
func _ready():
    var tree = Tree.new()
    var root = tree.create_item()
    tree.hide_root = true
    var child1 = tree.create_item(root)
    var child2 = tree.create_item(root)
    var subchild1 = tree.create_item(child1)
    subchild1.set_text(0, "Subchild1")
```

```csharp
public override void _Ready()
{
    var tree = new Tree();
    TreeItem root = tree.CreateItem();
    tree.HideRoot = true;
    TreeItem child1 = tree.CreateItem(root);
    TreeItem child2 = tree.CreateItem(root);
    TreeItem subchild1 = tree.CreateItem(child1);
    subchild1.SetText(0, "Subchild1");
}
```

To iterate over all the [TreeItem](class_treeitem.md) objects in a **Tree** object, use [TreeItem.get_next()](class_treeitem.md) and [TreeItem.get_first_child()](class_treeitem.md) after getting the root through [get_root()](class_tree.md). You can use [Object.free()](class_object.md) on a [TreeItem](class_treeitem.md) to remove it from the **Tree**.

**Incremental search:** Like [ItemList](class_itemlist.md) and [PopupMenu](class_popupmenu.md), **Tree** supports searching within the list while the control is focused. Press a key that matches the first letter of an item's name to select the first item starting with the given letter. After that point, there are two ways to perform incremental search: 1) Press the same key again before the timeout duration to select the next item starting with the same letter. 2) Press letter keys that match the rest of the word before the timeout duration to match to select the item in question directly. Both of these actions will be reset to the beginning of the list if the timeout duration has passed since the last keystroke was registered. You can adjust the timeout duration by changing [ProjectSettings.gui/timers/incremental_search_max_interval_msec](class_projectsettings.md).

## Properties

| [bool](class_bool.md) | [allow_reselect](class_tree.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [allow_rmb_select](class_tree.md) | `false` |
| [bool](class_bool.md) | [allow_search](class_tree.md) | `true` |
| [bool](class_bool.md) | [auto_tooltip](class_tree.md) | `true` |
| [bool](class_bool.md) | clip_contents | `true` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [column_titles_visible](class_tree.md) | `false` |
| [int](class_int.md) | [columns](class_tree.md) | `1` |
| [int](class_int.md) | [drop_mode_flags](class_tree.md) | `0` |
| [bool](class_bool.md) | [enable_drag_unfolding](class_tree.md) | `true` |
| [bool](class_bool.md) | [enable_recursive_folding](class_tree.md) | `true` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [hide_folding](class_tree.md) | `false` |
| [bool](class_bool.md) | [hide_root](class_tree.md) | `false` |
| [ScrollHintMode](class_tree.md) | [scroll_hint_mode](class_tree.md) | `0` |
| [bool](class_bool.md) | [scroll_horizontal_enabled](class_tree.md) | `true` |
| [bool](class_bool.md) | [scroll_vertical_enabled](class_tree.md) | `true` |
| [SelectMode](class_tree.md) | [select_mode](class_tree.md) | `0` |
| [bool](class_bool.md) | [tile_scroll_hint](class_tree.md) | `false` |

## Methods

| \|void\| | [clear](class_tree.md)() |
| --- | --- |
| [TreeItem](class_treeitem.md) | [create_item](class_tree.md)(parent\: [TreeItem](class_treeitem.md) = null, index\: [int](class_int.md) = -1) |
| \|void\| | [deselect_all](class_tree.md)() |
| [bool](class_bool.md) | [edit_selected](class_tree.md)(force_edit\: [bool](class_bool.md) = false) |
| \|void\| | [ensure_cursor_is_visible](class_tree.md)() |
| [int](class_int.md) | [get_button_id_at_position](class_tree.md)(position\: [Vector2](class_vector2.md)) \|const\| |
| [int](class_int.md) | [get_column_at_position](class_tree.md)(position\: [Vector2](class_vector2.md)) \|const\| |
| [int](class_int.md) | [get_column_expand_ratio](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_column_title](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [HorizontalAlignment](class_@globalscope.md) | [get_column_title_alignment](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [TextDirection](class_control.md) | [get_column_title_direction](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_column_title_language](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_column_title_tooltip_text](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_column_width](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_custom_drawing_canvas_item](class_tree.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_custom_popup_rect](class_tree.md)() \|const\| |
| [int](class_int.md) | [get_drop_section_at_position](class_tree.md)(position\: [Vector2](class_vector2.md)) \|const\| |
| [TreeItem](class_treeitem.md) | [get_edited](class_tree.md)() \|const\| |
| [int](class_int.md) | [get_edited_column](class_tree.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_item_area_rect](class_tree.md)(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md) = -1, button_index\: [int](class_int.md) = -1) \|const\| |
| [TreeItem](class_treeitem.md) | [get_item_at_position](class_tree.md)(position\: [Vector2](class_vector2.md)) \|const\| |
| [TreeItem](class_treeitem.md) | [get_next_selected](class_tree.md)(from\: [TreeItem](class_treeitem.md)) |
| [int](class_int.md) | [get_pressed_button](class_tree.md)() \|const\| |
| [TreeItem](class_treeitem.md) | [get_root](class_tree.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_scroll](class_tree.md)() \|const\| |
| [TreeItem](class_treeitem.md) | [get_selected](class_tree.md)() \|const\| |
| [int](class_int.md) | [get_selected_column](class_tree.md)() \|const\| |
| [bool](class_bool.md) | [is_column_clipping_content](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_column_expanding](class_tree.md)(column\: [int](class_int.md)) \|const\| |
| \|void\| | [scroll_to_item](class_tree.md)(item\: [TreeItem](class_treeitem.md), center_on_item\: [bool](class_bool.md) = false) |
| \|void\| | [set_column_clip_content](class_tree.md)(column\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_column_custom_minimum_width](class_tree.md)(column\: [int](class_int.md), min_width\: [int](class_int.md)) |
| \|void\| | [set_column_expand](class_tree.md)(column\: [int](class_int.md), expand\: [bool](class_bool.md)) |
| \|void\| | [set_column_expand_ratio](class_tree.md)(column\: [int](class_int.md), ratio\: [int](class_int.md)) |
| \|void\| | [set_column_title](class_tree.md)(column\: [int](class_int.md), title\: [String](class_string.md)) |
| \|void\| | [set_column_title_alignment](class_tree.md)(column\: [int](class_int.md), title_alignment\: [HorizontalAlignment](class_@globalscope.md)) |
| \|void\| | [set_column_title_direction](class_tree.md)(column\: [int](class_int.md), direction\: [TextDirection](class_control.md)) |
| \|void\| | [set_column_title_language](class_tree.md)(column\: [int](class_int.md), language\: [String](class_string.md)) |
| \|void\| | [set_column_title_tooltip_text](class_tree.md)(column\: [int](class_int.md), tooltip_text\: [String](class_string.md)) |
| \|void\| | [set_selected](class_tree.md)(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md)) |

## Theme Properties

| [Color](class_color.md) | [children_hl_line_color](class_tree.md) | `Color(0.27, 0.27, 0.27, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [custom_button_font_highlight](class_tree.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [drop_on_item_color](class_tree.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [drop_position_color](class_tree.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_color](class_tree.md) | `Color(0.7, 0.7, 0.7, 1)` |
| [Color](class_color.md) | [font_disabled_color](class_tree.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_hovered_color](class_tree.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hovered_dimmed_color](class_tree.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_hovered_selected_color](class_tree.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_outline_color](class_tree.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_selected_color](class_tree.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [guide_color](class_tree.md) | `Color(0.7, 0.7, 0.7, 0.25)` |
| [Color](class_color.md) | [parent_hl_line_color](class_tree.md) | `Color(0.27, 0.27, 0.27, 1)` |
| [Color](class_color.md) | [relationship_line_color](class_tree.md) | `Color(0.27, 0.27, 0.27, 1)` |
| [Color](class_color.md) | [scroll_hint_color](class_tree.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [title_button_color](class_tree.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [int](class_int.md) | [button_margin](class_tree.md) | `4` |
| [int](class_int.md) | [check_h_separation](class_tree.md) | `4` |
| [int](class_int.md) | [children_hl_line_width](class_tree.md) | `1` |
| [int](class_int.md) | [dragging_unfold_wait_msec](class_tree.md) | `500` |
| [int](class_int.md) | [draw_guides](class_tree.md) | `1` |
| [int](class_int.md) | [draw_relationship_lines](class_tree.md) | `0` |
| [int](class_int.md) | [h_separation](class_tree.md) | `4` |
| [int](class_int.md) | [icon_h_separation](class_tree.md) | `4` |
| [int](class_int.md) | [icon_max_width](class_tree.md) | `0` |
| [int](class_int.md) | [inner_item_margin_bottom](class_tree.md) | `0` |
| [int](class_int.md) | [inner_item_margin_left](class_tree.md) | `0` |
| [int](class_int.md) | [inner_item_margin_right](class_tree.md) | `0` |
| [int](class_int.md) | [inner_item_margin_top](class_tree.md) | `0` |
| [int](class_int.md) | [item_margin](class_tree.md) | `16` |
| [int](class_int.md) | [outline_size](class_tree.md) | `0` |
| [int](class_int.md) | [parent_hl_line_margin](class_tree.md) | `0` |
| [int](class_int.md) | [parent_hl_line_width](class_tree.md) | `1` |
| [int](class_int.md) | [relationship_line_width](class_tree.md) | `1` |
| [int](class_int.md) | [scroll_border](class_tree.md) | `4` |
| [int](class_int.md) | [scroll_max_sticky_items](class_tree.md) | `0` |
| [int](class_int.md) | [scroll_speed](class_tree.md) | `12` |
| [int](class_int.md) | [scrollbar_h_separation](class_tree.md) | `4` |
| [int](class_int.md) | [scrollbar_margin_bottom](class_tree.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_left](class_tree.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_right](class_tree.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_top](class_tree.md) | `-1` |
| [int](class_int.md) | [scrollbar_v_separation](class_tree.md) | `4` |
| [int](class_int.md) | [v_separation](class_tree.md) | `4` |
| [Font](class_font.md) | [font](class_tree.md) |  |
| [Font](class_font.md) | [title_button_font](class_tree.md) |  |
| [int](class_int.md) | [font_size](class_tree.md) |  |
| [int](class_int.md) | [title_button_font_size](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [arrow](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [arrow_collapsed](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [arrow_collapsed_mirrored](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [checked](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [checked_disabled](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [indeterminate](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [indeterminate_disabled](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [scroll_hint](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [select_arrow](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [unchecked_disabled](class_tree.md) |  |
| [Texture2D](class_texture2d.md) | [updown](class_tree.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_tree.md) |  |
| [AudioStream](class_audiostream.md) | [item_hovered_sound](class_tree.md) |  |
| [AudioStream](class_audiostream.md) | [item_selected_sound](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [button_hover](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [button_pressed](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [cursor](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [cursor_unfocused](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [custom_button](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [custom_button_hover](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [custom_button_pressed](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [hovered](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [hovered_dimmed](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [hovered_selected](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [hovered_selected_focus](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [selected](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [selected_focus](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [title_button_hover](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [title_button_normal](class_tree.md) |  |
| [StyleBox](class_stylebox.md) | [title_button_pressed](class_tree.md) |  |

----

## Signals

**button_clicked**(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md), id\: [int](class_int.md), mouse_button_index\: [int](class_int.md)) [🔗](class_tree.md)

Emitted when a button on the tree was pressed (see [TreeItem.add_button()](class_treeitem.md)).

----

**cell_selected**() [🔗](class_tree.md)

Emitted when a cell is selected.

----

**check_propagated_to_item**(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md)) [🔗](class_tree.md)

Emitted when [TreeItem.propagate_check()](class_treeitem.md) is called. Connect to this signal to process the items that are affected when [TreeItem.propagate_check()](class_treeitem.md) is invoked. The order that the items affected will be processed is as follows: the item that invoked the method, children of that item, and finally parents of that item.

----

**column_title_clicked**(column\: [int](class_int.md), mouse_button_index\: [int](class_int.md)) [🔗](class_tree.md)

Emitted when a column's title is clicked with either [@GlobalScope.MOUSE_BUTTON_LEFT](class_@globalscope.md) or [@GlobalScope.MOUSE_BUTTON_RIGHT](class_@globalscope.md).

----

**custom_item_clicked**(mouse_button_index\: [int](class_int.md)) [🔗](class_tree.md)

Emitted when an item with [TreeItem.CELL_MODE_CUSTOM](class_treeitem.md) is clicked with a mouse button.

----

**custom_popup_edited**(arrow_clicked\: [bool](class_bool.md)) [🔗](class_tree.md)

Emitted when a cell with the [TreeItem.CELL_MODE_CUSTOM](class_treeitem.md) is clicked to be edited.

----

**empty_clicked**(click_position\: [Vector2](class_vector2.md), mouse_button_index\: [int](class_int.md)) [🔗](class_tree.md)

Emitted when a mouse button is clicked in the empty space of the tree.

----

**item_activated**() [🔗](class_tree.md)

Emitted when an item is double-clicked, or selected with a `ui_accept` input event (e.g. using `Enter` or `Space` on the keyboard).

----

**item_collapsed**(item\: [TreeItem](class_treeitem.md)) [🔗](class_tree.md)

Emitted when an item is expanded or collapsed by clicking on the folding arrow or through code.

**Note:** Despite its name, this signal is also emitted when an item is expanded.

----

**item_edited**() [🔗](class_tree.md)

Emitted when an item is edited.

----

**item_icon_double_clicked**() [🔗](class_tree.md)

Emitted when an item's icon is double-clicked. For a signal that emits when any part of the item is double-clicked, see [item_activated](class_tree.md).

----

**item_mouse_selected**(mouse_position\: [Vector2](class_vector2.md), mouse_button_index\: [int](class_int.md)) [🔗](class_tree.md)

Emitted when an item is selected with a mouse button.

----

**item_selected**() [🔗](class_tree.md)

Emitted when an item is selected.

----

**multi_selected**(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md), selected\: [bool](class_bool.md)) [🔗](class_tree.md)

Emitted instead of [item_selected](class_tree.md) if [select_mode](class_tree.md) is set to [SELECT_MULTI](class_tree.md).

----

**nothing_selected**() [🔗](class_tree.md)

Emitted when a left mouse button click does not select any item.

----

## Enumerations

enum **SelectMode**: [🔗](class_tree.md)

[SelectMode](class_tree.md) **SELECT_SINGLE** = `0`

Allows selection of a single cell at a time. From the perspective of items, only a single item is allowed to be selected. And there is only one column selected in the selected item.

The focus cursor is always hidden in this mode, but it is positioned at the current selection, making the currently selected item the currently focused item.

[SelectMode](class_tree.md) **SELECT_ROW** = `1`

Allows selection of a single row at a time. From the perspective of items, only a single items is allowed to be selected. And all the columns are selected in the selected item.

The focus cursor is always hidden in this mode, but it is positioned at the first column of the current selection, making the currently selected item the currently focused item.

[SelectMode](class_tree.md) **SELECT_MULTI** = `2`

Allows selection of multiple cells at the same time. From the perspective of items, multiple items are allowed to be selected. And there can be multiple columns selected in each selected item.

The focus cursor is visible in this mode, the item or column under the cursor is not necessarily selected.

----

enum **DropModeFlags**: [🔗](class_tree.md)

[DropModeFlags](class_tree.md) **DROP_MODE_DISABLED** = `0`

Disables all drop sections.

**Note:** This is the default flag, it has no effect when combined with other flags.

[DropModeFlags](class_tree.md) **DROP_MODE_ON_ITEM** = `1`

Enables the "on item" drop section. This drop section covers the entire item.

When combined with [DROP_MODE_INBETWEEN](class_tree.md), this drop section halves in height and stays centered vertically.

[DropModeFlags](class_tree.md) **DROP_MODE_INBETWEEN** = `2`

Enables "above item" and "below item" drop sections. The "above item" drop section covers the top half of the item, while the "below item" drop section covers the bottom half, and extends downward to the left of any children.

When combined with [DROP_MODE_ON_ITEM](class_tree.md), these drop sections halve in height and stay at the top and bottom respectively.

----

enum **ScrollHintMode**: [🔗](class_tree.md)

[ScrollHintMode](class_tree.md) **SCROLL_HINT_MODE_DISABLED** = `0`

Scroll hints will never be shown.

[ScrollHintMode](class_tree.md) **SCROLL_HINT_MODE_BOTH** = `1`

Scroll hints will be shown at the top and bottom.

[ScrollHintMode](class_tree.md) **SCROLL_HINT_MODE_TOP** = `2`

Only the top scroll hint will be shown.

[ScrollHintMode](class_tree.md) **SCROLL_HINT_MODE_BOTTOM** = `3`

Only the bottom scroll hint will be shown.

----

## Property Descriptions

[bool](class_bool.md) **allow_reselect** = `false` [🔗](class_tree.md)

- |void| **set_allow_reselect**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_reselect**()

If `true`, the currently selected cell may be selected again.

----

[bool](class_bool.md) **allow_rmb_select** = `false` [🔗](class_tree.md)

- |void| **set_allow_rmb_select**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_rmb_select**()

If `true`, a right mouse button click can select items.

----

[bool](class_bool.md) **allow_search** = `true` [🔗](class_tree.md)

- |void| **set_allow_search**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_allow_search**()

If `true`, allows navigating the **Tree** with letter keys through incremental search.

----

[bool](class_bool.md) **auto_tooltip** = `true` [🔗](class_tree.md)

- |void| **set_auto_tooltip**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_tooltip_enabled**()

If `true`, tree items with no tooltip assigned display their text as their tooltip. See also [TreeItem.get_tooltip_text()](class_treeitem.md) and [TreeItem.get_button_tooltip_text()](class_treeitem.md).

----

[bool](class_bool.md) **column_titles_visible** = `false` [🔗](class_tree.md)

- |void| **set_column_titles_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_column_titles_visible**()

If `true`, column titles are visible.

----

[int](class_int.md) **columns** = `1` [🔗](class_tree.md)

- |void| **set_columns**(value\: [int](class_int.md))
- [int](class_int.md) **get_columns**()

The number of columns.

Prints an error and does not allow setting the columns during mouse selection.

----

[int](class_int.md) **drop_mode_flags** = `0` [🔗](class_tree.md)

- |void| **set_drop_mode_flags**(value\: [int](class_int.md))
- [int](class_int.md) **get_drop_mode_flags**()

The drop mode as an OR combination of flags. See [DropModeFlags](class_tree.md) constants. Once dropping is done, reverts to [DROP_MODE_DISABLED](class_tree.md). Setting this during [Control._can_drop_data()](class_control.md) is recommended.

This controls the drop sections, i.e. the decision and drawing of possible drop locations based on the mouse position.

----

[bool](class_bool.md) **enable_drag_unfolding** = `true` [🔗](class_tree.md)

- |void| **set_enable_drag_unfolding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drag_unfolding_enabled**()

If `true`, tree items will unfold when hovered over during a drag-and-drop. The delay for when this happens is dictated by [dragging_unfold_wait_msec](class_tree.md).

----

[bool](class_bool.md) **enable_recursive_folding** = `true` [🔗](class_tree.md)

- |void| **set_enable_recursive_folding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_recursive_folding_enabled**()

If `true`, recursive folding is enabled for this **Tree**. Holding down `Shift` while clicking the fold arrow or using `ui_right`/`ui_left` shortcuts collapses or uncollapses the [TreeItem](class_treeitem.md) and all its descendants.

----

[bool](class_bool.md) **hide_folding** = `false` [🔗](class_tree.md)

- |void| **set_hide_folding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_folding_hidden**()

If `true`, the folding arrow is hidden.

----

[bool](class_bool.md) **hide_root** = `false` [🔗](class_tree.md)

- |void| **set_hide_root**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_root_hidden**()

If `true`, the tree's root is hidden.

----

[ScrollHintMode](class_tree.md) **scroll_hint_mode** = `0` [🔗](class_tree.md)

- |void| **set_scroll_hint_mode**(value\: [ScrollHintMode](class_tree.md))
- [ScrollHintMode](class_tree.md) **get_scroll_hint_mode**()

The way which scroll hints (indicators that show that the content can still be scrolled in a certain direction) will be shown.

----

[bool](class_bool.md) **scroll_horizontal_enabled** = `true` [🔗](class_tree.md)

- |void| **set_h_scroll_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_h_scroll_enabled**()

If `true`, enables horizontal scrolling.

----

[bool](class_bool.md) **scroll_vertical_enabled** = `true` [🔗](class_tree.md)

- |void| **set_v_scroll_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_v_scroll_enabled**()

If `true`, enables vertical scrolling.

----

[SelectMode](class_tree.md) **select_mode** = `0` [🔗](class_tree.md)

- |void| **set_select_mode**(value\: [SelectMode](class_tree.md))
- [SelectMode](class_tree.md) **get_select_mode**()

Allows single or multiple selection. See the [SelectMode](class_tree.md) constants.

----

[bool](class_bool.md) **tile_scroll_hint** = `false` [🔗](class_tree.md)

- |void| **set_tile_scroll_hint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_hint_tiled**()

If `true`, the scroll hint texture will be tiled instead of stretched. See [scroll_hint_mode](class_tree.md).

----

## Method Descriptions

|void| **clear**() [🔗](class_tree.md)

Clears the tree. This removes all items.

Prints an error and does not allow clearing the tree if called during mouse selection.

----

[TreeItem](class_treeitem.md) **create_item**(parent\: [TreeItem](class_treeitem.md) = null, index\: [int](class_int.md) = -1) [🔗](class_tree.md)

Creates an item in the tree and adds it as a child of `parent`, which can be either a valid [TreeItem](class_treeitem.md) or `null`.

If `parent` is `null`, the root item will be the parent, or the new item will be the root itself if the tree is empty.

The new item will be the `index`-th child of parent, or it will be the last child if there are not enough siblings.

Prints an error and returns `null` if called during mouse selection, or if the `parent` does not belong to this tree.

----

|void| **deselect_all**() [🔗](class_tree.md)

Deselects all tree items (rows and columns). In [SELECT_MULTI](class_tree.md) mode also removes selection cursor.

----

[bool](class_bool.md) **edit_selected**(force_edit\: [bool](class_bool.md) = false) [🔗](class_tree.md)

Edits the selected tree item as if it was clicked.

Either the item must be set editable with [TreeItem.set_editable()](class_treeitem.md) or `force_edit` must be `true`.

Returns `true` if the item could be edited. Fails if no item is selected.

----

|void| **ensure_cursor_is_visible**() [🔗](class_tree.md)

Makes the currently focused cell visible.

This will scroll the tree if necessary. In [SELECT_ROW](class_tree.md) mode, this will not do horizontal scrolling, as all the cells in the selected row is focused logically.

**Note:** Despite the name of this method, the focus cursor itself is only visible in [SELECT_MULTI](class_tree.md) mode.

----

[int](class_int.md) **get_button_id_at_position**(position\: [Vector2](class_vector2.md)) |const| [🔗](class_tree.md)

Returns the button ID at `position`, or -1 if no button is there.

----

[int](class_int.md) **get_column_at_position**(position\: [Vector2](class_vector2.md)) |const| [🔗](class_tree.md)

Returns the column index at `position`, or -1 if no item is there.

----

[int](class_int.md) **get_column_expand_ratio**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns the expand ratio assigned to the column.

----

[String](class_string.md) **get_column_title**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns the column's title.

----

[HorizontalAlignment](class_@globalscope.md) **get_column_title_alignment**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns the column title alignment.

----

[TextDirection](class_control.md) **get_column_title_direction**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns column title base writing direction.

----

[String](class_string.md) **get_column_title_language**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns column title language code.

----

[String](class_string.md) **get_column_title_tooltip_text**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns the column title's tooltip text.

----

[int](class_int.md) **get_column_width**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns the column's width in pixels.

----

[RID](class_rid.md) **get_custom_drawing_canvas_item**() |const| [🔗](class_tree.md)

Returns the internal canvas item designated for custom drawing. See [TreeItem.set_custom_draw_callback()](class_treeitem.md).

**Note:** This canvas item clears automatically on each Tree draw call.

----

[Rect2](class_rect2.md) **get_custom_popup_rect**() |const| [🔗](class_tree.md)

Returns the rectangle for custom popups. Helper to create custom cell controls that display a popup. See [TreeItem.set_cell_mode()](class_treeitem.md).

----

[int](class_int.md) **get_drop_section_at_position**(position\: [Vector2](class_vector2.md)) |const| [🔗](class_tree.md)

Returns the drop section at `position`, as permitted by enabled [DropModeFlags](class_tree.md).

- `-1` if the position is **above** the item. Typically used to insert as the item's previous sibling.

- `0` if the position is **on** the item. Typically used to insert as the item's last child.

- `1` if the position is **below** the item, when the item has no children. Typically used to insert as the item's next sibling. If the item *does* have children, this section is still reachable by hovering to the left of the item's collapse arrow, and below.

- `2` if the position is **below** the item, when the item has children. Typically used to insert as the item's first child.

- `-100` if the position is not over any item, or no [DropModeFlags](class_tree.md) are set.

See [DropModeFlags](class_tree.md) for a description of each drop region. To get the item which the returned drop section refers to, use [get_item_at_position()](class_tree.md).

----

[TreeItem](class_treeitem.md) **get_edited**() |const| [🔗](class_tree.md)

Returns the currently edited item. Can be used with [item_edited](class_tree.md) to get the item that was modified.

```gdscript
func _ready():
    $Tree.item_edited.connect(on_Tree_item_edited)

func on_Tree_item_edited():
    print($Tree.get_edited()) # This item just got edited (e.g. checked).
```

```csharp
public override void _Ready()
{
    GetNode<Tree>("Tree").ItemEdited += OnTreeItemEdited;
}

public void OnTreeItemEdited()
{
    GD.Print(GetNode<Tree>("Tree").GetEdited()); // This item just got edited (e.g. checked).
}
```

----

[int](class_int.md) **get_edited_column**() |const| [🔗](class_tree.md)

Returns the column for the currently edited item.

----

[Rect2](class_rect2.md) **get_item_area_rect**(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md) = -1, button_index\: [int](class_int.md) = -1) |const| [🔗](class_tree.md)

Returns the rectangle area for the specified [TreeItem](class_treeitem.md). If `column` is specified, only get the position and size of that column, otherwise get the rectangle containing all columns. If a button index is specified, the rectangle of that button will be returned.

----

[TreeItem](class_treeitem.md) **get_item_at_position**(position\: [Vector2](class_vector2.md)) |const| [🔗](class_tree.md)

Returns the tree item at the specified position (relative to the tree origin position).

----

[TreeItem](class_treeitem.md) **get_next_selected**(from\: [TreeItem](class_treeitem.md)) [🔗](class_tree.md)

Returns the next selected [TreeItem](class_treeitem.md) after the given one, or `null` if the end is reached.

If `from` is `null`, this returns the first selected item.

----

[int](class_int.md) **get_pressed_button**() |const| [🔗](class_tree.md)

Returns the last pressed button's index.

----

[TreeItem](class_treeitem.md) **get_root**() |const| [🔗](class_tree.md)

Returns the tree's root item, or `null` if the tree is empty.

----

[Vector2](class_vector2.md) **get_scroll**() |const| [🔗](class_tree.md)

Returns the current scrolling position.

----

[TreeItem](class_treeitem.md) **get_selected**() |const| [🔗](class_tree.md)

Returns the currently focused item, or `null` if no item is focused.

In [SELECT_ROW](class_tree.md) and [SELECT_SINGLE](class_tree.md) modes, the focused item is same as the selected item. In [SELECT_MULTI](class_tree.md) mode, the focused item is the item under the focus cursor, not necessarily selected.

To get the currently selected item(s), use [get_next_selected()](class_tree.md).

----

[int](class_int.md) **get_selected_column**() |const| [🔗](class_tree.md)

Returns the currently focused column, or -1 if no column is focused.

In [SELECT_SINGLE](class_tree.md) mode, the focused column is the selected column. In [SELECT_ROW](class_tree.md) mode, the focused column is always 0 if any item is selected. In [SELECT_MULTI](class_tree.md) mode, the focused column is the column under the focus cursor, and there are not necessarily any column selected.

To tell whether a column of an item is selected, use [TreeItem.is_selected()](class_treeitem.md).

----

[bool](class_bool.md) **is_column_clipping_content**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns `true` if the column has enabled clipping (see [set_column_clip_content()](class_tree.md)).

----

[bool](class_bool.md) **is_column_expanding**(column\: [int](class_int.md)) |const| [🔗](class_tree.md)

Returns `true` if the column has enabled expanding (see [set_column_expand()](class_tree.md)).

----

|void| **scroll_to_item**(item\: [TreeItem](class_treeitem.md), center_on_item\: [bool](class_bool.md) = false) [🔗](class_tree.md)

Causes the **Tree** to jump to the specified [TreeItem](class_treeitem.md).

----

|void| **set_column_clip_content**(column\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_tree.md)

Allows to enable clipping for column's content, making the content size ignored.

----

|void| **set_column_custom_minimum_width**(column\: [int](class_int.md), min_width\: [int](class_int.md)) [🔗](class_tree.md)

Overrides the calculated minimum width of a column. It can be set to `0` to restore the default behavior. Columns that have the "Expand" flag will use their "min_width" in a similar fashion to [Control.size_flags_stretch_ratio](class_control.md).

----

|void| **set_column_expand**(column\: [int](class_int.md), expand\: [bool](class_bool.md)) [🔗](class_tree.md)

If `true`, the column will have the "Expand" flag of [Control](class_control.md). Columns that have the "Expand" flag will use their expand ratio in a similar fashion to [Control.size_flags_stretch_ratio](class_control.md) (see [set_column_expand_ratio()](class_tree.md)).

----

|void| **set_column_expand_ratio**(column\: [int](class_int.md), ratio\: [int](class_int.md)) [🔗](class_tree.md)

Sets the relative expand ratio for a column. See [set_column_expand()](class_tree.md).

----

|void| **set_column_title**(column\: [int](class_int.md), title\: [String](class_string.md)) [🔗](class_tree.md)

Sets the title of a column.

----

|void| **set_column_title_alignment**(column\: [int](class_int.md), title_alignment\: [HorizontalAlignment](class_@globalscope.md)) [🔗](class_tree.md)

Sets the column title alignment. Note that [@GlobalScope.HORIZONTAL_ALIGNMENT_FILL](class_@globalscope.md) is not supported for column titles.

----

|void| **set_column_title_direction**(column\: [int](class_int.md), direction\: [TextDirection](class_control.md)) [🔗](class_tree.md)

Sets column title base writing direction.

----

|void| **set_column_title_language**(column\: [int](class_int.md), language\: [String](class_string.md)) [🔗](class_tree.md)

Sets the language code of the given `column`'s title to `language`. This is used for line-breaking and text shaping algorithms. If `language` is empty, the current locale is used.

----

|void| **set_column_title_tooltip_text**(column\: [int](class_int.md), tooltip_text\: [String](class_string.md)) [🔗](class_tree.md)

Sets the column title's tooltip text.

----

|void| **set_selected**(item\: [TreeItem](class_treeitem.md), column\: [int](class_int.md)) [🔗](class_tree.md)

Selects the specified [TreeItem](class_treeitem.md) and column.

----

## Theme Property Descriptions

[Color](class_color.md) **children_hl_line_color** = `Color(0.27, 0.27, 0.27, 1)` [🔗](class_tree.md)

The [Color](class_color.md) of the relationship lines between the selected [TreeItem](class_treeitem.md) and its children.

----

[Color](class_color.md) **custom_button_font_highlight** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_tree.md)

Text [Color](class_color.md) for a [TreeItem.CELL_MODE_CUSTOM](class_treeitem.md) mode cell when it's hovered.

----

[Color](class_color.md) **drop_on_item_color** = `Color(1, 1, 1, 1)` [🔗](class_tree.md)

[Color](class_color.md) used to draw the highlight outline when dragging items that can only be dropped "on" other items.

----

[Color](class_color.md) **drop_position_color** = `Color(1, 1, 1, 1)` [🔗](class_tree.md)

[Color](class_color.md) used to draw possible drop locations. See [DropModeFlags](class_tree.md) constants for further description of drop locations.

----

[Color](class_color.md) **font_color** = `Color(0.7, 0.7, 0.7, 1)` [🔗](class_tree.md)

Default text [Color](class_color.md) of the item.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_tree.md)

Text [Color](class_color.md) for a [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell when it's non-editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Color](class_color.md) **font_hovered_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_tree.md)

Text [Color](class_color.md) used when the item is hovered and not selected yet.

----

[Color](class_color.md) **font_hovered_dimmed_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_tree.md)

Text [Color](class_color.md) used when the item is hovered, while a button of the same item is hovered as the same time.

----

[Color](class_color.md) **font_hovered_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_tree.md)

Text [Color](class_color.md) used when the item is hovered and selected.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_tree.md)

The tint of text outline of the item.

----

[Color](class_color.md) **font_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_tree.md)

Text [Color](class_color.md) used when the item is selected.

----

[Color](class_color.md) **guide_color** = `Color(0.7, 0.7, 0.7, 0.25)` [🔗](class_tree.md)

[Color](class_color.md) of the guideline.

----

[Color](class_color.md) **parent_hl_line_color** = `Color(0.27, 0.27, 0.27, 1)` [🔗](class_tree.md)

The [Color](class_color.md) of the relationship lines between the selected [TreeItem](class_treeitem.md) and its parents.

----

[Color](class_color.md) **relationship_line_color** = `Color(0.27, 0.27, 0.27, 1)` [🔗](class_tree.md)

The default [Color](class_color.md) of the relationship lines.

----

[Color](class_color.md) **scroll_hint_color** = `Color(0, 0, 0, 1)` [🔗](class_tree.md)

[Color](class_color.md) used to modulate the [scroll_hint](class_tree.md) texture.

----

[Color](class_color.md) **title_button_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_tree.md)

Default text [Color](class_color.md) of the title button.

----

[int](class_int.md) **button_margin** = `4` [🔗](class_tree.md)

The horizontal space between each button in a cell.

----

[int](class_int.md) **check_h_separation** = `4` [🔗](class_tree.md)

The horizontal space between the checkbox and the text in a [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell.

----

[int](class_int.md) **children_hl_line_width** = `1` [🔗](class_tree.md)

The width of the relationship lines between the selected [TreeItem](class_treeitem.md) and its children.

----

[int](class_int.md) **dragging_unfold_wait_msec** = `500` [🔗](class_tree.md)

During a drag-and-drop, this is how many milliseconds to wait over a section before the section unfolds.

----

[int](class_int.md) **draw_guides** = `1` [🔗](class_tree.md)

Draws the guidelines if not zero, this acts as a boolean. The guideline is a horizontal line drawn at the bottom of each item.

----

[int](class_int.md) **draw_relationship_lines** = `0` [🔗](class_tree.md)

Draws the relationship lines if not zero, this acts as a boolean. Relationship lines are drawn at the start of child items to show hierarchy.

----

[int](class_int.md) **h_separation** = `4` [🔗](class_tree.md)

The horizontal space between item cells. This is also used as the margin at the start of an item when folding is disabled.

----

[int](class_int.md) **icon_h_separation** = `4` [🔗](class_tree.md)

The horizontal space between the icon and the text in item's cells.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_tree.md)

The maximum allowed width of the icon in item's cells. This limit is applied on top of the default size of the icon, but before the value set with [TreeItem.set_icon_max_width()](class_treeitem.md). The height is adjusted according to the icon's ratio.

----

[int](class_int.md) **inner_item_margin_bottom** = `0` [🔗](class_tree.md)

The inner bottom margin of a cell.

----

[int](class_int.md) **inner_item_margin_left** = `0` [🔗](class_tree.md)

The inner left margin of a cell.

----

[int](class_int.md) **inner_item_margin_right** = `0` [🔗](class_tree.md)

The inner right margin of a cell.

----

[int](class_int.md) **inner_item_margin_top** = `0` [🔗](class_tree.md)

The inner top margin of a cell.

----

[int](class_int.md) **item_margin** = `16` [🔗](class_tree.md)

The horizontal margin at the start of an item. This is used when folding is enabled for the item.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_tree.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_tree.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **parent_hl_line_margin** = `0` [🔗](class_tree.md)

The space between the parent relationship lines for the selected [TreeItem](class_treeitem.md) and the relationship lines to its siblings that are not selected.

----

[int](class_int.md) **parent_hl_line_width** = `1` [🔗](class_tree.md)

The width of the relationship lines between the selected [TreeItem](class_treeitem.md) and its parents.

----

[int](class_int.md) **relationship_line_width** = `1` [🔗](class_tree.md)

The default width of the relationship lines.

----

[int](class_int.md) **scroll_border** = `4` [🔗](class_tree.md)

The maximum distance between the mouse cursor and the control's border to trigger border scrolling when dragging.

----

[int](class_int.md) **scroll_max_sticky_items** = `0` [🔗](class_tree.md)

The maximum number of tree items allowed to stick to the top while its children are in view. A value of `0` disables sticking.

----

[int](class_int.md) **scroll_speed** = `12` [🔗](class_tree.md)

The speed of border scrolling.

----

[int](class_int.md) **scrollbar_h_separation** = `4` [🔗](class_tree.md)

The horizontal separation of tree content and scrollbar.

----

[int](class_int.md) **scrollbar_margin_bottom** = `-1` [🔗](class_tree.md)

The bottom margin of the scrollbars. When negative, uses [panel](class_tree.md) bottom margin.

----

[int](class_int.md) **scrollbar_margin_left** = `-1` [🔗](class_tree.md)

The left margin of the horizontal scrollbar. When negative, uses [panel](class_tree.md) left margin.

----

[int](class_int.md) **scrollbar_margin_right** = `-1` [🔗](class_tree.md)

The right margin of the scrollbars. When negative, uses [panel](class_tree.md) right margin.

----

[int](class_int.md) **scrollbar_margin_top** = `-1` [🔗](class_tree.md)

The top margin of the vertical scrollbar. When negative, uses [panel](class_tree.md) top margin.

----

[int](class_int.md) **scrollbar_v_separation** = `4` [🔗](class_tree.md)

The vertical separation of tree content and scrollbar.

----

[int](class_int.md) **v_separation** = `4` [🔗](class_tree.md)

The vertical padding inside each item, i.e. the distance between the item's content and top/bottom border.

----

[Font](class_font.md) **font** [🔗](class_tree.md)

[Font](class_font.md) of the item's text.

----

[Font](class_font.md) **title_button_font** [🔗](class_tree.md)

[Font](class_font.md) of the title button's text.

----

[int](class_int.md) **font_size** [🔗](class_tree.md)

Font size of the item's text.

----

[int](class_int.md) **title_button_font_size** [🔗](class_tree.md)

Font size of the title button's text.

----

[Texture2D](class_texture2d.md) **arrow** [🔗](class_tree.md)

The arrow icon used when a foldable item is not collapsed.

----

[Texture2D](class_texture2d.md) **arrow_collapsed** [🔗](class_tree.md)

The arrow icon used when a foldable item is collapsed (for left-to-right layouts).

----

[Texture2D](class_texture2d.md) **arrow_collapsed_mirrored** [🔗](class_tree.md)

The arrow icon used when a foldable item is collapsed (for right-to-left layouts).

----

[Texture2D](class_texture2d.md) **checked** [🔗](class_tree.md)

The check icon to display when the [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell is checked and editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Texture2D](class_texture2d.md) **checked_disabled** [🔗](class_tree.md)

The check icon to display when the [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell is checked and non-editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Texture2D](class_texture2d.md) **indeterminate** [🔗](class_tree.md)

The check icon to display when the [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell is indeterminate and editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Texture2D](class_texture2d.md) **indeterminate_disabled** [🔗](class_tree.md)

The check icon to display when the [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell is indeterminate and non-editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Texture2D](class_texture2d.md) **scroll_hint** [🔗](class_tree.md)

The indicator that will be shown when the content can still be scrolled. See [scroll_hint_mode](class_tree.md).

----

[Texture2D](class_texture2d.md) **select_arrow** [🔗](class_tree.md)

The arrow icon to display for the [TreeItem.CELL_MODE_RANGE](class_treeitem.md) mode cell.

----

[Texture2D](class_texture2d.md) **unchecked** [🔗](class_tree.md)

The check icon to display when the [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell is unchecked and editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Texture2D](class_texture2d.md) **unchecked_disabled** [🔗](class_tree.md)

The check icon to display when the [TreeItem.CELL_MODE_CHECK](class_treeitem.md) mode cell is unchecked and non-editable (see [TreeItem.set_editable()](class_treeitem.md)).

----

[Texture2D](class_texture2d.md) **updown** [🔗](class_tree.md)

The updown arrow icon to display for the [TreeItem.CELL_MODE_RANGE](class_treeitem.md) mode cell.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_tree.md)

Played when this **Tree** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **item_hovered_sound** [🔗](class_tree.md)

Played when an item is hovered.

----

[AudioStream](class_audiostream.md) **item_selected_sound** [🔗](class_tree.md)

Played when an item is selected.

----

[StyleBox](class_stylebox.md) **button_hover** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) used when a button in the tree is hovered.

----

[StyleBox](class_stylebox.md) **button_pressed** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) used when a button in the tree is pressed.

----

[StyleBox](class_stylebox.md) **cursor** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) used for the cursor, when the **Tree** is being focused.

----

[StyleBox](class_stylebox.md) **cursor_unfocused** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) used for the cursor, when the **Tree** is not being focused.

----

[StyleBox](class_stylebox.md) **custom_button** [🔗](class_tree.md)

Default [StyleBox](class_stylebox.md) for a [TreeItem.CELL_MODE_CUSTOM](class_treeitem.md) mode cell when button is enabled with [TreeItem.set_custom_as_button()](class_treeitem.md).

----

[StyleBox](class_stylebox.md) **custom_button_hover** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for a [TreeItem.CELL_MODE_CUSTOM](class_treeitem.md) mode button cell when it's hovered.

----

[StyleBox](class_stylebox.md) **custom_button_pressed** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for a [TreeItem.CELL_MODE_CUSTOM](class_treeitem.md) mode button cell when it's pressed.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_tree.md)

The focused style for the **Tree**, drawn on top of everything.

----

[StyleBox](class_stylebox.md) **hovered** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for the item being hovered, but not selected.

----

[StyleBox](class_stylebox.md) **hovered_dimmed** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for the item being hovered, while a button of the same item is hovered as the same time.

----

[StyleBox](class_stylebox.md) **hovered_selected** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for the hovered and selected items, used when the **Tree** is not being focused.

----

[StyleBox](class_stylebox.md) **hovered_selected_focus** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for the hovered and selected items, used when the **Tree** is being focused.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_tree.md)

The background style for the **Tree**.

----

[StyleBox](class_stylebox.md) **selected** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for the selected items, used when the **Tree** is not being focused.

----

[StyleBox](class_stylebox.md) **selected_focus** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) for the selected items, used when the **Tree** is being focused.

----

[StyleBox](class_stylebox.md) **title_button_hover** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) used when the title button is being hovered.

----

[StyleBox](class_stylebox.md) **title_button_normal** [🔗](class_tree.md)

Default [StyleBox](class_stylebox.md) for the title button.

----

[StyleBox](class_stylebox.md) **title_button_pressed** [🔗](class_tree.md)

[StyleBox](class_stylebox.md) used when the title button is being pressed.
