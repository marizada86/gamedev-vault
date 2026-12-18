---
title: "RichTextLabel"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_richtextlabel.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_richtextlabel.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_richtextlabel.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a0e7aff17fd350a1bdb3a83c7c18075adbd6d92c72d41757dba7e73fa8a48dd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RichTextLabel

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A control for displaying text that can contain different font styles, images, and basic formatting.

## Description

A control for displaying text that can contain custom fonts, images, and basic formatting. **RichTextLabel** manages these as an internal tag stack. It also adapts itself to given width/heights.

**Note:** [newline()](class_richtextlabel.md), [push_paragraph()](class_richtextlabel.md), `"\n"`, `"\r\n"`, the `p` tag, and alignment tags start a new paragraph. Each paragraph is processed independently, in its own BiDi context. If you want to force line wrapping within a paragraph, any other line breaking character can be used, for example, Form Feed (U+000C), Next Line (U+0085), Line Separator (U+2028).

**Note:** Assignments to [text](class_richtextlabel.md) clear the tag stack and reconstruct it from the property's contents. Any edits made to [text](class_richtextlabel.md) will erase previous edits made from other manual sources such as [append_text()](class_richtextlabel.md) and the `push_*` / [pop()](class_richtextlabel.md) methods.

**Note:** RichTextLabel doesn't support entangled BBCode tags. For example, instead of using `[b]bold[i]bold italic[/b]italic[/i]`, use `[b]bold[i]bold italic[/i][/b][i]italic[/i]`.

**Note:** `push_*/pop_*` functions won't affect BBCode.

**Note:** While [bbcode_enabled](class_richtextlabel.md) is enabled, alignment tags such as `[center]` will take priority over the [horizontal_alignment](class_richtextlabel.md) setting which determines the default text alignment.

## Tutorials

- [BBCode in RichTextLabel](../tutorials/ui/bbcode_in_richtextlabel.md)

- [Rich Text Label with BBCode Demo](https://store.godotengine.org/asset/godot-foundation/rich-text-label-with-bbcode-demo/)

- [Operating System Testing Demo](https://store.godotengine.org/asset/godot-foundation/operating-system-testing-demo/)

## Properties

| [AutowrapMode](class_textserver.md) | [autowrap_mode](class_richtextlabel.md) | `3` |
| --- | --- | --- |
| \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] | [autowrap_trim_flags](class_richtextlabel.md) | `192` |
| [bool](class_bool.md) | [bbcode_enabled](class_richtextlabel.md) | `false` |
| [bool](class_bool.md) | clip_contents | `true` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [context_menu_enabled](class_richtextlabel.md) | `false` |
| [Array](class_array.md) | [custom_effects](class_richtextlabel.md) | `[]` |
| [bool](class_bool.md) | [deselect_on_focus_loss_enabled](class_richtextlabel.md) | `true` |
| [bool](class_bool.md) | [drag_and_drop_selection_enabled](class_richtextlabel.md) | `true` |
| [bool](class_bool.md) | [fit_content](class_richtextlabel.md) | `false` |
| [FocusMode](class_control.md) | focus_mode | `3` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [hint_underlined](class_richtextlabel.md) | `true` |
| [HorizontalAlignment](class_@globalscope.md) | [horizontal_alignment](class_richtextlabel.md) | `0` |
| \|bitfield\|\[[JustificationFlag](class_textserver.md)\] | [justification_flags](class_richtextlabel.md) | `163` |
| [String](class_string.md) | [language](class_richtextlabel.md) | `""` |
| [int](class_int.md) | [maximum_font_size](class_richtextlabel.md) | `60` |
| [bool](class_bool.md) | [meta_underlined](class_richtextlabel.md) | `true` |
| [int](class_int.md) | [minimum_font_size](class_richtextlabel.md) | `10` |
| [int](class_int.md) | [progress_bar_delay](class_richtextlabel.md) | `1000` |
| [bool](class_bool.md) | [resize_font_to_fit](class_richtextlabel.md) | `false` |
| \|bitfield\|\[[ResourceAccessFlag](class_richtextlabel.md)\] | [resource_access_flags](class_richtextlabel.md) | `3` |
| [bool](class_bool.md) | [scroll_active](class_richtextlabel.md) | `true` |
| [bool](class_bool.md) | [scroll_following](class_richtextlabel.md) | `false` |
| [bool](class_bool.md) | [scroll_following_visible_characters](class_richtextlabel.md) | `false` |
| [bool](class_bool.md) | [selection_enabled](class_richtextlabel.md) | `false` |
| [bool](class_bool.md) | [shortcut_keys_enabled](class_richtextlabel.md) | `true` |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_richtextlabel.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_richtextlabel.md) | `[]` |
| [int](class_int.md) | [tab_size](class_richtextlabel.md) | `4` |
| [PackedFloat32Array](class_packedfloat32array.md) | [tab_stops](class_richtextlabel.md) | `PackedFloat32Array()` |
| [String](class_string.md) | [text](class_richtextlabel.md) | `""` |
| [TextDirection](class_control.md) | [text_direction](class_richtextlabel.md) | `0` |
| [bool](class_bool.md) | [threaded](class_richtextlabel.md) | `false` |
| [VerticalAlignment](class_@globalscope.md) | [vertical_alignment](class_richtextlabel.md) | `0` |
| [int](class_int.md) | [visible_characters](class_richtextlabel.md) | `-1` |
| [VisibleCharactersBehavior](class_textserver.md) | [visible_characters_behavior](class_richtextlabel.md) | `0` |
| [float](class_float.md) | [visible_ratio](class_richtextlabel.md) | `1.0` |

## Methods

| \|void\| | [add_hr](class_richtextlabel.md)(width\: [int](class_int.md) = 90, height\: [int](class_int.md) = 2, color\: [Color](class_color.md) = Color(1, 1, 1, 1), alignment\: [HorizontalAlignment](class_@globalscope.md) = 1, width_in_percent\: [bool](class_bool.md) = true, height_in_percent\: [bool](class_bool.md) = false) |
| --- | --- |
| \|void\| | [add_image](class_richtextlabel.md)(image\: [Texture2D](class_texture2d.md), width\: [float](class_float.md) = 0, height\: [float](class_float.md) = 0, color\: [Color](class_color.md) = Color(1, 1, 1, 1), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), key\: [Variant](class_variant.md) = null, pad\: [bool](class_bool.md) = false, tooltip\: [String](class_string.md) = "", width_unit\: [ImageUnit](class_richtextlabel.md) = 0, height_unit\: [ImageUnit](class_richtextlabel.md) = 0, alt_text\: [String](class_string.md) = "") |
| \|void\| | [add_text](class_richtextlabel.md)(text\: [String](class_string.md)) |
| \|void\| | [append_text](class_richtextlabel.md)(bbcode\: [String](class_string.md)) |
| \|void\| | [clear](class_richtextlabel.md)() |
| \|void\| | [deselect](class_richtextlabel.md)() |
| [int](class_int.md) | [get_character_line](class_richtextlabel.md)(character\: [int](class_int.md)) |
| [int](class_int.md) | [get_character_paragraph](class_richtextlabel.md)(character\: [int](class_int.md)) |
| [int](class_int.md) | [get_content_height](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_content_width](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_line_count](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_line_height](class_richtextlabel.md)(line\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_line_offset](class_richtextlabel.md)(line\: [int](class_int.md)) |
| [Vector2i](class_vector2i.md) | [get_line_range](class_richtextlabel.md)(line\: [int](class_int.md)) |
| [int](class_int.md) | [get_line_width](class_richtextlabel.md)(line\: [int](class_int.md)) \|const\| |
| [PopupMenu](class_popupmenu.md) | [get_menu](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_paragraph_count](class_richtextlabel.md)() \|const\| |
| [float](class_float.md) | [get_paragraph_offset](class_richtextlabel.md)(paragraph\: [int](class_int.md)) |
| [String](class_string.md) | [get_parsed_text](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_rendered_font_size](class_richtextlabel.md)() \|const\| |
| [String](class_string.md) | [get_selected_text](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_selection_from](class_richtextlabel.md)() \|const\| |
| [float](class_float.md) | [get_selection_line_offset](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_selection_to](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_total_character_count](class_richtextlabel.md)() \|const\| |
| [VScrollBar](class_vscrollbar.md) | [get_v_scroll_bar](class_richtextlabel.md)() |
| [Rect2i](class_rect2i.md) | [get_visible_content_rect](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_visible_line_count](class_richtextlabel.md)() \|const\| |
| [int](class_int.md) | [get_visible_paragraph_count](class_richtextlabel.md)() \|const\| |
| \|void\| | [install_effect](class_richtextlabel.md)(effect\: [Variant](class_variant.md)) |
| [bool](class_bool.md) | [invalidate_paragraph](class_richtextlabel.md)(paragraph\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_finished](class_richtextlabel.md)() \|const\| |
| [bool](class_bool.md) | [is_menu_visible](class_richtextlabel.md)() \|const\| |
| [bool](class_bool.md) | [is_ready](class_richtextlabel.md)() \|const\| |
| \|void\| | [menu_option](class_richtextlabel.md)(option\: [int](class_int.md)) |
| \|void\| | [newline](class_richtextlabel.md)() |
| \|void\| | [parse_bbcode](class_richtextlabel.md)(bbcode\: [String](class_string.md)) |
| [Dictionary](class_dictionary.md) | [parse_expressions_for_values](class_richtextlabel.md)(expressions\: [PackedStringArray](class_packedstringarray.md)) |
| \|void\| | [pop](class_richtextlabel.md)() |
| \|void\| | [pop_all](class_richtextlabel.md)() |
| \|void\| | [pop_context](class_richtextlabel.md)() |
| \|void\| | [push_bgcolor](class_richtextlabel.md)(bgcolor\: [Color](class_color.md)) |
| \|void\| | [push_bold](class_richtextlabel.md)() |
| \|void\| | [push_bold_italics](class_richtextlabel.md)() |
| \|void\| | [push_cell](class_richtextlabel.md)() |
| \|void\| | [push_color](class_richtextlabel.md)(color\: [Color](class_color.md)) |
| \|void\| | [push_context](class_richtextlabel.md)() |
| \|void\| | [push_customfx](class_richtextlabel.md)(effect\: [RichTextEffect](class_richtexteffect.md), env\: [Dictionary](class_dictionary.md)) |
| \|void\| | [push_dropcap](class_richtextlabel.md)(string\: [String](class_string.md), font\: [Font](class_font.md), size\: [int](class_int.md), dropcap_margins\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), color\: [Color](class_color.md) = Color(1, 1, 1, 1), outline_size\: [int](class_int.md) = 0, outline_color\: [Color](class_color.md) = Color(0, 0, 0, 0)) |
| \|void\| | [push_fgcolor](class_richtextlabel.md)(fgcolor\: [Color](class_color.md)) |
| \|void\| | [push_font](class_richtextlabel.md)(font\: [Font](class_font.md), font_size\: [int](class_int.md) = 0) |
| \|void\| | [push_font_size](class_richtextlabel.md)(font_size\: [int](class_int.md)) |
| \|void\| | [push_hint](class_richtextlabel.md)(description\: [String](class_string.md)) |
| \|void\| | [push_indent](class_richtextlabel.md)(level\: [int](class_int.md)) |
| \|void\| | [push_italics](class_richtextlabel.md)() |
| \|void\| | [push_language](class_richtextlabel.md)(language\: [String](class_string.md)) |
| \|void\| | [push_list](class_richtextlabel.md)(level\: [int](class_int.md), type\: [ListType](class_richtextlabel.md), capitalize\: [bool](class_bool.md), bullet\: [String](class_string.md) = "•") |
| \|void\| | [push_meta](class_richtextlabel.md)(data\: [Variant](class_variant.md), underline_mode\: [MetaUnderline](class_richtextlabel.md) = 1, tooltip\: [String](class_string.md) = "") |
| \|void\| | [push_mono](class_richtextlabel.md)() |
| \|void\| | [push_normal](class_richtextlabel.md)() |
| \|void\| | [push_outline_color](class_richtextlabel.md)(color\: [Color](class_color.md)) |
| \|void\| | [push_outline_size](class_richtextlabel.md)(outline_size\: [int](class_int.md)) |
| \|void\| | [push_paragraph](class_richtextlabel.md)(alignment\: [HorizontalAlignment](class_@globalscope.md), base_direction\: [TextDirection](class_control.md) = 0, language\: [String](class_string.md) = "", st_parser\: [StructuredTextParser](class_textserver.md) = 0, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 163, tab_stops\: [PackedFloat32Array](class_packedfloat32array.md) = PackedFloat32Array()) |
| \|void\| | [push_strikethrough](class_richtextlabel.md)(color\: [Color](class_color.md) = Color(0, 0, 0, 0)) |
| \|void\| | [push_table](class_richtextlabel.md)(columns\: [int](class_int.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 0, align_to_row\: [int](class_int.md) = -1, name\: [String](class_string.md) = "") |
| \|void\| | [push_underline](class_richtextlabel.md)(color\: [Color](class_color.md) = Color(0, 0, 0, 0)) |
| \|void\| | [reload_effects](class_richtextlabel.md)() |
| [bool](class_bool.md) | [remove_paragraph](class_richtextlabel.md)(paragraph\: [int](class_int.md), no_invalidate\: [bool](class_bool.md) = false) |
| \|void\| | [scroll_to_line](class_richtextlabel.md)(line\: [int](class_int.md)) |
| \|void\| | [scroll_to_paragraph](class_richtextlabel.md)(paragraph\: [int](class_int.md)) |
| \|void\| | [scroll_to_selection](class_richtextlabel.md)() |
| \|void\| | [select_all](class_richtextlabel.md)() |
| \|void\| | [set_cell_border_color](class_richtextlabel.md)(color\: [Color](class_color.md)) |
| \|void\| | [set_cell_padding](class_richtextlabel.md)(padding\: [Rect2](class_rect2.md)) |
| \|void\| | [set_cell_row_background_color](class_richtextlabel.md)(odd_row_bg\: [Color](class_color.md), even_row_bg\: [Color](class_color.md)) |
| \|void\| | [set_cell_size_override](class_richtextlabel.md)(min_size\: [Vector2](class_vector2.md), max_size\: [Vector2](class_vector2.md)) |
| \|void\| | [set_table_column_expand](class_richtextlabel.md)(column\: [int](class_int.md), expand\: [bool](class_bool.md), ratio\: [int](class_int.md) = 1, shrink\: [bool](class_bool.md) = true) |
| \|void\| | [set_table_column_name](class_richtextlabel.md)(column\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [update_image](class_richtextlabel.md)(key\: [Variant](class_variant.md), mask\: \|bitfield\|\[[ImageUpdateMask](class_richtextlabel.md)\], image\: [Texture2D](class_texture2d.md), width\: [float](class_float.md) = 0, height\: [float](class_float.md) = 0, color\: [Color](class_color.md) = Color(1, 1, 1, 1), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), pad\: [bool](class_bool.md) = false, tooltip\: [String](class_string.md) = "", width_unit\: [ImageUnit](class_richtextlabel.md) = 0, height_unit\: [ImageUnit](class_richtextlabel.md) = 0) |

## Theme Properties

| [Color](class_color.md) | [default_color](class_richtextlabel.md) | `Color(1, 1, 1, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [font_outline_color](class_richtextlabel.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_selected_color](class_richtextlabel.md) | `Color(0, 0, 0, 0)` |
| [Color](class_color.md) | [font_shadow_color](class_richtextlabel.md) | `Color(0, 0, 0, 0)` |
| [Color](class_color.md) | [selection_color](class_richtextlabel.md) | `Color(0.1, 0.1, 1, 0.8)` |
| [Color](class_color.md) | [table_border](class_richtextlabel.md) | `Color(0, 0, 0, 0)` |
| [Color](class_color.md) | [table_even_row_bg](class_richtextlabel.md) | `Color(0, 0, 0, 0)` |
| [Color](class_color.md) | [table_odd_row_bg](class_richtextlabel.md) | `Color(0, 0, 0, 0)` |
| [int](class_int.md) | [line_separation](class_richtextlabel.md) | `0` |
| [int](class_int.md) | [outline_size](class_richtextlabel.md) | `0` |
| [int](class_int.md) | [paragraph_separation](class_richtextlabel.md) | `0` |
| [int](class_int.md) | [shadow_offset_x](class_richtextlabel.md) | `1` |
| [int](class_int.md) | [shadow_offset_y](class_richtextlabel.md) | `1` |
| [int](class_int.md) | [shadow_outline_size](class_richtextlabel.md) | `1` |
| [int](class_int.md) | [strikethrough_alpha](class_richtextlabel.md) | `50` |
| [int](class_int.md) | [table_h_separation](class_richtextlabel.md) | `3` |
| [int](class_int.md) | [table_v_separation](class_richtextlabel.md) | `3` |
| [int](class_int.md) | [text_highlight_h_padding](class_richtextlabel.md) | `3` |
| [int](class_int.md) | [text_highlight_v_padding](class_richtextlabel.md) | `3` |
| [int](class_int.md) | [underline_alpha](class_richtextlabel.md) | `50` |
| [Font](class_font.md) | [bold_font](class_richtextlabel.md) |  |
| [Font](class_font.md) | [bold_italics_font](class_richtextlabel.md) |  |
| [Font](class_font.md) | [italics_font](class_richtextlabel.md) |  |
| [Font](class_font.md) | [mono_font](class_richtextlabel.md) |  |
| [Font](class_font.md) | [normal_font](class_richtextlabel.md) |  |
| [int](class_int.md) | [bold_font_size](class_richtextlabel.md) |  |
| [int](class_int.md) | [bold_italics_font_size](class_richtextlabel.md) |  |
| [int](class_int.md) | [italics_font_size](class_richtextlabel.md) |  |
| [int](class_int.md) | [mono_font_size](class_richtextlabel.md) |  |
| [int](class_int.md) | [normal_font_size](class_richtextlabel.md) |  |
| [Texture2D](class_texture2d.md) | [horizontal_rule](class_richtextlabel.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_richtextlabel.md) |  |
| [StyleBox](class_stylebox.md) | [normal](class_richtextlabel.md) |  |

----

## Signals

**finished**() [🔗](class_richtextlabel.md)

Triggered when the document is fully loaded.

**Note:** This can happen before the text is processed for drawing. Scrolling values may not be valid until the document is drawn for the first time after this signal.

----

**meta_clicked**(meta\: [Variant](class_variant.md)) [🔗](class_richtextlabel.md)

Triggered when the user clicks on content between meta (URL) tags. If the meta is defined in BBCode, e.g. `[url={"key": "value"}]Text[/url]`, then the parameter for this signal will always be a [String](class_string.md) type. If a particular type or an object is desired, the [push_meta()](class_richtextlabel.md) method must be used to manually insert the data into the tag stack. Alternatively, you can convert the [String](class_string.md) input to the desired type based on its contents (such as calling [JSON.parse()](class_json.md) on it).

For example, the following method can be connected to [meta_clicked](class_richtextlabel.md) to open clicked URLs using the user's default web browser:

```gdscript
# This assumes RichTextLabel's `meta_clicked` signal was connected to
# the function below using the signal connection dialog.
func _richtextlabel_on_meta_clicked(meta):
    # `meta` is of Variant type, so convert it to a String to avoid script errors at run-time.
    OS.shell_open(str(meta))
```

----

**meta_hover_ended**(meta\: [Variant](class_variant.md)) [🔗](class_richtextlabel.md)

Triggers when the mouse exits a meta tag.

----

**meta_hover_started**(meta\: [Variant](class_variant.md)) [🔗](class_richtextlabel.md)

Triggers when the mouse enters a meta tag.

----

## Enumerations

enum **ListType**: [🔗](class_richtextlabel.md)

[ListType](class_richtextlabel.md) **LIST_NUMBERS** = `0`

Each list item has a number marker.

[ListType](class_richtextlabel.md) **LIST_LETTERS** = `1`

Each list item has a letter marker.

[ListType](class_richtextlabel.md) **LIST_ROMAN** = `2`

Each list item has a Roman numeral marker.

[ListType](class_richtextlabel.md) **LIST_DOTS** = `3`

Each list item has a filled circle marker.

----

enum **MenuItems**: [🔗](class_richtextlabel.md)

[MenuItems](class_richtextlabel.md) **MENU_COPY** = `0`

Copies the selected text.

[MenuItems](class_richtextlabel.md) **MENU_SELECT_ALL** = `1`

Selects the whole **RichTextLabel** text.

[MenuItems](class_richtextlabel.md) **MENU_MAX** = `2`

Represents the size of the [MenuItems](class_richtextlabel.md) enum.

----

enum **MetaUnderline**: [🔗](class_richtextlabel.md)

[MetaUnderline](class_richtextlabel.md) **META_UNDERLINE_NEVER** = `0`

The meta tag does not display an underline, even if [meta_underlined](class_richtextlabel.md) is `true`.

[MetaUnderline](class_richtextlabel.md) **META_UNDERLINE_ALWAYS** = `1`

If [meta_underlined](class_richtextlabel.md) is `true`, the meta tag always displays an underline.

[MetaUnderline](class_richtextlabel.md) **META_UNDERLINE_ON_HOVER** = `2`

If [meta_underlined](class_richtextlabel.md) is `true`, the meta tag displays an underline when hovered by the mouse cursor.

----

flags **ImageUpdateMask**: [🔗](class_richtextlabel.md)

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_TEXTURE** = `1`

If this bit is set, [update_image()](class_richtextlabel.md) changes image texture.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_SIZE** = `2`

If this bit is set, [update_image()](class_richtextlabel.md) changes image size.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_COLOR** = `4`

If this bit is set, [update_image()](class_richtextlabel.md) changes image color.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_ALIGNMENT** = `8`

If this bit is set, [update_image()](class_richtextlabel.md) changes image inline alignment.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_REGION** = `16`

If this bit is set, [update_image()](class_richtextlabel.md) changes image texture region.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_PAD** = `32`

If this bit is set, [update_image()](class_richtextlabel.md) changes image padding.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_TOOLTIP** = `64`

If this bit is set, [update_image()](class_richtextlabel.md) changes image tooltip.

[ImageUpdateMask](class_richtextlabel.md) **UPDATE_WIDTH_UNIT** = `128`

If this bit is set, [update_image()](class_richtextlabel.md) changes the units used to calculate image size.

----

flags **ResourceAccessFlag**: [🔗](class_richtextlabel.md)

[ResourceAccessFlag](class_richtextlabel.md) **RESOURCE_ACCESS_RESOURCES** = `1`

Allows accessing files under the [Resource](class_resource.md) path (`res://`).

[ResourceAccessFlag](class_richtextlabel.md) **RESOURCE_ACCESS_USERDATA** = `2`

Allows accessing files under the user data path (`user://`).

[ResourceAccessFlag](class_richtextlabel.md) **RESOURCE_ACCESS_FILESYSTEM** = `4`

Allows accessing files on the whole local file system.

[ResourceAccessFlag](class_richtextlabel.md) **RESOURCE_ACCESS_PIPE** = `8`

Allows accessing named pipes (`pipe://`).

[ResourceAccessFlag](class_richtextlabel.md) **RESOURCE_ACCESS_NETWORK** = `16`

Allows accessing files on network shares.

----

enum **ImageUnit**: [🔗](class_richtextlabel.md)

[ImageUnit](class_richtextlabel.md) **IMAGE_UNIT_PIXEL** = `0`

Image size is given in pixels.

[ImageUnit](class_richtextlabel.md) **IMAGE_UNIT_PERCENT** = `1`

Image size is given as a percentage of the **RichTextLabel**'s width.

[ImageUnit](class_richtextlabel.md) **IMAGE_UNIT_EM** = `2`

Image size is given as a multiplier of the surrounding font size.

----

## Property Descriptions

[AutowrapMode](class_textserver.md) **autowrap_mode** = `3` [🔗](class_richtextlabel.md)

- |void| **set_autowrap_mode**(value\: [AutowrapMode](class_textserver.md))
- [AutowrapMode](class_textserver.md) **get_autowrap_mode**()

If set to something other than [TextServer.AUTOWRAP_OFF](class_textserver.md), the text gets wrapped inside the node's bounding rectangle.

**Note:** RichTextLabels with autowrapping and [fit_content](class_richtextlabel.md) enabled must have a custom maximum width configured to work correctly, either through the RichTextLabel's own [Control.custom_maximum_size](class_control.md) or as a result of a propagated maximum size from a parent Control with [Control.propagate_maximum_size](class_control.md) enabled.

----

|bitfield|\[[LineBreakFlag](class_textserver.md)\] **autowrap_trim_flags** = `192` [🔗](class_richtextlabel.md)

- |void| **set_autowrap_trim_flags**(value\: |bitfield|\[[LineBreakFlag](class_textserver.md)\])
- |bitfield|\[[LineBreakFlag](class_textserver.md)\] **get_autowrap_trim_flags**()

Autowrap space trimming flags. See [TextServer.BREAK_TRIM_START_EDGE_SPACES](class_textserver.md) and [TextServer.BREAK_TRIM_END_EDGE_SPACES](class_textserver.md) for more info.

----

[bool](class_bool.md) **bbcode_enabled** = `false` [🔗](class_richtextlabel.md)

- |void| **set_use_bbcode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_bbcode**()

If `true`, the label uses BBCode formatting.

**Note:** This only affects the contents of [text](class_richtextlabel.md), not the tag stack.

----

[bool](class_bool.md) **context_menu_enabled** = `false` [🔗](class_richtextlabel.md)

- |void| **set_context_menu_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_context_menu_enabled**()

If `true`, a right-click displays the context menu.

----

[Array](class_array.md) **custom_effects** = `[]` [🔗](class_richtextlabel.md)

- |void| **set_effects**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_effects**()

The currently installed custom effects. This is an array of [RichTextEffect](class_richtexteffect.md)s.

To add a custom effect, it's more convenient to use [install_effect()](class_richtextlabel.md).

----

[bool](class_bool.md) **deselect_on_focus_loss_enabled** = `true` [🔗](class_richtextlabel.md)

- |void| **set_deselect_on_focus_loss_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deselect_on_focus_loss_enabled**()

If `true`, the selected text will be deselected when focus is lost.

----

[bool](class_bool.md) **drag_and_drop_selection_enabled** = `true` [🔗](class_richtextlabel.md)

- |void| **set_drag_and_drop_selection_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drag_and_drop_selection_enabled**()

If `true`, allow drag and drop of selected text.

----

[bool](class_bool.md) **fit_content** = `false` [🔗](class_richtextlabel.md)

- |void| **set_fit_content**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_fit_content_enabled**()

If `true`, the label's minimum size will be automatically updated to fit its content, matching the behavior of [Label](class_label.md).

**Note:** RichTextLabels with autowrapping and [fit_content](class_richtextlabel.md) enabled must have a custom maximum width configured to work correctly, either through the RichTextLabel's own [Control.custom_maximum_size](class_control.md) or as a result of a propagated maximum size from a parent Control with [Control.propagate_maximum_size](class_control.md) enabled.

----

[bool](class_bool.md) **hint_underlined** = `true` [🔗](class_richtextlabel.md)

- |void| **set_hint_underline**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_hint_underlined**()

If `true`, the label underlines hint tags such as `[hint=description]{text}[/hint]`.

----

[HorizontalAlignment](class_@globalscope.md) **horizontal_alignment** = `0` [🔗](class_richtextlabel.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

Controls the text's horizontal alignment. Supports left, center, right, and fill (also known as justify).

----

|bitfield|\[[JustificationFlag](class_textserver.md)\] **justification_flags** = `163` [🔗](class_richtextlabel.md)

- |void| **set_justification_flags**(value\: |bitfield|\[[JustificationFlag](class_textserver.md)\])
- |bitfield|\[[JustificationFlag](class_textserver.md)\] **get_justification_flags**()

Line fill alignment rules.

----

[String](class_string.md) **language** = `""` [🔗](class_richtextlabel.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[int](class_int.md) **maximum_font_size** = `60` [🔗](class_richtextlabel.md)

- |void| **set_maximum_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_maximum_font_size**()

The maximum font size used when [resize_font_to_fit](class_richtextlabel.md) is enabled. If [minimum_font_size](class_richtextlabel.md) is greater than [maximum_font_size](class_richtextlabel.md), the minimum font size takes precedence.

----

[bool](class_bool.md) **meta_underlined** = `true` [🔗](class_richtextlabel.md)

- |void| **set_meta_underline**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_meta_underlined**()

If `true`, the label underlines meta tags such as `[url]{text}[/url]`. These tags can call a function when clicked if [meta_clicked](class_richtextlabel.md) is connected to a function.

----

[int](class_int.md) **minimum_font_size** = `10` [🔗](class_richtextlabel.md)

- |void| **set_minimum_font_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_minimum_font_size**()

The minimum font size used when [resize_font_to_fit](class_richtextlabel.md) is enabled. Also determines the minimum vertical size of this **RichTextLabel**, potentially used by a parent [Container](class_container.md). If [minimum_font_size](class_richtextlabel.md) is greater than [maximum_font_size](class_richtextlabel.md), the minimum font size takes precedence.

----

[int](class_int.md) **progress_bar_delay** = `1000` [🔗](class_richtextlabel.md)

- |void| **set_progress_bar_delay**(value\: [int](class_int.md))
- [int](class_int.md) **get_progress_bar_delay**()

The delay after which the loading progress bar is displayed, in milliseconds. Set to `-1` to disable the progress bar entirely.

**Note:** The progress bar is displayed only if [threaded](class_richtextlabel.md) is enabled.

----

[bool](class_bool.md) **resize_font_to_fit** = `false` [🔗](class_richtextlabel.md)

- |void| **set_resize_font_to_fit**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_resize_font_to_fit_enabled**()

If `true`, the text size will automatically shrink or grow to fit within the node's bounding rectangle. It will pick the largest font size between [minimum_font_size](class_richtextlabel.md) and [maximum_font_size](class_richtextlabel.md) that doesn't cause the text to be truncated.

Font sizes that are overridden with the `[font_size]` tag are scaled relative to the theme font size. For example, if the theme font size is `16` and `[font_size=24]` is used with an automatic font size determined to be `32`, text in the overridden block will be in size `48`.

----

|bitfield|\[[ResourceAccessFlag](class_richtextlabel.md)\] **resource_access_flags** = `3` [🔗](class_richtextlabel.md)

- |void| **set_resource_access_flags**(value\: |bitfield|\[[ResourceAccessFlag](class_richtextlabel.md)\])
- |bitfield|\[[ResourceAccessFlag](class_richtextlabel.md)\] **get_resource_access_flags**()

The set of locations BBCode is allowed to load resource files from.

----

[bool](class_bool.md) **scroll_active** = `true` [🔗](class_richtextlabel.md)

- |void| **set_scroll_active**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_active**()

If `true`, the scrollbar is visible. Setting this to `false` does not block scrolling completely. See [scroll_to_line()](class_richtextlabel.md).

----

[bool](class_bool.md) **scroll_following** = `false` [🔗](class_richtextlabel.md)

- |void| **set_scroll_follow**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_following**()

If `true`, the window scrolls down to display new content automatically.

----

[bool](class_bool.md) **scroll_following_visible_characters** = `false` [🔗](class_richtextlabel.md)

- |void| **set_scroll_follow_visible_characters**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_following_visible_characters**()

If `true`, the window scrolls to display the last visible line when [visible_characters](class_richtextlabel.md) or [visible_ratio](class_richtextlabel.md) is changed.

----

[bool](class_bool.md) **selection_enabled** = `false` [🔗](class_richtextlabel.md)

- |void| **set_selection_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selection_enabled**()

If `true`, the label allows text selection.

----

[bool](class_bool.md) **shortcut_keys_enabled** = `true` [🔗](class_richtextlabel.md)

- |void| **set_shortcut_keys_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shortcut_keys_enabled**()

If `true`, shortcut keys for context menu items are enabled, even if the context menu is disabled.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_richtextlabel.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_richtextlabel.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[int](class_int.md) **tab_size** = `4` [🔗](class_richtextlabel.md)

- |void| **set_tab_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_tab_size**()

The number of spaces associated with a single tab length. Does not affect `\t` in text tags, only indent tags.

----

[PackedFloat32Array](class_packedfloat32array.md) **tab_stops** = `PackedFloat32Array()` [🔗](class_richtextlabel.md)

- |void| **set_tab_stops**(value\: [PackedFloat32Array](class_packedfloat32array.md))
- [PackedFloat32Array](class_packedfloat32array.md) **get_tab_stops**()

Aligns text to the given tab-stops.

----

[String](class_string.md) **text** = `""` [🔗](class_richtextlabel.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

The label's text in BBCode format. Is not representative of manual modifications to the internal tag stack. Erases changes made by other methods when edited.

**Note:** If [bbcode_enabled](class_richtextlabel.md) is `true`, it is recommended not to use the `+=` operator with [text](class_richtextlabel.md) (e.g., `text += "some string"`) as it replaces the whole text and can cause slowdowns. It will also erase all BBCode that was added to the stack using the `push_*` methods. Use [append_text()](class_richtextlabel.md) for adding text instead, unless you absolutely need to close a tag that was opened in an earlier method call.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_richtextlabel.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

[bool](class_bool.md) **threaded** = `false` [🔗](class_richtextlabel.md)

- |void| **set_threaded**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_threaded**()

If `true`, text processing is done in a background thread.

----

[VerticalAlignment](class_@globalscope.md) **vertical_alignment** = `0` [🔗](class_richtextlabel.md)

- |void| **set_vertical_alignment**(value\: [VerticalAlignment](class_@globalscope.md))
- [VerticalAlignment](class_@globalscope.md) **get_vertical_alignment**()

Controls the text's vertical alignment. Supports top, center, bottom, and fill.

----

[int](class_int.md) **visible_characters** = `-1` [🔗](class_richtextlabel.md)

- |void| **set_visible_characters**(value\: [int](class_int.md))
- [int](class_int.md) **get_visible_characters**()

The number of characters to display. If set to `-1`, all characters are displayed. This can be useful when animating the text appearing in a dialog box.

**Note:** Setting this property updates [visible_ratio](class_richtextlabel.md) accordingly.

**Note:** Characters are counted as Unicode codepoints. A single visible grapheme may contain multiple codepoints (e.g. certain emoji use three codepoints). A single codepoint may contain two UTF-16 characters, which are used in C# strings.

----

[VisibleCharactersBehavior](class_textserver.md) **visible_characters_behavior** = `0` [🔗](class_richtextlabel.md)

- |void| **set_visible_characters_behavior**(value\: [VisibleCharactersBehavior](class_textserver.md))
- [VisibleCharactersBehavior](class_textserver.md) **get_visible_characters_behavior**()

The clipping behavior when [visible_characters](class_richtextlabel.md) or [visible_ratio](class_richtextlabel.md) is set.

----

[float](class_float.md) **visible_ratio** = `1.0` [🔗](class_richtextlabel.md)

- |void| **set_visible_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_visible_ratio**()

The fraction of characters to display, relative to the total number of characters (see [get_total_character_count()](class_richtextlabel.md)). If set to `1.0`, all characters are displayed. If set to `0.5`, only half of the characters are displayed. This can be useful when animating the text appearing in a dialog box.

**Note:** Setting this property updates [visible_characters](class_richtextlabel.md) accordingly.

----

## Method Descriptions

|void| **add_hr**(width\: [int](class_int.md) = 90, height\: [int](class_int.md) = 2, color\: [Color](class_color.md) = Color(1, 1, 1, 1), alignment\: [HorizontalAlignment](class_@globalscope.md) = 1, width_in_percent\: [bool](class_bool.md) = true, height_in_percent\: [bool](class_bool.md) = false) [🔗](class_richtextlabel.md)

Adds a horizontal rule that can be used to separate content.

If `width_in_percent` is set, `width` values are percentages of the control width instead of pixels.

If `height_in_percent` is set, `height` values are percentages of the control width instead of pixels.

----

|void| **add_image**(image\: [Texture2D](class_texture2d.md), width\: [float](class_float.md) = 0, height\: [float](class_float.md) = 0, color\: [Color](class_color.md) = Color(1, 1, 1, 1), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), key\: [Variant](class_variant.md) = null, pad\: [bool](class_bool.md) = false, tooltip\: [String](class_string.md) = "", width_unit\: [ImageUnit](class_richtextlabel.md) = 0, height_unit\: [ImageUnit](class_richtextlabel.md) = 0, alt_text\: [String](class_string.md) = "") [🔗](class_richtextlabel.md)

Adds an image's opening and closing tags to the tag stack, optionally providing a `width` and `height` to resize the image, a `color` to tint the image and a `region` to only use parts of the image.

If `width` or `height` is set to 0, the image size will be adjusted in order to keep the original aspect ratio.

If `width` and `height` are not set, but `region` is, the region's rect will be used.

`key` is an optional identifier, that can be used to modify the image via [update_image()](class_richtextlabel.md).

If `pad` is set, and the image is smaller than the size specified by `width` and `height`, the image padding is added to match the size instead of upscaling.

Parameters `width_unit` and `height_unit` determine the units used to calculate the image width and height, respectively.

`alt_text` is used as the image description for assistive apps.

----

|void| **add_text**(text\: [String](class_string.md)) [🔗](class_richtextlabel.md)

Adds raw non-BBCode-parsed text to the tag stack.

----

|void| **append_text**(bbcode\: [String](class_string.md)) [🔗](class_richtextlabel.md)

Parses `bbcode` and adds tags to the tag stack as needed.

**Note:** Using this method, you can't close a tag that was opened in a previous [append_text()](class_richtextlabel.md) call. This is done to improve performance, especially when updating large RichTextLabels since rebuilding the whole BBCode every time would be slower. If you absolutely need to close a tag in a future method call, append the [text](class_richtextlabel.md) instead of using [append_text()](class_richtextlabel.md).

----

|void| **clear**() [🔗](class_richtextlabel.md)

Clears the tag stack, causing the label to display nothing.

**Note:** This method does not affect [text](class_richtextlabel.md), and its contents will show again if the label is redrawn. However, setting [text](class_richtextlabel.md) to an empty [String](class_string.md) also clears the stack.

----

|void| **deselect**() [🔗](class_richtextlabel.md)

Clears the current selection.

----

[int](class_int.md) **get_character_line**(character\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Returns the line number of the character position provided. Line and character numbers are both zero-indexed.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_character_paragraph**(character\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Returns the paragraph number of the character position provided. Paragraph and character numbers are both zero-indexed.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_content_height**() |const| [🔗](class_richtextlabel.md)

Returns the height of the content.

**Note:** This method always returns the full content size, and is not affected by [visible_ratio](class_richtextlabel.md) and [visible_characters](class_richtextlabel.md). To get the visible content size, use [get_visible_content_rect()](class_richtextlabel.md).

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_content_width**() |const| [🔗](class_richtextlabel.md)

Returns the width of the content.

**Note:** This method always returns the full content size, and is not affected by [visible_ratio](class_richtextlabel.md) and [visible_characters](class_richtextlabel.md). To get the visible content size, use [get_visible_content_rect()](class_richtextlabel.md).

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_line_count**() |const| [🔗](class_richtextlabel.md)

Returns the total number of lines in the text. Wrapped text is counted as multiple lines.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_line_height**(line\: [int](class_int.md)) |const| [🔗](class_richtextlabel.md)

Returns the height of the line found at the provided index.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[float](class_float.md) **get_line_offset**(line\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Returns the vertical offset of the line found at the provided index.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[Vector2i](class_vector2i.md) **get_line_range**(line\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Returns the indexes of the first and last visible characters for the given `line`, as a [Vector2i](class_vector2i.md).

**Note:** If [visible_characters_behavior](class_richtextlabel.md) is set to [TextServer.VC_CHARS_BEFORE_SHAPING](class_textserver.md) only visible wrapped lines are counted.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_line_width**(line\: [int](class_int.md)) |const| [🔗](class_richtextlabel.md)

Returns the width of the line found at the provided index.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[PopupMenu](class_popupmenu.md) **get_menu**() |const| [🔗](class_richtextlabel.md)

Returns the [PopupMenu](class_popupmenu.md) of this **RichTextLabel**. By default, this menu is displayed when right-clicking on the **RichTextLabel**.

You can add custom menu items or remove standard ones. Make sure your IDs don't conflict with the standard ones (see [MenuItems](class_richtextlabel.md)). For example:

```gdscript
func _ready():
    var menu = get_menu()
    # Remove "Select All" item.
    menu.remove_item(MENU_SELECT_ALL)
    # Add custom items.
    menu.add_separator()
    menu.add_item("Duplicate Text", MENU_MAX + 1)
    # Connect callback.
    menu.id_pressed.connect(_on_item_pressed)

func _on_item_pressed(id):
    if id == MENU_MAX + 1:
        add_text("\n" + get_parsed_text())
```

```csharp
public override void _Ready()
{
    var menu = GetMenu();
    // Remove "Select All" item.
    menu.RemoveItem(RichTextLabel.MenuItems.SelectAll);
    // Add custom items.
    menu.AddSeparator();
    menu.AddItem("Duplicate Text", RichTextLabel.MenuItems.Max + 1);
    // Add event handler.
    menu.IdPressed += OnItemPressed;
}

public void OnItemPressed(int id)
{
    if (id == TextEdit.MenuItems.Max + 1)
    {
        AddText("\n" + GetParsedText());
    }
}
```

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

[int](class_int.md) **get_paragraph_count**() |const| [🔗](class_richtextlabel.md)

Returns the total number of paragraphs (newlines or `p` tags in the tag stack's text tags). Considers wrapped text as one paragraph.

----

[float](class_float.md) **get_paragraph_offset**(paragraph\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Returns the vertical offset of the paragraph found at the provided index.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[String](class_string.md) **get_parsed_text**() |const| [🔗](class_richtextlabel.md)

Returns the text without BBCode mark-up.

----

[int](class_int.md) **get_rendered_font_size**() |const| [🔗](class_richtextlabel.md)

Returns the font size that is currently used for rendering. When [resize_font_to_fit](class_richtextlabel.md) is enabled, this returns the automatically calculated font size. Otherwise, it returns the theme font size.

----

[String](class_string.md) **get_selected_text**() |const| [🔗](class_richtextlabel.md)

Returns the current selection text. Does not include BBCodes.

----

[int](class_int.md) **get_selection_from**() |const| [🔗](class_richtextlabel.md)

Returns the current selection's first character index if a selection is active, `-1` otherwise. Does not include BBCodes.

----

[float](class_float.md) **get_selection_line_offset**() |const| [🔗](class_richtextlabel.md)

Returns the current selection's vertical line offset if a selection is active, `-1.0` otherwise.

----

[int](class_int.md) **get_selection_to**() |const| [🔗](class_richtextlabel.md)

Returns the current selection's last character index if a selection is active, `-1` otherwise. Does not include BBCodes.

----

[int](class_int.md) **get_total_character_count**() |const| [🔗](class_richtextlabel.md)

Returns the total number of characters from text tags. Does not include BBCodes.

----

[VScrollBar](class_vscrollbar.md) **get_v_scroll_bar**() [🔗](class_richtextlabel.md)

Returns the vertical scrollbar.

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.md) property.

----

[Rect2i](class_rect2i.md) **get_visible_content_rect**() |const| [🔗](class_richtextlabel.md)

Returns the bounding rectangle of the visible content.

**Note:** This method returns a correct value only after the label has been drawn.

```gdscript
extends RichTextLabel

@export var background_panel: Panel

func _ready():
    await draw
    background_panel.position = get_visible_content_rect().position
    background_panel.size = get_visible_content_rect().size
```

```csharp
public partial class TestLabel : RichTextLabel
{
    [Export]
    public Panel BackgroundPanel { get; set; }

    public override async void _Ready()
    {
        await ToSignal(this, Control.SignalName.Draw);
        BackgroundGPanel.Position = GetVisibleContentRect().Position;
        BackgroundPanel.Size = GetVisibleContentRect().Size;
    }
}
```

----

[int](class_int.md) **get_visible_line_count**() |const| [🔗](class_richtextlabel.md)

Returns the number of visible lines.

**Note:** This method returns a correct value only after the label has been drawn.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

[int](class_int.md) **get_visible_paragraph_count**() |const| [🔗](class_richtextlabel.md)

Returns the number of visible paragraphs. A paragraph is considered visible if at least one of its lines is visible.

**Note:** This method returns a correct value only after the label has been drawn.

**Note:** If [threaded](class_richtextlabel.md) is enabled, this method returns a value for the loaded part of the document. Use [is_finished()](class_richtextlabel.md) or [finished](class_richtextlabel.md) to determine whether the document is fully loaded.

----

|void| **install_effect**(effect\: [Variant](class_variant.md)) [🔗](class_richtextlabel.md)

Installs a custom effect. This can also be done in the Inspector through the [custom_effects](class_richtextlabel.md) property. `effect` should be a valid [RichTextEffect](class_richtexteffect.md).

**Example:** With the following script extending from [RichTextEffect](class_richtexteffect.md):

```
# effect.gd
class_name MyCustomEffect
extends RichTextEffect

var bbcode = "my_custom_effect"

# ...
```

The above effect can be installed in **RichTextLabel** from a script:

```
# rich_text_label.gd
extends RichTextLabel

func _ready():
    install_effect(MyCustomEffect.new())

    # Alternatively, if not using `class_name` in the script that extends RichTextEffect:
    install_effect(preload("res://effect.gd").new())
```

----

[bool](class_bool.md) **invalidate_paragraph**(paragraph\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Invalidates `paragraph` and all subsequent paragraphs cache.

----

[bool](class_bool.md) **is_finished**() |const| [🔗](class_richtextlabel.md)

If [threaded](class_richtextlabel.md) is enabled, returns `true` if the background thread has finished text processing, otherwise always returns `true`.

----

[bool](class_bool.md) **is_menu_visible**() |const| [🔗](class_richtextlabel.md)

Returns whether the menu is visible. Use this instead of `get_menu().visible` to improve performance (so the creation of the menu is avoided).

----

[bool](class_bool.md) **is_ready**() |const| [🔗](class_richtextlabel.md)

**Deprecated:** Use [is_finished()](class_richtextlabel.md) instead.

If [threaded](class_richtextlabel.md) is enabled, returns `true` if the background thread has finished text processing, otherwise always returns `true`.

----

|void| **menu_option**(option\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Executes a given action as defined in the [MenuItems](class_richtextlabel.md) enum.

----

|void| **newline**() [🔗](class_richtextlabel.md)

Adds a newline tag to the tag stack.

----

|void| **parse_bbcode**(bbcode\: [String](class_string.md)) [🔗](class_richtextlabel.md)

The assignment version of [append_text()](class_richtextlabel.md). Clears the tag stack and inserts the new content.

----

[Dictionary](class_dictionary.md) **parse_expressions_for_values**(expressions\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_richtextlabel.md)

Parses BBCode parameter `expressions` into a dictionary.

----

|void| **pop**() [🔗](class_richtextlabel.md)

Terminates the current tag. Use after `push_*` methods to close BBCodes manually. Does not need to follow `add_*` methods.

----

|void| **pop_all**() [🔗](class_richtextlabel.md)

Terminates all tags opened by `push_*` methods.

----

|void| **pop_context**() [🔗](class_richtextlabel.md)

Terminates tags opened after the last [push_context()](class_richtextlabel.md) call (including context marker), or all tags if there's no context marker on the stack.

----

|void| **push_bgcolor**(bgcolor\: [Color](class_color.md)) [🔗](class_richtextlabel.md)

Adds a `[bgcolor]` tag to the tag stack.

**Note:** The background color has padding applied by default, which is controlled using [text_highlight_h_padding](class_richtextlabel.md) and [text_highlight_v_padding](class_richtextlabel.md). This can lead to overlapping highlights if background colors are placed on neighboring lines/columns, so consider setting those theme items to `0` if you want to avoid this.

----

|void| **push_bold**() [🔗](class_richtextlabel.md)

Adds a `[font]` tag with a bold font to the tag stack. This is the same as adding a `[b]` tag if not currently in a `[i]` tag.

----

|void| **push_bold_italics**() [🔗](class_richtextlabel.md)

Adds a `[font]` tag with a bold italics font to the tag stack.

----

|void| **push_cell**() [🔗](class_richtextlabel.md)

Adds a `[cell]` tag to the tag stack. Must be inside a `[table]` tag. See [push_table()](class_richtextlabel.md) for details. Use [set_table_column_expand()](class_richtextlabel.md) to set column expansion ratio, [set_cell_border_color()](class_richtextlabel.md) to set cell border, [set_cell_row_background_color()](class_richtextlabel.md) to set cell background, [set_cell_size_override()](class_richtextlabel.md) to override cell size, and [set_cell_padding()](class_richtextlabel.md) to set padding.

----

|void| **push_color**(color\: [Color](class_color.md)) [🔗](class_richtextlabel.md)

Adds a `[color]` tag to the tag stack.

----

|void| **push_context**() [🔗](class_richtextlabel.md)

Adds a context marker to the tag stack. See [pop_context()](class_richtextlabel.md).

----

|void| **push_customfx**(effect\: [RichTextEffect](class_richtexteffect.md), env\: [Dictionary](class_dictionary.md)) [🔗](class_richtextlabel.md)

Adds a custom effect tag to the tag stack. The effect does not need to be in [custom_effects](class_richtextlabel.md). The environment is directly passed to the effect.

----

|void| **push_dropcap**(string\: [String](class_string.md), font\: [Font](class_font.md), size\: [int](class_int.md), dropcap_margins\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), color\: [Color](class_color.md) = Color(1, 1, 1, 1), outline_size\: [int](class_int.md) = 0, outline_color\: [Color](class_color.md) = Color(0, 0, 0, 0)) [🔗](class_richtextlabel.md)

Adds a `[dropcap]` tag to the tag stack. Drop cap (dropped capital) is a decorative element at the beginning of a paragraph that is larger than the rest of the text.

----

|void| **push_fgcolor**(fgcolor\: [Color](class_color.md)) [🔗](class_richtextlabel.md)

Adds a `[fgcolor]` tag to the tag stack.

**Note:** The foreground color has padding applied by default, which is controlled using [text_highlight_h_padding](class_richtextlabel.md) and [text_highlight_v_padding](class_richtextlabel.md). This can lead to overlapping highlights if foreground colors are placed on neighboring lines/columns, so consider setting those theme items to `0` if you want to avoid this.

----

|void| **push_font**(font\: [Font](class_font.md), font_size\: [int](class_int.md) = 0) [🔗](class_richtextlabel.md)

Adds a `[font]` tag to the tag stack. Overrides default fonts for its duration.

Passing `0` to `font_size` will use the existing default font size.

----

|void| **push_font_size**(font_size\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Adds a `[font_size]` tag to the tag stack. Overrides default font size for its duration.

----

|void| **push_hint**(description\: [String](class_string.md)) [🔗](class_richtextlabel.md)

Adds a `[hint]` tag to the tag stack. Same as BBCode `[hint=something]{text}[/hint]`.

----

|void| **push_indent**(level\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Adds an `[indent]` tag to the tag stack. Multiplies `level` by current [tab_size](class_richtextlabel.md) to determine new margin length.

----

|void| **push_italics**() [🔗](class_richtextlabel.md)

Adds a `[font]` tag with an italics font to the tag stack. This is the same as adding an `[i]` tag if not currently in a `[b]` tag.

----

|void| **push_language**(language\: [String](class_string.md)) [🔗](class_richtextlabel.md)

Adds language code used for text shaping algorithm and Open-Type font features.

----

|void| **push_list**(level\: [int](class_int.md), type\: [ListType](class_richtextlabel.md), capitalize\: [bool](class_bool.md), bullet\: [String](class_string.md) = "•") [🔗](class_richtextlabel.md)

Adds `[ol]` or `[ul]` tag to the tag stack. Multiplies `level` by current [tab_size](class_richtextlabel.md) to determine new margin length.

----

|void| **push_meta**(data\: [Variant](class_variant.md), underline_mode\: [MetaUnderline](class_richtextlabel.md) = 1, tooltip\: [String](class_string.md) = "") [🔗](class_richtextlabel.md)

Adds a meta tag to the tag stack. Similar to the BBCode `[url=something]{text}[/url]`, but supports non-[String](class_string.md) metadata types.

If [meta_underlined](class_richtextlabel.md) is `true`, meta tags display an underline. This behavior can be customized with `underline_mode`.

**Note:** Meta tags do nothing by default when clicked. To assign behavior when clicked, connect [meta_clicked](class_richtextlabel.md) to a function that is called when the meta tag is clicked.

----

|void| **push_mono**() [🔗](class_richtextlabel.md)

Adds a `[font]` tag with a monospace font to the tag stack.

----

|void| **push_normal**() [🔗](class_richtextlabel.md)

Adds a `[font]` tag with a normal font to the tag stack.

----

|void| **push_outline_color**(color\: [Color](class_color.md)) [🔗](class_richtextlabel.md)

Adds a `[outline_color]` tag to the tag stack. Adds text outline for its duration.

----

|void| **push_outline_size**(outline_size\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Adds a `[outline_size]` tag to the tag stack. Overrides default text outline size for its duration.

----

|void| **push_paragraph**(alignment\: [HorizontalAlignment](class_@globalscope.md), base_direction\: [TextDirection](class_control.md) = 0, language\: [String](class_string.md) = "", st_parser\: [StructuredTextParser](class_textserver.md) = 0, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 163, tab_stops\: [PackedFloat32Array](class_packedfloat32array.md) = PackedFloat32Array()) [🔗](class_richtextlabel.md)

Adds a `[p]` tag to the tag stack.

----

|void| **push_strikethrough**(color\: [Color](class_color.md) = Color(0, 0, 0, 0)) [🔗](class_richtextlabel.md)

Adds a `[s]` tag to the tag stack. If `color`'s alpha value is `0.0`, the current font's color with its alpha multiplied by [strikethrough_alpha](class_richtextlabel.md) is used.

----

|void| **push_table**(columns\: [int](class_int.md), inline_align\: [InlineAlignment](class_@globalscope.md) = 0, align_to_row\: [int](class_int.md) = -1, name\: [String](class_string.md) = "") [🔗](class_richtextlabel.md)

Adds a `[table=columns,inline_align]` tag to the tag stack. Use [set_table_column_expand()](class_richtextlabel.md) to set column expansion ratio. Use [push_cell()](class_richtextlabel.md) to add cells. `name` is used as the table name for assistive apps.

----

|void| **push_underline**(color\: [Color](class_color.md) = Color(0, 0, 0, 0)) [🔗](class_richtextlabel.md)

Adds a `[u]` tag to the tag stack. If `color`'s alpha value is `0.0`, the current font's color with its alpha multiplied by [underline_alpha](class_richtextlabel.md) is used.

----

|void| **reload_effects**() [🔗](class_richtextlabel.md)

Reloads custom effects. Useful when [custom_effects](class_richtextlabel.md) is modified manually.

----

[bool](class_bool.md) **remove_paragraph**(paragraph\: [int](class_int.md), no_invalidate\: [bool](class_bool.md) = false) [🔗](class_richtextlabel.md)

Removes a paragraph of content from the label. Returns `true` if the paragraph exists.

The `paragraph` argument is the index of the paragraph to remove, it can take values in the interval `[0, get_paragraph_count() - 1]`.

If `no_invalidate` is set to `true`, the cache for the subsequent paragraphs is not invalidated. Use it for faster updates if the deleted paragraph is fully self-contained (has no unclosed tags), or this call is part of a complex edit operation and [invalidate_paragraph()](class_richtextlabel.md) will be called at the end of the operation.

----

|void| **scroll_to_line**(line\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Scrolls the window's top line to match `line`.

----

|void| **scroll_to_paragraph**(paragraph\: [int](class_int.md)) [🔗](class_richtextlabel.md)

Scrolls the window's top line to match the first line of the `paragraph`.

----

|void| **scroll_to_selection**() [🔗](class_richtextlabel.md)

Scrolls to the beginning of the current selection.

----

|void| **select_all**() [🔗](class_richtextlabel.md)

Selects all the text.

If [selection_enabled](class_richtextlabel.md) is `false`, no selection occurs.

----

|void| **set_cell_border_color**(color\: [Color](class_color.md)) [🔗](class_richtextlabel.md)

Sets the color of a table cell's border.

----

|void| **set_cell_padding**(padding\: [Rect2](class_rect2.md)) [🔗](class_richtextlabel.md)

Sets inner padding of a table cell.

----

|void| **set_cell_row_background_color**(odd_row_bg\: [Color](class_color.md), even_row_bg\: [Color](class_color.md)) [🔗](class_richtextlabel.md)

Sets the color of a table cell. Separate colors for alternating rows can be specified.

----

|void| **set_cell_size_override**(min_size\: [Vector2](class_vector2.md), max_size\: [Vector2](class_vector2.md)) [🔗](class_richtextlabel.md)

Sets minimum and maximum size overrides for a table cell.

----

|void| **set_table_column_expand**(column\: [int](class_int.md), expand\: [bool](class_bool.md), ratio\: [int](class_int.md) = 1, shrink\: [bool](class_bool.md) = true) [🔗](class_richtextlabel.md)

Edits the selected column's expansion options. If `expand` is `true`, the column expands in proportion to its expansion ratio versus the other columns' ratios.

For example, 2 columns with ratios 3 and 4 plus 70 pixels in available width would expand 30 and 40 pixels, respectively.

If `expand` is `false`, the column will not contribute to the total ratio.

----

|void| **set_table_column_name**(column\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_richtextlabel.md)

Sets table column name for assistive apps.

----

|void| **update_image**(key\: [Variant](class_variant.md), mask\: |bitfield|\[[ImageUpdateMask](class_richtextlabel.md)\], image\: [Texture2D](class_texture2d.md), width\: [float](class_float.md) = 0, height\: [float](class_float.md) = 0, color\: [Color](class_color.md) = Color(1, 1, 1, 1), inline_align\: [InlineAlignment](class_@globalscope.md) = 5, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), pad\: [bool](class_bool.md) = false, tooltip\: [String](class_string.md) = "", width_unit\: [ImageUnit](class_richtextlabel.md) = 0, height_unit\: [ImageUnit](class_richtextlabel.md) = 0) [🔗](class_richtextlabel.md)

Updates the existing images with the key `key`. Only properties specified by `mask` bits are updated. See [add_image()](class_richtextlabel.md).

----

## Theme Property Descriptions

[Color](class_color.md) **default_color** = `Color(1, 1, 1, 1)` [🔗](class_richtextlabel.md)

The default text color.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_richtextlabel.md)

The default tint of text outline.

----

[Color](class_color.md) **font_selected_color** = `Color(0, 0, 0, 0)` [🔗](class_richtextlabel.md)

The color of selected text, used when [selection_enabled](class_richtextlabel.md) is `true`. If equal to `Color(0, 0, 0, 0)`, it will be ignored.

----

[Color](class_color.md) **font_shadow_color** = `Color(0, 0, 0, 0)` [🔗](class_richtextlabel.md)

The color of the font's shadow.

----

[Color](class_color.md) **selection_color** = `Color(0.1, 0.1, 1, 0.8)` [🔗](class_richtextlabel.md)

The color of the selection box.

----

[Color](class_color.md) **table_border** = `Color(0, 0, 0, 0)` [🔗](class_richtextlabel.md)

The default cell border color.

----

[Color](class_color.md) **table_even_row_bg** = `Color(0, 0, 0, 0)` [🔗](class_richtextlabel.md)

The default background color for even rows.

----

[Color](class_color.md) **table_odd_row_bg** = `Color(0, 0, 0, 0)` [🔗](class_richtextlabel.md)

The default background color for odd rows.

----

[int](class_int.md) **line_separation** = `0` [🔗](class_richtextlabel.md)

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_richtextlabel.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_richtextlabel.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **paragraph_separation** = `0` [🔗](class_richtextlabel.md)

Additional vertical spacing between paragraphs (in pixels). Spacing is added after the last line. This value can be negative.

----

[int](class_int.md) **shadow_offset_x** = `1` [🔗](class_richtextlabel.md)

The horizontal offset of the font's shadow.

----

[int](class_int.md) **shadow_offset_y** = `1` [🔗](class_richtextlabel.md)

The vertical offset of the font's shadow.

----

[int](class_int.md) **shadow_outline_size** = `1` [🔗](class_richtextlabel.md)

The size of the shadow outline.

----

[int](class_int.md) **strikethrough_alpha** = `50` [🔗](class_richtextlabel.md)

The default strikethrough color transparency (percent). For strikethroughs with a custom color, this theme item is only used if the custom color's alpha is `0.0` (fully transparent).

----

[int](class_int.md) **table_h_separation** = `3` [🔗](class_richtextlabel.md)

The horizontal separation of elements in a table.

----

[int](class_int.md) **table_v_separation** = `3` [🔗](class_richtextlabel.md)

The vertical separation of elements in a table.

----

[int](class_int.md) **text_highlight_h_padding** = `3` [🔗](class_richtextlabel.md)

The horizontal padding around boxes drawn by the `[fgcolor]` and `[bgcolor]` tags. This does not affect the appearance of text selection. To avoid any risk of neighboring highlights overlapping each other, set this to `0` to disable padding.

----

[int](class_int.md) **text_highlight_v_padding** = `3` [🔗](class_richtextlabel.md)

The vertical padding around boxes drawn by the `[fgcolor]` and `[bgcolor]` tags. This does not affect the appearance of text selection. To avoid any risk of neighboring highlights overlapping each other, set this to `0` to disable padding.

----

[int](class_int.md) **underline_alpha** = `50` [🔗](class_richtextlabel.md)

The default underline color transparency (percent). For underlines with a custom color, this theme item is only used if the custom color's alpha is `0.0` (fully transparent).

----

[Font](class_font.md) **bold_font** [🔗](class_richtextlabel.md)

The font used for bold text.

----

[Font](class_font.md) **bold_italics_font** [🔗](class_richtextlabel.md)

The font used for bold italics text.

----

[Font](class_font.md) **italics_font** [🔗](class_richtextlabel.md)

The font used for italics text.

----

[Font](class_font.md) **mono_font** [🔗](class_richtextlabel.md)

The font used for monospace text.

----

[Font](class_font.md) **normal_font** [🔗](class_richtextlabel.md)

The default text font.

----

[int](class_int.md) **bold_font_size** [🔗](class_richtextlabel.md)

The font size used for bold text.

----

[int](class_int.md) **bold_italics_font_size** [🔗](class_richtextlabel.md)

The font size used for bold italics text.

----

[int](class_int.md) **italics_font_size** [🔗](class_richtextlabel.md)

The font size used for italics text.

----

[int](class_int.md) **mono_font_size** [🔗](class_richtextlabel.md)

The font size used for monospace text.

----

[int](class_int.md) **normal_font_size** [🔗](class_richtextlabel.md)

The default text font size.

----

[Texture2D](class_texture2d.md) **horizontal_rule** [🔗](class_richtextlabel.md)

The horizontal rule texture.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_richtextlabel.md)

The background used when the **RichTextLabel** is focused. The [focus](class_richtextlabel.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md), so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **normal** [🔗](class_richtextlabel.md)

The normal background for the **RichTextLabel**.
