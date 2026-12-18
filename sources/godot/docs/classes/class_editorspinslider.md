---
title: "EditorSpinSlider"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorspinslider.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorspinslider.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorspinslider.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 005e3f5d07f1357b512a43ad76882cedcf9faab8e30e47a36ec1eae78ccbd56e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorSpinSlider

**Inherits:** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Godot editor's control for editing numeric values.

## Description

This [Control](class_control.md) node is used in the editor's Inspector dock to allow editing of numeric values. Can be used with [EditorInspectorPlugin](class_editorinspectorplugin.md) to recreate the same behavior.

If the [Range.step](class_range.md) value is `1`, the **EditorSpinSlider** will display up/down arrows, similar to [SpinBox](class_spinbox.md). If the [Range.step](class_range.md) value is not `1`, a slider will be displayed instead.

## Properties

| [ControlState](class_editorspinslider.md) | [control_state](class_editorspinslider.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [deferred_drag_mode](class_editorspinslider.md) | `false` |
| [bool](class_bool.md) | [editing_integer](class_editorspinslider.md) | `false` |
| [bool](class_bool.md) | [flat](class_editorspinslider.md) | `false` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [hide_slider](class_editorspinslider.md) | `false` |
| [String](class_string.md) | [label](class_editorspinslider.md) | `""` |
| [bool](class_bool.md) | [read_only](class_editorspinslider.md) | `false` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `1` (overrides [Control](class_control.md)) |
| [float](class_float.md) | step | `1.0` (overrides [Range](class_range.md)) |
| [String](class_string.md) | [suffix](class_editorspinslider.md) | `""` |

## Theme Properties

| [Color](class_color.md) | [label_color](class_editorspinslider.md) | `Color(0, 0, 0, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [read_only_label_color](class_editorspinslider.md) | `Color(0, 0, 0, 1)` |
| [int](class_int.md) | [line_edit_margin](class_editorspinslider.md) | `0` |
| [int](class_int.md) | [line_edit_margin_empty](class_editorspinslider.md) | `0` |
| [Texture2D](class_texture2d.md) | [updown](class_editorspinslider.md) |  |
| [Texture2D](class_texture2d.md) | [updown_disabled](class_editorspinslider.md) |  |
| [StyleBox](class_stylebox.md) | [label_bg](class_editorspinslider.md) |  |

----

## Signals

**grabbed**() [🔗](class_editorspinslider.md)

Emitted when the spinner/slider is grabbed.

----

**ungrabbed**() [🔗](class_editorspinslider.md)

Emitted when the spinner/slider is ungrabbed.

----

**updown_pressed**() [🔗](class_editorspinslider.md)

Emitted when the updown button is pressed.

----

**value_focus_entered**() [🔗](class_editorspinslider.md)

Emitted when the value form gains focus.

----

**value_focus_exited**() [🔗](class_editorspinslider.md)

Emitted when the value form loses focus.

----

## Enumerations

enum **ControlState**: [🔗](class_editorspinslider.md)

[ControlState](class_editorspinslider.md) **CONTROL_STATE_DEFAULT** = `0`

The type of control used will depend on the value of [editing_integer](class_editorspinslider.md). Up-down arrows if `true`, a slider if `false`.

[ControlState](class_editorspinslider.md) **CONTROL_STATE_PREFER_SLIDER** = `1`

A slider will always be used, even if [editing_integer](class_editorspinslider.md) is enabled.

[ControlState](class_editorspinslider.md) **CONTROL_STATE_HIDE** = `2`

Neither the up-down arrows nor the slider will be shown.

----

## Property Descriptions

[ControlState](class_editorspinslider.md) **control_state** = `0` [🔗](class_editorspinslider.md)

- |void| **set_control_state**(value\: [ControlState](class_editorspinslider.md))
- [ControlState](class_editorspinslider.md) **get_control_state**()

The state in which the control used to manipulate the value will be.

----

[bool](class_bool.md) **deferred_drag_mode** = `false` [🔗](class_editorspinslider.md)

- |void| **set_deferred_drag_mode_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deferred_drag_mode_enabled**()

If `true`, changing via dragging is applied only at the end of the input (for example, when the user releases a mouse button).

----

[bool](class_bool.md) **editing_integer** = `false` [🔗](class_editorspinslider.md)

- |void| **set_editing_integer**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editing_integer**()

If `true`, the **EditorSpinSlider** is considered to be editing an integer value. If `false`, the **EditorSpinSlider** is considered to be editing a floating-point value. This is used to determine whether a slider should be drawn by default. The slider is only drawn for floats; integers use up-down arrows similar to [SpinBox](class_spinbox.md) instead, unless [control_state](class_editorspinslider.md) is set to [CONTROL_STATE_PREFER_SLIDER](class_editorspinslider.md). It will also use [EditorSettings.interface/inspector/integer_drag_speed](class_editorsettings.md) instead of [EditorSettings.interface/inspector/float_drag_speed](class_editorsettings.md) if the slider is available.

----

[bool](class_bool.md) **flat** = `false` [🔗](class_editorspinslider.md)

- |void| **set_flat**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flat**()

If `true`, the slider will not draw background.

----

[bool](class_bool.md) **hide_slider** = `false` [🔗](class_editorspinslider.md)

- |void| **set_hide_slider**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hiding_slider**()

**Deprecated:** Use [control_state](class_editorspinslider.md) instead.

If `true`, the slider and up/down arrows are hidden.

----

[String](class_string.md) **label** = `""` [🔗](class_editorspinslider.md)

- |void| **set_label**(value\: [String](class_string.md))
- [String](class_string.md) **get_label**()

The text that displays to the left of the value.

----

[bool](class_bool.md) **read_only** = `false` [🔗](class_editorspinslider.md)

- |void| **set_read_only**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_read_only**()

If `true`, the slider can't be interacted with.

----

[String](class_string.md) **suffix** = `""` [🔗](class_editorspinslider.md)

- |void| **set_suffix**(value\: [String](class_string.md))
- [String](class_string.md) **get_suffix**()

The suffix to display after the value (in a faded color). This should generally be a plural word. You may have to use an abbreviation if the suffix is too long to be displayed.

----

## Theme Property Descriptions

[Color](class_color.md) **label_color** = `Color(0, 0, 0, 1)` [🔗](class_editorspinslider.md)

Font color of the left label (see [label](class_editorspinslider.md)).

----

[Color](class_color.md) **read_only_label_color** = `Color(0, 0, 0, 1)` [🔗](class_editorspinslider.md)

Font color of the left label, when [read_only](class_editorspinslider.md) is enabled.

----

[int](class_int.md) **line_edit_margin** = `0` [🔗](class_editorspinslider.md)

Left margin of the internal [LineEdit](class_lineedit.md), used to align text.

----

[int](class_int.md) **line_edit_margin_empty** = `0` [🔗](class_editorspinslider.md)

Left margin of the internal [LineEdit](class_lineedit.md), when [label](class_editorspinslider.md) is empty.

----

[Texture2D](class_texture2d.md) **updown** [🔗](class_editorspinslider.md)

Single texture representing both the up and down buttons.

----

[Texture2D](class_texture2d.md) **updown_disabled** [🔗](class_editorspinslider.md)

Single texture representing both the up and down buttons, when the control is readonly or disabled.

----

[StyleBox](class_stylebox.md) **label_bg** [🔗](class_editorspinslider.md)

Background stylebox for the left label, displayed when [flat](class_editorspinslider.md) is enabled.
