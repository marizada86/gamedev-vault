---
title: "TreeItem"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_treeitem.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_treeitem.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_treeitem.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2c1fa390246f46e5d7593cabb6baa2b0643d7455f7d83e68b03f811d25e1b506
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TreeItem

**Inherits:** [Object](class_object.md)

An internal control for a single item inside [Tree](class_tree.md).

## Description

A single item of a [Tree](class_tree.md) control. It can contain other **TreeItem**s as children, which allows it to create a hierarchy. It can also contain text and buttons. **TreeItem** is not a [Node](class_node.md), it is internal to the [Tree](class_tree.md).

To create a **TreeItem**, use [Tree.create_item()](class_tree.md) or [create_child()](class_treeitem.md). To remove a **TreeItem**, use [Object.free()](class_object.md).

**Note:** The ID values used for buttons are 32-bit, unlike [int](class_int.md) which is always 64-bit. They go from `-2147483648` to `2147483647`.

## Properties

| [bool](class_bool.md) | [collapsed](class_treeitem.md) |
| --- | --- |
| [int](class_int.md) | [custom_minimum_height](class_treeitem.md) |
| [bool](class_bool.md) | [disable_folding](class_treeitem.md) |
| [bool](class_bool.md) | [visible](class_treeitem.md) |

## Methods

| \|void\| | [add_button](class_treeitem.md)(column\: [int](class_int.md), button\: [Texture2D](class_texture2d.md), id\: [int](class_int.md) = -1, disabled\: [bool](class_bool.md) = false, tooltip_text\: [String](class_string.md) = "", description\: [String](class_string.md) = "") |
| --- | --- |
| \|void\| | [add_child](class_treeitem.md)(child\: [TreeItem](class_treeitem.md)) |
| \|void\| | [call_recursive](class_treeitem.md)(method\: [StringName](class_stringname.md), ...) \|vararg\| |
| \|void\| | [clear_buttons](class_treeitem.md)() |
| \|void\| | [clear_custom_bg_color](class_treeitem.md)(column\: [int](class_int.md)) |
| \|void\| | [clear_custom_color](class_treeitem.md)(column\: [int](class_int.md)) |
| [TreeItem](class_treeitem.md) | [create_child](class_treeitem.md)(index\: [int](class_int.md) = -1) |
| \|void\| | [deselect](class_treeitem.md)(column\: [int](class_int.md)) |
| \|void\| | [erase_button](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md)) |
| [AutoTranslateMode](class_node.md) | [get_auto_translate_mode](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [AutowrapMode](class_textserver.md) | [get_autowrap_mode](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] | [get_autowrap_trim_flags](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_button](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_button_by_id](class_treeitem.md)(column\: [int](class_int.md), id\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_button_color](class_treeitem.md)(column\: [int](class_int.md), id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_button_count](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_button_id](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_button_tooltip_text](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md)) \|const\| |
| [TreeCellMode](class_treeitem.md) | [get_cell_mode](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [TreeItem](class_treeitem.md) | [get_child](class_treeitem.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [get_child_count](class_treeitem.md)() |
| [Array](class_array.md)\[[TreeItem](class_treeitem.md)\] | [get_children](class_treeitem.md)() |
| [Color](class_color.md) | [get_custom_bg_color](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_custom_color](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Callable](class_callable.md) | [get_custom_draw_callback](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Font](class_font.md) | [get_custom_font](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_custom_font_size](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [StyleBox](class_stylebox.md) | [get_custom_stylebox](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_description](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_expand_right](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [TreeItem](class_treeitem.md) | [get_first_child](class_treeitem.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_icon](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_icon_max_width](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_icon_modulate](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_icon_overlay](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_icon_region](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_index](class_treeitem.md)() |
| [String](class_string.md) | [get_language](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_metadata](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [TreeItem](class_treeitem.md) | [get_next](class_treeitem.md)() \|const\| |
| [TreeItem](class_treeitem.md) | [get_next_in_tree](class_treeitem.md)(wrap\: [bool](class_bool.md) = false) |
| [TreeItem](class_treeitem.md) | [get_next_visible](class_treeitem.md)(wrap\: [bool](class_bool.md) = false) |
| [TreeItem](class_treeitem.md) | [get_parent](class_treeitem.md)() \|const\| |
| [TreeItem](class_treeitem.md) | [get_prev](class_treeitem.md)() |
| [TreeItem](class_treeitem.md) | [get_prev_in_tree](class_treeitem.md)(wrap\: [bool](class_bool.md) = false) |
| [TreeItem](class_treeitem.md) | [get_prev_visible](class_treeitem.md)(wrap\: [bool](class_bool.md) = false) |
| [float](class_float.md) | [get_range](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [get_range_config](class_treeitem.md)(column\: [int](class_int.md)) |
| [StructuredTextParser](class_textserver.md) | [get_structured_text_bidi_override](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Array](class_array.md) | [get_structured_text_bidi_override_options](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_suffix](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_text](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [HorizontalAlignment](class_@globalscope.md) | [get_text_alignment](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [TextDirection](class_control.md) | [get_text_direction](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [OverrunBehavior](class_textserver.md) | [get_text_overrun_behavior](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_tooltip_text](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [Tree](class_tree.md) | [get_tree](class_treeitem.md)() \|const\| |
| [bool](class_bool.md) | [is_accepting_children](class_treeitem.md)() \|const\| |
| [bool](class_bool.md) | [is_any_collapsed](class_treeitem.md)(only_visible\: [bool](class_bool.md) = false) |
| [bool](class_bool.md) | [is_button_disabled](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_checked](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_custom_set_as_button](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_edit_multiline](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_editable](class_treeitem.md)(column\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_indeterminate](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_selectable](class_treeitem.md)(column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_selected](class_treeitem.md)(column\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_visible_in_tree](class_treeitem.md)() \|const\| |
| \|void\| | [move_after](class_treeitem.md)(item\: [TreeItem](class_treeitem.md)) |
| \|void\| | [move_before](class_treeitem.md)(item\: [TreeItem](class_treeitem.md)) |
| \|void\| | [propagate_check](class_treeitem.md)(column\: [int](class_int.md), emit_signal\: [bool](class_bool.md) = true) |
| \|void\| | [remove_child](class_treeitem.md)(child\: [TreeItem](class_treeitem.md)) |
| \|void\| | [select](class_treeitem.md)(column\: [int](class_int.md), set_as_cursor\: [bool](class_bool.md) = true) |
| \|void\| | [set_accept_children](class_treeitem.md)(allowed\: [bool](class_bool.md)) |
| \|void\| | [set_auto_translate_mode](class_treeitem.md)(column\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) |
| \|void\| | [set_autowrap_mode](class_treeitem.md)(column\: [int](class_int.md), autowrap_mode\: [AutowrapMode](class_textserver.md)) |
| \|void\| | [set_autowrap_trim_flags](class_treeitem.md)(column\: [int](class_int.md), flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\]) |
| \|void\| | [set_button](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md), button\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_button_color](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_button_description](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md), description\: [String](class_string.md)) |
| \|void\| | [set_button_disabled](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_button_tooltip_text](class_treeitem.md)(column\: [int](class_int.md), button_index\: [int](class_int.md), tooltip\: [String](class_string.md)) |
| \|void\| | [set_cell_mode](class_treeitem.md)(column\: [int](class_int.md), mode\: [TreeCellMode](class_treeitem.md)) |
| \|void\| | [set_checked](class_treeitem.md)(column\: [int](class_int.md), checked\: [bool](class_bool.md)) |
| \|void\| | [set_collapsed_recursive](class_treeitem.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_custom_as_button](class_treeitem.md)(column\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_custom_bg_color](class_treeitem.md)(column\: [int](class_int.md), color\: [Color](class_color.md), just_outline\: [bool](class_bool.md) = false) |
| \|void\| | [set_custom_color](class_treeitem.md)(column\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_custom_draw](class_treeitem.md)(column\: [int](class_int.md), object\: [Object](class_object.md), callback\: [StringName](class_stringname.md)) |
| \|void\| | [set_custom_draw_callback](class_treeitem.md)(column\: [int](class_int.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [set_custom_font](class_treeitem.md)(column\: [int](class_int.md), font\: [Font](class_font.md)) |
| \|void\| | [set_custom_font_size](class_treeitem.md)(column\: [int](class_int.md), font_size\: [int](class_int.md)) |
| \|void\| | [set_custom_stylebox](class_treeitem.md)(column\: [int](class_int.md), stylebox\: [StyleBox](class_stylebox.md)) |
| \|void\| | [set_description](class_treeitem.md)(column\: [int](class_int.md), description\: [String](class_string.md)) |
| \|void\| | [set_edit_multiline](class_treeitem.md)(column\: [int](class_int.md), multiline\: [bool](class_bool.md)) |
| \|void\| | [set_editable](class_treeitem.md)(column\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_expand_right](class_treeitem.md)(column\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_icon](class_treeitem.md)(column\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_icon_max_width](class_treeitem.md)(column\: [int](class_int.md), width\: [int](class_int.md)) |
| \|void\| | [set_icon_modulate](class_treeitem.md)(column\: [int](class_int.md), modulate\: [Color](class_color.md)) |
| \|void\| | [set_icon_overlay](class_treeitem.md)(column\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_icon_region](class_treeitem.md)(column\: [int](class_int.md), region\: [Rect2](class_rect2.md)) |
| \|void\| | [set_indeterminate](class_treeitem.md)(column\: [int](class_int.md), indeterminate\: [bool](class_bool.md)) |
| \|void\| | [set_language](class_treeitem.md)(column\: [int](class_int.md), language\: [String](class_string.md)) |
| \|void\| | [set_metadata](class_treeitem.md)(column\: [int](class_int.md), meta\: [Variant](class_variant.md)) |
| \|void\| | [set_range](class_treeitem.md)(column\: [int](class_int.md), value\: [float](class_float.md)) |
| \|void\| | [set_range_config](class_treeitem.md)(column\: [int](class_int.md), min\: [float](class_float.md), max\: [float](class_float.md), step\: [float](class_float.md), expr\: [bool](class_bool.md) = false) |
| \|void\| | [set_selectable](class_treeitem.md)(column\: [int](class_int.md), selectable\: [bool](class_bool.md)) |
| \|void\| | [set_structured_text_bidi_override](class_treeitem.md)(column\: [int](class_int.md), parser\: [StructuredTextParser](class_textserver.md)) |
| \|void\| | [set_structured_text_bidi_override_options](class_treeitem.md)(column\: [int](class_int.md), args\: [Array](class_array.md)) |
| \|void\| | [set_suffix](class_treeitem.md)(column\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_text](class_treeitem.md)(column\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_text_alignment](class_treeitem.md)(column\: [int](class_int.md), text_alignment\: [HorizontalAlignment](class_@globalscope.md)) |
| \|void\| | [set_text_direction](class_treeitem.md)(column\: [int](class_int.md), direction\: [TextDirection](class_control.md)) |
| \|void\| | [set_text_overrun_behavior](class_treeitem.md)(column\: [int](class_int.md), overrun_behavior\: [OverrunBehavior](class_textserver.md)) |
| \|void\| | [set_tooltip_text](class_treeitem.md)(column\: [int](class_int.md), tooltip\: [String](class_string.md)) |
| \|void\| | [uncollapse_tree](class_treeitem.md)() |

----

## Enumerations

enum **TreeCellMode**: [🔗](class_treeitem.md)

[TreeCellMode](class_treeitem.md) **CELL_MODE_STRING** = `0`

Cell shows a string label, optionally with an icon. When editable, the text can be edited using a [LineEdit](class_lineedit.md), or a [TextEdit](class_textedit.md) popup if [set_edit_multiline()](class_treeitem.md) is used.

[TreeCellMode](class_treeitem.md) **CELL_MODE_CHECK** = `1`

Cell shows a checkbox, optionally with text and an icon. The checkbox can be pressed, released, or indeterminate (via [set_indeterminate()](class_treeitem.md)). The checkbox can't be clicked unless the cell is editable.

[TreeCellMode](class_treeitem.md) **CELL_MODE_RANGE** = `2`

Cell shows a numeric range. When editable, it can be edited using a range slider. Use [set_range()](class_treeitem.md) to set the value and [set_range_config()](class_treeitem.md) to configure the range.

This cell can also be used in a text dropdown mode when you assign a text with [set_text()](class_treeitem.md). Separate options with a comma, e.g. `"Option1,Option2,Option3"`.

[TreeCellMode](class_treeitem.md) **CELL_MODE_ICON** = `3`

Cell shows an icon. It can't be edited nor display text. The icon is always centered within the cell.

[TreeCellMode](class_treeitem.md) **CELL_MODE_CUSTOM** = `4`

Cell shows as a clickable button. It will display an arrow similar to [OptionButton](class_optionbutton.md), but doesn't feature a dropdown (for that you can use [CELL_MODE_RANGE](class_treeitem.md)). Clicking the button emits the [Tree.item_edited](class_tree.md) signal. The button is flat by default, you can use [set_custom_as_button()](class_treeitem.md) to display it with a [StyleBox](class_stylebox.md).

This mode also supports custom drawing using [set_custom_draw_callback()](class_treeitem.md).

----

## Property Descriptions

[bool](class_bool.md) **collapsed** [🔗](class_treeitem.md)

- |void| **set_collapsed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_collapsed**()

If `true`, the TreeItem is collapsed.

----

[int](class_int.md) **custom_minimum_height** [🔗](class_treeitem.md)

- |void| **set_custom_minimum_height**(value\: [int](class_int.md))
- [int](class_int.md) **get_custom_minimum_height**()

The custom minimum height.

----

[bool](class_bool.md) **disable_folding** [🔗](class_treeitem.md)

- |void| **set_disable_folding**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_folding_disabled**()

If `true`, folding is disabled for this TreeItem.

----

[bool](class_bool.md) **visible** [🔗](class_treeitem.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `true`, the **TreeItem** is visible (default).

Note that if a **TreeItem** is set to not be visible, none of its children will be visible either.

----

## Method Descriptions

|void| **add_button**(column\: [int](class_int.md), button\: [Texture2D](class_texture2d.md), id\: [int](class_int.md) = -1, disabled\: [bool](class_bool.md) = false, tooltip_text\: [String](class_string.md) = "", description\: [String](class_string.md) = "") [🔗](class_treeitem.md)

Adds a button with [Texture2D](class_texture2d.md) `button` to the end of the cell at column `column`. The `id` is used to identify the button in the according [Tree.button_clicked](class_tree.md) signal and can be different from the buttons index. If not specified, the next available index is used, which may be retrieved by calling [get_button_count()](class_treeitem.md) immediately before this method. Optionally, the button can be `disabled` and have a `tooltip_text`. `description` is used as the button description for assistive apps.

----

|void| **add_child**(child\: [TreeItem](class_treeitem.md)) [🔗](class_treeitem.md)

Adds a previously unparented **TreeItem** as a direct child of this one. The `child` item must not be a part of any [Tree](class_tree.md) or parented to any **TreeItem**. See also [remove_child()](class_treeitem.md).

----

|void| **call_recursive**(method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_treeitem.md)

Calls the `method` on the actual TreeItem and its children recursively. Pass parameters as a comma separated list.

----

|void| **clear_buttons**() [🔗](class_treeitem.md)

Removes all buttons from all columns of this item.

----

|void| **clear_custom_bg_color**(column\: [int](class_int.md)) [🔗](class_treeitem.md)

Resets the background color for the given column to default.

----

|void| **clear_custom_color**(column\: [int](class_int.md)) [🔗](class_treeitem.md)

Resets the color for the given column to default.

----

[TreeItem](class_treeitem.md) **create_child**(index\: [int](class_int.md) = -1) [🔗](class_treeitem.md)

Creates an item and adds it as a child.

The new item will be inserted as position `index` (the default value `-1` means the last position), or it will be the last child if `index` is higher than the child count.

----

|void| **deselect**(column\: [int](class_int.md)) [🔗](class_treeitem.md)

Deselects the given column.

----

|void| **erase_button**(column\: [int](class_int.md), button_index\: [int](class_int.md)) [🔗](class_treeitem.md)

Removes the button at index `button_index` in column `column`.

----

[AutoTranslateMode](class_node.md) **get_auto_translate_mode**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the column's auto translate mode.

----

[AutowrapMode](class_textserver.md) **get_autowrap_mode**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the text autowrap mode in the given `column`. By default it is [TextServer.AUTOWRAP_OFF](class_textserver.md).

----

|bitfield|\[[LineBreakFlag](class_textserver.md)\] **get_autowrap_trim_flags**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the autowrap trim flags for the given `column`. By default, both [TextServer.BREAK_TRIM_START_EDGE_SPACES](class_textserver.md) and [TextServer.BREAK_TRIM_END_EDGE_SPACES](class_textserver.md) are enabled.

----

[Texture2D](class_texture2d.md) **get_button**(column\: [int](class_int.md), button_index\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the [Texture2D](class_texture2d.md) of the button at index `button_index` in column `column`.

----

[int](class_int.md) **get_button_by_id**(column\: [int](class_int.md), id\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the button index if there is a button with ID `id` in column `column`, otherwise returns -1.

----

[Color](class_color.md) **get_button_color**(column\: [int](class_int.md), id\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the color of the button with ID `id` in column `column`. If the specified button does not exist, returns [Color.BLACK](class_color.md).

----

[int](class_int.md) **get_button_count**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the number of buttons in column `column`.

----

[int](class_int.md) **get_button_id**(column\: [int](class_int.md), button_index\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the ID for the button at index `button_index` in column `column`.

----

[String](class_string.md) **get_button_tooltip_text**(column\: [int](class_int.md), button_index\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the tooltip text for the button at index `button_index` in column `column`.

----

[TreeCellMode](class_treeitem.md) **get_cell_mode**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the column's cell mode.

----

[TreeItem](class_treeitem.md) **get_child**(index\: [int](class_int.md)) [🔗](class_treeitem.md)

Returns a child item by its `index` (see [get_child_count()](class_treeitem.md)). This method is often used for iterating all children of an item.

Negative indices access the children from the last one.

----

[int](class_int.md) **get_child_count**() [🔗](class_treeitem.md)

Returns the number of child items.

----

[Array](class_array.md)\[[TreeItem](class_treeitem.md)\] **get_children**() [🔗](class_treeitem.md)

Returns an array of references to the item's children.

----

[Color](class_color.md) **get_custom_bg_color**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the custom background color of column `column`.

----

[Color](class_color.md) **get_custom_color**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the custom color of column `column`.

----

[Callable](class_callable.md) **get_custom_draw_callback**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the custom callback of column `column`.

----

[Font](class_font.md) **get_custom_font**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns custom font used to draw text in the column `column`.

----

[int](class_int.md) **get_custom_font_size**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns custom font size used to draw text in the column `column`.

----

[StyleBox](class_stylebox.md) **get_custom_stylebox**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's custom [StyleBox](class_stylebox.md) used to draw the background.

----

[String](class_string.md) **get_description**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's description for assistive apps.

----

[bool](class_bool.md) **get_expand_right**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if `expand_right` is set.

----

[TreeItem](class_treeitem.md) **get_first_child**() |const| [🔗](class_treeitem.md)

Returns the TreeItem's first child.

----

[Texture2D](class_texture2d.md) **get_icon**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's icon [Texture2D](class_texture2d.md). Error if no icon is set.

----

[int](class_int.md) **get_icon_max_width**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the maximum allowed width of the icon in the given `column`.

----

[Color](class_color.md) **get_icon_modulate**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the [Color](class_color.md) modulating the column's icon.

----

[Texture2D](class_texture2d.md) **get_icon_overlay**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's icon overlay [Texture2D](class_texture2d.md).

----

[Rect2](class_rect2.md) **get_icon_region**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the icon [Texture2D](class_texture2d.md) region as [Rect2](class_rect2.md).

----

[int](class_int.md) **get_index**() [🔗](class_treeitem.md)

Returns the node's order in the tree. For example, if called on the first child item the position is `0`.

----

[String](class_string.md) **get_language**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns item's text language code.

----

[Variant](class_variant.md) **get_metadata**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the metadata value that was set for the given column using [set_metadata()](class_treeitem.md).

----

[TreeItem](class_treeitem.md) **get_next**() |const| [🔗](class_treeitem.md)

Returns the next sibling TreeItem in the tree or a `null` object if there is none.

----

[TreeItem](class_treeitem.md) **get_next_in_tree**(wrap\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Returns the next TreeItem in the tree (in the context of a depth-first search) or a `null` object if there is none.

If `wrap` is enabled, the method will wrap around to the first element in the tree when called on the last element, otherwise it returns `null`.

----

[TreeItem](class_treeitem.md) **get_next_visible**(wrap\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Returns the next visible TreeItem in the tree (in the context of a depth-first search) or a `null` object if there is none.

If `wrap` is enabled, the method will wrap around to the first visible element in the tree when called on the last visible element, otherwise it returns `null`.

----

[TreeItem](class_treeitem.md) **get_parent**() |const| [🔗](class_treeitem.md)

Returns the parent TreeItem or a `null` object if there is none.

----

[TreeItem](class_treeitem.md) **get_prev**() [🔗](class_treeitem.md)

Returns the previous sibling TreeItem in the tree or a `null` object if there is none.

----

[TreeItem](class_treeitem.md) **get_prev_in_tree**(wrap\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Returns the previous TreeItem in the tree (in the context of a depth-first search) or a `null` object if there is none.

If `wrap` is enabled, the method will wrap around to the last element in the tree when called on the first visible element, otherwise it returns `null`.

----

[TreeItem](class_treeitem.md) **get_prev_visible**(wrap\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Returns the previous visible sibling TreeItem in the tree (in the context of a depth-first search) or a `null` object if there is none.

If `wrap` is enabled, the method will wrap around to the last visible element in the tree when called on the first visible element, otherwise it returns `null`.

----

[float](class_float.md) **get_range**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the value of a [CELL_MODE_RANGE](class_treeitem.md) column.

----

[Dictionary](class_dictionary.md) **get_range_config**(column\: [int](class_int.md)) [🔗](class_treeitem.md)

Returns a dictionary containing the range parameters for a given column. The keys are "min", "max", "step", and "expr".

----

[StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the BiDi algorithm override set for this cell.

----

[Array](class_array.md) **get_structured_text_bidi_override_options**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the additional BiDi options set for this cell.

----

[String](class_string.md) **get_suffix**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Gets the suffix string shown after the column value.

----

[String](class_string.md) **get_text**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's text.

----

[HorizontalAlignment](class_@globalscope.md) **get_text_alignment**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's text alignment.

----

[TextDirection](class_control.md) **get_text_direction**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns item's text base writing direction.

----

[OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the clipping behavior when the text exceeds the item's bounding rectangle in the given `column`. By default it is [TextServer.OVERRUN_TRIM_ELLIPSIS](class_textserver.md).

----

[String](class_string.md) **get_tooltip_text**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns the given column's tooltip text.

----

[Tree](class_tree.md) **get_tree**() |const| [🔗](class_treeitem.md)

Returns the [Tree](class_tree.md) that owns this TreeItem.

----

[bool](class_bool.md) **is_accepting_children**() |const| [🔗](class_treeitem.md)

Returns `true` if this **TreeItem** is allowed to accept children.

----

[bool](class_bool.md) **is_any_collapsed**(only_visible\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Returns `true` if this **TreeItem**, or any of its descendants, is collapsed.

If `only_visible` is `true` it ignores non-visible **TreeItem**s.

----

[bool](class_bool.md) **is_button_disabled**(column\: [int](class_int.md), button_index\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if the button at index `button_index` for the given `column` is disabled.

----

[bool](class_bool.md) **is_checked**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if the given `column` is checked.

----

[bool](class_bool.md) **is_custom_set_as_button**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if the cell was made into a button with [set_custom_as_button()](class_treeitem.md).

----

[bool](class_bool.md) **is_edit_multiline**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if the given `column` is multiline editable.

----

[bool](class_bool.md) **is_editable**(column\: [int](class_int.md)) [🔗](class_treeitem.md)

Returns `true` if the given `column` is editable.

----

[bool](class_bool.md) **is_indeterminate**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if the given `column` is indeterminate.

----

[bool](class_bool.md) **is_selectable**(column\: [int](class_int.md)) |const| [🔗](class_treeitem.md)

Returns `true` if the given `column` is selectable.

----

[bool](class_bool.md) **is_selected**(column\: [int](class_int.md)) [🔗](class_treeitem.md)

Returns `true` if the given `column` is selected.

----

[bool](class_bool.md) **is_visible_in_tree**() |const| [🔗](class_treeitem.md)

Returns `true` if [visible](class_treeitem.md) is `true` and all its ancestors are also visible.

----

|void| **move_after**(item\: [TreeItem](class_treeitem.md)) [🔗](class_treeitem.md)

Moves this TreeItem right after the given `item`.

**Note:** You can't move to the root or move the root.

----

|void| **move_before**(item\: [TreeItem](class_treeitem.md)) [🔗](class_treeitem.md)

Moves this TreeItem right before the given `item`.

**Note:** You can't move to the root or move the root.

----

|void| **propagate_check**(column\: [int](class_int.md), emit_signal\: [bool](class_bool.md) = true) [🔗](class_treeitem.md)

Propagates this item's checked status to its children and parents for the given `column`. It is possible to process the items affected by this method call by connecting to [Tree.check_propagated_to_item](class_tree.md). The order that the items affected will be processed is as follows: the item invoking this method, children of that item, and finally parents of that item. If `emit_signal` is `false`, then [Tree.check_propagated_to_item](class_tree.md) will not be emitted.

----

|void| **remove_child**(child\: [TreeItem](class_treeitem.md)) [🔗](class_treeitem.md)

Removes the given child **TreeItem** and all its children from the [Tree](class_tree.md). Note that it doesn't free the item from memory, so it can be reused later (see [add_child()](class_treeitem.md)). To completely remove a **TreeItem** use [Object.free()](class_object.md).

**Note:** If you want to move a child from one [Tree](class_tree.md) to another, then instead of removing and adding it manually you can use [move_before()](class_treeitem.md) or [move_after()](class_treeitem.md).

----

|void| **select**(column\: [int](class_int.md), set_as_cursor\: [bool](class_bool.md) = true) [🔗](class_treeitem.md)

Selects the given `column`. If `set_as_cursor` is `true`, the [Tree](class_tree.md)'s cursor will be moved to this item (only matters if [Tree.select_mode](class_tree.md) is set to [Tree.SELECT_MULTI](class_tree.md)).

----

|void| **set_accept_children**(allowed\: [bool](class_bool.md)) [🔗](class_treeitem.md)

Sets **TreeItem**'s ability to accept children.

----

|void| **set_auto_translate_mode**(column\: [int](class_int.md), mode\: [AutoTranslateMode](class_node.md)) [🔗](class_treeitem.md)

Sets the given column's auto translate mode to `mode`.

All columns use [Node.AUTO_TRANSLATE_MODE_INHERIT](class_node.md) by default, which uses the same auto translate mode as the [Tree](class_tree.md) itself.

----

|void| **set_autowrap_mode**(column\: [int](class_int.md), autowrap_mode\: [AutowrapMode](class_textserver.md)) [🔗](class_treeitem.md)

Sets the autowrap mode in the given `column`. If set to something other than [TextServer.AUTOWRAP_OFF](class_textserver.md), the text gets wrapped inside the cell's bounding rectangle.

----

|void| **set_autowrap_trim_flags**(column\: [int](class_int.md), flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\]) [🔗](class_treeitem.md)

Sets the autowrap trim flags for the given `column`. These flags control whether leading and trailing spaces are trimmed on wrapped lines. Set to `0` to disable all trimming.

----

|void| **set_button**(column\: [int](class_int.md), button_index\: [int](class_int.md), button\: [Texture2D](class_texture2d.md)) [🔗](class_treeitem.md)

Sets the given column's button [Texture2D](class_texture2d.md) at index `button_index` to `button`.

----

|void| **set_button_color**(column\: [int](class_int.md), button_index\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_treeitem.md)

Sets the given column's button color at index `button_index` to `color`.

----

|void| **set_button_description**(column\: [int](class_int.md), button_index\: [int](class_int.md), description\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets the given column's button description at index `button_index` for assistive apps.

----

|void| **set_button_disabled**(column\: [int](class_int.md), button_index\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `true`, disables the button at index `button_index` in the given `column`.

----

|void| **set_button_tooltip_text**(column\: [int](class_int.md), button_index\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets the tooltip text for the button at index `button_index` in the given `column`.

----

|void| **set_cell_mode**(column\: [int](class_int.md), mode\: [TreeCellMode](class_treeitem.md)) [🔗](class_treeitem.md)

Sets the given column's cell mode to `mode`. This determines how the cell is displayed and edited.

----

|void| **set_checked**(column\: [int](class_int.md), checked\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `checked` is `true`, the given `column` is checked. Clears column's indeterminate status.

----

|void| **set_collapsed_recursive**(enable\: [bool](class_bool.md)) [🔗](class_treeitem.md)

Collapses or uncollapses this **TreeItem** and all the descendants of this item.

----

|void| **set_custom_as_button**(column\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_treeitem.md)

Makes a cell with [CELL_MODE_CUSTOM](class_treeitem.md) display as a non-flat button with a [StyleBox](class_stylebox.md).

----

|void| **set_custom_bg_color**(column\: [int](class_int.md), color\: [Color](class_color.md), just_outline\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Sets the given column's custom background color and whether to just use it as an outline.

**Note:** If a custom [StyleBox](class_stylebox.md) is set, the background color will be drawn behind it.

----

|void| **set_custom_color**(column\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_treeitem.md)

Sets the given column's custom color.

----

|void| **set_custom_draw**(column\: [int](class_int.md), object\: [Object](class_object.md), callback\: [StringName](class_stringname.md)) [🔗](class_treeitem.md)

**Deprecated:** Use [set_custom_draw_callback()](class_treeitem.md) instead.

Sets the given column's custom draw callback to the `callback` method on `object`.

The method named `callback` should accept two arguments: the **TreeItem** that is drawn and its position and size as a [Rect2](class_rect2.md).

----

|void| **set_custom_draw_callback**(column\: [int](class_int.md), callback\: [Callable](class_callable.md)) [🔗](class_treeitem.md)

Sets the given column's custom draw callback. Use an empty [Callable](class_callable.md) (`Callable()`) to clear the custom callback. The cell has to be in [CELL_MODE_CUSTOM](class_treeitem.md) to use this feature.

The `callback` should accept two arguments: the **TreeItem** that is drawn and its position and size as a [Rect2](class_rect2.md).

To draw custom content over the native style, please use [Tree.get_custom_drawing_canvas_item()](class_tree.md).

----

|void| **set_custom_font**(column\: [int](class_int.md), font\: [Font](class_font.md)) [🔗](class_treeitem.md)

Sets custom font used to draw text in the given `column`.

----

|void| **set_custom_font_size**(column\: [int](class_int.md), font_size\: [int](class_int.md)) [🔗](class_treeitem.md)

Sets custom font size used to draw text in the given `column`.

----

|void| **set_custom_stylebox**(column\: [int](class_int.md), stylebox\: [StyleBox](class_stylebox.md)) [🔗](class_treeitem.md)

Sets the given column's custom [StyleBox](class_stylebox.md) used to draw the background.

**Note:** If a custom background color is set, the [StyleBox](class_stylebox.md) will be drawn in front of it.

----

|void| **set_description**(column\: [int](class_int.md), description\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets the given column's description for assistive apps.

----

|void| **set_edit_multiline**(column\: [int](class_int.md), multiline\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `multiline` is `true`, the given `column` is multiline editable.

**Note:** This option only affects the type of control ([LineEdit](class_lineedit.md) or [TextEdit](class_textedit.md)) that appears when editing the column. You can set multiline values with [set_text()](class_treeitem.md) even if the column is not multiline editable.

----

|void| **set_editable**(column\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `enabled` is `true`, the given `column` is editable.

----

|void| **set_expand_right**(column\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `enable` is `true`, the given `column` is expanded to the right.

----

|void| **set_icon**(column\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_treeitem.md)

Sets the given cell's icon [Texture2D](class_texture2d.md). If the cell is in [CELL_MODE_ICON](class_treeitem.md) mode, the icon is displayed in the center of the cell. Otherwise, the icon is displayed before the cell's text. [CELL_MODE_RANGE](class_treeitem.md) does not display an icon.

----

|void| **set_icon_max_width**(column\: [int](class_int.md), width\: [int](class_int.md)) [🔗](class_treeitem.md)

Sets the maximum allowed width of the icon in the given `column`. This limit is applied on top of the default size of the icon and on top of [Tree.icon_max_width](class_tree.md). The height is adjusted according to the icon's ratio.

----

|void| **set_icon_modulate**(column\: [int](class_int.md), modulate\: [Color](class_color.md)) [🔗](class_treeitem.md)

Modulates the given column's icon with `modulate`.

----

|void| **set_icon_overlay**(column\: [int](class_int.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_treeitem.md)

Sets the given cell's icon overlay [Texture2D](class_texture2d.md). The cell has to be in [CELL_MODE_ICON](class_treeitem.md) mode, and icon has to be set. Overlay is drawn on top of icon, in the bottom left corner.

----

|void| **set_icon_region**(column\: [int](class_int.md), region\: [Rect2](class_rect2.md)) [🔗](class_treeitem.md)

Sets the given column's icon's texture region.

----

|void| **set_indeterminate**(column\: [int](class_int.md), indeterminate\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `indeterminate` is `true`, the given `column` is marked indeterminate.

**Note:** If set `true` from `false`, then column is cleared of checked status.

----

|void| **set_language**(column\: [int](class_int.md), language\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets the language code of the given `column`'s text to `language`. This is used for line-breaking and text shaping algorithms. If `language` is empty, the current locale is used.

----

|void| **set_metadata**(column\: [int](class_int.md), meta\: [Variant](class_variant.md)) [🔗](class_treeitem.md)

Sets the metadata value for the given column, which can be retrieved later using [get_metadata()](class_treeitem.md). This can be used, for example, to store a reference to the original data.

----

|void| **set_range**(column\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_treeitem.md)

Sets the value of a [CELL_MODE_RANGE](class_treeitem.md) column.

----

|void| **set_range_config**(column\: [int](class_int.md), min\: [float](class_float.md), max\: [float](class_float.md), step\: [float](class_float.md), expr\: [bool](class_bool.md) = false) [🔗](class_treeitem.md)

Sets the range of accepted values for a column. The column must be in the [CELL_MODE_RANGE](class_treeitem.md) mode.

If `expr` is `true`, the edit mode slider will use an exponential scale as with [Range.exp_edit](class_range.md).

----

|void| **set_selectable**(column\: [int](class_int.md), selectable\: [bool](class_bool.md)) [🔗](class_treeitem.md)

If `selectable` is `true`, the given `column` is selectable.

----

|void| **set_structured_text_bidi_override**(column\: [int](class_int.md), parser\: [StructuredTextParser](class_textserver.md)) [🔗](class_treeitem.md)

Set BiDi algorithm override for the structured text. Has effect for cells that display text.

----

|void| **set_structured_text_bidi_override_options**(column\: [int](class_int.md), args\: [Array](class_array.md)) [🔗](class_treeitem.md)

Set additional options for BiDi override. Has effect for cells that display text.

----

|void| **set_suffix**(column\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets a string to be shown after a column's value (for example, a unit abbreviation).

----

|void| **set_text**(column\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets the given column's text value.

----

|void| **set_text_alignment**(column\: [int](class_int.md), text_alignment\: [HorizontalAlignment](class_@globalscope.md)) [🔗](class_treeitem.md)

Sets the given column's text alignment to `text_alignment`.

----

|void| **set_text_direction**(column\: [int](class_int.md), direction\: [TextDirection](class_control.md)) [🔗](class_treeitem.md)

Sets item's text base writing direction.

----

|void| **set_text_overrun_behavior**(column\: [int](class_int.md), overrun_behavior\: [OverrunBehavior](class_textserver.md)) [🔗](class_treeitem.md)

Sets the clipping behavior when the text exceeds the item's bounding rectangle in the given `column`.

----

|void| **set_tooltip_text**(column\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_treeitem.md)

Sets the given column's tooltip text.

----

|void| **uncollapse_tree**() [🔗](class_treeitem.md)

Uncollapses all **TreeItem**s necessary to reveal this **TreeItem**, i.e. all ancestor **TreeItem**s.
