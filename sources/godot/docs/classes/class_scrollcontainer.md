---
title: "ScrollContainer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scrollcontainer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scrollcontainer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scrollcontainer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 00d2a80ea06b83c8291063b3582e3167149b1bb5b2faa3cef737cfb62da78c94
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScrollContainer

**Inherits:** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [EditorInspector](class_editorinspector.md)

A container used to provide scrollbars to a child control when needed.

## Description

A container used to provide a child control with scrollbars when needed. Scrollbars will automatically be drawn at the right (for vertical) or bottom (for horizontal) and will enable dragging to move the viewable Control (and its children) within the ScrollContainer. Scrollbars will also automatically resize the grabber based on the [Control.custom_minimum_size](class_control.md) of the Control relative to the ScrollContainer.

## Tutorials

- [Using Containers](../tutorials/ui/gui_containers.md)

## Properties

| [bool](class_bool.md) | clip_contents | `true` (overrides [Control](class_control.md)) |
| --- | --- | --- |
| [bool](class_bool.md) | [draw_focus_border](class_scrollcontainer.md) | `false` |
| [bool](class_bool.md) | [follow_focus](class_scrollcontainer.md) | `false` |
| [ScrollMode](class_scrollcontainer.md) | [horizontal_scroll_mode](class_scrollcontainer.md) | `1` |
| [bool](class_bool.md) | propagate_maximum_size | `false` (overrides [Control](class_control.md)) |
| [int](class_int.md) | [scroll_deadzone](class_scrollcontainer.md) | `0` |
| [ScrollHintMode](class_scrollcontainer.md) | [scroll_hint_mode](class_scrollcontainer.md) | `0` |
| [int](class_int.md) | [scroll_horizontal](class_scrollcontainer.md) | `0` |
| [bool](class_bool.md) | [scroll_horizontal_by_default](class_scrollcontainer.md) | `false` |
| [float](class_float.md) | [scroll_horizontal_custom_step](class_scrollcontainer.md) | `-1.0` |
| [int](class_int.md) | [scroll_vertical](class_scrollcontainer.md) | `0` |
| [float](class_float.md) | [scroll_vertical_custom_step](class_scrollcontainer.md) | `-1.0` |
| [bool](class_bool.md) | [tile_scroll_hint](class_scrollcontainer.md) | `false` |
| [ScrollMode](class_scrollcontainer.md) | [vertical_scroll_mode](class_scrollcontainer.md) | `1` |

## Methods

| \|void\| | [ensure_control_visible](class_scrollcontainer.md)(control\: [Control](class_control.md)) |
| --- | --- |
| [HScrollBar](class_hscrollbar.md) | [get_h_scroll_bar](class_scrollcontainer.md)() |
| [VScrollBar](class_vscrollbar.md) | [get_v_scroll_bar](class_scrollcontainer.md)() |

## Theme Properties

| [Color](class_color.md) | [scroll_hint_horizontal_color](class_scrollcontainer.md) | `Color(0, 0, 0, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [scroll_hint_vertical_color](class_scrollcontainer.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [scrollbar_h_separation](class_scrollcontainer.md) | `0` |
| [int](class_int.md) | [scrollbar_margin_bottom](class_scrollcontainer.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_left](class_scrollcontainer.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_right](class_scrollcontainer.md) | `-1` |
| [int](class_int.md) | [scrollbar_margin_top](class_scrollcontainer.md) | `-1` |
| [int](class_int.md) | [scrollbar_v_separation](class_scrollcontainer.md) | `0` |
| [Texture2D](class_texture2d.md) | [scroll_hint_horizontal](class_scrollcontainer.md) |  |
| [Texture2D](class_texture2d.md) | [scroll_hint_vertical](class_scrollcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_scrollcontainer.md) |  |
| [StyleBox](class_stylebox.md) | [panel](class_scrollcontainer.md) |  |

----

## Signals

**scroll_ended**() [🔗](class_scrollcontainer.md)

Emitted when scrolling stops when dragging the scrollable area *with a touch event*. This signal is *not* emitted when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.

**Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when [ProjectSettings.input_devices/pointing/emulate_touch_from_mouse](class_projectsettings.md) is enabled.

----

**scroll_started**() [🔗](class_scrollcontainer.md)

Emitted when scrolling starts when dragging the scrollable area *with a touch event*. This signal is *not* emitted when scrolling by dragging the scrollbar, scrolling with the mouse wheel or scrolling with keyboard/gamepad events.

**Note:** This signal is only emitted on Android or iOS, or on desktop/web platforms when [ProjectSettings.input_devices/pointing/emulate_touch_from_mouse](class_projectsettings.md) is enabled.

----

## Enumerations

enum **ScrollMode**: [🔗](class_scrollcontainer.md)

[ScrollMode](class_scrollcontainer.md) **SCROLL_MODE_DISABLED** = `0`

Scrolling disabled, scrollbar will be invisible.

[ScrollMode](class_scrollcontainer.md) **SCROLL_MODE_AUTO** = `1`

Scrolling enabled, scrollbar will be visible only if necessary, i.e. container's content is bigger than the container.

[ScrollMode](class_scrollcontainer.md) **SCROLL_MODE_SHOW_ALWAYS** = `2`

Scrolling enabled, scrollbar will be always visible.

[ScrollMode](class_scrollcontainer.md) **SCROLL_MODE_SHOW_NEVER** = `3`

Scrolling enabled, scrollbar will be hidden.

[ScrollMode](class_scrollcontainer.md) **SCROLL_MODE_RESERVE** = `4`

Combines [SCROLL_MODE_AUTO](class_scrollcontainer.md) and [SCROLL_MODE_SHOW_ALWAYS](class_scrollcontainer.md). The scrollbar is only visible if necessary, but the content size is adjusted as if it was always visible. It's useful for ensuring that content size stays the same regardless if the scrollbar is visible.

[ScrollMode](class_scrollcontainer.md) **SCROLL_MODE_MAXIMIZE_FIRST** = `5`

Behaves like [SCROLL_MODE_AUTO](class_scrollcontainer.md), but makes the **ScrollContainer** report a minimum size based on its content (limited by [Control.custom_maximum_size](class_control.md) when set on the corresponding axis). This allows it to grow first and only start scrolling once constrained.

----

enum **ScrollHintMode**: [🔗](class_scrollcontainer.md)

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_DISABLED** = `0`

Scroll hints will never be shown.

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_ALL** = `1`

Scroll hints will be shown at the top and bottom (if vertical), or left and right (if horizontal).

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_TOP_AND_LEFT** = `2`

Scroll hints will be shown at the top (if vertical), or the left (if horizontal).

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_BOTTOM_AND_RIGHT** = `3`

Scroll hints will be shown at the bottom (if horizontal), or the right (if horizontal).

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_TOP_AND_BOTTOM** = `4`

Scroll hints will be shown at the top and bottom.

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_LEFT_AND_RIGHT** = `5`

Scroll hints will be shown on the left and right.

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_TOP** = `6`

Scroll hint will be shown at the top.

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_BOTTOM** = `7`

Scroll hint will be shown at the bottom.

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_LEFT** = `8`

Scroll hint will be shown on the left.

[ScrollHintMode](class_scrollcontainer.md) **SCROLL_HINT_MODE_RIGHT** = `9`

Scroll hint will be shown on the right.

----

## Property Descriptions

[bool](class_bool.md) **draw_focus_border** = `false` [🔗](class_scrollcontainer.md)

- |void| **set_draw_focus_border**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_focus_border**()

If `true`, [focus](class_scrollcontainer.md) is drawn when the ScrollContainer or one of its descendant nodes is focused.

----

[bool](class_bool.md) **follow_focus** = `false` [🔗](class_scrollcontainer.md)

- |void| **set_follow_focus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_following_focus**()

If `true`, the ScrollContainer will automatically scroll to focused children (including indirect children) to make sure they are fully visible.

----

[ScrollMode](class_scrollcontainer.md) **horizontal_scroll_mode** = `1` [🔗](class_scrollcontainer.md)

- |void| **set_horizontal_scroll_mode**(value\: [ScrollMode](class_scrollcontainer.md))
- [ScrollMode](class_scrollcontainer.md) **get_horizontal_scroll_mode**()

Controls whether horizontal scrollbar can be used and when it should be visible.

----

[int](class_int.md) **scroll_deadzone** = `0` [🔗](class_scrollcontainer.md)

- |void| **set_deadzone**(value\: [int](class_int.md))
- [int](class_int.md) **get_deadzone**()

Deadzone for touch scrolling. Lower deadzone makes the scrolling more sensitive.

----

[ScrollHintMode](class_scrollcontainer.md) **scroll_hint_mode** = `0` [🔗](class_scrollcontainer.md)

- |void| **set_scroll_hint_mode**(value\: [ScrollHintMode](class_scrollcontainer.md))
- [ScrollHintMode](class_scrollcontainer.md) **get_scroll_hint_mode**()

The way which scroll hints (indicators that show that the content can still be scrolled in a certain direction) will be shown.

**Note:** Modes with perpendicular hints won't be shown if the content can be scrolled both vertically and horizontally.

----

[int](class_int.md) **scroll_horizontal** = `0` [🔗](class_scrollcontainer.md)

- |void| **set_h_scroll**(value\: [int](class_int.md))
- [int](class_int.md) **get_h_scroll**()

The current horizontal scroll value.

**Note:** If you are setting this value in the [Node._ready()](class_node.md) function or earlier, it needs to be wrapped with [Object.set_deferred()](class_object.md), since scroll bar's [Range.max_value](class_range.md) is not initialized yet.

```
func _ready():
    set_deferred("scroll_horizontal", 600)
```

----

[bool](class_bool.md) **scroll_horizontal_by_default** = `false` [🔗](class_scrollcontainer.md)

- |void| **set_scroll_horizontal_by_default**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_horizontal_by_default**()

If `true`, the mouse wheel scrolls the view horizontally, and holding `Shift` scrolls vertically.

If `false` (default), the mouse wheel scrolls the view vertically, and holding `Shift` scrolls horizontally.

----

[float](class_float.md) **scroll_horizontal_custom_step** = `-1.0` [🔗](class_scrollcontainer.md)

- |void| **set_horizontal_custom_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_horizontal_custom_step**()

Overrides the [ScrollBar.custom_step](class_scrollbar.md) used when clicking the internal scroll bar's horizontal increment and decrement buttons or when using arrow keys when the [ScrollBar](class_scrollbar.md) is focused.

----

[int](class_int.md) **scroll_vertical** = `0` [🔗](class_scrollcontainer.md)

- |void| **set_v_scroll**(value\: [int](class_int.md))
- [int](class_int.md) **get_v_scroll**()

The current vertical scroll value.

**Note:** Setting it early needs to be deferred, just like in [scroll_horizontal](class_scrollcontainer.md).

```
func _ready():
    set_deferred("scroll_vertical", 600)
```

----

[float](class_float.md) **scroll_vertical_custom_step** = `-1.0` [🔗](class_scrollcontainer.md)

- |void| **set_vertical_custom_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_vertical_custom_step**()

Overrides the [ScrollBar.custom_step](class_scrollbar.md) used when clicking the internal scroll bar's vertical increment and decrement buttons or when using arrow keys when the [ScrollBar](class_scrollbar.md) is focused.

----

[bool](class_bool.md) **tile_scroll_hint** = `false` [🔗](class_scrollcontainer.md)

- |void| **set_tile_scroll_hint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_hint_tiled**()

If `true`, the scroll hint texture will be tiled instead of stretched. See [scroll_hint_mode](class_scrollcontainer.md).

----

[ScrollMode](class_scrollcontainer.md) **vertical_scroll_mode** = `1` [🔗](class_scrollcontainer.md)

- |void| **set_vertical_scroll_mode**(value\: [ScrollMode](class_scrollcontainer.md))
- [ScrollMode](class_scrollcontainer.md) **get_vertical_scroll_mode**()

Controls whether vertical scrollbar can be used and when it should be visible.

----

## Method Descriptions

|void| **ensure_control_visible**(control\: [Control](class_control.md)) [🔗](class_scrollcontainer.md)

Ensures the given `control` is visible (must be a direct or indirect child of the ScrollContainer). Used by [follow_focus](class_scrollcontainer.md).

**Note:** This will not work on a node that was just added during the same frame. If you want to scroll to a newly added child, you must wait until the next frame using [SceneTree.process_frame](class_scenetree.md):

```
add_child(child_node)
await get_tree().process_frame
ensure_control_visible(child_node)
```

----

[HScrollBar](class_hscrollbar.md) **get_h_scroll_bar**() [🔗](class_scrollcontainer.md)

Returns the horizontal scrollbar [HScrollBar](class_hscrollbar.md) of this **ScrollContainer**.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to disable or hide a scrollbar, you can use [horizontal_scroll_mode](class_scrollcontainer.md).

----

[VScrollBar](class_vscrollbar.md) **get_v_scroll_bar**() [🔗](class_scrollcontainer.md)

Returns the vertical scrollbar [VScrollBar](class_vscrollbar.md) of this **ScrollContainer**.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to disable or hide a scrollbar, you can use [vertical_scroll_mode](class_scrollcontainer.md).

----

## Theme Property Descriptions

[Color](class_color.md) **scroll_hint_horizontal_color** = `Color(0, 0, 0, 1)` [🔗](class_scrollcontainer.md)

[Color](class_color.md) used to modulate the [scroll_hint_horizontal](class_scrollcontainer.md) texture.

----

[Color](class_color.md) **scroll_hint_vertical_color** = `Color(0, 0, 0, 1)` [🔗](class_scrollcontainer.md)

[Color](class_color.md) used to modulate the [scroll_hint_vertical](class_scrollcontainer.md) texture.

----

[int](class_int.md) **scrollbar_h_separation** = `0` [🔗](class_scrollcontainer.md)

The space between the ScrollContainer's vertical scroll bar and its content, in pixels. No space will be added when the content's minimum size is larger than the ScrollContainer's size.

----

[int](class_int.md) **scrollbar_margin_bottom** = `-1` [🔗](class_scrollcontainer.md)

The bottom margin of the horizontal scrollbar. When negative, uses [panel](class_scrollcontainer.md)'s bottom margin.

----

[int](class_int.md) **scrollbar_margin_left** = `-1` [🔗](class_scrollcontainer.md)

The left margin of the horizontal scrollbar. When negative, uses [panel](class_scrollcontainer.md)'s left margin.

----

[int](class_int.md) **scrollbar_margin_right** = `-1` [🔗](class_scrollcontainer.md)

The right margin of the horizontal scrollbar. When negative, uses [panel](class_scrollcontainer.md)'s right margin.

----

[int](class_int.md) **scrollbar_margin_top** = `-1` [🔗](class_scrollcontainer.md)

The top margin of the horizontal scrollbar. When negative, uses [panel](class_scrollcontainer.md)'s top margin.

----

[int](class_int.md) **scrollbar_v_separation** = `0` [🔗](class_scrollcontainer.md)

The space between the ScrollContainer's horizontal scroll bar and its content, in pixels. No space will be added when the content's minimum size is larger than the ScrollContainer's size.

----

[Texture2D](class_texture2d.md) **scroll_hint_horizontal** [🔗](class_scrollcontainer.md)

The indicator that will be shown when the content can still be scrolled horizontally. See [scroll_hint_mode](class_scrollcontainer.md).

----

[Texture2D](class_texture2d.md) **scroll_hint_vertical** [🔗](class_scrollcontainer.md)

The indicator that will be shown when the content can still be scrolled vertically. See [scroll_hint_mode](class_scrollcontainer.md).

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_scrollcontainer.md)

The focus border [StyleBox](class_stylebox.md) of the **ScrollContainer**. Only used if [draw_focus_border](class_scrollcontainer.md) is `true`.

----

[StyleBox](class_stylebox.md) **panel** [🔗](class_scrollcontainer.md)

The background [StyleBox](class_stylebox.md) of the **ScrollContainer**.
