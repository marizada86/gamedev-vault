---
title: "Button"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_button.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_button.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_button.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca10a4e0d6abc40c45efc84c49cda4d61f88664db8c05967cce43731c3f2e52b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Button

**Inherits:** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CheckBox](class_checkbox.md), [CheckButton](class_checkbutton.md), [ColorPickerButton](class_colorpickerbutton.md), [MenuButton](class_menubutton.md), [OptionButton](class_optionbutton.md)

A themed button that can contain text and an icon.

## Description

**Button** is the standard themed button. It can contain text and an icon, and it will display them according to the current [Theme](class_theme.md).

**Example:** Create a button and connect a method that will be called when the button is pressed:

```gdscript
func _ready():
    var button = Button.new()
    button.text = "Click me"
    button.pressed.connect(_button_pressed)
    add_child(button)

func _button_pressed():
    print("Hello world!")
```

```csharp
public override void _Ready()
{
    var button = new Button();
    button.Text = "Click me";
    button.Pressed += ButtonPressed;
    AddChild(button);
}

private void ButtonPressed()
{
    GD.Print("Hello world!");
}
```

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

**Note:** Buttons support multitouch via touch input, allowing multiple buttons to be pressed at the same time. Otherwise, mouse input is used, limiting interaction to one button press at a time.

## Tutorials

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

- [Operating System Testing Demo](https://store.godotengine.org/asset/godot-foundation/operating-system-testing-demo/)

## Properties

| [HorizontalAlignment](class_@globalscope.md) | [alignment](class_button.md) | `1` |
| --- | --- | --- |
| [AutowrapMode](class_textserver.md) | [autowrap_mode](class_button.md) | `0` |
| \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] | [autowrap_trim_flags](class_button.md) | `128` |
| [bool](class_bool.md) | [clip_text](class_button.md) | `false` |
| [bool](class_bool.md) | [expand_icon](class_button.md) | `false` |
| [bool](class_bool.md) | [flat](class_button.md) | `false` |
| [Texture2D](class_texture2d.md) | [icon](class_button.md) |  |
| [HorizontalAlignment](class_@globalscope.md) | [icon_alignment](class_button.md) | `0` |
| [String](class_string.md) | [language](class_button.md) | `""` |
| [String](class_string.md) | [text](class_button.md) | `""` |
| [TextDirection](class_control.md) | [text_direction](class_button.md) | `0` |
| [OverrunBehavior](class_textserver.md) | [text_overrun_behavior](class_button.md) | `0` |
| [VerticalAlignment](class_@globalscope.md) | [vertical_icon_alignment](class_button.md) | `1` |

## Theme Properties

| [Color](class_color.md) | [font_color](class_button.md) | `Color(0.875, 0.875, 0.875, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_disabled_color](class_button.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_focus_color](class_button.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hover_color](class_button.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hover_pressed_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_outline_color](class_button.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_pressed_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_disabled_color](class_button.md) | `Color(1, 1, 1, 0.4)` |
| [Color](class_color.md) | [icon_focus_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_hover_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_hover_pressed_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_normal_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [icon_pressed_color](class_button.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [align_to_largest_stylebox](class_button.md) | `0` |
| [int](class_int.md) | [h_separation](class_button.md) | `4` |
| [int](class_int.md) | [icon_max_width](class_button.md) | `0` |
| [int](class_int.md) | [line_spacing](class_button.md) | `0` |
| [int](class_int.md) | [outline_size](class_button.md) | `0` |
| [Font](class_font.md) | [font](class_button.md) |  |
| [int](class_int.md) | [font_size](class_button.md) |  |
| [Texture2D](class_texture2d.md) | [icon](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [disabled](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [disabled_mirrored](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [hover](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [hover_mirrored](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [hover_pressed](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [hover_pressed_mirrored](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [normal](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [normal_mirrored](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [pressed](class_button.md) |  |
| [StyleBox](class_stylebox.md) | [pressed_mirrored](class_button.md) |  |

----

## Property Descriptions

[HorizontalAlignment](class_@globalscope.md) **alignment** = `1` [🔗](class_button.md)

- |void| **set_text_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_text_alignment**()

Text alignment policy for the button's text.

----

[AutowrapMode](class_textserver.md) **autowrap_mode** = `0` [🔗](class_button.md)

- |void| **set_autowrap_mode**(value\: [AutowrapMode](class_textserver.md))
- [AutowrapMode](class_textserver.md) **get_autowrap_mode**()

If set to something other than [TextServer.AUTOWRAP_OFF](class_textserver.md), the text gets wrapped inside the node's bounding rectangle.

----

|bitfield|\[[LineBreakFlag](class_textserver.md)\] **autowrap_trim_flags** = `128` [🔗](class_button.md)

- |void| **set_autowrap_trim_flags**(value\: |bitfield|\[[LineBreakFlag](class_textserver.md)\])
- |bitfield|\[[LineBreakFlag](class_textserver.md)\] **get_autowrap_trim_flags**()

Autowrap space trimming flags. See [TextServer.BREAK_TRIM_START_EDGE_SPACES](class_textserver.md) and [TextServer.BREAK_TRIM_END_EDGE_SPACES](class_textserver.md) for more info.

----

[bool](class_bool.md) **clip_text** = `false` [🔗](class_button.md)

- |void| **set_clip_text**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_clip_text**()

If `true`, text that is too large to fit the button is clipped horizontally. If `false`, the button will always be wide enough to hold the text. The text is not vertically clipped, and the button's height is not affected by this property.

----

[bool](class_bool.md) **expand_icon** = `false` [🔗](class_button.md)

- |void| **set_expand_icon**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_expand_icon**()

When enabled, the button's icon will expand/shrink to fit the button's size while keeping its aspect. See also [icon_max_width](class_button.md).

----

[bool](class_bool.md) **flat** = `false` [🔗](class_button.md)

- |void| **set_flat**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flat**()

Flat buttons don't display decoration.

----

[Texture2D](class_texture2d.md) **icon** [🔗](class_button.md)

- |void| **set_button_icon**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_button_icon**()

Button's icon, if text is present the icon will be placed before the text.

To edit margin and spacing of the icon, use [h_separation](class_button.md) theme property and `content_margin_*` properties of the used [StyleBox](class_stylebox.md)es.

----

[HorizontalAlignment](class_@globalscope.md) **icon_alignment** = `0` [🔗](class_button.md)

- |void| **set_icon_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_icon_alignment**()

Specifies if the icon should be aligned horizontally to the left, right, or center of a button. Uses the same [HorizontalAlignment](class_@globalscope.md) constants as the text alignment. If centered horizontally and vertically, text will draw on top of the icon.

----

[String](class_string.md) **language** = `""` [🔗](class_button.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[String](class_string.md) **text** = `""` [🔗](class_button.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The button's text that will be displayed inside the button's area.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_button.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

[OverrunBehavior](class_textserver.md) **text_overrun_behavior** = `0` [🔗](class_button.md)

- |void| **set_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**()

Sets the clipping behavior when the text exceeds the node's bounding rectangle.

----

[VerticalAlignment](class_@globalscope.md) **vertical_icon_alignment** = `1` [🔗](class_button.md)

- |void| **set_vertical_icon_alignment**(value\: [VerticalAlignment](class_@globalscope.md))
- [VerticalAlignment](class_@globalscope.md) **get_vertical_icon_alignment**()

Specifies if the icon should be aligned vertically to the top, bottom, or center of a button. Uses the same [VerticalAlignment](class_@globalscope.md) constants as the text alignment. If centered horizontally and vertically, text will draw on top of the icon.

----

## Theme Property Descriptions

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_button.md)

Default text [Color](class_color.md) of the **Button**.

----

[Color](class_color.md) **font_disabled_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_button.md)

Text [Color](class_color.md) used when the **Button** is disabled.

----

[Color](class_color.md) **font_focus_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_button.md)

Text [Color](class_color.md) used when the **Button** is focused. Only replaces the normal text color of the button. Disabled, hovered, and pressed states take precedence over this color.

----

[Color](class_color.md) **font_hover_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_button.md)

Text [Color](class_color.md) used when the **Button** is being hovered.

----

[Color](class_color.md) **font_hover_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Text [Color](class_color.md) used when the **Button** is being hovered and pressed.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_button.md)

The tint of text outline of the **Button**.

----

[Color](class_color.md) **font_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Text [Color](class_color.md) used when the **Button** is being pressed.

----

[Color](class_color.md) **icon_disabled_color** = `Color(1, 1, 1, 0.4)` [🔗](class_button.md)

Icon modulate [Color](class_color.md) used when the **Button** is disabled.

----

[Color](class_color.md) **icon_focus_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Icon modulate [Color](class_color.md) used when the **Button** is focused. Only replaces the normal modulate color of the button. Disabled, hovered, and pressed states take precedence over this color.

----

[Color](class_color.md) **icon_hover_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Icon modulate [Color](class_color.md) used when the **Button** is being hovered.

----

[Color](class_color.md) **icon_hover_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Icon modulate [Color](class_color.md) used when the **Button** is being hovered and pressed.

----

[Color](class_color.md) **icon_normal_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Default icon modulate [Color](class_color.md) of the **Button**.

----

[Color](class_color.md) **icon_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_button.md)

Icon modulate [Color](class_color.md) used when the **Button** is being pressed.

----

[int](class_int.md) **align_to_largest_stylebox** = `0` [🔗](class_button.md)

This constant acts as a boolean. If `true`, the minimum size of the button and text/icon alignment is always based on the largest stylebox margins, otherwise it's based on the current button state stylebox margins.

----

[int](class_int.md) **h_separation** = `4` [🔗](class_button.md)

The horizontal space between **Button**'s icon and text. Negative values will be treated as `0` when used.

----

[int](class_int.md) **icon_max_width** = `0` [🔗](class_button.md)

The maximum allowed width of the **Button**'s icon. This limit is applied on top of the default size of the icon, or its expanded size if [expand_icon](class_button.md) is `true`. The height is adjusted according to the icon's ratio. If the button has additional icons (e.g. [CheckBox](class_checkbox.md)), they will also be limited.

----

[int](class_int.md) **line_spacing** = `0` [🔗](class_button.md)

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_button.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_button.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[Font](class_font.md) **font** [🔗](class_button.md)

[Font](class_font.md) of the **Button**'s text.

----

[int](class_int.md) **font_size** [🔗](class_button.md)

Font size of the **Button**'s text.

----

[Texture2D](class_texture2d.md) **icon** [🔗](class_button.md)

Default icon for the **Button**. Appears only if [icon](class_button.md) is not assigned.

----

[StyleBox](class_stylebox.md) **disabled** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is disabled.

----

[StyleBox](class_stylebox.md) **disabled_mirrored** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is disabled (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is focused. The [focus](class_button.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md), so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **hover** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is being hovered.

----

[StyleBox](class_stylebox.md) **hover_mirrored** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is being hovered (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **hover_pressed** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is being pressed and hovered at the same time.

----

[StyleBox](class_stylebox.md) **hover_pressed_mirrored** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is being pressed and hovered at the same time (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **normal** [🔗](class_button.md)

Default [StyleBox](class_stylebox.md) for the **Button**.

----

[StyleBox](class_stylebox.md) **normal_mirrored** [🔗](class_button.md)

Default [StyleBox](class_stylebox.md) for the **Button** (for right-to-left layouts).

----

[StyleBox](class_stylebox.md) **pressed** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is being pressed.

----

[StyleBox](class_stylebox.md) **pressed_mirrored** [🔗](class_button.md)

[StyleBox](class_stylebox.md) used when the **Button** is being pressed (for right-to-left layouts).
