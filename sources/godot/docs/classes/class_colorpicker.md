---
title: "ColorPicker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_colorpicker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_colorpicker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_colorpicker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 55ccc53a9f158454d3403750d7ff9b7cf4607e07c466608a7558b92a843e2336
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ColorPicker

**Inherits:** [VBoxContainer](class_vboxcontainer.md) **<** [BoxContainer](class_boxcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A widget that provides an interface for selecting or modifying a color.

## Description

A widget that provides an interface for selecting or modifying a color. It can optionally provide functionalities like a color sampler (eyedropper), color modes, and presets.

**Note:** This control is the color picker widget itself. You can use a [ColorPickerButton](class_colorpickerbutton.md) instead if you need a button that brings up a **ColorPicker** in a popup.

## Tutorials

- [Tween Interpolation Demo](https://store.godotengine.org/asset/godot-foundation/tween-interpolation-demo/)

## Properties

| [bool](class_bool.md) | [can_add_swatches](class_colorpicker.md) | `true` |
| --- | --- | --- |
| [Color](class_color.md) | [color](class_colorpicker.md) | `Color(1, 1, 1, 1)` |
| [ColorModeType](class_colorpicker.md) | [color_mode](class_colorpicker.md) | `0` |
| [bool](class_bool.md) | [color_modes_visible](class_colorpicker.md) | `true` |
| [bool](class_bool.md) | [deferred_mode](class_colorpicker.md) | `false` |
| [bool](class_bool.md) | [edit_alpha](class_colorpicker.md) | `true` |
| [bool](class_bool.md) | [edit_intensity](class_colorpicker.md) | `true` |
| [bool](class_bool.md) | [hex_visible](class_colorpicker.md) | `true` |
| [PickerShapeType](class_colorpicker.md) | [picker_shape](class_colorpicker.md) | `0` |
| [bool](class_bool.md) | [presets_visible](class_colorpicker.md) | `true` |
| [bool](class_bool.md) | [sampler_visible](class_colorpicker.md) | `true` |
| [bool](class_bool.md) | [sliders_visible](class_colorpicker.md) | `true` |

## Methods

| \|void\| | [add_preset](class_colorpicker.md)(color\: [Color](class_color.md)) |
| --- | --- |
| \|void\| | [add_recent_preset](class_colorpicker.md)(color\: [Color](class_color.md)) |
| \|void\| | [erase_preset](class_colorpicker.md)(color\: [Color](class_color.md)) |
| \|void\| | [erase_recent_preset](class_colorpicker.md)(color\: [Color](class_color.md)) |
| [PackedColorArray](class_packedcolorarray.md) | [get_presets](class_colorpicker.md)() \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [get_recent_presets](class_colorpicker.md)() \|const\| |

## Theme Properties

| [Color](class_color.md) | [focused_not_editing_cursor_color](class_colorpicker.md) | `Color(1, 1, 1, 0.275)` |
| --- | --- | --- |
| [int](class_int.md) | [center_slider_grabbers](class_colorpicker.md) | `1` |
| [int](class_int.md) | [h_width](class_colorpicker.md) | `30` |
| [int](class_int.md) | [label_width](class_colorpicker.md) | `10` |
| [int](class_int.md) | [margin](class_colorpicker.md) | `4` |
| [int](class_int.md) | [sv_height](class_colorpicker.md) | `256` |
| [int](class_int.md) | [sv_width](class_colorpicker.md) | `256` |
| [Texture2D](class_texture2d.md) | [add_preset](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [bar_arrow](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [color_copy](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [color_hue](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [color_script](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [expanded_arrow](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [folded_arrow](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [menu_option](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [overbright_indicator](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [picker_cursor](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [picker_cursor_bg](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [sample_bg](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [sample_revert](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [screen_picker](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [shape_circle](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [shape_rect](class_colorpicker.md) |  |
| [Texture2D](class_texture2d.md) | [shape_rect_wheel](class_colorpicker.md) |  |
| [StyleBox](class_stylebox.md) | [picker_focus_circle](class_colorpicker.md) |  |
| [StyleBox](class_stylebox.md) | [picker_focus_rectangle](class_colorpicker.md) |  |
| [StyleBox](class_stylebox.md) | [sample_focus](class_colorpicker.md) |  |

----

## Signals

**color_changed**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Emitted when the color is changed.

----

**preset_added**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Emitted when a preset is added.

----

**preset_removed**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Emitted when a preset is removed.

----

## Enumerations

enum **ColorModeType**: [🔗](class_colorpicker.md)

[ColorModeType](class_colorpicker.md) **MODE_RGB** = `0`

Allows editing the color with Red/Green/Blue sliders in sRGB color space.

[ColorModeType](class_colorpicker.md) **MODE_HSV** = `1`

Allows editing the color with Hue/Saturation/Value sliders.

[ColorModeType](class_colorpicker.md) **MODE_RAW** = `2`

**Deprecated:** This is replaced by [MODE_LINEAR](class_colorpicker.md).

[ColorModeType](class_colorpicker.md) **MODE_LINEAR** = `2`

Allows editing the color with Red/Green/Blue sliders in linear color space.

[ColorModeType](class_colorpicker.md) **MODE_OKHSL** = `3`

Allows editing the color with Hue/Saturation/Lightness sliders.

OKHSL is a new color space similar to HSL but that better match perception by leveraging the Oklab color space which is designed to be simple to use, while doing a good job at predicting perceived lightness, chroma and hue.

[Okhsv and Okhsl color spaces](https://bottosson.github.io/posts/colorpicker/)

----

enum **PickerShapeType**: [🔗](class_colorpicker.md)

[PickerShapeType](class_colorpicker.md) **SHAPE_HSV_RECTANGLE** = `0`

HSV Color Model rectangle color space.

[PickerShapeType](class_colorpicker.md) **SHAPE_HSV_WHEEL** = `1`

HSV Color Model rectangle color space with a wheel.

[PickerShapeType](class_colorpicker.md) **SHAPE_VHS_CIRCLE** = `2`

HSV Color Model circle color space. Use Saturation as a radius.

[PickerShapeType](class_colorpicker.md) **SHAPE_OKHSL_CIRCLE** = `3`

HSL OK Color Model circle color space.

[PickerShapeType](class_colorpicker.md) **SHAPE_NONE** = `4`

The color space shape and the shape select button are hidden. Can't be selected from the shapes popup.

[PickerShapeType](class_colorpicker.md) **SHAPE_OK_HS_RECTANGLE** = `5`

OKHSL Color Model rectangle with constant lightness.

[PickerShapeType](class_colorpicker.md) **SHAPE_OK_HL_RECTANGLE** = `6`

OKHSL Color Model rectangle with constant saturation.

----

## Property Descriptions

[bool](class_bool.md) **can_add_swatches** = `true` [🔗](class_colorpicker.md)

- |void| **set_can_add_swatches**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_swatches_enabled**()

If `true`, it's possible to add presets under Swatches. If `false`, the button to add presets is disabled.

----

[Color](class_color.md) **color** = `Color(1, 1, 1, 1)` [🔗](class_colorpicker.md)

- |void| **set_pick_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_pick_color**()

The currently selected color.

----

[ColorModeType](class_colorpicker.md) **color_mode** = `0` [🔗](class_colorpicker.md)

- |void| **set_color_mode**(value\: [ColorModeType](class_colorpicker.md))
- [ColorModeType](class_colorpicker.md) **get_color_mode**()

The currently selected color mode.

----

[bool](class_bool.md) **color_modes_visible** = `true` [🔗](class_colorpicker.md)

- |void| **set_modes_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_modes_visible**()

If `true`, the color mode buttons are visible.

----

[bool](class_bool.md) **deferred_mode** = `false` [🔗](class_colorpicker.md)

- |void| **set_deferred_mode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deferred_mode**()

If `true`, the color will apply only after the user releases the mouse button, otherwise it will apply immediately even in mouse motion event (which can cause performance issues).

----

[bool](class_bool.md) **edit_alpha** = `true` [🔗](class_colorpicker.md)

- |void| **set_edit_alpha**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editing_alpha**()

If `true`, shows an alpha channel slider (opacity).

----

[bool](class_bool.md) **edit_intensity** = `true` [🔗](class_colorpicker.md)

- |void| **set_edit_intensity**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editing_intensity**()

If `true`, shows an intensity slider. The intensity is applied as follows: convert the color to linear encoding, multiply it by `2 ** intensity`, and then convert it back to nonlinear sRGB encoding.

----

[bool](class_bool.md) **hex_visible** = `true` [🔗](class_colorpicker.md)

- |void| **set_hex_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hex_visible**()

If `true`, the hex color code input field is visible.

----

[PickerShapeType](class_colorpicker.md) **picker_shape** = `0` [🔗](class_colorpicker.md)

- |void| **set_picker_shape**(value\: [PickerShapeType](class_colorpicker.md))
- [PickerShapeType](class_colorpicker.md) **get_picker_shape**()

The shape of the color space view.

----

[bool](class_bool.md) **presets_visible** = `true` [🔗](class_colorpicker.md)

- |void| **set_presets_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_presets_visible**()

If `true`, the Swatches and Recent Colors presets are visible.

----

[bool](class_bool.md) **sampler_visible** = `true` [🔗](class_colorpicker.md)

- |void| **set_sampler_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_sampler_visible**()

If `true`, the color sampler and color preview are visible.

----

[bool](class_bool.md) **sliders_visible** = `true` [🔗](class_colorpicker.md)

- |void| **set_sliders_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **are_sliders_visible**()

If `true`, the color sliders are visible.

----

## Method Descriptions

|void| **add_preset**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Adds the given color to a list of color presets. The presets are displayed in the color picker and the user will be able to select them.

**Note:** The presets list is only for *this* color picker.

----

|void| **add_recent_preset**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Adds the given color to a list of color recent presets so that it can be picked later. Recent presets are the colors that were picked recently, a new preset is automatically created and added to recent presets when you pick a new color.

**Note:** The recent presets list is only for *this* color picker.

----

|void| **erase_preset**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Removes the given color from the list of color presets of this color picker.

----

|void| **erase_recent_preset**(color\: [Color](class_color.md)) [🔗](class_colorpicker.md)

Removes the given color from the list of color recent presets of this color picker.

----

[PackedColorArray](class_packedcolorarray.md) **get_presets**() |const| [🔗](class_colorpicker.md)

Returns the list of colors in the presets of the color picker.

----

[PackedColorArray](class_packedcolorarray.md) **get_recent_presets**() |const| [🔗](class_colorpicker.md)

Returns the list of colors in the recent presets of the color picker.

----

## Theme Property Descriptions

[Color](class_color.md) **focused_not_editing_cursor_color** = `Color(1, 1, 1, 0.275)` [🔗](class_colorpicker.md)

Color of rectangle or circle drawn when a picker shape part is focused but not editable via keyboard or joypad. Displayed *over* the picker shape, so a partially transparent color should be used to ensure the picker shape remains visible.

----

[int](class_int.md) **center_slider_grabbers** = `1` [🔗](class_colorpicker.md)

Overrides the [Slider.center_grabber](class_slider.md) theme property of the sliders.

----

[int](class_int.md) **h_width** = `30` [🔗](class_colorpicker.md)

The width of the hue selection slider.

----

[int](class_int.md) **label_width** = `10` [🔗](class_colorpicker.md)

The minimum width of the color labels next to sliders.

----

[int](class_int.md) **margin** = `4` [🔗](class_colorpicker.md)

The margin around the **ColorPicker**.

----

[int](class_int.md) **sv_height** = `256` [🔗](class_colorpicker.md)

The height of the saturation-value selection box.

----

[int](class_int.md) **sv_width** = `256` [🔗](class_colorpicker.md)

The width of the saturation-value selection box.

----

[Texture2D](class_texture2d.md) **add_preset** [🔗](class_colorpicker.md)

The icon for the "Add Preset" button.

----

[Texture2D](class_texture2d.md) **bar_arrow** [🔗](class_colorpicker.md)

The texture for the arrow grabber.

----

[Texture2D](class_texture2d.md) **color_copy** [🔗](class_colorpicker.md)

The icon for the button that copies the color in text format to the clipboard.

----

[Texture2D](class_texture2d.md) **color_hue** [🔗](class_colorpicker.md)

Custom texture for the hue selection slider on the right.

----

[Texture2D](class_texture2d.md) **color_script** [🔗](class_colorpicker.md)

The icon for the button that switches color text to hexadecimal.

----

[Texture2D](class_texture2d.md) **expanded_arrow** [🔗](class_colorpicker.md)

The icon for color preset drop down menu when expanded.

----

[Texture2D](class_texture2d.md) **folded_arrow** [🔗](class_colorpicker.md)

The icon for color preset drop down menu when folded.

----

[Texture2D](class_texture2d.md) **menu_option** [🔗](class_colorpicker.md)

The icon for color preset option menu.

----

[Texture2D](class_texture2d.md) **overbright_indicator** [🔗](class_colorpicker.md)

The indicator used to signalize that the color value is outside the 0-1 range.

----

[Texture2D](class_texture2d.md) **picker_cursor** [🔗](class_colorpicker.md)

The image displayed over the color box/circle (depending on the [picker_shape](class_colorpicker.md)), marking the currently selected color.

----

[Texture2D](class_texture2d.md) **picker_cursor_bg** [🔗](class_colorpicker.md)

The fill image displayed behind the picker cursor.

----

[Texture2D](class_texture2d.md) **sample_bg** [🔗](class_colorpicker.md)

Background panel for the color preview box (visible when the color is translucent).

----

[Texture2D](class_texture2d.md) **sample_revert** [🔗](class_colorpicker.md)

The icon for the revert button (visible on the middle of the "old" color when it differs from the currently selected color). This icon is modulated with a dark color if the "old" color is bright enough, so the icon should be bright to ensure visibility in both scenarios.

----

[Texture2D](class_texture2d.md) **screen_picker** [🔗](class_colorpicker.md)

The icon for the screen color picker button.

----

[Texture2D](class_texture2d.md) **shape_circle** [🔗](class_colorpicker.md)

The icon for circular picker shapes.

----

[Texture2D](class_texture2d.md) **shape_rect** [🔗](class_colorpicker.md)

The icon for rectangular picker shapes.

----

[Texture2D](class_texture2d.md) **shape_rect_wheel** [🔗](class_colorpicker.md)

The icon for rectangular wheel picker shapes.

----

[StyleBox](class_stylebox.md) **picker_focus_circle** [🔗](class_colorpicker.md)

The [StyleBox](class_stylebox.md) used when the circle-shaped part of the picker is focused. Displayed *over* the picker shape, so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the picker shape remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **picker_focus_rectangle** [🔗](class_colorpicker.md)

The [StyleBox](class_stylebox.md) used when the rectangle-shaped part of the picker is focused. Displayed *over* the picker shape, so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the picker shape remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **sample_focus** [🔗](class_colorpicker.md)

The [StyleBox](class_stylebox.md) used for the old color sample part when it is focused. Displayed *over* the sample, so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the picker shape remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.
