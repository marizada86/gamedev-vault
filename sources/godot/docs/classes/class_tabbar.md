---
title: "TabBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tabbar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tabbar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tabbar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a17086c2b3771c57241ef41052b6af70b53d09c81c524915ce281d999b0d803
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TabBar

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control that provides a horizontal bar with tabs.

## Description

A control that provides a horizontal bar with tabs. Similar to [TabContainer](class_tabcontainer.md) but is only in charge of drawing tabs, not interacting with children.

## Properties

| [bool](class_bool.md) | [clip_tabs](class_tabbar.md) | `true` |
| --- | --- | --- |
| [bool](class_bool.md) | [close_with_middle_mouse](class_tabbar.md) | `true` |
| [int](class_int.md) | [current_tab](class_tabbar.md) | `-1` |
| [bool](class_bool.md) | [deselect_enabled](class_tabbar.md) | `false` |
| [bool](class_bool.md) | [drag_to_rearrange_enabled](class_tabbar.md) | `false` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [int](class_int.md) | [max_tab_width](class_tabbar.md) | `0` |
| [bool](class_bool.md) | [scroll_to_selected](class_tabbar.md) | `true` |
| [bool](class_bool.md) | [scrolling_enabled](class_tabbar.md) | `true` |
| [bool](class_bool.md) | [select_with_rmb](class_tabbar.md) | `false` |
| [bool](class_bool.md) | [switch_on_drag_hover](class_tabbar.md) | `true` |
| [AlignmentMode](class_tabbar.md) | [tab_alignment](class_tabbar.md) | `0` |
| [CloseButtonDisplayPolicy](class_tabbar.md) | [tab_close_display_policy](class_tabbar.md) | `0` |
| [int](class_int.md) | [tab_count](class_tabbar.md) | `0` |
| [SizingMode](class_tabbar.md) | [tab_sizing](class_tabbar.md) | `0` |
| [bool](class_bool.md) | [tab_{index}/disabled](class_tabbar.md) | `false` |
| [Texture2D](class_texture2d.md) | [tab_{index}/icon](class_tabbar.md) |  |
| [String](class_string.md) | [tab_{index}/title](class_tabbar.md) | `""` |
| [String](class_string.md) | [tab_{index}/tooltip](class_tabbar.md) | `""` |
| [int](class_int.md) | [tabs_rearrange_group](class_tabbar.md) | `-1` |

## Methods

| \|void\| | [add_tab](class_tabbar.md)(title\: [String](class_string.md) = "", icon\: [Texture2D](class_texture2d.md) = null) |
| --- | --- |
| \|void\| | [clear_tabs](class_tabbar.md)() |
| \|void\| | [ensure_tab_visible](class_tabbar.md)(idx\: [int](class_int.md)) |
| [bool](class_bool.md) | [get_offset_buttons_visible](class_tabbar.md)() \|const\| |
| [int](class_int.md) | [get_previous_tab](class_tabbar.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_tab_button_icon](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [Texture2D](class_texture2d.md) | [get_tab_icon](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tab_icon_max_width](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tab_idx_at_point](class_tabbar.md)(point\: [Vector2](class_vector2.md)) \|const\| |
| [String](class_string.md) | [get_tab_language](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_tab_metadata](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tab_offset](class_tabbar.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_tab_rect](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [TextDirection](class_control.md) | [get_tab_text_direction](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_tab_title](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_tab_tooltip](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_tab_disabled](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_tab_hidden](class_tabbar.md)(tab_idx\: [int](class_int.md)) \|const\| |
| \|void\| | [move_tab](class_tabbar.md)(from\: [int](class_int.md), to\: [int](class_int.md)) |
| \|void\| | [remove_tab](class_tabbar.md)(tab_idx\: [int](class_int.md)) |
| [bool](class_bool.md) | [select_next_available](class_tabbar.md)() |
| [bool](class_bool.md) | [select_previous_available](class_tabbar.md)() |
| \|void\| | [set_tab_button_icon](class_tabbar.md)(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_tab_disabled](class_tabbar.md)(tab_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_tab_hidden](class_tabbar.md)(tab_idx\: [int](class_int.md), hidden\: [bool](class_bool.md)) |
| \|void\| | [set_tab_icon](class_tabbar.md)(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_tab_icon_max_width](class_tabbar.md)(tab_idx\: [int](class_int.md), width\: [int](class_int.md)) |
| \|void\| | [set_tab_language](class_tabbar.md)(tab_idx\: [int](class_int.md), language\: [String](class_string.md)) |
| \|void\| | [set_tab_metadata](class_tabbar.md)(tab_idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) |
| \|void\| | [set_tab_text_direction](class_tabbar.md)(tab_idx\: [int](class_int.md), direction\: [TextDirection](class_control.md)) |
| \|void\| | [set_tab_title](class_tabbar.md)(tab_idx\: [int](class_int.md), title\: [String](class_string.md)) |
| \|void\| | [set_tab_tooltip](class_tabbar.md)(tab_idx\: [int](class_int.md), tooltip\: [String](class_string.md)) |

## Theme Properties

| [Color](class_color.md) | [drop_mark_color](class_tabbar.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_disabled_color](class_tabbar.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_hovered_color](class_tabbar.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_outline_color](class_tabbar.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_selected_color](class_tabbar.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_unselected_color](class_tabbar.md) | `Color(0.7, 0.7, 0.7, 1)` |
| [Color](class_color.md) | [icon_disabled_color](class_tabbar.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_hovered_color](class_tabbar.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_selected_color](class_tabbar.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_unselected_color](class_tabbar.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [h_separation](class_tabbar.md) | `4` |
| [int](class_int.md) | [hover_switch_wait_msec](class_tabbar.md) | `500` |
| [int](class_int.md) | [icon_max_width](class_tabbar.md) | `0` |
| [int](class_int.md) | [outline_size](class_tabbar.md) | `0` |
| [int](class_int.md) | [tab_separation](class_tabbar.md) | `0` |
| [Font](class_font.md) | [font](class_tabbar.md) |  |
| [int](class_int.md) | [font_size](class_tabbar.md) |  |
| [Texture2D](class_texture2d.md) | [close](class_tabbar.md) |  |
| [Texture2D](class_texture2d.md) | [decrement](class_tabbar.md) |  |
| [Texture2D](class_texture2d.md) | [decrement_highlight](class_tabbar.md) |  |
| [Texture2D](class_texture2d.md) | [drop_mark](class_tabbar.md) |  |
| [Texture2D](class_texture2d.md) | [increment](class_tabbar.md) |  |
| [Texture2D](class_texture2d.md) | [increment_highlight](class_tabbar.md) |  |
| [AudioStream](class_audiostream.md) | [drag_ended_sound](class_tabbar.md) |  |
| [AudioStream](class_audiostream.md) | [drag_started_sound](class_tabbar.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_tabbar.md) |  |
| [AudioStream](class_audiostream.md) | [hover_sound](class_tabbar.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_disabled_sound](class_tabbar.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_sound](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [button_highlight](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [button_pressed](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [tab_disabled](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [tab_focus](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [tab_hovered](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [tab_selected](class_tabbar.md) |  |
| [StyleBox](class_stylebox.md) | [tab_unselected](class_tabbar.md) |  |

----

## Signals

**active_tab_rearranged**(idx_to\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when the active tab is rearranged via mouse drag. See [drag_to_rearrange_enabled](class_tabbar.md).

----

**tab_button_pressed**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when a tab's right button is pressed. See [set_tab_button_icon()](class_tabbar.md).

----

**tab_changed**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when switching to another tab.

----

**tab_clicked**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when a tab is clicked, even if it is the current tab.

----

**tab_close_pressed**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when a tab's close button is pressed or, if [close_with_middle_mouse](class_tabbar.md) is `true`, when middle-clicking on a tab.

**Note:** Tabs are not removed automatically; this behavior needs to be coded manually. For example:

```gdscript
$TabBar.tab_close_pressed.connect($TabBar.remove_tab)
```

```csharp
GetNode<TabBar>("TabBar").TabClosePressed += GetNode<TabBar>("TabBar").RemoveTab;
```

----

**tab_hovered**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when a tab is hovered by the mouse.

----

**tab_rmb_clicked**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when a tab is right-clicked.

----

**tab_selected**(tab\: [int](class_int.md)) [🔗](class_tabbar.md)

Emitted when a tab is selected via click, directional input, or script, even if it is the current tab.

----

## Enumerations

enum **AlignmentMode**: [🔗](class_tabbar.md)

[AlignmentMode](class_tabbar.md) **ALIGNMENT_LEFT** = `0`

Aligns tabs to the left.

[AlignmentMode](class_tabbar.md) **ALIGNMENT_CENTER** = `1`

Aligns tabs in the middle.

[AlignmentMode](class_tabbar.md) **ALIGNMENT_RIGHT** = `2`

Aligns tabs to the right.

[AlignmentMode](class_tabbar.md) **ALIGNMENT_MAX** = `3`

Represents the size of the [AlignmentMode](class_tabbar.md) enum.

----

enum **SizingMode**: [🔗](class_tabbar.md)

[SizingMode](class_tabbar.md) **TAB_SIZING_FIT_CONTENT** = `0`

Size tabs individually according to the size of their content.

[SizingMode](class_tabbar.md) **TAB_SIZING_UNIFORM** = `1`

Size tabs uniformly, with the widest tab determining the size of all tabs. This may trigger clipping sooner than other sizing modes due to increased tab sizes.

[SizingMode](class_tabbar.md) **TAB_SIZING_JUSTIFY** = `2`

Size tabs individually according to their content, expanding to the full width of the tab bar.

[SizingMode](class_tabbar.md) **TAB_SIZING_EXPAND** = `3`

Size tabs equally, expanding to the full width of the tab bar if there is room, otherwise fall back to [TAB_SIZING_FIT_CONTENT](class_tabbar.md).

[SizingMode](class_tabbar.md) **TAB_SIZING_MAX** = `4`

Represents the size of the [SizingMode](class_tabbar.md) enum.

----

enum **CloseButtonDisplayPolicy**: [🔗](class_tabbar.md)

[CloseButtonDisplayPolicy](class_tabbar.md) **CLOSE_BUTTON_SHOW_NEVER** = `0`

Never show the close buttons.

[CloseButtonDisplayPolicy](class_tabbar.md) **CLOSE_BUTTON_SHOW_ACTIVE_ONLY** = `1`

Only show the close button on the currently active tab.

[CloseButtonDisplayPolicy](class_tabbar.md) **CLOSE_BUTTON_SHOW_ALWAYS** = `2`

Show the close button on all tabs.

[CloseButtonDisplayPolicy](class_tabbar.md) **CLOSE_BUTTON_MAX** = `3`

Represents the size of the [CloseButtonDisplayPolicy](class_tabbar.md) enum.

----

## Property Descriptions

[bool](class_bool.md) **clip_tabs** = `true` [🔗](class_tabbar.md)

- |void| **set_clip_tabs**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_clip_tabs**()

If `true`, tabs overflowing this node's width will be hidden, displaying two navigation buttons instead. Otherwise, this node's minimum size is updated so that all tabs are visible.

----

[bool](class_bool.md) **close_with_middle_mouse** = `true` [🔗](class_tabbar.md)

- |void| **set_close_with_middle_mouse**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_close_with_middle_mouse**()

If `true`, middle-clicking on a tab will emit the [tab_close_pressed](class_tabbar.md) signal.

----

[int](class_int.md) **current_tab** = `-1` [🔗](class_tabbar.md)

- |void| **set_current_tab**(value\: [int](class_int.md))
- [int](class_int.md) **get_current_tab**()

The index of the current selected tab. A value of `-1` means that no tab is selected and can only be set when [deselect_enabled](class_tabbar.md) is `true` or if all tabs are hidden or disabled.

----

[bool](class_bool.md) **deselect_enabled** = `false` [🔗](class_tabbar.md)

- |void| **set_deselect_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_deselect_enabled**()

If `true`, all tabs can be deselected so that no tab is selected. Click on the current tab to deselect it.

----

[bool](class_bool.md) **drag_to_rearrange_enabled** = `false` [🔗](class_tabbar.md)

- |void| **set_drag_to_rearrange_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_drag_to_rearrange_enabled**()

If `true`, tabs can be rearranged with mouse drag.

----

[int](class_int.md) **max_tab_width** = `0` [🔗](class_tabbar.md)

- |void| **set_max_tab_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_tab_width**()

Sets the maximum width which all tabs should be limited to. Unlimited if set to `0`.

----

[bool](class_bool.md) **scroll_to_selected** = `true` [🔗](class_tabbar.md)

- |void| **set_scroll_to_selected**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_scroll_to_selected**()

If `true`, the tab offset will be changed to keep the currently selected tab visible.

----

[bool](class_bool.md) **scrolling_enabled** = `true` [🔗](class_tabbar.md)

- |void| **set_scrolling_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_scrolling_enabled**()

if `true`, the mouse's scroll wheel can be used to navigate the scroll view.

----

[bool](class_bool.md) **select_with_rmb** = `false` [🔗](class_tabbar.md)

- |void| **set_select_with_rmb**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_select_with_rmb**()

If `true`, enables selecting a tab with the right mouse button.

----

[bool](class_bool.md) **switch_on_drag_hover** = `true` [🔗](class_tabbar.md)

- |void| **set_switch_on_drag_hover**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_switch_on_drag_hover**()

If `true`, hovering over a tab while dragging something will switch to that tab. Does not have effect when hovering another tab to rearrange. The delay for when this happens is dictated by [hover_switch_wait_msec](class_tabbar.md).

----

[AlignmentMode](class_tabbar.md) **tab_alignment** = `0` [🔗](class_tabbar.md)

- |void| **set_tab_alignment**(value\: [AlignmentMode](class_tabbar.md))
- [AlignmentMode](class_tabbar.md) **get_tab_alignment**()

The horizontal alignment of the tabs.

----

[CloseButtonDisplayPolicy](class_tabbar.md) **tab_close_display_policy** = `0` [🔗](class_tabbar.md)

- |void| **set_tab_close_display_policy**(value\: [CloseButtonDisplayPolicy](class_tabbar.md))
- [CloseButtonDisplayPolicy](class_tabbar.md) **get_tab_close_display_policy**()

When the close button will appear on the tabs.

----

[int](class_int.md) **tab_count** = `0` [🔗](class_tabbar.md)

- |void| **set_tab_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_tab_count**()

The number of tabs currently in the bar.

----

[SizingMode](class_tabbar.md) **tab_sizing** = `0` [🔗](class_tabbar.md)

- |void| **set_tab_sizing**(value\: [SizingMode](class_tabbar.md))
- [SizingMode](class_tabbar.md) **get_tab_sizing**()

The sizing strategy used to determine tab widths.

----

[bool](class_bool.md) **tab_{index}/disabled** = `false` [🔗](class_tabbar.md)

If `true`, the tab at `index` is disabled.

**Note:** `index` is a value in the `0 .. tab_count - 1` range.

----

[Texture2D](class_texture2d.md) **tab_{index}/icon** [🔗](class_tabbar.md)

If `true`, the tab at `index` is hidden.

**Note:** `index` is a value in the `0 .. tab_count - 1` range.

----

[String](class_string.md) **tab_{index}/title** = `""` [🔗](class_tabbar.md)

The title text of the tab at `index`.

**Note:** `index` is a value in the `0 .. tab_count - 1` range.

----

[String](class_string.md) **tab_{index}/tooltip** = `""` [🔗](class_tabbar.md)

The tooltip text of the tab at `index`.

**Note:** `index` is a value in the `0 .. tab_count - 1` range.

----

[int](class_int.md) **tabs_rearrange_group** = `-1` [🔗](class_tabbar.md)

- |void| **set_tabs_rearrange_group**(value\: [int](class_int.md))
- [int](class_int.md) **get_tabs_rearrange_group**()

**TabBar**s with the same rearrange group ID will allow dragging the tabs between them. Enable drag with [drag_to_rearrange_enabled](class_tabbar.md).

Setting this to `-1` will disable rearranging between **TabBar**s.

----

## Method Descriptions

|void| **add_tab**(title\: [String](class_string.md) = "", icon\: [Texture2D](class_texture2d.md) = null) [🔗](class_tabbar.md)

Adds a new tab.

----

|void| **clear_tabs**() [🔗](class_tabbar.md)

Clears all tabs.

----

|void| **ensure_tab_visible**(idx\: [int](class_int.md)) [🔗](class_tabbar.md)

Moves the scroll view to make the tab visible.

----

[bool](class_bool.md) **get_offset_buttons_visible**() |const| [🔗](class_tabbar.md)

Returns `true` if the offset buttons (the ones that appear when there's not enough space for all tabs) are visible.

----

[int](class_int.md) **get_previous_tab**() |const| [🔗](class_tabbar.md)

Returns the previously active tab index.

----

[Texture2D](class_texture2d.md) **get_tab_button_icon**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns the icon for the right button of the tab at index `tab_idx` or `null` if the right button has no icon.

----

[Texture2D](class_texture2d.md) **get_tab_icon**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns the icon for the tab at index `tab_idx` or `null` if the tab has no icon.

----

[int](class_int.md) **get_tab_icon_max_width**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns the maximum allowed width of the icon for the tab at index `tab_idx`.

----

[int](class_int.md) **get_tab_idx_at_point**(point\: [Vector2](class_vector2.md)) |const| [🔗](class_tabbar.md)

Returns the index of the tab at local coordinates `point`. Returns `-1` if the point is outside the control boundaries or if there's no tab at the queried position.

----

[String](class_string.md) **get_tab_language**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns tab title language code.

----

[Variant](class_variant.md) **get_tab_metadata**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns the metadata value set to the tab at index `tab_idx` using [set_tab_metadata()](class_tabbar.md). If no metadata was previously set, returns `null` by default.

----

[int](class_int.md) **get_tab_offset**() |const| [🔗](class_tabbar.md)

Returns the number of hidden tabs offsetted to the left.

----

[Rect2](class_rect2.md) **get_tab_rect**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns tab [Rect2](class_rect2.md) with local position and size.

----

[TextDirection](class_control.md) **get_tab_text_direction**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns tab title text base writing direction.

----

[String](class_string.md) **get_tab_title**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns the title of the tab at index `tab_idx`.

----

[String](class_string.md) **get_tab_tooltip**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns the tooltip text of the tab at index `tab_idx`.

----

[bool](class_bool.md) **is_tab_disabled**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns `true` if the tab at index `tab_idx` is disabled.

----

[bool](class_bool.md) **is_tab_hidden**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabbar.md)

Returns `true` if the tab at index `tab_idx` is hidden.

----

|void| **move_tab**(from\: [int](class_int.md), to\: [int](class_int.md)) [🔗](class_tabbar.md)

Moves a tab from `from` to `to`.

----

|void| **remove_tab**(tab_idx\: [int](class_int.md)) [🔗](class_tabbar.md)

Removes the tab at index `tab_idx`.

----

[bool](class_bool.md) **select_next_available**() [🔗](class_tabbar.md)

Selects the first available tab with greater index than the currently selected. Returns `true` if tab selection changed.

----

[bool](class_bool.md) **select_previous_available**() [🔗](class_tabbar.md)

Selects the first available tab with lower index than the currently selected. Returns `true` if tab selection changed.

----

|void| **set_tab_button_icon**(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_tabbar.md)

Sets an `icon` for the button of the tab at index `tab_idx` (located to the right, before the close button), making it visible and clickable (See [tab_button_pressed](class_tabbar.md)). Giving it a `null` value will hide the button.

----

|void| **set_tab_disabled**(tab_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_tabbar.md)

If `disabled` is `true`, disables the tab at index `tab_idx`, making it non-interactable.

----

|void| **set_tab_hidden**(tab_idx\: [int](class_int.md), hidden\: [bool](class_bool.md)) [🔗](class_tabbar.md)

If `hidden` is `true`, hides the tab at index `tab_idx`, making it disappear from the tab area.

----

|void| **set_tab_icon**(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_tabbar.md)

Sets an `icon` for the tab at index `tab_idx`.

----

|void| **set_tab_icon_max_width**(tab_idx\: [int](class_int.md), width\: [int](class_int.md)) [🔗](class_tabbar.md)

Sets the maximum allowed width of the icon for the tab at index `tab_idx`. This limit is applied on top of the default size of the icon and on top of [icon_max_width](class_tabbar.md). The height is adjusted according to the icon's ratio.

----

|void| **set_tab_language**(tab_idx\: [int](class_int.md), language\: [String](class_string.md)) [🔗](class_tabbar.md)

Sets the language code of the title for the tab at index `tab_idx` to `language`. This is used for line-breaking and text shaping algorithms. If `language` is empty, the current locale is used.

----

|void| **set_tab_metadata**(tab_idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) [🔗](class_tabbar.md)

Sets the metadata value for the tab at index `tab_idx`, which can be retrieved later using [get_tab_metadata()](class_tabbar.md).

----

|void| **set_tab_text_direction**(tab_idx\: [int](class_int.md), direction\: [TextDirection](class_control.md)) [🔗](class_tabbar.md)

Sets tab title base writing direction.

----

|void| **set_tab_title**(tab_idx\: [int](class_int.md), title\: [String](class_string.md)) [🔗](class_tabbar.md)

Sets a `title` for the tab at index `tab_idx`.

----

|void| **set_tab_tooltip**(tab_idx\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_tabbar.md)

Sets a `tooltip` for tab at index `tab_idx`.

**Note:** By default, if the `tooltip` is empty and the tab text is truncated (not all characters fit into the tab), the title will be displayed as a tooltip. To hide the tooltip, assign `" "` as the `tooltip` text.

----

## Theme Property Descriptions

[Color](class_color.md) **drop_mark_color** = `Color(1, 1, 1, 1)` [🔗](class_tabbar.md)

Modulation color for the [drop_mark](class_tabbar.md) icon.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_tabbar.md)

Font color of disabled tabs.

----

[Color](class_color.md) **font_hovered_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_tabbar.md)

Font color of the currently hovered tab. Does not apply to the selected tab.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_tabbar.md)

The tint of text outline of the tab name.

----

[Color](class_color.md) **font_selected_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_tabbar.md)

Font color of the currently selected tab.

----

[Color](class_color.md) **font_unselected_color** = `Color(0.7, 0.7, 0.7, 1)` [🔗](class_tabbar.md)

Font color of the other, unselected tabs.

----

[Color](class_color.md) **icon_disabled_color** = `Color(1, 1, 1, 1)` [🔗](class_tabbar.md)

Icon color of disabled tabs.

----

[Color](class_color.md) **icon_hovered_color** = `Color(1, 1, 1, 1)` [🔗](class_tabbar.md)

Icon color of the currently hovered tab. Does not apply to the selected tab.

----

[Color](class_color.md) **icon_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_tabbar.md)

Icon color of the currently selected tab.

----

[Color](class_color.md) **icon_unselected_color** = `Color(1, 1, 1, 1)` [🔗](class_tabbar.md)

Icon color of the other, unselected tabs.

----

[int](class_int.md) **h_separation** = `4` [🔗](class_tabbar.md)

The horizontal separation between the elements inside tabs.

----

[int](class_int.md) **hover_switch_wait_msec** = `500` [🔗](class_tabbar.md)

During a drag-and-drop, this is how many milliseconds to wait before switching the tab.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_tabbar.md)

The maximum allowed width of the tab's icon. This limit is applied on top of the default size of the icon, but before the value set with [set_tab_icon_max_width()](class_tabbar.md). The height is adjusted according to the icon's ratio.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_tabbar.md)

The size of the tab text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_tabbar.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **tab_separation** = `0` [🔗](class_tabbar.md)

The space between tabs in the tab bar.

----

[Font](class_font.md) **font** [🔗](class_tabbar.md)

The font used to draw tab names.

----

[int](class_int.md) **font_size** [🔗](class_tabbar.md)

Font size of the tab names.

----

[Texture2D](class_texture2d.md) **close** [🔗](class_tabbar.md)

The icon for the close button (see [tab_close_display_policy](class_tabbar.md)).

----

[Texture2D](class_texture2d.md) **decrement** [🔗](class_tabbar.md)

Icon for the left arrow button that appears when there are too many tabs to fit in the container width. When the button is disabled (i.e. the first tab is visible), it appears semi-transparent.

----

[Texture2D](class_texture2d.md) **decrement_highlight** [🔗](class_tabbar.md)

Icon for the left arrow button that appears when there are too many tabs to fit in the container width. Used when the button is being hovered with the cursor.

----

[Texture2D](class_texture2d.md) **drop_mark** [🔗](class_tabbar.md)

Icon shown to indicate where a dragged tab will be dropped (see [drag_to_rearrange_enabled](class_tabbar.md)).

----

[Texture2D](class_texture2d.md) **increment** [🔗](class_tabbar.md)

Icon for the right arrow button that appears when there are too many tabs to fit in the container width. When the button is disabled (i.e. the last tab is visible) it appears semi-transparent.

----

[Texture2D](class_texture2d.md) **increment_highlight** [🔗](class_tabbar.md)

Icon for the right arrow button that appears when there are too many tabs to fit in the container width. Used when the button is being hovered with the cursor.

----

[AudioStream](class_audiostream.md) **drag_ended_sound** [🔗](class_tabbar.md)

Played when a tab is done being dragged to rearrange it. Can only be heard if [drag_to_rearrange_enabled](class_tabbar.md) is `true`.

----

[AudioStream](class_audiostream.md) **drag_started_sound** [🔗](class_tabbar.md)

Played when a tab is beginning to be dragged to rearrange it. Can only be heard if [drag_to_rearrange_enabled](class_tabbar.md) is `true`.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_tabbar.md)

Played when this **TabBar** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **hover_sound** [🔗](class_tabbar.md)

Played when a tab is hovered with the mouse.

----

[AudioStream](class_audiostream.md) **pressed_disabled_sound** [🔗](class_tabbar.md)

Played when the tab close button is pressed while the tab is disabled, or when pressing the previous/next tab navigation buttons when already at the beginning/end of the list.

----

[AudioStream](class_audiostream.md) **pressed_sound** [🔗](class_tabbar.md)

Played when the tab close or previous/next tab navigation buttons are pressed.

----

[StyleBox](class_stylebox.md) **button_highlight** [🔗](class_tabbar.md)

Background of the tab and close buttons when they're being hovered with the cursor.

----

[StyleBox](class_stylebox.md) **button_pressed** [🔗](class_tabbar.md)

Background of the tab and close buttons when it's being pressed.

----

[StyleBox](class_stylebox.md) **tab_disabled** [🔗](class_tabbar.md)

The style of disabled tabs.

----

[StyleBox](class_stylebox.md) **tab_focus** [🔗](class_tabbar.md)

[StyleBox](class_stylebox.md) used when the **TabBar** is focused. The [tab_focus](class_tabbar.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md) of the selected tab, so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **tab_hovered** [🔗](class_tabbar.md)

The style of the currently hovered tab. Does not apply to the selected tab.

**Note:** This style will be drawn with the same width as [tab_unselected](class_tabbar.md) at minimum.

----

[StyleBox](class_stylebox.md) **tab_selected** [🔗](class_tabbar.md)

The style of the currently selected tab.

----

[StyleBox](class_stylebox.md) **tab_unselected** [🔗](class_tabbar.md)

The style of the other, unselected tabs.
