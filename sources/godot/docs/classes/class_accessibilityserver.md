---
title: "AccessibilityServer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_accessibilityserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_accessibilityserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_accessibilityserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 911c465f23f9d0ba6a83861be292460f81e73ebe8f8f41dbe1e4fc9dcaa94eb3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AccessibilityServer

**Inherits:** [Object](class_object.md)

A server interface for screen reader support.

## Description

**AccessibilityServer** handles screen reader support.

**Note:** **AccessibilityServer** is implemented on Android, Linux, macOS, and Windows.

## Methods

| [RID](class_rid.md) | [create_element](class_accessibilityserver.md)(window_id\: [int](class_int.md), role\: [AccessibilityRole](class_accessibilityserver.md)) |
| --- | --- |
| [RID](class_rid.md) | [create_sub_element](class_accessibilityserver.md)(parent_rid\: [RID](class_rid.md), role\: [AccessibilityRole](class_accessibilityserver.md), insert_pos\: [int](class_int.md) = -1) |
| [RID](class_rid.md) | [create_sub_text_edit_elements](class_accessibilityserver.md)(parent_rid\: [RID](class_rid.md), shaped_text\: [RID](class_rid.md), min_height\: [float](class_float.md), insert_pos\: [int](class_int.md) = -1, is_last_line\: [bool](class_bool.md) = false) |
| [Variant](class_variant.md) | [element_get_meta](class_accessibilityserver.md)(id\: [RID](class_rid.md)) \|const\| |
| \|void\| | [element_set_meta](class_accessibilityserver.md)(id\: [RID](class_rid.md), meta\: [Variant](class_variant.md)) |
| \|void\| | [free_element](class_accessibilityserver.md)(id\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [get_window_root](class_accessibilityserver.md)(window_id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_element](class_accessibilityserver.md)(id\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [is_supported](class_accessibilityserver.md)() \|const\| |
| \|void\| | [set_window_focused](class_accessibilityserver.md)(window_id\: [int](class_int.md), focused\: [bool](class_bool.md)) |
| \|void\| | [set_window_rect](class_accessibilityserver.md)(window_id\: [int](class_int.md), rect_out\: [Rect2](class_rect2.md), rect_in\: [Rect2](class_rect2.md)) |
| \|void\| | [update_add_action](class_accessibilityserver.md)(id\: [RID](class_rid.md), action\: [AccessibilityAction](class_accessibilityserver.md), callable\: [Callable](class_callable.md)) |
| \|void\| | [update_add_child](class_accessibilityserver.md)(id\: [RID](class_rid.md), child_id\: [RID](class_rid.md)) |
| \|void\| | [update_add_custom_action](class_accessibilityserver.md)(id\: [RID](class_rid.md), action_id\: [int](class_int.md), action_description\: [String](class_string.md)) |
| \|void\| | [update_add_related_controls](class_accessibilityserver.md)(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) |
| \|void\| | [update_add_related_described_by](class_accessibilityserver.md)(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) |
| \|void\| | [update_add_related_details](class_accessibilityserver.md)(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) |
| \|void\| | [update_add_related_flow_to](class_accessibilityserver.md)(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) |
| \|void\| | [update_add_related_labeled_by](class_accessibilityserver.md)(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) |
| \|void\| | [update_add_related_radio_group](class_accessibilityserver.md)(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_active_descendant](class_accessibilityserver.md)(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_background_color](class_accessibilityserver.md)(id\: [RID](class_rid.md), color\: [Color](class_color.md)) |
| \|void\| | [update_set_bounds](class_accessibilityserver.md)(id\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md)) |
| \|void\| | [update_set_braille_label](class_accessibilityserver.md)(id\: [RID](class_rid.md), name\: [String](class_string.md)) |
| \|void\| | [update_set_braille_role_description](class_accessibilityserver.md)(id\: [RID](class_rid.md), description\: [String](class_string.md)) |
| \|void\| | [update_set_checked](class_accessibilityserver.md)(id\: [RID](class_rid.md), checekd\: [bool](class_bool.md)) |
| \|void\| | [update_set_classname](class_accessibilityserver.md)(id\: [RID](class_rid.md), classname\: [String](class_string.md)) |
| \|void\| | [update_set_color_value](class_accessibilityserver.md)(id\: [RID](class_rid.md), color\: [Color](class_color.md)) |
| \|void\| | [update_set_description](class_accessibilityserver.md)(id\: [RID](class_rid.md), description\: [String](class_string.md)) |
| \|void\| | [update_set_error_message](class_accessibilityserver.md)(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_extra_info](class_accessibilityserver.md)(id\: [RID](class_rid.md), name\: [String](class_string.md)) |
| \|void\| | [update_set_flag](class_accessibilityserver.md)(id\: [RID](class_rid.md), flag\: [AccessibilityFlags](class_accessibilityserver.md), value\: [bool](class_bool.md)) |
| \|void\| | [update_set_focus](class_accessibilityserver.md)(id\: [RID](class_rid.md)) |
| \|void\| | [update_set_foreground_color](class_accessibilityserver.md)(id\: [RID](class_rid.md), color\: [Color](class_color.md)) |
| \|void\| | [update_set_in_page_link_target](class_accessibilityserver.md)(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_language](class_accessibilityserver.md)(id\: [RID](class_rid.md), language\: [String](class_string.md)) |
| \|void\| | [update_set_list_item_count](class_accessibilityserver.md)(id\: [RID](class_rid.md), size\: [int](class_int.md)) |
| \|void\| | [update_set_list_item_expanded](class_accessibilityserver.md)(id\: [RID](class_rid.md), expanded\: [bool](class_bool.md)) |
| \|void\| | [update_set_list_item_index](class_accessibilityserver.md)(id\: [RID](class_rid.md), index\: [int](class_int.md)) |
| \|void\| | [update_set_list_item_level](class_accessibilityserver.md)(id\: [RID](class_rid.md), level\: [int](class_int.md)) |
| \|void\| | [update_set_list_item_selected](class_accessibilityserver.md)(id\: [RID](class_rid.md), selected\: [bool](class_bool.md)) |
| \|void\| | [update_set_list_orientation](class_accessibilityserver.md)(id\: [RID](class_rid.md), vertical\: [bool](class_bool.md)) |
| \|void\| | [update_set_live](class_accessibilityserver.md)(id\: [RID](class_rid.md), live\: [AccessibilityLiveMode](class_accessibilityserver.md)) |
| \|void\| | [update_set_member_of](class_accessibilityserver.md)(id\: [RID](class_rid.md), group_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_name](class_accessibilityserver.md)(id\: [RID](class_rid.md), name\: [String](class_string.md)) |
| \|void\| | [update_set_next_on_line](class_accessibilityserver.md)(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_num_jump](class_accessibilityserver.md)(id\: [RID](class_rid.md), jump\: [float](class_float.md)) |
| \|void\| | [update_set_num_range](class_accessibilityserver.md)(id\: [RID](class_rid.md), min\: [float](class_float.md), max\: [float](class_float.md)) |
| \|void\| | [update_set_num_step](class_accessibilityserver.md)(id\: [RID](class_rid.md), step\: [float](class_float.md)) |
| \|void\| | [update_set_num_value](class_accessibilityserver.md)(id\: [RID](class_rid.md), position\: [float](class_float.md)) |
| \|void\| | [update_set_placeholder](class_accessibilityserver.md)(id\: [RID](class_rid.md), placeholder\: [String](class_string.md)) |
| \|void\| | [update_set_popup_type](class_accessibilityserver.md)(id\: [RID](class_rid.md), popup\: [AccessibilityPopupType](class_accessibilityserver.md)) |
| \|void\| | [update_set_previous_on_line](class_accessibilityserver.md)(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) |
| \|void\| | [update_set_role](class_accessibilityserver.md)(id\: [RID](class_rid.md), role\: [AccessibilityRole](class_accessibilityserver.md)) |
| \|void\| | [update_set_role_description](class_accessibilityserver.md)(id\: [RID](class_rid.md), description\: [String](class_string.md)) |
| \|void\| | [update_set_scroll_x](class_accessibilityserver.md)(id\: [RID](class_rid.md), position\: [float](class_float.md)) |
| \|void\| | [update_set_scroll_x_range](class_accessibilityserver.md)(id\: [RID](class_rid.md), min\: [float](class_float.md), max\: [float](class_float.md)) |
| \|void\| | [update_set_scroll_y](class_accessibilityserver.md)(id\: [RID](class_rid.md), position\: [float](class_float.md)) |
| \|void\| | [update_set_scroll_y_range](class_accessibilityserver.md)(id\: [RID](class_rid.md), min\: [float](class_float.md), max\: [float](class_float.md)) |
| \|void\| | [update_set_shortcut](class_accessibilityserver.md)(id\: [RID](class_rid.md), shortcut\: [String](class_string.md)) |
| \|void\| | [update_set_state_description](class_accessibilityserver.md)(id\: [RID](class_rid.md), description\: [String](class_string.md)) |
| \|void\| | [update_set_table_cell_position](class_accessibilityserver.md)(id\: [RID](class_rid.md), row_index\: [int](class_int.md), column_index\: [int](class_int.md)) |
| \|void\| | [update_set_table_cell_span](class_accessibilityserver.md)(id\: [RID](class_rid.md), row_span\: [int](class_int.md), column_span\: [int](class_int.md)) |
| \|void\| | [update_set_table_column_count](class_accessibilityserver.md)(id\: [RID](class_rid.md), count\: [int](class_int.md)) |
| \|void\| | [update_set_table_column_index](class_accessibilityserver.md)(id\: [RID](class_rid.md), index\: [int](class_int.md)) |
| \|void\| | [update_set_table_row_count](class_accessibilityserver.md)(id\: [RID](class_rid.md), count\: [int](class_int.md)) |
| \|void\| | [update_set_table_row_index](class_accessibilityserver.md)(id\: [RID](class_rid.md), index\: [int](class_int.md)) |
| \|void\| | [update_set_text_align](class_accessibilityserver.md)(id\: [RID](class_rid.md), align\: [HorizontalAlignment](class_@globalscope.md)) |
| \|void\| | [update_set_text_decorations](class_accessibilityserver.md)(id\: [RID](class_rid.md), underline\: [bool](class_bool.md), strikethrough\: [bool](class_bool.md), overline\: [bool](class_bool.md), color\: [Color](class_color.md) = Color(0, 0, 0, 1)) |
| \|void\| | [update_set_text_orientation](class_accessibilityserver.md)(id\: [RID](class_rid.md), vertical\: [bool](class_bool.md)) |
| \|void\| | [update_set_text_selection](class_accessibilityserver.md)(id\: [RID](class_rid.md), text_start_id\: [RID](class_rid.md), start_char\: [int](class_int.md), text_end_id\: [RID](class_rid.md), end_char\: [int](class_int.md)) |
| \|void\| | [update_set_tooltip](class_accessibilityserver.md)(id\: [RID](class_rid.md), tooltip\: [String](class_string.md)) |
| \|void\| | [update_set_transform](class_accessibilityserver.md)(id\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) |
| \|void\| | [update_set_url](class_accessibilityserver.md)(id\: [RID](class_rid.md), url\: [String](class_string.md)) |
| \|void\| | [update_set_value](class_accessibilityserver.md)(id\: [RID](class_rid.md), value\: [String](class_string.md)) |

----

## Enumerations

enum **AccessibilityRole**: [🔗](class_accessibilityserver.md)

[AccessibilityRole](class_accessibilityserver.md) **ROLE_UNKNOWN** = `0`

Unknown or custom role.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_DEFAULT_BUTTON** = `1`

Default dialog button element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_AUDIO** = `2`

Audio player element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_VIDEO** = `3`

Video player element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_STATIC_TEXT** = `4`

Non-editable text label.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_CONTAINER** = `5`

Container element. Elements with this role are used for internal structure and ignored by screen readers.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_PANEL** = `6`

Panel container element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_BUTTON** = `7`

Button element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_LINK** = `8`

Link element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_CHECK_BOX** = `9`

Check box element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_RADIO_BUTTON** = `10`

Radio button element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_CHECK_BUTTON** = `11`

Check button element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_SCROLL_BAR** = `12`

Scroll bar element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_SCROLL_VIEW** = `13`

Scroll container element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_SPLITTER** = `14`

Container splitter handle element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_SLIDER** = `15`

Slider element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_SPIN_BUTTON** = `16`

Spin box element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_PROGRESS_INDICATOR** = `17`

Progress indicator element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TEXT_FIELD** = `18`

Editable text field element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_MULTILINE_TEXT_FIELD** = `19`

Multiline editable text field element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_COLOR_PICKER** = `20`

Color picker element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TABLE** = `21`

Table element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_CELL** = `22`

Table/tree cell element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_ROW** = `23`

Table/tree row element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_ROW_GROUP** = `24`

Table/tree row group element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_ROW_HEADER** = `25`

Table/tree row header element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_COLUMN_HEADER** = `26`

Table/tree column header element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TREE** = `27`

Tree view element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TREE_ITEM** = `28`

Tree view item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_LIST** = `29`

List element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_LIST_ITEM** = `30`

List item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_LIST_BOX** = `31`

List view element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_LIST_BOX_OPTION** = `32`

List view item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TAB_BAR** = `33`

Tab bar element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TAB** = `34`

Tab bar item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TAB_PANEL** = `35`

Tab panel element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_MENU_BAR** = `36`

Menu bar element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_MENU** = `37`

Popup menu element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_MENU_ITEM** = `38`

Popup menu item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_MENU_ITEM_CHECK_BOX** = `39`

Popup menu check button item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_MENU_ITEM_RADIO** = `40`

Popup menu radio button item element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_IMAGE** = `41`

Image element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_WINDOW** = `42`

Window element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TITLE_BAR** = `43`

Embedded window title bar element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_DIALOG** = `44`

Dialog window element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TOOLTIP** = `45`

Tooltip element.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_REGION** = `46`

Region/landmark element. Screen readers can navigate between regions using landmark navigation.

[AccessibilityRole](class_accessibilityserver.md) **ROLE_TEXT_RUN** = `47`

Unifor text run.

Note: This role is used for internal text elements, and should not be assigned to nodes.

----

enum **AccessibilityPopupType**: [🔗](class_accessibilityserver.md)

[AccessibilityPopupType](class_accessibilityserver.md) **POPUP_MENU** = `0`

Popup menu.

[AccessibilityPopupType](class_accessibilityserver.md) **POPUP_LIST** = `1`

Popup list.

[AccessibilityPopupType](class_accessibilityserver.md) **POPUP_TREE** = `2`

Popup tree view.

[AccessibilityPopupType](class_accessibilityserver.md) **POPUP_DIALOG** = `3`

Popup dialog.

----

enum **AccessibilityFlags**: [🔗](class_accessibilityserver.md)

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_HIDDEN** = `0`

Element is hidden for accessibility tools.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_MULTISELECTABLE** = `1`

Element supports multiple item selection.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_REQUIRED** = `2`

Element require user input.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_VISITED** = `3`

Element is a visited link.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_BUSY** = `4`

Element content is not ready (e.g. loading).

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_MODAL** = `5`

Element is modal window.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_TOUCH_PASSTHROUGH** = `6`

Element allows touches to be passed through when a screen reader is in touch exploration mode.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_READONLY** = `7`

Element is text field with selectable but read-only text.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_DISABLED** = `8`

Element is disabled.

[AccessibilityFlags](class_accessibilityserver.md) **FLAG_CLIPS_CHILDREN** = `9`

Element clips children.

----

enum **AccessibilityAction**: [🔗](class_accessibilityserver.md)

[AccessibilityAction](class_accessibilityserver.md) **ACTION_CLICK** = `0`

Single click action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_FOCUS** = `1`

Focus action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_BLUR** = `2`

Blur action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_COLLAPSE** = `3`

Collapse action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_EXPAND** = `4`

Expand action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_DECREMENT** = `5`

Decrement action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_INCREMENT** = `6`

Increment action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_HIDE_TOOLTIP** = `7`

Hide tooltip action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SHOW_TOOLTIP** = `8`

Show tooltip action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SET_TEXT_SELECTION** = `9`

Set text selection action, callback argument is set to [Dictionary](class_dictionary.md) with the following keys:

- `"start_element"` accessibility element of the selection start.

- `"start_char"` character offset relative to the accessibility element of the selection start.

- `"end_element"` accessibility element of the selection end.

- `"end_char"` character offset relative to the accessibility element of the selection end.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_REPLACE_SELECTED_TEXT** = `10`

Replace text action, callback argument is set to [String](class_string.md) with the replacement text.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_BACKWARD** = `11`

Scroll backward action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_DOWN** = `12`

Scroll down action, callback argument is set to [AccessibilityScrollUnit](class_accessibilityserver.md).

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_FORWARD** = `13`

Scroll forward action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_LEFT** = `14`

Scroll left action, callback argument is set to [AccessibilityScrollUnit](class_accessibilityserver.md).

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_RIGHT** = `15`

Scroll right action, callback argument is set to [AccessibilityScrollUnit](class_accessibilityserver.md).

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_UP** = `16`

Scroll up action, callback argument is set to [AccessibilityScrollUnit](class_accessibilityserver.md).

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_INTO_VIEW** = `17`

Scroll into view action, callback argument is set to [AccessibilityScrollHint](class_accessibilityserver.md).

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SCROLL_TO_POINT** = `18`

Scroll to point action, callback argument is set to [Vector2](class_vector2.md) with the relative point coordinates.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SET_SCROLL_OFFSET** = `19`

Set scroll offset action, callback argument is set to [Vector2](class_vector2.md) with the scroll offset.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SET_VALUE** = `20`

Set value action, callback argument is set to [String](class_string.md) or number with the new value.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_SHOW_CONTEXT_MENU** = `21`

Show context menu action, callback argument is not set.

[AccessibilityAction](class_accessibilityserver.md) **ACTION_CUSTOM** = `22`

Custom action, callback argument is set to the integer action ID.

----

enum **AccessibilityLiveMode**: [🔗](class_accessibilityserver.md)

[AccessibilityLiveMode](class_accessibilityserver.md) **LIVE_OFF** = `0`

Indicates that updates to the live region should not be presented.

[AccessibilityLiveMode](class_accessibilityserver.md) **LIVE_POLITE** = `1`

Indicates that updates to the live region should be presented at the next opportunity (for example at the end of speaking the current sentence).

[AccessibilityLiveMode](class_accessibilityserver.md) **LIVE_ASSERTIVE** = `2`

Indicates that updates to the live region have the highest priority and should be presented immediately.

----

enum **AccessibilityScrollUnit**: [🔗](class_accessibilityserver.md)

[AccessibilityScrollUnit](class_accessibilityserver.md) **SCROLL_UNIT_ITEM** = `0`

The amount by which to scroll. A single item of a list, line of text.

[AccessibilityScrollUnit](class_accessibilityserver.md) **SCROLL_UNIT_PAGE** = `1`

The amount by which to scroll. A single page.

----

enum **AccessibilityScrollHint**: [🔗](class_accessibilityserver.md)

[AccessibilityScrollHint](class_accessibilityserver.md) **SCROLL_HINT_TOP_LEFT** = `0`

A preferred position for the node scrolled into view. Top-left edge of the scroll container.

[AccessibilityScrollHint](class_accessibilityserver.md) **SCROLL_HINT_BOTTOM_RIGHT** = `1`

A preferred position for the node scrolled into view. Bottom-right edge of the scroll container.

[AccessibilityScrollHint](class_accessibilityserver.md) **SCROLL_HINT_TOP_EDGE** = `2`

A preferred position for the node scrolled into view. Top edge of the scroll container.

[AccessibilityScrollHint](class_accessibilityserver.md) **SCROLL_HINT_BOTTOM_EDGE** = `3`

A preferred position for the node scrolled into view. Bottom edge of the scroll container.

[AccessibilityScrollHint](class_accessibilityserver.md) **SCROLL_HINT_LEFT_EDGE** = `4`

A preferred position for the node scrolled into view. Left edge of the scroll container.

[AccessibilityScrollHint](class_accessibilityserver.md) **SCROLL_HINT_RIGHT_EDGE** = `5`

A preferred position for the node scrolled into view. Right edge of the scroll container.

----

## Method Descriptions

[RID](class_rid.md) **create_element**(window_id\: [int](class_int.md), role\: [AccessibilityRole](class_accessibilityserver.md)) [🔗](class_accessibilityserver.md)

Creates a new, empty accessibility element resource.

**Note:** An accessibility element is created and freed automatically for each [Node](class_node.md). In general, this function should not be called manually.

----

[RID](class_rid.md) **create_sub_element**(parent_rid\: [RID](class_rid.md), role\: [AccessibilityRole](class_accessibilityserver.md), insert_pos\: [int](class_int.md) = -1) [🔗](class_accessibilityserver.md)

Creates a new, empty accessibility sub-element resource. Sub-elements can be used to provide accessibility information for objects which are not [Node](class_node.md)s, such as list items, table cells, or menu items. Sub-elements are freed automatically when the parent element is freed, or can be freed early using the [free_element()](class_accessibilityserver.md) method.

----

[RID](class_rid.md) **create_sub_text_edit_elements**(parent_rid\: [RID](class_rid.md), shaped_text\: [RID](class_rid.md), min_height\: [float](class_float.md), insert_pos\: [int](class_int.md) = -1, is_last_line\: [bool](class_bool.md) = false) [🔗](class_accessibilityserver.md)

Creates a new, empty accessibility sub-element from the shaped text buffer. Sub-elements are freed automatically when the parent element is freed, or can be freed early using the [free_element()](class_accessibilityserver.md) method.

If `is_last_line` is `true`, no trailing newline is appended to the text content. Set to `true` for the last line in multi-line text fields and for single-line text fields.

----

[Variant](class_variant.md) **element_get_meta**(id\: [RID](class_rid.md)) |const| [🔗](class_accessibilityserver.md)

Returns the metadata of the accessibility element `id`.

----

|void| **element_set_meta**(id\: [RID](class_rid.md), meta\: [Variant](class_variant.md)) [🔗](class_accessibilityserver.md)

Sets the metadata of the accessibility element `id` to `meta`.

----

|void| **free_element**(id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Frees the accessibility element `id` created by [create_element()](class_accessibilityserver.md), [create_sub_element()](class_accessibilityserver.md), or [create_sub_text_edit_elements()](class_accessibilityserver.md).

----

[RID](class_rid.md) **get_window_root**(window_id\: [int](class_int.md)) |const| [🔗](class_accessibilityserver.md)

Returns the main accessibility element of the OS native window.

----

[bool](class_bool.md) **has_element**(id\: [RID](class_rid.md)) |const| [🔗](class_accessibilityserver.md)

Returns `true` if `id` is a valid accessibility element.

----

[bool](class_bool.md) **is_supported**() |const| [🔗](class_accessibilityserver.md)

Returns `true` if screen reader is support by this implementation.

----

|void| **set_window_focused**(window_id\: [int](class_int.md), focused\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets the window focused state for assistive apps.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Advanced users only! [Window](class_window.md) objects call this method automatically.

----

|void| **set_window_rect**(window_id\: [int](class_int.md), rect_out\: [Rect2](class_rect2.md), rect_in\: [Rect2](class_rect2.md)) [🔗](class_accessibilityserver.md)

Sets window outer (with decorations) and inner (without decorations) bounds for assistive apps.

**Note:** This method is implemented on Linux, macOS, and Windows.

**Note:** Advanced users only! [Window](class_window.md) objects call this method automatically.

----

|void| **update_add_action**(id\: [RID](class_rid.md), action\: [AccessibilityAction](class_accessibilityserver.md), callable\: [Callable](class_callable.md)) [🔗](class_accessibilityserver.md)

Adds a callback for the accessibility action (action which can be performed by using a special screen reader command or buttons on the Braille display), and marks this action as supported. The action callback receives one [Variant](class_variant.md) argument, which value depends on action type.

----

|void| **update_add_child**(id\: [RID](class_rid.md), child_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds a child accessibility element.

**Note:** [Node](class_node.md) children and sub-elements are added to the child list automatically.

----

|void| **update_add_custom_action**(id\: [RID](class_rid.md), action_id\: [int](class_int.md), action_description\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Adds support for a custom accessibility action. `action_id` is passed as an argument to the callback of [ACTION_CUSTOM](class_accessibilityserver.md) action.

----

|void| **update_add_related_controls**(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that is controlled by this element.

----

|void| **update_add_related_described_by**(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that describes this element.

----

|void| **update_add_related_details**(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that details this element.

----

|void| **update_add_related_flow_to**(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that this element flow into.

----

|void| **update_add_related_labeled_by**(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that labels this element.

----

|void| **update_add_related_radio_group**(id\: [RID](class_rid.md), related_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that is part of the same radio group.

**Note:** This method should be called on each element of the group, using all other elements as `related_id`.

----

|void| **update_set_active_descendant**(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Adds an element that is an active descendant of this element.

----

|void| **update_set_background_color**(id\: [RID](class_rid.md), color\: [Color](class_color.md)) [🔗](class_accessibilityserver.md)

Sets element background color.

----

|void| **update_set_bounds**(id\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md)) [🔗](class_accessibilityserver.md)

Sets element bounding box, relative to the node position.

----

|void| **update_set_braille_label**(id\: [RID](class_rid.md), name\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility label for Braille display.

----

|void| **update_set_braille_role_description**(id\: [RID](class_rid.md), description\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility role description for Braille display.

----

|void| **update_set_checked**(id\: [RID](class_rid.md), checekd\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets element checked state.

----

|void| **update_set_classname**(id\: [RID](class_rid.md), classname\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element class name.

----

|void| **update_set_color_value**(id\: [RID](class_rid.md), color\: [Color](class_color.md)) [🔗](class_accessibilityserver.md)

Sets element color value.

----

|void| **update_set_description**(id\: [RID](class_rid.md), description\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility description.

----

|void| **update_set_error_message**(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Sets an element which contains an error message for this element.

----

|void| **update_set_extra_info**(id\: [RID](class_rid.md), name\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility extra information added to the element name.

----

|void| **update_set_flag**(id\: [RID](class_rid.md), flag\: [AccessibilityFlags](class_accessibilityserver.md), value\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets element flag.

----

|void| **update_set_focus**(id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Sets currently focused element.

----

|void| **update_set_foreground_color**(id\: [RID](class_rid.md), color\: [Color](class_color.md)) [🔗](class_accessibilityserver.md)

Sets element foreground color.

----

|void| **update_set_in_page_link_target**(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Sets target element for the link.

----

|void| **update_set_language**(id\: [RID](class_rid.md), language\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element text language.

----

|void| **update_set_list_item_count**(id\: [RID](class_rid.md), size\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets number of items in the list.

----

|void| **update_set_list_item_expanded**(id\: [RID](class_rid.md), expanded\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets list/tree item expanded status.

----

|void| **update_set_list_item_index**(id\: [RID](class_rid.md), index\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets the position of the element in the list.

----

|void| **update_set_list_item_level**(id\: [RID](class_rid.md), level\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets the hierarchical level of the element in the list.

----

|void| **update_set_list_item_selected**(id\: [RID](class_rid.md), selected\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets list/tree item selected status.

----

|void| **update_set_list_orientation**(id\: [RID](class_rid.md), vertical\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets the orientation of the list elements.

----

|void| **update_set_live**(id\: [RID](class_rid.md), live\: [AccessibilityLiveMode](class_accessibilityserver.md)) [🔗](class_accessibilityserver.md)

Sets the priority of the live region updates.

----

|void| **update_set_member_of**(id\: [RID](class_rid.md), group_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Sets the element to be a member of the group.

----

|void| **update_set_name**(id\: [RID](class_rid.md), name\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility name.

----

|void| **update_set_next_on_line**(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Sets next element on the line.

----

|void| **update_set_num_jump**(id\: [RID](class_rid.md), jump\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets numeric value jump.

----

|void| **update_set_num_range**(id\: [RID](class_rid.md), min\: [float](class_float.md), max\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets numeric value range.

----

|void| **update_set_num_step**(id\: [RID](class_rid.md), step\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets numeric value step.

----

|void| **update_set_num_value**(id\: [RID](class_rid.md), position\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets numeric value.

----

|void| **update_set_placeholder**(id\: [RID](class_rid.md), placeholder\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets placeholder text.

----

|void| **update_set_popup_type**(id\: [RID](class_rid.md), popup\: [AccessibilityPopupType](class_accessibilityserver.md)) [🔗](class_accessibilityserver.md)

Sets popup type for popup buttons.

----

|void| **update_set_previous_on_line**(id\: [RID](class_rid.md), other_id\: [RID](class_rid.md)) [🔗](class_accessibilityserver.md)

Sets previous element on the line.

----

|void| **update_set_role**(id\: [RID](class_rid.md), role\: [AccessibilityRole](class_accessibilityserver.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility role.

----

|void| **update_set_role_description**(id\: [RID](class_rid.md), description\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element accessibility role description text.

----

|void| **update_set_scroll_x**(id\: [RID](class_rid.md), position\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets scroll bar x position.

----

|void| **update_set_scroll_x_range**(id\: [RID](class_rid.md), min\: [float](class_float.md), max\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets scroll bar x range.

----

|void| **update_set_scroll_y**(id\: [RID](class_rid.md), position\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets scroll bar y position.

----

|void| **update_set_scroll_y_range**(id\: [RID](class_rid.md), min\: [float](class_float.md), max\: [float](class_float.md)) [🔗](class_accessibilityserver.md)

Sets scroll bar y range.

----

|void| **update_set_shortcut**(id\: [RID](class_rid.md), shortcut\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets the list of keyboard shortcuts used by element.

----

|void| **update_set_state_description**(id\: [RID](class_rid.md), description\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets human-readable description of the current checked state.

----

|void| **update_set_table_cell_position**(id\: [RID](class_rid.md), row_index\: [int](class_int.md), column_index\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets cell position in the table.

----

|void| **update_set_table_cell_span**(id\: [RID](class_rid.md), row_span\: [int](class_int.md), column_span\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets cell row/column span.

----

|void| **update_set_table_column_count**(id\: [RID](class_rid.md), count\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets number of columns in the table.

----

|void| **update_set_table_column_index**(id\: [RID](class_rid.md), index\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets position of the column.

----

|void| **update_set_table_row_count**(id\: [RID](class_rid.md), count\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets number of rows in the table.

----

|void| **update_set_table_row_index**(id\: [RID](class_rid.md), index\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets position of the row in the table.

----

|void| **update_set_text_align**(id\: [RID](class_rid.md), align\: [HorizontalAlignment](class_@globalscope.md)) [🔗](class_accessibilityserver.md)

Sets element text alignment.

----

|void| **update_set_text_decorations**(id\: [RID](class_rid.md), underline\: [bool](class_bool.md), strikethrough\: [bool](class_bool.md), overline\: [bool](class_bool.md), color\: [Color](class_color.md) = Color(0, 0, 0, 1)) [🔗](class_accessibilityserver.md)

Sets text underline/overline/strikethrough.

----

|void| **update_set_text_orientation**(id\: [RID](class_rid.md), vertical\: [bool](class_bool.md)) [🔗](class_accessibilityserver.md)

Sets text orientation.

----

|void| **update_set_text_selection**(id\: [RID](class_rid.md), text_start_id\: [RID](class_rid.md), start_char\: [int](class_int.md), text_end_id\: [RID](class_rid.md), end_char\: [int](class_int.md)) [🔗](class_accessibilityserver.md)

Sets text selection to the text field. `text_start_id` and `text_end_id` should be elements created by [create_sub_text_edit_elements()](class_accessibilityserver.md). Character offsets are relative to the corresponding element.

----

|void| **update_set_tooltip**(id\: [RID](class_rid.md), tooltip\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets tooltip text.

----

|void| **update_set_transform**(id\: [RID](class_rid.md), transform\: [Transform2D](class_transform2d.md)) [🔗](class_accessibilityserver.md)

Sets element 2D transform.

----

|void| **update_set_url**(id\: [RID](class_rid.md), url\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets link URL.

----

|void| **update_set_value**(id\: [RID](class_rid.md), value\: [String](class_string.md)) [🔗](class_accessibilityserver.md)

Sets element text value.
