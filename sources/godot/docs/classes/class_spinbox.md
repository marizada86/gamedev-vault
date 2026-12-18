---
title: "SpinBox"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_spinbox.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_spinbox.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_spinbox.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0bf1c7a5647f446d5200d0fb01111c5a397845f37ac38fa5c3c04b8bc30cdb91
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpinBox

**Inherits:** [Range](class_range.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An input field for numbers.

## Description

**SpinBox** is a numerical input text field. It allows entering integers and floating-point numbers. The **SpinBox** also has up and down buttons that can be clicked to increase or decrease the value. The value can also be changed by dragging the mouse up or down over the **SpinBox**'s arrows.

Additionally, mathematical expressions can be entered. These are evaluated when the user presses `Enter` while editing the **SpinBox**'s text field. This uses the [Expression](class_expression.md) class to parse and evaluate the expression. The result of the expression is then set as the value of the **SpinBox**. Some examples of valid expressions are `5 + 2 * 3`, `pow(2, 4)`, and `PI + sin(0.5)`. Expressions are case-sensitive.

**Example:** Create a **SpinBox**, disable its context menu and set its text alignment to right.

```gdscript
var spin_box = SpinBox.new()
add_child(spin_box)
var line_edit = spin_box.get_line_edit()
line_edit.context_menu_enabled = false
spin_box.horizontal_alignment = LineEdit.HORIZONTAL_ALIGNMENT_RIGHT
```

```csharp
var spinBox = new SpinBox();
AddChild(spinBox);
var lineEdit = spinBox.GetLineEdit();
lineEdit.ContextMenuEnabled = false;
spinBox.AlignHorizontal = LineEdit.HorizontalAlignEnum.Right;
```

See [Range](class_range.md) class for more options over the **SpinBox**.

**Note:** With the **SpinBox**'s context menu disabled, you can right-click the bottom half of the spinbox to set the value to its minimum, while right-clicking the top half sets the value to its maximum.

**Note:** **SpinBox** relies on an underlying [LineEdit](class_lineedit.md) node. To theme a **SpinBox**'s background and audio feedback on its text field, add theme items for [LineEdit](class_lineedit.md) and customize them. The [LineEdit](class_lineedit.md) has the `SpinBoxInnerLineEdit` theme variation, so that you can give it a distinct appearance from regular [LineEdit](class_lineedit.md)s.

**Note:** If you want to implement drag and drop for the underlying [LineEdit](class_lineedit.md), you can use [Control.set_drag_forwarding()](class_control.md) on the node returned by [get_line_edit()](class_spinbox.md).

## Properties

| [HorizontalAlignment](class_@globalscope.md) | [alignment](class_spinbox.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [custom_arrow_round](class_spinbox.md) | `false` |
| [float](class_float.md) | [custom_arrow_step](class_spinbox.md) | `0.0` |
| [bool](class_bool.md) | [editable](class_spinbox.md) | `true` |
| [String](class_string.md) | [format](class_spinbox.md) | `""` |
| [AutoTranslateMode](class_node.md) | [format_auto_translate_mode](class_spinbox.md) | `2` |
| [String](class_string.md) | [plural_format](class_spinbox.md) |  |
| [String](class_string.md) | [prefix](class_spinbox.md) | `""` |
| [bool](class_bool.md) | [select_all_on_focus](class_spinbox.md) | `false` |
| \|bitfield\|\[[SizeFlags](class_control.md)\] | size_flags_vertical | `1` (overrides [Control](class_control.md)) |
| [float](class_float.md) | step | `1.0` (overrides [Range](class_range.md)) |
| [String](class_string.md) | [suffix](class_spinbox.md) | `""` |
| [bool](class_bool.md) | [update_on_text_changed](class_spinbox.md) | `false` |

## Methods

| \|void\| | [apply](class_spinbox.md)() |
| --- | --- |
| [LineEdit](class_lineedit.md) | [get_line_edit](class_spinbox.md)() |

## Theme Properties

| [Color](class_color.md) | [down_disabled_icon_modulate](class_spinbox.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| --- | --- | --- |
| [Color](class_color.md) | [down_hover_icon_modulate](class_spinbox.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [down_icon_modulate](class_spinbox.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [down_pressed_icon_modulate](class_spinbox.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [up_disabled_icon_modulate](class_spinbox.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [up_hover_icon_modulate](class_spinbox.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [up_icon_modulate](class_spinbox.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [up_pressed_icon_modulate](class_spinbox.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [int](class_int.md) | [buttons_vertical_separation](class_spinbox.md) | `0` |
| [int](class_int.md) | [buttons_width](class_spinbox.md) | `16` |
| [int](class_int.md) | [field_and_buttons_separation](class_spinbox.md) | `2` |
| [int](class_int.md) | [icon_max_width](class_spinbox.md) | `0` |
| [int](class_int.md) | [set_min_buttons_width_from_icons](class_spinbox.md) | `1` |
| [Texture2D](class_texture2d.md) | [down](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [down_disabled](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [down_hover](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [down_pressed](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [up](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [up_disabled](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [up_hover](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [up_pressed](class_spinbox.md) |  |
| [Texture2D](class_texture2d.md) | [updown](class_spinbox.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_spinbox.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_disabled_sound](class_spinbox.md) |  |
| [AudioStream](class_audiostream.md) | [pressed_sound](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [down_background](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [down_background_disabled](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [down_background_hovered](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [down_background_pressed](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [field_and_buttons_separator](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [up_background](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [up_background_disabled](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [up_background_hovered](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [up_background_pressed](class_spinbox.md) |  |
| [StyleBox](class_stylebox.md) | [up_down_buttons_separator](class_spinbox.md) |  |

----

## Property Descriptions

[HorizontalAlignment](class_@globalscope.md) **alignment** = `0` [🔗](class_spinbox.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

Changes the alignment of the underlying [LineEdit](class_lineedit.md).

----

[bool](class_bool.md) **custom_arrow_round** = `false` [🔗](class_spinbox.md)

- |void| **set_custom_arrow_round**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_custom_arrow_rounding**()

If `true`, the value will be rounded to a multiple of [custom_arrow_step](class_spinbox.md) when interacting with the arrow buttons. Otherwise, increments the value by [custom_arrow_step](class_spinbox.md) and then rounds it according to [Range.step](class_range.md).

----

[float](class_float.md) **custom_arrow_step** = `0.0` [🔗](class_spinbox.md)

- |void| **set_custom_arrow_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_custom_arrow_step**()

If not `0`, sets the step when interacting with the arrow buttons of the **SpinBox**.

**Note:** [Range.value](class_range.md) will still be rounded to a multiple of [Range.step](class_range.md).

----

[bool](class_bool.md) **editable** = `true` [🔗](class_spinbox.md)

- |void| **set_editable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editable**()

If `true`, the **SpinBox** will be editable. Otherwise, it will be read only.

----

[String](class_string.md) **format** = `""` [🔗](class_spinbox.md)

- |void| **set_format**(value\: [String](class_string.md))
- [String](class_string.md) **get_format**()

The formatting of the displayed numeric value, using the same rules as [String](class_string.md)'s `%` operator (see [GDScript format strings](../tutorials/scripting/gdscript/gdscript_format_string.md)). If empty, the value is displayed with no special formatting. If the format string is invalid, the **SpinBox** will display `"<Invalid>"`, with the error message available as a configuration warning.

The following format strings can be used as examples:

- `"(%s)"` displays as a number in parentheses (e.g. `(6.9)`).

- `"%d ms"` displays as an integer with milliseconds unit (e.g. `420 ms`).

- `"%0.2f%%"` displays as a percentage, with 2 decimal places of precision (e.g. `21.37%`).

----

[AutoTranslateMode](class_node.md) **format_auto_translate_mode** = `2` [🔗](class_spinbox.md)

- |void| **set_format_auto_translate_mode**(value\: [AutoTranslateMode](class_node.md))
- [AutoTranslateMode](class_node.md) **get_format_auto_translate_mode**()

Auto-translation mode for the [format](class_spinbox.md). Useful when the format has a word that can be translated.

----

[String](class_string.md) **plural_format** [🔗](class_spinbox.md)

- |void| **set_plural_format**(value\: [String](class_string.md))
- [String](class_string.md) **get_plural_format**()

Plural version of [format](class_spinbox.md). Used only if [format](class_spinbox.md) is not empty and [format_auto_translate_mode](class_spinbox.md) is not disabled. If either [format](class_spinbox.md) or this contain `%s` the other must also use it. See also [Object.tr_n()](class_object.md).

----

[String](class_string.md) **prefix** = `""` [🔗](class_spinbox.md)

- |void| **set_prefix**(value\: [String](class_string.md))
- [String](class_string.md) **get_prefix**()

**Deprecated:** Use [format](class_spinbox.md) instead.

Adds the specified prefix string before the numerical value of the **SpinBox**. This is used only if [format](class_spinbox.md) is empty.

----

[bool](class_bool.md) **select_all_on_focus** = `false` [🔗](class_spinbox.md)

- |void| **set_select_all_on_focus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_select_all_on_focus**()

If `true`, the **SpinBox** will select the whole text when the [LineEdit](class_lineedit.md) gains focus. Clicking the up and down arrows won't trigger this behavior.

----

[String](class_string.md) **suffix** = `""` [🔗](class_spinbox.md)

- |void| **set_suffix**(value\: [String](class_string.md))
- [String](class_string.md) **get_suffix**()

**Deprecated:** Use [format](class_spinbox.md) instead.

Adds the specified suffix string after the numerical value of the **SpinBox**. This is used only if [format](class_spinbox.md) is empty.

----

[bool](class_bool.md) **update_on_text_changed** = `false` [🔗](class_spinbox.md)

- |void| **set_update_on_text_changed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_update_on_text_changed**()

Sets the value of the [Range](class_range.md) for this **SpinBox** when the [LineEdit](class_lineedit.md) text is *changed* instead of *submitted*. See [LineEdit.text_changed](class_lineedit.md) and [LineEdit.text_submitted](class_lineedit.md).

**Note:** If set to `true`, this will interfere with entering mathematical expressions in the **SpinBox**. The **SpinBox** will try to evaluate the expression as you type, which means symbols like a trailing `+` are removed immediately by the expression being evaluated.

----

## Method Descriptions

|void| **apply**() [🔗](class_spinbox.md)

Applies the current value of this **SpinBox**. This is equivalent to pressing `Enter` while editing the [LineEdit](class_lineedit.md) used by the **SpinBox**. This will cause [LineEdit.text_submitted](class_lineedit.md) to be emitted and its currently contained expression to be evaluated.

----

[LineEdit](class_lineedit.md) **get_line_edit**() [🔗](class_spinbox.md)

Returns the [LineEdit](class_lineedit.md) instance from this **SpinBox**. You can use it to access properties and methods of [LineEdit](class_lineedit.md).

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

## Theme Property Descriptions

[Color](class_color.md) **down_disabled_icon_modulate** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_spinbox.md)

Down button icon modulation color, when the button is disabled.

----

[Color](class_color.md) **down_hover_icon_modulate** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_spinbox.md)

Down button icon modulation color, when the button is hovered.

----

[Color](class_color.md) **down_icon_modulate** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_spinbox.md)

Down button icon modulation color.

----

[Color](class_color.md) **down_pressed_icon_modulate** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_spinbox.md)

Down button icon modulation color, when the button is being pressed.

----

[Color](class_color.md) **up_disabled_icon_modulate** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_spinbox.md)

Up button icon modulation color, when the button is disabled.

----

[Color](class_color.md) **up_hover_icon_modulate** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_spinbox.md)

Up button icon modulation color, when the button is hovered.

----

[Color](class_color.md) **up_icon_modulate** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_spinbox.md)

Up button icon modulation color.

----

[Color](class_color.md) **up_pressed_icon_modulate** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_spinbox.md)

Up button icon modulation color, when the button is being pressed.

----

[int](class_int.md) **buttons_vertical_separation** = `0` [🔗](class_spinbox.md)

Vertical separation between the up and down buttons.

----

[int](class_int.md) **buttons_width** = `16` [🔗](class_spinbox.md)

Width of the up and down buttons. If smaller than any icon set on the buttons, the respective icon may overlap neighboring elements. If smaller than `0`, the width is automatically adjusted from the icon size.

----

[int](class_int.md) **field_and_buttons_separation** = `2` [🔗](class_spinbox.md)

Width of the horizontal separation between the text input field ([LineEdit](class_lineedit.md)) and the buttons.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_spinbox.md)

The maximum allowed width of the **SpinBox**'s up and down icons. The height is adjusted according to the icon's ratio.

----

[int](class_int.md) **set_min_buttons_width_from_icons** = `1` [🔗](class_spinbox.md)

If not `0`, the minimum button width corresponds to the widest of all icons set on those buttons, even if [buttons_width](class_spinbox.md) is smaller.

----

[Texture2D](class_texture2d.md) **down** [🔗](class_spinbox.md)

Down button icon, displayed in the middle of the down (value-decreasing) button.

----

[Texture2D](class_texture2d.md) **down_disabled** [🔗](class_spinbox.md)

Down button icon when the button is disabled.

----

[Texture2D](class_texture2d.md) **down_hover** [🔗](class_spinbox.md)

Down button icon when the button is hovered.

----

[Texture2D](class_texture2d.md) **down_pressed** [🔗](class_spinbox.md)

Down button icon when the button is being pressed.

----

[Texture2D](class_texture2d.md) **up** [🔗](class_spinbox.md)

Up button icon, displayed in the middle of the up (value-increasing) button.

----

[Texture2D](class_texture2d.md) **up_disabled** [🔗](class_spinbox.md)

Up button icon when the button is disabled.

----

[Texture2D](class_texture2d.md) **up_hover** [🔗](class_spinbox.md)

Up button icon when the button is hovered.

----

[Texture2D](class_texture2d.md) **up_pressed** [🔗](class_spinbox.md)

Up button icon when the button is being pressed.

----

[Texture2D](class_texture2d.md) **updown** [🔗](class_spinbox.md)

Single texture representing both the up and down buttons icons. It is displayed in the middle of the buttons and does not change upon interaction. If a valid icon is assigned, it will replace [up](class_spinbox.md) and [down](class_spinbox.md).

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_spinbox.md)

Played when this **SpinBox** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **pressed_disabled_sound** [🔗](class_spinbox.md)

Played when the up or down button is pressed while the **SpinBox** is disabled due to [editable](class_spinbox.md) being `false`.

----

[AudioStream](class_audiostream.md) **pressed_sound** [🔗](class_spinbox.md)

Played when the up or down button is pressed.

----

[StyleBox](class_stylebox.md) **down_background** [🔗](class_spinbox.md)

Background style of the down button.

----

[StyleBox](class_stylebox.md) **down_background_disabled** [🔗](class_spinbox.md)

Background style of the down button when disabled.

----

[StyleBox](class_stylebox.md) **down_background_hovered** [🔗](class_spinbox.md)

Background style of the down button when hovered.

----

[StyleBox](class_stylebox.md) **down_background_pressed** [🔗](class_spinbox.md)

Background style of the down button when being pressed.

----

[StyleBox](class_stylebox.md) **field_and_buttons_separator** [🔗](class_spinbox.md)

[StyleBox](class_stylebox.md) drawn in the space occupied by the separation between the input field and the buttons.

----

[StyleBox](class_stylebox.md) **up_background** [🔗](class_spinbox.md)

Background style of the up button.

----

[StyleBox](class_stylebox.md) **up_background_disabled** [🔗](class_spinbox.md)

Background style of the up button when disabled.

----

[StyleBox](class_stylebox.md) **up_background_hovered** [🔗](class_spinbox.md)

Background style of the up button when hovered.

----

[StyleBox](class_stylebox.md) **up_background_pressed** [🔗](class_spinbox.md)

Background style of the up button when being pressed.

----

[StyleBox](class_stylebox.md) **up_down_buttons_separator** [🔗](class_spinbox.md)

[StyleBox](class_stylebox.md) drawn in the space occupied by the separation between the up and down buttons.
