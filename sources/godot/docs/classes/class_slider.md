---
title: "Slider"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_slider.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_slider.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_slider.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 855511b609c2f2cf8117213f079608241bb41efb869c3c3a60c0f0232f39eff6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Slider

**Inherits:** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [HSlider](class_hslider.md), [VSlider](class_vslider.md)

Abstract base class for sliders.

## Description

Abstract base class for sliders, used to adjust a value by moving a grabber along a horizontal or vertical axis. Sliders are [Range](class_range.md)-based controls.

## Properties

| [bool](class_bool.md) | [editable](class_slider.md) | `true` |
| --- | --- | --- |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [scrollable](class_slider.md) | `true` |
| [float](class_float.md) | step | `1.0` (overrides [Range](class_range.md)) |
| [int](class_int.md) | [tick_count](class_slider.md) | `0` |
| [bool](class_bool.md) | [ticks_on_borders](class_slider.md) | `false` |
| [TickPosition](class_slider.md) | [ticks_position](class_slider.md) | `0` |

## Theme Properties

| [int](class_int.md) | [center_grabber](class_slider.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [grabber_max_size](class_slider.md) | `0` |
| [int](class_int.md) | [grabber_offset](class_slider.md) | `0` |
| [int](class_int.md) | [tick_max_size](class_slider.md) | `0` |
| [int](class_int.md) | [tick_offset](class_slider.md) | `0` |
| [Texture2D](class_texture2d.md) | [grabber](class_slider.md) |  |
| [Texture2D](class_texture2d.md) | [grabber_disabled](class_slider.md) |  |
| [Texture2D](class_texture2d.md) | [grabber_highlight](class_slider.md) |  |
| [Texture2D](class_texture2d.md) | [tick](class_slider.md) |  |
| [AudioStream](class_audiostream.md) | [drag_ended_sound](class_slider.md) |  |
| [AudioStream](class_audiostream.md) | [drag_started_sound](class_slider.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_slider.md) |  |
| [AudioStream](class_audiostream.md) | [value_change_rejected_sound](class_slider.md) |  |
| [AudioStream](class_audiostream.md) | [value_changed_sound](class_slider.md) |  |
| [StyleBox](class_stylebox.md) | [grabber_area](class_slider.md) |  |
| [StyleBox](class_stylebox.md) | [grabber_area_highlight](class_slider.md) |  |
| [StyleBox](class_stylebox.md) | [slider](class_slider.md) |  |

----

## Signals

**drag_ended**(value_changed\: [bool](class_bool.md)) [🔗](class_slider.md)

Emitted when the grabber stops being dragged. If `value_changed` is `true`, [Range.value](class_range.md) is different from the value when the dragging was started.

----

**drag_started**() [🔗](class_slider.md)

Emitted when the grabber starts being dragged. This is emitted before the corresponding [Range.value_changed](class_range.md) signal.

----

## Enumerations

enum **TickPosition**: [🔗](class_slider.md)

[TickPosition](class_slider.md) **TICK_POSITION_BOTTOM_RIGHT** = `0`

Places the ticks at the bottom of the [HSlider](class_hslider.md), or right of the [VSlider](class_vslider.md).

[TickPosition](class_slider.md) **TICK_POSITION_TOP_LEFT** = `1`

Places the ticks at the top of the [HSlider](class_hslider.md), or left of the [VSlider](class_vslider.md).

[TickPosition](class_slider.md) **TICK_POSITION_BOTH** = `2`

Places the ticks at the both sides of the slider.

[TickPosition](class_slider.md) **TICK_POSITION_CENTER** = `3`

Places the ticks at the center of the slider.

----

## Property Descriptions

[bool](class_bool.md) **editable** = `true` [🔗](class_slider.md)

- |void| **set_editable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editable**()

If `true`, the slider can be interacted with. If `false`, the value can be changed only by code.

----

[bool](class_bool.md) **scrollable** = `true` [🔗](class_slider.md)

- |void| **set_scrollable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scrollable**()

If `true`, the value can be changed using the mouse wheel.

----

[int](class_int.md) **tick_count** = `0` [🔗](class_slider.md)

- |void| **set_ticks**(value\: [int](class_int.md))
- [int](class_int.md) **get_ticks**()

Number of ticks displayed on the slider, including border ticks. Ticks are uniformly-distributed value markers.

----

[bool](class_bool.md) **ticks_on_borders** = `false` [🔗](class_slider.md)

- |void| **set_ticks_on_borders**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_ticks_on_borders**()

If `true`, the slider will display ticks for minimum and maximum values.

----

[TickPosition](class_slider.md) **ticks_position** = `0` [🔗](class_slider.md)

- |void| **set_ticks_position**(value\: [TickPosition](class_slider.md))
- [TickPosition](class_slider.md) **get_ticks_position**()

Sets the position of the ticks. See [TickPosition](class_slider.md) for details.

----

## Theme Property Descriptions

[int](class_int.md) **center_grabber** = `0` [🔗](class_slider.md)

Boolean constant. If `1`, the grabber texture size will be ignored and it will fit within slider's bounds based only on its center position.

----

[int](class_int.md) **grabber_max_size** = `0` [🔗](class_slider.md)

The maximum allowed size of the **Slider**'s grabber icon. The grabber texture is scaled down so its widest axis is [grabber_max_size](class_slider.md) and the other axis is scaled keeping the original ratio.

----

[int](class_int.md) **grabber_offset** = `0` [🔗](class_slider.md)

Vertical or horizontal offset of the grabber.

----

[int](class_int.md) **tick_max_size** = `0` [🔗](class_slider.md)

The maximum allowed size of the **Slider**'s tick icons. The tick texture is scaled down so its widest axis is [tick_max_size](class_slider.md) and the other axis is scaled keeping the original ratio.

----

[int](class_int.md) **tick_offset** = `0` [🔗](class_slider.md)

Vertical or horizontal offset of the ticks. The offset is reversed for top or left ticks.

----

[Texture2D](class_texture2d.md) **grabber** [🔗](class_slider.md)

The texture for the grabber (the draggable element).

----

[Texture2D](class_texture2d.md) **grabber_disabled** [🔗](class_slider.md)

The texture for the grabber when it's disabled.

----

[Texture2D](class_texture2d.md) **grabber_highlight** [🔗](class_slider.md)

The texture for the grabber when it's focused.

----

[Texture2D](class_texture2d.md) **tick** [🔗](class_slider.md)

The texture for the ticks, visible when [tick_count](class_slider.md) is greater than 0.

----

[AudioStream](class_audiostream.md) **drag_ended_sound** [🔗](class_slider.md)

Played when mouse or touch drag ends. This is also used by [SpinBox](class_spinbox.md) when dragging over its arrows, or [ColorPicker](class_colorpicker.md) when dragging over its color wheel/rectangle.

----

[AudioStream](class_audiostream.md) **drag_started_sound** [🔗](class_slider.md)

Played when mouse or touch drag begins. This is also used by [SpinBox](class_spinbox.md) when dragging over its arrows, or [ColorPicker](class_colorpicker.md) when dragging over its color wheel/rectangle.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_slider.md)

Played when this **Slider** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **value_change_rejected_sound** [🔗](class_slider.md)

Played when the value is attempted to be changed through keyboard or gamepad input, but the value is already at the minimum (or maximum).

----

[AudioStream](class_audiostream.md) **value_changed_sound** [🔗](class_slider.md)

Played when the value is changed through keyboard or gamepad input. If the value is already at the minimum (or maximum), [value_change_rejected_sound](class_slider.md) is played instead.

----

[StyleBox](class_stylebox.md) **grabber_area** [🔗](class_slider.md)

The background of the area to the left or bottom of the grabber.

----

[StyleBox](class_stylebox.md) **grabber_area_highlight** [🔗](class_slider.md)

The background of the area to the left or bottom of the grabber that displays when it's being hovered or focused.

----

[StyleBox](class_stylebox.md) **slider** [🔗](class_slider.md)

The background for the whole slider. Affects the height or width of the [grabber_area](class_slider.md).
