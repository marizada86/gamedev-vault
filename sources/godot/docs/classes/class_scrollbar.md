---
title: "ScrollBar"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scrollbar.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scrollbar.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scrollbar.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bb64b5cfe194c289d0a2ba9bf16d775605c61ebb97cc8c81ae48762442270573
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScrollBar

**Inherits:** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [HScrollBar](class_hscrollbar.md), [VScrollBar](class_vscrollbar.md)

Abstract base class for scrollbars.

## Description

Abstract base class for scrollbars, typically used to navigate through content that extends beyond the visible area of a control. Scrollbars are [Range](class_range.md)-based controls.

## Properties

| [float](class_float.md) | [custom_step](class_scrollbar.md) | `-1.0` |
| --- | --- | --- |
| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| [float](class_float.md) | step | `0.0` (overrides [Range](class_range.md)) |

## Theme Properties

| [int](class_int.md) | [icon_max_size](class_scrollbar.md) | `0` |
| --- | --- | --- |
| [Texture2D](class_texture2d.md) | [decrement](class_scrollbar.md) |  |
| [Texture2D](class_texture2d.md) | [decrement_highlight](class_scrollbar.md) |  |
| [Texture2D](class_texture2d.md) | [decrement_pressed](class_scrollbar.md) |  |
| [Texture2D](class_texture2d.md) | [increment](class_scrollbar.md) |  |
| [Texture2D](class_texture2d.md) | [increment_highlight](class_scrollbar.md) |  |
| [Texture2D](class_texture2d.md) | [increment_pressed](class_scrollbar.md) |  |
| [AudioStream](class_audiostream.md) | [drag_ended_sound](class_scrollbar.md) |  |
| [AudioStream](class_audiostream.md) | [drag_started_sound](class_scrollbar.md) |  |
| [AudioStream](class_audiostream.md) | [value_change_rejected_sound](class_scrollbar.md) |  |
| [AudioStream](class_audiostream.md) | [value_changed_sound](class_scrollbar.md) |  |
| [StyleBox](class_stylebox.md) | [grabber](class_scrollbar.md) |  |
| [StyleBox](class_stylebox.md) | [grabber_highlight](class_scrollbar.md) |  |
| [StyleBox](class_stylebox.md) | [grabber_pressed](class_scrollbar.md) |  |
| [StyleBox](class_stylebox.md) | [scroll](class_scrollbar.md) |  |
| [StyleBox](class_stylebox.md) | [scroll_focus](class_scrollbar.md) |  |

----

## Signals

**scrolling**() [🔗](class_scrollbar.md)

Emitted when the scrollbar is being scrolled.

----

## Property Descriptions

[float](class_float.md) **custom_step** = `-1.0` [🔗](class_scrollbar.md)

- |void| **set_custom_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_custom_step**()

Overrides the step used when clicking increment and decrement buttons or when using arrow keys when the **ScrollBar** is focused.

----

## Theme Property Descriptions

[int](class_int.md) **icon_max_size** = `0` [🔗](class_scrollbar.md)

The maximum allowed size of the **ScrollBar**'s increment and decrement icons. The texture is scaled down so its widest axis is [icon_max_size](class_scrollbar.md) and the other axis is scaled keeping the original ratio.

----

[Texture2D](class_texture2d.md) **decrement** [🔗](class_scrollbar.md)

Icon used as a button to scroll the **ScrollBar** left/up. Supports custom step using the [custom_step](class_scrollbar.md) property.

----

[Texture2D](class_texture2d.md) **decrement_highlight** [🔗](class_scrollbar.md)

Displayed when the mouse cursor hovers over the decrement button.

----

[Texture2D](class_texture2d.md) **decrement_pressed** [🔗](class_scrollbar.md)

Displayed when the decrement button is being pressed.

----

[Texture2D](class_texture2d.md) **increment** [🔗](class_scrollbar.md)

Icon used as a button to scroll the **ScrollBar** right/down. Supports custom step using the [custom_step](class_scrollbar.md) property.

----

[Texture2D](class_texture2d.md) **increment_highlight** [🔗](class_scrollbar.md)

Displayed when the mouse cursor hovers over the increment button.

----

[Texture2D](class_texture2d.md) **increment_pressed** [🔗](class_scrollbar.md)

Displayed when the increment button is being pressed.

----

[AudioStream](class_audiostream.md) **drag_ended_sound** [🔗](class_scrollbar.md)

Played when mouse or touch drag ends.

----

[AudioStream](class_audiostream.md) **drag_started_sound** [🔗](class_scrollbar.md)

Played when mouse or touch drag begins.

----

[AudioStream](class_audiostream.md) **value_change_rejected_sound** [🔗](class_scrollbar.md)

Played when the value is attempted to be changed through keyboard or gamepad input, but the value is already at the minimum (or maximum).

----

[AudioStream](class_audiostream.md) **value_changed_sound** [🔗](class_scrollbar.md)

Played when the value is changed through keyboard or gamepad input. If the value is already at the minimum (or maximum), [value_change_rejected_sound](class_scrollbar.md) is played instead.

----

[StyleBox](class_stylebox.md) **grabber** [🔗](class_scrollbar.md)

Used as texture for the grabber, the draggable element representing current scroll.

----

[StyleBox](class_stylebox.md) **grabber_highlight** [🔗](class_scrollbar.md)

Used when the mouse hovers over the grabber.

----

[StyleBox](class_stylebox.md) **grabber_pressed** [🔗](class_scrollbar.md)

Used when the grabber is being dragged.

----

[StyleBox](class_stylebox.md) **scroll** [🔗](class_scrollbar.md)

Used as background of this **ScrollBar**.

----

[StyleBox](class_stylebox.md) **scroll_focus** [🔗](class_scrollbar.md)

Used as background when the **ScrollBar** has the GUI focus.
