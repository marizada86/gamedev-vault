---
title: "Range"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_range.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_range.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_range.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 69758a065971ce404bb2ee63cacdbf6cf75b3959bc6965a5940e3fb0031a3fef
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Range

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [EditorSpinSlider](class_editorspinslider.md), [ProgressBar](class_progressbar.md), [ScrollBar](class_scrollbar.md), [Slider](class_slider.md), [SpinBox](class_spinbox.md), [TextureProgressBar](class_textureprogressbar.md)

Abstract base class for controls that represent a number within a range.

## Description

Range is an abstract base class for controls that represent a number within a range, using a configured [step](class_range.md) and [page](class_range.md) size. See e.g. [ScrollBar](class_scrollbar.md) and [Slider](class_slider.md) for examples of higher-level nodes using Range.

## Properties

| [bool](class_bool.md) | [allow_greater](class_range.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [allow_lesser](class_range.md) | `false` |
| [bool](class_bool.md) | [exp_edit](class_range.md) | `false` |
| [float](class_float.md) | [max_value](class_range.md) | `100.0` |
| [float](class_float.md) | [min_value](class_range.md) | `0.0` |
| [float](class_float.md) | [page](class_range.md) | `0.0` |
| [float](class_float.md) | [ratio](class_range.md) |  |
| [bool](class_bool.md) | [rounded](class_range.md) | `false` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `0` (overrides [Control](class_control.md)) |
| [float](class_float.md) | [step](class_range.md) | `0.01` |
| [float](class_float.md) | [value](class_range.md) | `0.0` |

## Methods

| \|void\| | [_value_changed](class_range.md)(new_value\: [float](class_float.md)) \|virtual\| |
| --- | --- |
| \|void\| | [set_value_no_signal](class_range.md)(value\: [float](class_float.md)) |
| \|void\| | [share](class_range.md)(with\: [Node](class_node.md)) |
| \|void\| | [unshare](class_range.md)() |

----

## Signals

**changed**() [🔗](class_range.md)

Emitted when [min_value](class_range.md), [max_value](class_range.md), [page](class_range.md), or [step](class_range.md) change.

----

**value_changed**(value\: [float](class_float.md)) [🔗](class_range.md)

Emitted when [value](class_range.md) changes. When used on a [Slider](class_slider.md), this is called continuously while dragging (potentially every frame). If you are performing an expensive operation in a function connected to [value_changed](class_range.md), consider using a *debouncing* [Timer](class_timer.md) to call the function less often.

**Note:** Unlike signals such as [LineEdit.text_changed](class_lineedit.md), [value_changed](class_range.md) is also emitted when `value` is set directly via code.

----

## Property Descriptions

[bool](class_bool.md) **allow_greater** = `false` [🔗](class_range.md)

- |void| **set_allow_greater**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_greater_allowed**()

If `true`, [value](class_range.md) may be greater than [max_value](class_range.md).

----

[bool](class_bool.md) **allow_lesser** = `false` [🔗](class_range.md)

- |void| **set_allow_lesser**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_lesser_allowed**()

If `true`, [value](class_range.md) may be less than [min_value](class_range.md).

----

[bool](class_bool.md) **exp_edit** = `false` [🔗](class_range.md)

- |void| **set_exp_ratio**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ratio_exp**()

If `true`, and [min_value](class_range.md) is greater or equal to `0`, [value](class_range.md) will be represented exponentially rather than linearly.

----

[float](class_float.md) **max_value** = `100.0` [🔗](class_range.md)

- |void| **set_max**(value\: [float](class_float.md))
- [float](class_float.md) **get_max**()

Maximum value. Range is clamped if [value](class_range.md) is greater than [max_value](class_range.md).

----

[float](class_float.md) **min_value** = `0.0` [🔗](class_range.md)

- |void| **set_min**(value\: [float](class_float.md))
- [float](class_float.md) **get_min**()

Minimum value. Range is clamped if [value](class_range.md) is less than [min_value](class_range.md).

----

[float](class_float.md) **page** = `0.0` [🔗](class_range.md)

- |void| **set_page**(value\: [float](class_float.md))
- [float](class_float.md) **get_page**()

Page size. Used mainly for [ScrollBar](class_scrollbar.md). A [ScrollBar](class_scrollbar.md)'s grabber length is the [ScrollBar](class_scrollbar.md)'s size multiplied by [page](class_range.md) over the difference between [min_value](class_range.md) and [max_value](class_range.md).

----

[float](class_float.md) **ratio** [🔗](class_range.md)

- |void| **set_as_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_as_ratio**()

The value mapped between 0 and 1.

----

[bool](class_bool.md) **rounded** = `false` [🔗](class_range.md)

- |void| **set_use_rounded_values**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_rounded_values**()

If `true`, [value](class_range.md) will always be rounded to the nearest integer.

----

[float](class_float.md) **step** = `0.01` [🔗](class_range.md)

- |void| **set_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_step**()

If greater than `0.0`, [value](class_range.md) will always be rounded to a multiple of this property's value above [min_value](class_range.md). For example, if [min_value](class_range.md) is `0.1` and step is `0.2`, then [value](class_range.md) is limited to `0.1`, `0.3`, `0.5`, and so on. If [rounded](class_range.md) is also `true`, [value](class_range.md) will first be rounded to a multiple of this property's value, then rounded to the nearest integer.

----

[float](class_float.md) **value** = `0.0` [🔗](class_range.md)

- |void| **set_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_value**()

Range's current value. Changing this property (even via code) will trigger [value_changed](class_range.md) signal. Use [set_value_no_signal()](class_range.md) if you want to avoid it.

----

## Method Descriptions

|void| **_value_changed**(new_value\: [float](class_float.md)) |virtual| [🔗](class_range.md)

Called when the **Range**'s value is changed (following the same conditions as [value_changed](class_range.md)).

----

|void| **set_value_no_signal**(value\: [float](class_float.md)) [🔗](class_range.md)

Sets the **Range**'s current value to the specified `value`, without emitting the [value_changed](class_range.md) signal.

----

|void| **share**(with\: [Node](class_node.md)) [🔗](class_range.md)

Binds two **Range**s together along with any ranges previously grouped with either of them. When any of range's member variables change, it will share the new value with all other ranges in its group.

----

|void| **unshare**() [🔗](class_range.md)

Stops the **Range** from sharing its member variables with any other.
