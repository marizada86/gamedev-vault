---
title: "LinkButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_linkbutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_linkbutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_linkbutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a5eef22f38e8528bb0df35d95f9b1695ce4ad6b5dbf38658230ddf59f1e89911
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LinkButton

**Inherits:** [BaseButton](class_basebutton.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A button that represents a link.

## Description

A button that represents a link. This type of button is primarily used for interactions that cause a context change (like linking to a web page).

See also [BaseButton](class_basebutton.md) which contains common properties and methods associated with this node.

## Properties

| [String](class_string.md) | [ellipsis_char](class_linkbutton.md) | `"…"` |
| --- | --- | --- |
| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| [String](class_string.md) | [language](class_linkbutton.md) | `""` |
| [CursorShape](class_control.md) | mouse_default_cursor_shape | `2` (overrides [Control](class_control.md)) |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_linkbutton.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_linkbutton.md) | `[]` |
| [String](class_string.md) | [text](class_linkbutton.md) | `""` |
| [TextDirection](class_control.md) | [text_direction](class_linkbutton.md) | `0` |
| [OverrunBehavior](class_textserver.md) | [text_overrun_behavior](class_linkbutton.md) | `0` |
| [UnderlineMode](class_linkbutton.md) | [underline](class_linkbutton.md) | `0` |
| [String](class_string.md) | [uri](class_linkbutton.md) | `""` |

## Theme Properties

| [Color](class_color.md) | [font_color](class_linkbutton.md) | `Color(0.875, 0.875, 0.875, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_disabled_color](class_linkbutton.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_focus_color](class_linkbutton.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hover_color](class_linkbutton.md) | `Color(0.95, 0.95, 0.95, 1)` |
| [Color](class_color.md) | [font_hover_pressed_color](class_linkbutton.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_outline_color](class_linkbutton.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_pressed_color](class_linkbutton.md) | `Color(1, 1, 1, 1)` |
| [int](class_int.md) | [outline_size](class_linkbutton.md) | `0` |
| [int](class_int.md) | [underline_spacing](class_linkbutton.md) | `2` |
| [Font](class_font.md) | [font](class_linkbutton.md) |  |
| [int](class_int.md) | [font_size](class_linkbutton.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_linkbutton.md) |  |

----

## Enumerations

enum **UnderlineMode**: [🔗](class_linkbutton.md)

[UnderlineMode](class_linkbutton.md) **UNDERLINE_MODE_ALWAYS** = `0`

The LinkButton will always show an underline at the bottom of its text.

[UnderlineMode](class_linkbutton.md) **UNDERLINE_MODE_ON_HOVER** = `1`

The LinkButton will show an underline at the bottom of its text when the mouse cursor is over it.

[UnderlineMode](class_linkbutton.md) **UNDERLINE_MODE_NEVER** = `2`

The LinkButton will never show an underline at the bottom of its text.

----

## Property Descriptions

[String](class_string.md) **ellipsis_char** = `"…"` [🔗](class_linkbutton.md)

- |void| **set_ellipsis_char**(value\: [String](class_string.md))
- [String](class_string.md) **get_ellipsis_char**()

Ellipsis character used for text clipping.

----

[String](class_string.md) **language** = `""` [🔗](class_linkbutton.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_linkbutton.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_linkbutton.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[String](class_string.md) **text** = `""` [🔗](class_linkbutton.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The button's text that will be displayed inside the button's area.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_linkbutton.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

[OverrunBehavior](class_textserver.md) **text_overrun_behavior** = `0` [🔗](class_linkbutton.md)

- |void| **set_text_overrun_behavior**(value\: [OverrunBehavior](class_textserver.md))
- [OverrunBehavior](class_textserver.md) **get_text_overrun_behavior**()

Sets the clipping behavior when the text exceeds the node's bounding rectangle.

----

[UnderlineMode](class_linkbutton.md) **underline** = `0` [🔗](class_linkbutton.md)

- |void| **set_underline_mode**(value\: [UnderlineMode](class_linkbutton.md))
- [UnderlineMode](class_linkbutton.md) **get_underline_mode**()

The underline mode to use for the text.

----

[String](class_string.md) **uri** = `""` [🔗](class_linkbutton.md)

- |void| **set_uri**(value\: [String](class_string.md))
- [String](class_string.md) **get_uri**()

The [URI](https://en.wikipedia.org/wiki/Uniform_Resource_Identifier) for this **LinkButton**. If set to a valid URI, pressing the button opens the URI using the operating system's default program for the protocol (via [OS.shell_open()](class_os.md)). HTTP and HTTPS URLs open the default web browser.

```gdscript
uri = "https://godotengine.org"  # Opens the URL in the default web browser.
uri = "C:\SomeFolder"  # Opens the file explorer at the given path.
uri = "C:\SomeImage.png"  # Opens the given image in the default viewing app.
```

```csharp
Uri = "https://godotengine.org"; // Opens the URL in the default web browser.
Uri = "C:\SomeFolder"; // Opens the file explorer at the given path.
Uri = "C:\SomeImage.png"; // Opens the given image in the default viewing app.
```

----

## Theme Property Descriptions

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_linkbutton.md)

Default text [Color](class_color.md) of the **LinkButton**.

----

[Color](class_color.md) **font_disabled_color** = `Color(0, 0, 0, 1)` [🔗](class_linkbutton.md)

Text [Color](class_color.md) used when the **LinkButton** is disabled.

----

[Color](class_color.md) **font_focus_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_linkbutton.md)

Text [Color](class_color.md) used when the **LinkButton** is focused. Only replaces the normal text color of the button. Disabled, hovered, and pressed states take precedence over this color.

----

[Color](class_color.md) **font_hover_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_linkbutton.md)

Text [Color](class_color.md) used when the **LinkButton** is being hovered.

----

[Color](class_color.md) **font_hover_pressed_color** = `Color(0, 0, 0, 1)` [🔗](class_linkbutton.md)

Text [Color](class_color.md) used when the **LinkButton** is being hovered and pressed.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_linkbutton.md)

The tint of text outline of the **LinkButton**.

----

[Color](class_color.md) **font_pressed_color** = `Color(1, 1, 1, 1)` [🔗](class_linkbutton.md)

Text [Color](class_color.md) used when the **LinkButton** is being pressed.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_linkbutton.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_linkbutton.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **underline_spacing** = `2` [🔗](class_linkbutton.md)

The vertical space between the baseline of text and the underline.

----

[Font](class_font.md) **font** [🔗](class_linkbutton.md)

[Font](class_font.md) of the **LinkButton**'s text.

----

[int](class_int.md) **font_size** [🔗](class_linkbutton.md)

Font size of the **LinkButton**'s text.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_linkbutton.md)

[StyleBox](class_stylebox.md) used when the **LinkButton** is focused. The [focus](class_linkbutton.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md), so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.
