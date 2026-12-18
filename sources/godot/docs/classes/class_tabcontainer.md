---
title: "TabContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tabcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tabcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tabcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca5aa8bd3ca56b186b2146f563340f1b2ce971697ea5d4fc1ef021797db8bce3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TabContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A container that creates a tab for each child control, displaying only the active tab's control.

## Description

Arranges child controls into a tabbed view, creating a tab for each one. The active tab's corresponding control is made visible, while all other child controls are hidden. Ignores non-control children.

**Note:** The drawing of the clickable tabs is handled by this node; [TabBar](class_tabbar.md) is not needed.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [bool](class_bool.md) | [all_tabs_in_front](class_tabcontainer.md) |  |
| --- | --- | --- |
| [bool](class_bool.md) | [clip_tabs](class_tabcontainer.md) | `true` |
| [int](class_int.md) | [current_tab](class_tabcontainer.md) | `-1` |
| [bool](class_bool.md) | [deselect_enabled](class_tabcontainer.md) | `false` |
| [bool](class_bool.md) | [drag_to_rearrange_enabled](class_tabcontainer.md) | `false` |
| [bool](class_bool.md) | [switch_on_drag_hover](class_tabcontainer.md) | `true` |
| [AlignmentMode](class_tabbar.md) | [tab_alignment](class_tabcontainer.md) | `0` |
| [FocusMode](class_control.md) | [tab_focus_mode](class_tabcontainer.md) | `2` |
| [SizingMode](class_tabbar.md) | [tab_sizing](class_tabcontainer.md) | `0` |
| [bool](class_bool.md) | [tab_{index}/disabled](class_tabcontainer.md) | `false` |
| [bool](class_bool.md) | [tab_{index}/hidden](class_tabcontainer.md) | `false` |
| [Texture2D](class_texture2d.md) | [tab_{index}/icon](class_tabcontainer.md) |  |
| [String](class_string.md) | [tab_{index}/title](class_tabcontainer.md) | `""` |
| [TabPosition](class_tabcontainer.md) | [tabs_position](class_tabcontainer.md) | `0` |
| [int](class_int.md) | [tabs_rearrange_group](class_tabcontainer.md) | `-1` |
| [bool](class_bool.md) | [tabs_visible](class_tabcontainer.md) | `true` |
| [bool](class_bool.md) | [use_hidden_tabs_for_min_size](class_tabcontainer.md) | `false` |

## Methods

| [Control](class_control.md) | [get_current_tab_control](class_tabcontainer.md)() \|const\| |
| --- | --- |
| [Popup](class_popup.md) | [get_popup](class_tabcontainer.md)() \|const\| |
| [int](class_int.md) | [get_previous_tab](class_tabcontainer.md)() \|const\| |
| [TabBar](class_tabbar.md) | [get_tab_bar](class_tabcontainer.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_tab_button_icon](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [Control](class_control.md) | [get_tab_control](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tab_count](class_tabcontainer.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_tab_icon](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tab_icon_max_width](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tab_idx_at_point](class_tabcontainer.md)(point\: [Vector2](class_vector2.md)) \|const\| |
| [int](class_int.md) | [get_tab_idx_from_control](class_tabcontainer.md)(control\: [Control](class_control.md)) \|const\| |
| [Variant](class_variant.md) | [get_tab_metadata](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_tab_title](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_tab_tooltip](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_tab_disabled](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_tab_hidden](class_tabcontainer.md)(tab_idx\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [select_next_available](class_tabcontainer.md)() |
| [bool](class_bool.md) | [select_previous_available](class_tabcontainer.md)() |
| \|void\| | [set_popup](class_tabcontainer.md)(popup\: [Node](class_node.md)) |
| \|void\| | [set_tab_button_icon](class_tabcontainer.md)(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_tab_disabled](class_tabcontainer.md)(tab_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) |
| \|void\| | [set_tab_hidden](class_tabcontainer.md)(tab_idx\: [int](class_int.md), hidden\: [bool](class_bool.md)) |
| \|void\| | [set_tab_icon](class_tabcontainer.md)(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_tab_icon_max_width](class_tabcontainer.md)(tab_idx\: [int](class_int.md), width\: [int](class_int.md)) |
| \|void\| | [set_tab_metadata](class_tabcontainer.md)(tab_idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) |
| \|void\| | [set_tab_title](class_tabcontainer.md)(tab_idx\: [int](class_int.md), title\: [String](class_string.md)) |
| \|void\| | [set_tab_tooltip](class_tabcontainer.md)(tab_idx\: [int](class_int.md), tooltip\: [String](class_string.md)) |

## Theme Properties

| [Color](class_color.md) | [drop_mark_color](class_tabcontainer.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_disabled_color](class_tabcontainer.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_hovered_color](class_tabcontainer.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_outline_color](class_tabcontainer.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_selected_color](class_tabcontainer.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_unselected_color](class_tabcontainer.md) | `Color(0.7, 0.7, 0.7, 1)` |
| [Color](class_color.md) | [icon_disabled_color](class_tabcontainer.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_hovered_color](class_tabcontainer.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_selected_color](class_tabcontainer.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_unselected_color](class_tabcontainer.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [icon_max_width](class_tabcontainer.md) | `0` |
| [int](class_int.md) | [icon_separation](class_tabcontainer.md) | `4` |
| [int](class_int.md) | [outline_size](class_tabcontainer.md) | `0` |
| [int](class_int.md) | [side_margin](class_tabcontainer.md) | `8` |
| [int](class_int.md) | [tab_separation](class_tabcontainer.md) | `0` |
| [Font](class_font.md) | [font](class_tabcontainer.md) |  |
| [int](class_int.md) | [font_size](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [decrement](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [decrement_highlight](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [drop_mark](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [increment](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [increment_highlight](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [menu](class_tabcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [menu_highlight](class_tabcontainer.md) |  |
| [AudioStream](class_audiostream.md) | [drag_ended_sound](class_tabcontainer.md) |  |
| [AudioStream](class_audiostream.md) | [drag_started_sound](class_tabcontainer.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_tabcontainer.md) |  |
| [AudioStream](class_audiostream.md) | [hover_sound](class_tabcontainer.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_disabled_sound](class_tabcontainer.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_sound](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [tab_disabled](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [tab_focus](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [tab_hovered](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [tab_selected](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [tab_unselected](class_tabcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [tabbar_background](class_tabcontainer.md) |  |

----

## Signals

**active_tab_rearranged**(idx_to\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Emitted when the active tab is rearranged via mouse drag. See [drag_to_rearrange_enabled](class_tabcontainer.md).

----

**pre_popup_pressed**() [🔗](class_tabcontainer.md)

Emitted when the **TabContainer**'s [Popup](class_popup.md) button is clicked. See [set_popup()](class_tabcontainer.md) for details.

----

**tab_button_pressed**(tab\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Emitted when the user clicks on the button icon on this tab.

----

**tab_changed**(tab\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Emitted when switching to another tab.

----

**tab_clicked**(tab\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Emitted when a tab is clicked, even if it is the current tab.

----

**tab_hovered**(tab\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Emitted when a tab is hovered by the mouse.

----

**tab_selected**(tab\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Emitted when a tab is selected via click, directional input, or script, even if it is the current tab.

----

## Enumerations

enum **TabPosition**: [🔗](class_tabcontainer.md)

[TabPosition](class_tabcontainer.md) **POSITION_TOP** = `0`

Places the tab bar at the top.

[TabPosition](class_tabcontainer.md) **POSITION_BOTTOM** = `1`

Places the tab bar at the bottom. The tab bar's [StyleBox](class_stylebox.md) will be flipped vertically.

[TabPosition](class_tabcontainer.md) **POSITION_MAX** = `2`

Represents the size of the [TabPosition](class_tabcontainer.md) enum.

----

## Property Descriptions

[bool](class_bool.md) **all_tabs_in_front** [🔗](class_tabcontainer.md)

- |void| **set_all_tabs_in_front**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_all_tabs_in_front**()

**Deprecated:** Due to internal changes this doesn't do anything anymore, as they're always in front.

This doesn't do anything.

----

[bool](class_bool.md) **clip_tabs** = `true` [🔗](class_tabcontainer.md)

- |void| **set_clip_tabs**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_clip_tabs**()

If `true`, tabs overflowing this node's width will be hidden, displaying two navigation buttons instead. Otherwise, this node's minimum size is updated so that all tabs are visible.

----

[int](class_int.md) **current_tab** = `-1` [🔗](class_tabcontainer.md)

- |void| **set_current_tab**(value\: [int](class_int.md))
- [int](class_int.md) **get_current_tab**()

The current tab index. When set, this index's [Control](class_control.md) node's `visible` property is set to `true` and all others are set to `false`.

A value of `-1` means that no tab is selected.

**Note:** Setting this property before the **TabContainer** is in the scene tree will not switch the current tab, even if the index is within bounds (but the property will still be assigned). The actual switch will happen when the container enters the tree.

----

[bool](class_bool.md) **deselect_enabled** = `false` [🔗](class_tabcontainer.md)

- |void| **set_deselect_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_deselect_enabled**()

If `true`, all tabs can be deselected so that no tab is selected. Click on the [current_tab](class_tabcontainer.md) to deselect it.

Only the tab header will be shown if no tabs are selected.

----

[bool](class_bool.md) **drag_to_rearrange_enabled** = `false` [🔗](class_tabcontainer.md)

- |void| **set_drag_to_rearrange_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_drag_to_rearrange_enabled**()

If `true`, tabs can be rearranged with mouse drag.

----

[bool](class_bool.md) **switch_on_drag_hover** = `true` [🔗](class_tabcontainer.md)

- |void| **set_switch_on_drag_hover**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_switch_on_drag_hover**()

If `true`, hovering over a tab while dragging something will switch to that tab. Does not have effect when hovering another tab to rearrange.

----

[AlignmentMode](class_tabbar.md) **tab_alignment** = `0` [🔗](class_tabcontainer.md)

- |void| **set_tab_alignment**(value\: [AlignmentMode](class_tabbar.md))
- [AlignmentMode](class_tabbar.md) **get_tab_alignment**()

The position at which tabs will be placed.

----

[FocusMode](class_control.md) **tab_focus_mode** = `2` [🔗](class_tabcontainer.md)

- |void| **set_tab_focus_mode**(value\: [FocusMode](class_control.md))
- [FocusMode](class_control.md) **get_tab_focus_mode**()

The focus access mode for the internal [TabBar](class_tabbar.md) node.

----

[SizingMode](class_tabbar.md) **tab_sizing** = `0` [🔗](class_tabcontainer.md)

- |void| **set_tab_sizing**(value\: [SizingMode](class_tabbar.md))
- [SizingMode](class_tabbar.md) **get_tab_sizing**()

The sizing strategy used to determine tab widths.

----

[bool](class_bool.md) **tab_{index}/disabled** = `false` [🔗](class_tabcontainer.md)

If `true`, the tab at `index` is disabled.

**Note:** `index` is a value in the `0 .. get_tab_count() - 1` range.

----

[bool](class_bool.md) **tab_{index}/hidden** = `false` [🔗](class_tabcontainer.md)

If `true`, the tab at `index` is hidden.

**Note:** `index` is a value in the `0 .. get_tab_count() - 1` range.

----

[Texture2D](class_texture2d.md) **tab_{index}/icon** [🔗](class_tabcontainer.md)

The title text of the tab at `index`.

**Note:** `index` is a value in the `0 .. get_tab_count() - 1` range.

----

[String](class_string.md) **tab_{index}/title** = `""` [🔗](class_tabcontainer.md)

The tooltip text of the tab at `index`.

**Note:** `index` is a value in the `0 .. get_tab_count() - 1` range.

----

[TabPosition](class_tabcontainer.md) **tabs_position** = `0` [🔗](class_tabcontainer.md)

- |void| **set_tabs_position**(value\: [TabPosition](class_tabcontainer.md))
- [TabPosition](class_tabcontainer.md) **get_tabs_position**()

The horizontal alignment of the tabs.

----

[int](class_int.md) **tabs_rearrange_group** = `-1` [🔗](class_tabcontainer.md)

- |void| **set_tabs_rearrange_group**(value\: [int](class_int.md))
- [int](class_int.md) **get_tabs_rearrange_group**()

**TabContainer**s with the same rearrange group ID will allow dragging the tabs between them. Enable drag with [drag_to_rearrange_enabled](class_tabcontainer.md).

Setting this to `-1` will disable rearranging between **TabContainer**s.

----

[bool](class_bool.md) **tabs_visible** = `true` [🔗](class_tabcontainer.md)

- |void| **set_tabs_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_tabs_visible**()

If `true`, tabs are visible. If `false`, tabs' content and titles are hidden.

----

[bool](class_bool.md) **use_hidden_tabs_for_min_size** = `false` [🔗](class_tabcontainer.md)

- |void| **set_use_hidden_tabs_for_min_size**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_hidden_tabs_for_min_size**()

If `true`, child [Control](class_control.md) nodes that are hidden have their minimum size take into account in the total, instead of only the currently visible one.

----

## Method Descriptions

[Control](class_control.md) **get_current_tab_control**() |const| [🔗](class_tabcontainer.md)

Returns the child [Control](class_control.md) node located at the active tab index.

----

[Popup](class_popup.md) **get_popup**() |const| [🔗](class_tabcontainer.md)

Returns the [Popup](class_popup.md) node instance if one has been set already with [set_popup()](class_tabcontainer.md).

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

[int](class_int.md) **get_previous_tab**() |const| [🔗](class_tabcontainer.md)

Returns the previously active tab index.

----

[TabBar](class_tabbar.md) **get_tab_bar**() |const| [🔗](class_tabcontainer.md)

Returns the [TabBar](class_tabbar.md) contained in this container.

**Warning:** This is a required internal node, removing and freeing it or editing its tabs may cause a crash. If you wish to edit the tabs, use the methods provided in **TabContainer**.

----

[Texture2D](class_texture2d.md) **get_tab_button_icon**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the button icon from the tab at index `tab_idx`.

----

[Control](class_control.md) **get_tab_control**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the [Control](class_control.md) node from the tab at index `tab_idx`.

----

[int](class_int.md) **get_tab_count**() |const| [🔗](class_tabcontainer.md)

Returns the number of tabs.

----

[Texture2D](class_texture2d.md) **get_tab_icon**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the [Texture2D](class_texture2d.md) for the tab at index `tab_idx` or `null` if the tab has no [Texture2D](class_texture2d.md).

----

[int](class_int.md) **get_tab_icon_max_width**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the maximum allowed width of the icon for the tab at index `tab_idx`.

----

[int](class_int.md) **get_tab_idx_at_point**(point\: [Vector2](class_vector2.md)) |const| [🔗](class_tabcontainer.md)

Returns the index of the tab at local coordinates `point`. Returns `-1` if the point is outside the control boundaries or if there's no tab at the queried position.

----

[int](class_int.md) **get_tab_idx_from_control**(control\: [Control](class_control.md)) |const| [🔗](class_tabcontainer.md)

Returns the index of the tab tied to the given `control`. The control must be a child of the **TabContainer**.

----

[Variant](class_variant.md) **get_tab_metadata**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the metadata value set to the tab at index `tab_idx` using [set_tab_metadata()](class_tabcontainer.md). If no metadata was previously set, returns `null` by default.

----

[String](class_string.md) **get_tab_title**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the title of the tab at index `tab_idx`. Tab titles default to the name of the indexed child node, but this can be overridden with [set_tab_title()](class_tabcontainer.md).

----

[String](class_string.md) **get_tab_tooltip**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns the tooltip text of the tab at index `tab_idx`.

----

[bool](class_bool.md) **is_tab_disabled**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns `true` if the tab at index `tab_idx` is disabled.

----

[bool](class_bool.md) **is_tab_hidden**(tab_idx\: [int](class_int.md)) |const| [🔗](class_tabcontainer.md)

Returns `true` if the tab at index `tab_idx` is hidden.

----

[bool](class_bool.md) **select_next_available**() [🔗](class_tabcontainer.md)

Selects the first available tab with greater index than the currently selected. Returns `true` if tab selection changed.

----

[bool](class_bool.md) **select_previous_available**() [🔗](class_tabcontainer.md)

Selects the first available tab with lower index than the currently selected. Returns `true` if tab selection changed.

----

|void| **set_popup**(popup\: [Node](class_node.md)) [🔗](class_tabcontainer.md)

If set on a [Popup](class_popup.md) node instance, a popup menu icon appears in the top-right corner of the **TabContainer** (setting it to `null` will make it go away). Clicking it will expand the [Popup](class_popup.md) node.

----

|void| **set_tab_button_icon**(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_tabcontainer.md)

Sets the button icon from the tab at index `tab_idx`.

----

|void| **set_tab_disabled**(tab_idx\: [int](class_int.md), disabled\: [bool](class_bool.md)) [🔗](class_tabcontainer.md)

If `disabled` is `true`, disables the tab at index `tab_idx`, making it non-interactable.

----

|void| **set_tab_hidden**(tab_idx\: [int](class_int.md), hidden\: [bool](class_bool.md)) [🔗](class_tabcontainer.md)

If `hidden` is `true`, hides the tab at index `tab_idx`, making it disappear from the tab area.

----

|void| **set_tab_icon**(tab_idx\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_tabcontainer.md)

Sets an icon for the tab at index `tab_idx`.

----

|void| **set_tab_icon_max_width**(tab_idx\: [int](class_int.md), width\: [int](class_int.md)) [🔗](class_tabcontainer.md)

Sets the maximum allowed width of the icon for the tab at index `tab_idx`. This limit is applied on top of the default size of the icon and on top of [icon_max_width](class_tabcontainer.md). The height is adjusted according to the icon's ratio.

----

|void| **set_tab_metadata**(tab_idx\: [int](class_int.md), metadata\: [Variant](class_variant.md)) [🔗](class_tabcontainer.md)

Sets the metadata value for the tab at index `tab_idx`, which can be retrieved later using [get_tab_metadata()](class_tabcontainer.md).

----

|void| **set_tab_title**(tab_idx\: [int](class_int.md), title\: [String](class_string.md)) [🔗](class_tabcontainer.md)

Sets a custom title for the tab at index `tab_idx` (tab titles default to the name of the indexed child node). Set it back to the child's name to make the tab default to it again.

----

|void| **set_tab_tooltip**(tab_idx\: [int](class_int.md), tooltip\: [String](class_string.md)) [🔗](class_tabcontainer.md)

Sets a custom tooltip text for tab at index `tab_idx`.

**Note:** By default, if the `tooltip` is empty and the tab text is truncated (not all characters fit into the tab), the title will be displayed as a tooltip. To hide the tooltip, assign `" "` as the `tooltip` text.

----

## Theme Property Descriptions

[Color](class_color.md) **drop_mark_color** = `Color(1, 1, 1, 1)` [🔗](class_tabcontainer.md)

Modulation color for the [drop_mark](class_tabcontainer.md) icon.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_tabcontainer.md)

Font color of disabled tabs.

----

[Color](class_color.md) **font_hovered_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_tabcontainer.md)

Font color of the currently hovered tab. Does not apply to the selected tab.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_tabcontainer.md)

The tint of text outline of the tab name.

----

[Color](class_color.md) **font_selected_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_tabcontainer.md)

Font color of the currently selected tab.

----

[Color](class_color.md) **font_unselected_color** = `Color(0.7, 0.7, 0.7, 1)` [🔗](class_tabcontainer.md)

Font color of the other, unselected tabs.

----

[Color](class_color.md) **icon_disabled_color** = `Color(1, 1, 1, 1)` [🔗](class_tabcontainer.md)

Icon color of disabled tabs.

----

[Color](class_color.md) **icon_hovered_color** = `Color(1, 1, 1, 1)` [🔗](class_tabcontainer.md)

Icon color of the currently hovered tab. Does not apply to the selected tab.

----

[Color](class_color.md) **icon_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_tabcontainer.md)

Icon color of the currently selected tab.

----

[Color](class_color.md) **icon_unselected_color** = `Color(1, 1, 1, 1)` [🔗](class_tabcontainer.md)

Icon color of the other, unselected tabs.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_tabcontainer.md)

The maximum allowed width of the tab's icon. This limit is applied on top of the default size of the icon, but before the value set with [TabBar.set_tab_icon_max_width()](class_tabbar.md). The height is adjusted according to the icon's ratio.

----

[int](class_int.md) **icon_separation** = `4` [🔗](class_tabcontainer.md)

Space between tab's name and its icon.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_tabcontainer.md)

The size of the tab text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_tabcontainer.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **side_margin** = `8` [🔗](class_tabcontainer.md)

The space at the left or right edges of the tab bar, accordingly with the current [tab_alignment](class_tabcontainer.md).

The margin is ignored with [TabBar.ALIGNMENT_RIGHT](class_tabbar.md) if the tabs are clipped (see [clip_tabs](class_tabcontainer.md)) or a popup has been set (see [set_popup()](class_tabcontainer.md)). The margin is always ignored with [TabBar.ALIGNMENT_CENTER](class_tabbar.md).

----

[int](class_int.md) **tab_separation** = `0` [🔗](class_tabcontainer.md)

The space between tabs in the tab bar.

----

[Font](class_font.md) **font** [🔗](class_tabcontainer.md)

The font used to draw tab names.

----

[int](class_int.md) **font_size** [🔗](class_tabcontainer.md)

Font size of the tab names.

----

[Texture2D](class_texture2d.md) **decrement** [🔗](class_tabcontainer.md)

Icon for the left arrow button that appears when there are too many tabs to fit in the container width. When the button is disabled (i.e. the first tab is visible), it appears semi-transparent.

----

[Texture2D](class_texture2d.md) **decrement_highlight** [🔗](class_tabcontainer.md)

Icon for the left arrow button that appears when there are too many tabs to fit in the container width. Used when the button is being hovered with the cursor.

----

[Texture2D](class_texture2d.md) **drop_mark** [🔗](class_tabcontainer.md)

Icon shown to indicate where a dragged tab will be dropped (see [drag_to_rearrange_enabled](class_tabcontainer.md)).

----

[Texture2D](class_texture2d.md) **increment** [🔗](class_tabcontainer.md)

Icon for the right arrow button that appears when there are too many tabs to fit in the container width. When the button is disabled (i.e. the last tab is visible) it appears semi-transparent.

----

[Texture2D](class_texture2d.md) **increment_highlight** [🔗](class_tabcontainer.md)

Icon for the right arrow button that appears when there are too many tabs to fit in the container width. Used when the button is being hovered with the cursor.

----

[Texture2D](class_texture2d.md) **menu** [🔗](class_tabcontainer.md)

The icon for the menu button (see [set_popup()](class_tabcontainer.md)).

----

[Texture2D](class_texture2d.md) **menu_highlight** [🔗](class_tabcontainer.md)

The icon for the menu button (see [set_popup()](class_tabcontainer.md)) when it's being hovered with the cursor.

----

[AudioStream](class_audiostream.md) **drag_ended_sound** [🔗](class_tabcontainer.md)

Played when a tab is done being dragged to rearrange it. Can only be heard if [drag_to_rearrange_enabled](class_tabcontainer.md) is `true`.

----

[AudioStream](class_audiostream.md) **drag_started_sound** [🔗](class_tabcontainer.md)

Played when a tab is beginning to be dragged to rearrange it. Can only be heard if [drag_to_rearrange_enabled](class_tabcontainer.md) is `true`.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_tabcontainer.md)

Played when this [TabBar](class_tabbar.md) receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **hover_sound** [🔗](class_tabcontainer.md)

Played when a tab is hovered with the mouse.

----

[AudioStream](class_audiostream.md) **pressed_disabled_sound** [🔗](class_tabcontainer.md)

Played when the tab close button is pressed while the tab is disabled, or when pressing the previous/next tab navigation buttons when already at the beginning/end of the list.

----

[AudioStream](class_audiostream.md) **pressed_sound** [🔗](class_tabcontainer.md)

Played when the tab close or previous/next tab navigation buttons are pressed.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_tabcontainer.md)

The style for the background fill.

----

[StyleBox](class_stylebox.md) **tab_disabled** [🔗](class_tabcontainer.md)

The style of disabled tabs.

----

[StyleBox](class_stylebox.md) **tab_focus** [🔗](class_tabcontainer.md)

[StyleBox](class_stylebox.md) used when the [TabBar](class_tabbar.md) is focused. The [tab_focus](class_tabcontainer.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md) of the selected tab, so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **tab_hovered** [🔗](class_tabcontainer.md)

The style of the currently hovered tab.

**Note:** This style will be drawn with the same width as [tab_unselected](class_tabcontainer.md) at minimum.

----

[StyleBox](class_stylebox.md) **tab_selected** [🔗](class_tabcontainer.md)

The style of the currently selected tab.

----

[StyleBox](class_stylebox.md) **tab_unselected** [🔗](class_tabcontainer.md)

The style of the other, unselected tabs.

----

[StyleBox](class_stylebox.md) **tabbar_background** [🔗](class_tabcontainer.md)

The style for the background fill of the [TabBar](class_tabbar.md) area.
