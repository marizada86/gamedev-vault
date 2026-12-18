---
title: "TextEdit"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_textedit.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_textedit.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_textedit.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f6d17b4d5bafc0e7c06e01385c4fc2bb2ab0a5ed90eb2bb0989e6a163bfc7143
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextEdit

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [CodeEdit](class_codeedit.md)

A multiline text editor.

## Description

A multiline text editor. It also has limited facilities for editing code, such as syntax highlighting support. For more advanced facilities for editing code, see [CodeEdit](class_codeedit.md).

While entering text, it is possible to insert special characters using Unicode, OEM or Windows alt codes:

- To enter Unicode codepoints, hold `Alt` and type the codepoint on the numpad. For example, to enter the character `á` (U+00E1), hold `Alt` and type `+E1` on the numpad (the leading zeroes can be omitted).

- To enter OEM codepoints, hold `Alt` and type the code on the numpad. For example, to enter the character `á` (OEM 160), hold `Alt` and type `160` on the numpad.

- To enter Windows codepoints, hold `Alt` and type the code on the numpad. For example, to enter the character `á` (Windows 0225), hold `Alt` and type `0`, `2`, `2`, `5` on the numpad. The leading zero here must **not** be omitted, as this is how Windows codepoints are distinguished from OEM codepoints.

**Note:** Most viewport, caret, and edit methods contain a `caret_index` argument for [caret_multiple](class_textedit.md) support. The argument should be one of the following: `-1` for all carets, `0` for the main caret, or greater than `0` for secondary carets in the order they were created.

**Note:** When holding down `Alt`, the vertical scroll wheel will scroll 5 times as fast as it would normally do. This also works in the Godot script editor.

## Properties

| [AutowrapMode](class_textserver.md) | [autowrap_mode](class_textedit.md) | `3` |
| --- | --- | --- |
| [bool](class_bool.md) | [backspace_deletes_composite_character_enabled](class_textedit.md) | `false` |
| [bool](class_bool.md) | [caret_blink](class_textedit.md) | `false` |
| [float](class_float.md) | [caret_blink_interval](class_textedit.md) | `0.65` |
| [bool](class_bool.md) | [caret_draw_when_editable_disabled](class_textedit.md) | `false` |
| [bool](class_bool.md) | [caret_mid_grapheme](class_textedit.md) | `false` |
| [bool](class_bool.md) | [caret_move_on_right_click](class_textedit.md) | `true` |
| [bool](class_bool.md) | [caret_multiple](class_textedit.md) | `true` |
| [CaretType](class_textedit.md) | [caret_type](class_textedit.md) | `0` |
| [bool](class_bool.md) | [context_menu_enabled](class_textedit.md) | `true` |
| [String](class_string.md) | [custom_word_separators](class_textedit.md) | `""` |
| [bool](class_bool.md) | [deselect_on_focus_loss_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [drag_and_drop_selection_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [draw_control_chars](class_textedit.md) | `false` |
| [bool](class_bool.md) | [draw_spaces](class_textedit.md) | `false` |
| [bool](class_bool.md) | [draw_tabs](class_textedit.md) | `false` |
| [bool](class_bool.md) | [editable](class_textedit.md) | `true` |
| [bool](class_bool.md) | [emoji_menu_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [empty_selection_clipboard_enabled](class_textedit.md) | `true` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [highlight_all_occurrences](class_textedit.md) | `false` |
| [bool](class_bool.md) | [highlight_current_line](class_textedit.md) | `false` |
| [bool](class_bool.md) | [indent_wrapped_lines](class_textedit.md) | `false` |
| [String](class_string.md) | [language](class_textedit.md) | `""` |
| [bool](class_bool.md) | [middle_mouse_paste_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [minimap_draw](class_textedit.md) | `false` |
| [int](class_int.md) | [minimap_width](class_textedit.md) | `80` |
| [CursorShape](class_control.md) | mouse_default_cursor_shape | `1` (overrides [Control](class_control.md)) |
| [String](class_string.md) | [placeholder_text](class_textedit.md) | `""` |
| [bool](class_bool.md) | [scroll_fit_content_height](class_textedit.md) | `false` |
| [bool](class_bool.md) | [scroll_fit_content_width](class_textedit.md) | `false` |
| [int](class_int.md) | [scroll_horizontal](class_textedit.md) | `0` |
| [bool](class_bool.md) | [scroll_past_end_of_file](class_textedit.md) | `false` |
| [bool](class_bool.md) | [scroll_smooth](class_textedit.md) | `false` |
| [float](class_float.md) | [scroll_v_scroll_speed](class_textedit.md) | `80.0` |
| [float](class_float.md) | [scroll_vertical](class_textedit.md) | `0.0` |
| [bool](class_bool.md) | [selecting_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [selection_handle_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [shortcut_keys_enabled](class_textedit.md) | `true` |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_textedit.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_textedit.md) | `[]` |
| [SyntaxHighlighter](class_syntaxhighlighter.md) | [syntax_highlighter](class_textedit.md) |  |
| [bool](class_bool.md) | [tab_input_mode](class_textedit.md) | `true` |
| [String](class_string.md) | [text](class_textedit.md) | `""` |
| [TextDirection](class_control.md) | [text_direction](class_textedit.md) | `0` |
| [bool](class_bool.md) | [use_custom_word_separators](class_textedit.md) | `false` |
| [bool](class_bool.md) | [use_default_word_separators](class_textedit.md) | `true` |
| [bool](class_bool.md) | [virtual_keyboard_enabled](class_textedit.md) | `true` |
| [bool](class_bool.md) | [virtual_keyboard_show_on_focus](class_textedit.md) | `true` |
| [LineWrappingMode](class_textedit.md) | [wrap_mode](class_textedit.md) | `0` |

## Methods

| \|void\| | [_backspace](class_textedit.md)(caret_index\: [int](class_int.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_copy](class_textedit.md)(caret_index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_cut](class_textedit.md)(caret_index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_handle_unicode_input](class_textedit.md)(unicode_char\: [int](class_int.md), caret_index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_paste](class_textedit.md)(caret_index\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_paste_primary_clipboard](class_textedit.md)(caret_index\: [int](class_int.md)) \|virtual\| |
| [int](class_int.md) | [add_caret](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) |
| \|void\| | [add_caret_at_carets](class_textedit.md)(below\: [bool](class_bool.md)) |
| \|void\| | [add_gutter](class_textedit.md)(at\: [int](class_int.md) = -1) |
| \|void\| | [add_selection_for_next_occurrence](class_textedit.md)() |
| \|void\| | [adjust_carets_after_edit](class_textedit.md)(caret\: [int](class_int.md), from_line\: [int](class_int.md), from_col\: [int](class_int.md), to_line\: [int](class_int.md), to_col\: [int](class_int.md)) |
| \|void\| | [adjust_viewport_to_caret](class_textedit.md)(caret_index\: [int](class_int.md) = 0) |
| \|void\| | [apply_ime](class_textedit.md)() |
| \|void\| | [backspace](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [begin_complex_operation](class_textedit.md)() |
| \|void\| | [begin_multicaret_edit](class_textedit.md)() |
| \|void\| | [cancel_ime](class_textedit.md)() |
| \|void\| | [center_viewport_to_caret](class_textedit.md)(caret_index\: [int](class_int.md) = 0) |
| \|void\| | [clear](class_textedit.md)() |
| \|void\| | [clear_undo_history](class_textedit.md)() |
| \|void\| | [collapse_carets](class_textedit.md)(from_line\: [int](class_int.md), from_column\: [int](class_int.md), to_line\: [int](class_int.md), to_column\: [int](class_int.md), inclusive\: [bool](class_bool.md) = false) |
| \|void\| | [copy](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [cut](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [delete_selection](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [deselect](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [end_action](class_textedit.md)() |
| \|void\| | [end_complex_operation](class_textedit.md)() |
| \|void\| | [end_multicaret_edit](class_textedit.md)() |
| [int](class_int.md) | [get_caret_column](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_caret_count](class_textedit.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_caret_draw_pos](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_caret_index_edit_order](class_textedit.md)() |
| [int](class_int.md) | [get_caret_line](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_caret_wrap_index](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_first_non_whitespace_column](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_first_visible_line](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_gutter_count](class_textedit.md)() \|const\| |
| [String](class_string.md) | [get_gutter_name](class_textedit.md)(gutter\: [int](class_int.md)) \|const\| |
| [GutterType](class_textedit.md) | [get_gutter_type](class_textedit.md)(gutter\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_gutter_width](class_textedit.md)(gutter\: [int](class_int.md)) \|const\| |
| [HScrollBar](class_hscrollbar.md) | [get_h_scroll_bar](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_indent_level](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_last_full_visible_line](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_last_full_visible_line_wrap_index](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_last_unhidden_line](class_textedit.md)() \|const\| |
| [String](class_string.md) | [get_line](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_line_background_color](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_line_column_at_pos](class_textedit.md)(position\: [Vector2i](class_vector2i.md), clamp_line\: [bool](class_bool.md) = true, clamp_column\: [bool](class_bool.md) = true) \|const\| |
| [int](class_int.md) | [get_line_count](class_textedit.md)() \|const\| |
| [Texture2D](class_texture2d.md) | [get_line_gutter_icon](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_line_gutter_item_color](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_line_gutter_metadata](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_line_gutter_text](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_line_height](class_textedit.md)() \|const\| |
| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_line_ranges_from_carets](class_textedit.md)(only_selections\: [bool](class_bool.md) = false, merge_adjacent\: [bool](class_bool.md) = true) \|const\| |
| [int](class_int.md) | [get_line_width](class_textedit.md)(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = -1) \|const\| |
| [String](class_string.md) | [get_line_with_ime](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_line_wrap_count](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_line_wrap_index_at_column](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_line_wrapped_text](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_local_mouse_pos](class_textedit.md)() \|const\| |
| [PopupMenu](class_popupmenu.md) | [get_menu](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_minimap_line_at_pos](class_textedit.md)(position\: [Vector2i](class_vector2i.md)) \|const\| |
| [int](class_int.md) | [get_minimap_visible_lines](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_next_composite_character_column](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_next_visible_line_index_offset_from](class_textedit.md)(line\: [int](class_int.md), wrap_index\: [int](class_int.md), visible_amount\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_next_visible_line_offset_from](class_textedit.md)(line\: [int](class_int.md), visible_amount\: [int](class_int.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_pos_at_line_column](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_previous_composite_character_column](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [Rect2i](class_rect2i.md) | [get_rect_at_line_column](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_saved_version](class_textedit.md)() \|const\| |
| [float](class_float.md) | [get_scroll_pos_for_line](class_textedit.md)(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) \|const\| |
| [String](class_string.md) | [get_selected_text](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| [int](class_int.md) | [get_selection_at_line_column](class_textedit.md)(line\: [int](class_int.md), column\: [int](class_int.md), include_edges\: [bool](class_bool.md) = true, only_selections\: [bool](class_bool.md) = true) \|const\| |
| [int](class_int.md) | [get_selection_column](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_selection_from_column](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_selection_from_line](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_selection_line](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [SelectionMode](class_textedit.md) | [get_selection_mode](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_selection_origin_column](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_selection_origin_line](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_selection_to_column](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get_selection_to_line](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_sorted_carets](class_textedit.md)(include_ignored_carets\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [get_tab_size](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_total_gutter_width](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_total_visible_line_count](class_textedit.md)() \|const\| |
| [VScrollBar](class_vscrollbar.md) | [get_v_scroll_bar](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_version](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_visible_line_count](class_textedit.md)() \|const\| |
| [int](class_int.md) | [get_visible_line_count_in_range](class_textedit.md)(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_word_at_pos](class_textedit.md)(position\: [Vector2](class_vector2.md)) \|const\| |
| [String](class_string.md) | [get_word_under_caret](class_textedit.md)(caret_index\: [int](class_int.md) = -1) \|const\| |
| [bool](class_bool.md) | [has_ime_text](class_textedit.md)() \|const\| |
| [bool](class_bool.md) | [has_redo](class_textedit.md)() \|const\| |
| [bool](class_bool.md) | [has_selection](class_textedit.md)(caret_index\: [int](class_int.md) = -1) \|const\| |
| [bool](class_bool.md) | [has_undo](class_textedit.md)() \|const\| |
| \|void\| | [insert_line_at](class_textedit.md)(line\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [insert_text](class_textedit.md)(text\: [String](class_string.md), line\: [int](class_int.md), column\: [int](class_int.md), before_selection_begin\: [bool](class_bool.md) = true, before_selection_end\: [bool](class_bool.md) = false) |
| \|void\| | [insert_text_at_caret](class_textedit.md)(text\: [String](class_string.md), caret_index\: [int](class_int.md) = -1) |
| [bool](class_bool.md) | [is_caret_after_selection_origin](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [bool](class_bool.md) | [is_caret_visible](class_textedit.md)(caret_index\: [int](class_int.md) = 0) \|const\| |
| [bool](class_bool.md) | [is_dragging_cursor](class_textedit.md)() \|const\| |
| [bool](class_bool.md) | [is_gutter_clickable](class_textedit.md)(gutter\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_gutter_drawn](class_textedit.md)(gutter\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_gutter_overwritable](class_textedit.md)(gutter\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_in_mulitcaret_edit](class_textedit.md)() \|const\| |
| [bool](class_bool.md) | [is_line_gutter_clickable](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_in_viewport](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_wrapped](class_textedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_menu_visible](class_textedit.md)() \|const\| |
| [bool](class_bool.md) | [is_mouse_over_selection](class_textedit.md)(edges\: [bool](class_bool.md), caret_index\: [int](class_int.md) = -1) \|const\| |
| [bool](class_bool.md) | [is_overtype_mode_enabled](class_textedit.md)() \|const\| |
| \|void\| | [menu_option](class_textedit.md)(option\: [int](class_int.md)) |
| \|void\| | [merge_gutters](class_textedit.md)(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) |
| \|void\| | [merge_overlapping_carets](class_textedit.md)() |
| [bool](class_bool.md) | [multicaret_edit_ignore_caret](class_textedit.md)(caret_index\: [int](class_int.md)) \|const\| |
| \|void\| | [paste](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [paste_primary_clipboard](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [redo](class_textedit.md)() |
| \|void\| | [remove_caret](class_textedit.md)(caret\: [int](class_int.md)) |
| \|void\| | [remove_gutter](class_textedit.md)(gutter\: [int](class_int.md)) |
| \|void\| | [remove_line_at](class_textedit.md)(line\: [int](class_int.md), move_carets_down\: [bool](class_bool.md) = true) |
| \|void\| | [remove_secondary_carets](class_textedit.md)() |
| \|void\| | [remove_text](class_textedit.md)(from_line\: [int](class_int.md), from_column\: [int](class_int.md), to_line\: [int](class_int.md), to_column\: [int](class_int.md)) |
| [Vector2i](class_vector2i.md) | [search](class_textedit.md)(text\: [String](class_string.md), flags\: [int](class_int.md), from_line\: [int](class_int.md), from_column\: [int](class_int.md)) \|const\| |
| \|void\| | [select](class_textedit.md)(origin_line\: [int](class_int.md), origin_column\: [int](class_int.md), caret_line\: [int](class_int.md), caret_column\: [int](class_int.md), caret_index\: [int](class_int.md) = 0) |
| \|void\| | [select_all](class_textedit.md)() |
| \|void\| | [select_word_under_caret](class_textedit.md)(caret_index\: [int](class_int.md) = -1) |
| \|void\| | [set_caret_column](class_textedit.md)(column\: [int](class_int.md), adjust_viewport\: [bool](class_bool.md) = true, caret_index\: [int](class_int.md) = 0) |
| \|void\| | [set_caret_line](class_textedit.md)(line\: [int](class_int.md), adjust_viewport\: [bool](class_bool.md) = true, can_be_hidden\: [bool](class_bool.md) = true, wrap_index\: [int](class_int.md) = 0, caret_index\: [int](class_int.md) = 0) |
| \|void\| | [set_gutter_clickable](class_textedit.md)(gutter\: [int](class_int.md), clickable\: [bool](class_bool.md)) |
| \|void\| | [set_gutter_custom_draw](class_textedit.md)(column\: [int](class_int.md), draw_callback\: [Callable](class_callable.md)) |
| \|void\| | [set_gutter_draw](class_textedit.md)(gutter\: [int](class_int.md), draw\: [bool](class_bool.md)) |
| \|void\| | [set_gutter_name](class_textedit.md)(gutter\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_gutter_overwritable](class_textedit.md)(gutter\: [int](class_int.md), overwritable\: [bool](class_bool.md)) |
| \|void\| | [set_gutter_type](class_textedit.md)(gutter\: [int](class_int.md), type\: [GutterType](class_textedit.md)) |
| \|void\| | [set_gutter_width](class_textedit.md)(gutter\: [int](class_int.md), width\: [int](class_int.md)) |
| \|void\| | [set_line](class_textedit.md)(line\: [int](class_int.md), new_text\: [String](class_string.md)) |
| \|void\| | [set_line_as_center_visible](class_textedit.md)(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) |
| \|void\| | [set_line_as_first_visible](class_textedit.md)(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) |
| \|void\| | [set_line_as_last_visible](class_textedit.md)(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) |
| \|void\| | [set_line_background_color](class_textedit.md)(line\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_line_gutter_clickable](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md), clickable\: [bool](class_bool.md)) |
| \|void\| | [set_line_gutter_icon](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) |
| \|void\| | [set_line_gutter_item_color](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_line_gutter_metadata](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md), metadata\: [Variant](class_variant.md)) |
| \|void\| | [set_line_gutter_text](class_textedit.md)(line\: [int](class_int.md), gutter\: [int](class_int.md), text\: [String](class_string.md)) |
| \|void\| | [set_overtype_mode_enabled](class_textedit.md)(enabled\: [bool](class_bool.md)) |
| \|void\| | [set_search_flags](class_textedit.md)(flags\: [int](class_int.md)) |
| \|void\| | [set_search_text](class_textedit.md)(search_text\: [String](class_string.md)) |
| \|void\| | [set_selection_mode](class_textedit.md)(mode\: [SelectionMode](class_textedit.md)) |
| \|void\| | [set_selection_origin_column](class_textedit.md)(column\: [int](class_int.md), caret_index\: [int](class_int.md) = 0) |
| \|void\| | [set_selection_origin_line](class_textedit.md)(line\: [int](class_int.md), can_be_hidden\: [bool](class_bool.md) = true, wrap_index\: [int](class_int.md) = -1, caret_index\: [int](class_int.md) = 0) |
| \|void\| | [set_tab_size](class_textedit.md)(size\: [int](class_int.md)) |
| \|void\| | [set_tooltip_request_func](class_textedit.md)(callback\: [Callable](class_callable.md)) |
| \|void\| | [skip_selection_for_next_occurrence](class_textedit.md)() |
| \|void\| | [start_action](class_textedit.md)(action\: [EditAction](class_textedit.md)) |
| \|void\| | [swap_lines](class_textedit.md)(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) |
| \|void\| | [tag_saved_version](class_textedit.md)() |
| \|void\| | [undo](class_textedit.md)() |

## Theme Properties

| [Color](class_color.md) | [background_color](class_textedit.md) | `Color(0, 0, 0, 0)` |
| --- | --- | --- |
| [Color](class_color.md) | [caret_background_color](class_textedit.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [caret_color](class_textedit.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [current_line_color](class_textedit.md) | `Color(0.25, 0.25, 0.26, 0.8)` |
| [Color](class_color.md) | [font_color](class_textedit.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_outline_color](class_textedit.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_placeholder_color](class_textedit.md) | `Color(0.875, 0.875, 0.875, 0.6)` |
| [Color](class_color.md) | [font_readonly_color](class_textedit.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [font_selected_color](class_textedit.md) | `Color(0, 0, 0, 0)` |
| [Color](class_color.md) | [search_result_border_color](class_textedit.md) | `Color(0.3, 0.3, 0.3, 0.4)` |
| [Color](class_color.md) | [search_result_color](class_textedit.md) | `Color(0.3, 0.3, 0.3, 1)` |
| [Color](class_color.md) | [selection_color](class_textedit.md) | `Color(0.5, 0.5, 0.5, 1)` |
| [Color](class_color.md) | [word_highlighted_color](class_textedit.md) | `Color(0.5, 0.5, 0.5, 0.25)` |
| [int](class_int.md) | [caret_width](class_textedit.md) | `1` |
| [int](class_int.md) | [line_spacing](class_textedit.md) | `4` |
| [int](class_int.md) | [outline_size](class_textedit.md) | `0` |
| [int](class_int.md) | [wrap_offset](class_textedit.md) | `10` |
| [Font](class_font.md) | [font](class_textedit.md) |  |
| [int](class_int.md) | [font_size](class_textedit.md) |  |
| [Texture2D](class_texture2d.md) | [space](class_textedit.md) |  |
| [Texture2D](class_texture2d.md) | [tab](class_textedit.md) |  |
| [AudioStream](class_audiostream.md) | [caret_move_rejected_sound](class_textedit.md) |  |
| [AudioStream](class_audiostream.md) | [caret_moved_sound](class_textedit.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_textedit.md) |  |
| [AudioStream](class_audiostream.md) | [text_change_rejected_sound](class_textedit.md) |  |
| [AudioStream](class_audiostream.md) | [text_changed_sound](class_textedit.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_textedit.md) |  |
| [StyleBox](class_stylebox.md) | [normal](class_textedit.md) |  |
| [StyleBox](class_stylebox.md) | [read_only](class_textedit.md) |  |

----

## Signals

**caret_changed**() [🔗](class_textedit.md)

Emitted when any caret changes position.

----

**gutter_added**() [🔗](class_textedit.md)

Emitted when a gutter is added.

----

**gutter_clicked**(line\: [int](class_int.md), gutter\: [int](class_int.md)) [🔗](class_textedit.md)

Emitted when a gutter is clicked.

----

**gutter_removed**() [🔗](class_textedit.md)

Emitted when a gutter is removed.

----

**lines_edited_from**(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) [🔗](class_textedit.md)

Emitted immediately when the text changes.

When text is added `from_line` will be less than `to_line`. On a remove `to_line` will be less than `from_line`.

----

**text_changed**() [🔗](class_textedit.md)

Emitted when the text changes.

----

**text_set**() [🔗](class_textedit.md)

Emitted when [clear()](class_textedit.md) is called or [text](class_textedit.md) is set.

----

## Enumerations

enum **MenuItems**: [🔗](class_textedit.md)

[MenuItems](class_textedit.md) **MENU_CUT** = `0`

Cuts (copies and clears) the selected text.

[MenuItems](class_textedit.md) **MENU_COPY** = `1`

Copies the selected text.

[MenuItems](class_textedit.md) **MENU_PASTE** = `2`

Pastes the clipboard text over the selected text (or at the cursor's position).

[MenuItems](class_textedit.md) **MENU_CLEAR** = `3`

Erases the whole **TextEdit** text.

[MenuItems](class_textedit.md) **MENU_SELECT_ALL** = `4`

Selects the whole **TextEdit** text.

[MenuItems](class_textedit.md) **MENU_UNDO** = `5`

Undoes the previous action.

[MenuItems](class_textedit.md) **MENU_REDO** = `6`

Redoes the previous action.

[MenuItems](class_textedit.md) **MENU_SUBMENU_TEXT_DIR** = `7`

ID of "Text Writing Direction" submenu.

[MenuItems](class_textedit.md) **MENU_DIR_INHERITED** = `8`

Sets text direction to inherited.

[MenuItems](class_textedit.md) **MENU_DIR_AUTO** = `9`

Sets text direction to automatic.

[MenuItems](class_textedit.md) **MENU_DIR_LTR** = `10`

Sets text direction to left-to-right.

[MenuItems](class_textedit.md) **MENU_DIR_RTL** = `11`

Sets text direction to right-to-left.

[MenuItems](class_textedit.md) **MENU_DISPLAY_UCC** = `12`

Toggles control character display.

[MenuItems](class_textedit.md) **MENU_SUBMENU_INSERT_UCC** = `13`

ID of "Insert Control Character" submenu.

[MenuItems](class_textedit.md) **MENU_INSERT_LRM** = `14`

Inserts left-to-right mark (LRM) character.

[MenuItems](class_textedit.md) **MENU_INSERT_RLM** = `15`

Inserts right-to-left mark (RLM) character.

[MenuItems](class_textedit.md) **MENU_INSERT_LRE** = `16`

Inserts start of left-to-right embedding (LRE) character.

[MenuItems](class_textedit.md) **MENU_INSERT_RLE** = `17`

Inserts start of right-to-left embedding (RLE) character.

[MenuItems](class_textedit.md) **MENU_INSERT_LRO** = `18`

Inserts start of left-to-right override (LRO) character.

[MenuItems](class_textedit.md) **MENU_INSERT_RLO** = `19`

Inserts start of right-to-left override (RLO) character.

[MenuItems](class_textedit.md) **MENU_INSERT_PDF** = `20`

Inserts pop direction formatting (PDF) character.

[MenuItems](class_textedit.md) **MENU_INSERT_ALM** = `21`

Inserts Arabic letter mark (ALM) character.

[MenuItems](class_textedit.md) **MENU_INSERT_LRI** = `22`

Inserts left-to-right isolate (LRI) character.

[MenuItems](class_textedit.md) **MENU_INSERT_RLI** = `23`

Inserts right-to-left isolate (RLI) character.

[MenuItems](class_textedit.md) **MENU_INSERT_FSI** = `24`

Inserts first strong isolate (FSI) character.

[MenuItems](class_textedit.md) **MENU_INSERT_PDI** = `25`

Inserts pop direction isolate (PDI) character.

[MenuItems](class_textedit.md) **MENU_INSERT_ZWJ** = `26`

Inserts zero width joiner (ZWJ) character.

[MenuItems](class_textedit.md) **MENU_INSERT_ZWNJ** = `27`

Inserts zero width non-joiner (ZWNJ) character.

[MenuItems](class_textedit.md) **MENU_INSERT_WJ** = `28`

Inserts word joiner (WJ) character.

[MenuItems](class_textedit.md) **MENU_INSERT_SHY** = `29`

Inserts soft hyphen (SHY) character.

[MenuItems](class_textedit.md) **MENU_EMOJI_AND_SYMBOL** = `30`

Opens system emoji and symbol picker.

[MenuItems](class_textedit.md) **MENU_MAX** = `31`

Represents the size of the [MenuItems](class_textedit.md) enum.

----

enum **EditAction**: [🔗](class_textedit.md)

[EditAction](class_textedit.md) **ACTION_NONE** = `0`

No current action.

[EditAction](class_textedit.md) **ACTION_TYPING** = `1`

A typing action.

[EditAction](class_textedit.md) **ACTION_BACKSPACE** = `2`

A backwards delete action.

[EditAction](class_textedit.md) **ACTION_DELETE** = `3`

A forward delete action.

----

enum **SearchFlags**: [🔗](class_textedit.md)

[SearchFlags](class_textedit.md) **SEARCH_MATCH_CASE** = `1`

Match case when searching.

[SearchFlags](class_textedit.md) **SEARCH_WHOLE_WORDS** = `2`

Match whole words when searching.

[SearchFlags](class_textedit.md) **SEARCH_BACKWARDS** = `4`

Search from end to beginning.

----

enum **CaretType**: [🔗](class_textedit.md)

[CaretType](class_textedit.md) **CARET_TYPE_LINE** = `0`

Vertical line caret.

[CaretType](class_textedit.md) **CARET_TYPE_BLOCK** = `1`

Block caret.

----

enum **SelectionMode**: [🔗](class_textedit.md)

[SelectionMode](class_textedit.md) **SELECTION_MODE_NONE** = `0`

Not selecting.

[SelectionMode](class_textedit.md) **SELECTION_MODE_SHIFT** = `1`

Select as if `shift` is pressed.

[SelectionMode](class_textedit.md) **SELECTION_MODE_POINTER** = `2`

Select single characters as if the user single clicked.

[SelectionMode](class_textedit.md) **SELECTION_MODE_WORD** = `3`

Select whole words as if the user double clicked.

[SelectionMode](class_textedit.md) **SELECTION_MODE_LINE** = `4`

Select whole lines as if the user triple clicked.

----

enum **LineWrappingMode**: [🔗](class_textedit.md)

[LineWrappingMode](class_textedit.md) **LINE_WRAPPING_NONE** = `0`

Line wrapping is disabled.

[LineWrappingMode](class_textedit.md) **LINE_WRAPPING_BOUNDARY** = `1`

Line wrapping occurs at the control boundary, beyond what would normally be visible.

----

enum **GutterType**: [🔗](class_textedit.md)

[GutterType](class_textedit.md) **GUTTER_TYPE_STRING** = `0`

When a gutter is set to string using [set_gutter_type()](class_textedit.md), it is used to contain text set via the [set_line_gutter_text()](class_textedit.md) method.

[GutterType](class_textedit.md) **GUTTER_TYPE_ICON** = `1`

When a gutter is set to icon using [set_gutter_type()](class_textedit.md), it is used to contain an icon set via the [set_line_gutter_icon()](class_textedit.md) method.

[GutterType](class_textedit.md) **GUTTER_TYPE_CUSTOM** = `2`

When a gutter is set to custom using [set_gutter_type()](class_textedit.md), it is used to contain custom visuals controlled by a callback method set via the [set_gutter_custom_draw()](class_textedit.md) method.

----

## Property Descriptions

[AutowrapMode](class_textserver.md) **autowrap_mode** = `3` [🔗](class_textedit.md)

- |void| **set_autowrap_mode**(value\: [AutowrapMode](class_textserver.md))
- [AutowrapMode](class_textserver.md) **get_autowrap_mode**()

If [wrap_mode](class_textedit.md) is set to [LINE_WRAPPING_BOUNDARY](class_textedit.md), sets text wrapping mode.

----

[bool](class_bool.md) **backspace_deletes_composite_character_enabled** = `false` [🔗](class_textedit.md)

- |void| **set_backspace_deletes_composite_character_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_backspace_deletes_composite_character_enabled**()

If `true` and [caret_mid_grapheme](class_textedit.md) is `false`, backspace deletes an entire composite character such as ❤️‍🩹, instead of deleting part of the composite character.

----

[bool](class_bool.md) **caret_blink** = `false` [🔗](class_textedit.md)

- |void| **set_caret_blink_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_caret_blink_enabled**()

If `true`, makes the caret blink.

----

[float](class_float.md) **caret_blink_interval** = `0.65` [🔗](class_textedit.md)

- |void| **set_caret_blink_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_caret_blink_interval**()

The interval at which the caret blinks (in seconds).

----

[bool](class_bool.md) **caret_draw_when_editable_disabled** = `false` [🔗](class_textedit.md)

- |void| **set_draw_caret_when_editable_disabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_caret_when_editable_disabled**()

If `true`, caret will be visible when [editable](class_textedit.md) is disabled.

----

[bool](class_bool.md) **caret_mid_grapheme** = `false` [🔗](class_textedit.md)

- |void| **set_caret_mid_grapheme_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_caret_mid_grapheme_enabled**()

Allow moving caret, selecting and removing the individual composite character components.

**Note:** `Backspace` is always removing individual composite character components.

----

[bool](class_bool.md) **caret_move_on_right_click** = `true` [🔗](class_textedit.md)

- |void| **set_move_caret_on_right_click_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_move_caret_on_right_click_enabled**()

If `true`, a right-click moves the caret at the mouse position before displaying the context menu.

If `false`, the context menu ignores mouse location.

----

[bool](class_bool.md) **caret_multiple** = `true` [🔗](class_textedit.md)

- |void| **set_multiple_carets_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_multiple_carets_enabled**()

If `true`, multiple carets are allowed. Left-clicking with `Alt` adds a new caret. See [add_caret()](class_textedit.md) and [get_caret_count()](class_textedit.md).

----

[CaretType](class_textedit.md) **caret_type** = `0` [🔗](class_textedit.md)

- |void| **set_caret_type**(value\: [CaretType](class_textedit.md))
- [CaretType](class_textedit.md) **get_caret_type**()

Set the type of caret to draw.

----

[bool](class_bool.md) **context_menu_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_context_menu_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_context_menu_enabled**()

If `true`, a right-click displays the context menu.

----

[String](class_string.md) **custom_word_separators** = `""` [🔗](class_textedit.md)

- |void| **set_custom_word_separators**(value\: [String](class_string.md))
- [String](class_string.md) **get_custom_word_separators**()

The characters to consider as word delimiters if [use_custom_word_separators](class_textedit.md) is `true`. The characters should be defined without separation, for example `#_!`.

----

[bool](class_bool.md) **deselect_on_focus_loss_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_deselect_on_focus_loss_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deselect_on_focus_loss_enabled**()

If `true`, the selected text will be deselected when focus is lost.

----

[bool](class_bool.md) **drag_and_drop_selection_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_drag_and_drop_selection_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drag_and_drop_selection_enabled**()

If `true`, allow drag and drop of selected text. Text can still be dropped from other sources.

----

[bool](class_bool.md) **draw_control_chars** = `false` [🔗](class_textedit.md)

- |void| **set_draw_control_chars**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_control_chars**()

If `true`, control characters are displayed.

----

[bool](class_bool.md) **draw_spaces** = `false` [🔗](class_textedit.md)

- |void| **set_draw_spaces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_spaces**()

If `true`, the "space" character will have a visible representation.

----

[bool](class_bool.md) **draw_tabs** = `false` [🔗](class_textedit.md)

- |void| **set_draw_tabs**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_tabs**()

If `true`, the "tab" character will have a visible representation.

----

[bool](class_bool.md) **editable** = `true` [🔗](class_textedit.md)

- |void| **set_editable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editable**()

If `false`, existing text cannot be modified and new text cannot be added.

----

[bool](class_bool.md) **emoji_menu_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_emoji_menu_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emoji_menu_enabled**()

If `true`, "Emoji and Symbols" menu is enabled.

----

[bool](class_bool.md) **empty_selection_clipboard_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_empty_selection_clipboard_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_empty_selection_clipboard_enabled**()

If `true`, copying or cutting without a selection is performed on all lines with a caret. Otherwise, copy and cut require a selection.

----

[bool](class_bool.md) **highlight_all_occurrences** = `false` [🔗](class_textedit.md)

- |void| **set_highlight_all_occurrences**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_highlight_all_occurrences_enabled**()

If `true`, all occurrences of the selected text will be highlighted.

----

[bool](class_bool.md) **highlight_current_line** = `false` [🔗](class_textedit.md)

- |void| **set_highlight_current_line**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_highlight_current_line_enabled**()

If `true`, the line containing the cursor is highlighted.

----

[bool](class_bool.md) **indent_wrapped_lines** = `false` [🔗](class_textedit.md)

- |void| **set_indent_wrapped_lines**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_indent_wrapped_lines**()

If `true`, all wrapped lines are indented to the same amount as the unwrapped line.

----

[String](class_string.md) **language** = `""` [🔗](class_textedit.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[bool](class_bool.md) **middle_mouse_paste_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_middle_mouse_paste_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_middle_mouse_paste_enabled**()

If `false`, using middle mouse button to paste clipboard will be disabled.

**Note:** This method is only implemented on Linux.

----

[bool](class_bool.md) **minimap_draw** = `false` [🔗](class_textedit.md)

- |void| **set_draw_minimap**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_minimap**()

If `true`, a minimap is shown, providing an outline of your source code. The minimap uses a fixed-width text size.

----

[int](class_int.md) **minimap_width** = `80` [🔗](class_textedit.md)

- |void| **set_minimap_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_minimap_width**()

The width, in pixels, of the minimap.

----

[String](class_string.md) **placeholder_text** = `""` [🔗](class_textedit.md)

- |void| **set_placeholder**(value\: [String](class_string.md))
- [String](class_string.md) **get_placeholder**()

Text shown when the **TextEdit** is empty. It is **not** the **TextEdit**'s default value (see [text](class_textedit.md)).

----

[bool](class_bool.md) **scroll_fit_content_height** = `false` [🔗](class_textedit.md)

- |void| **set_fit_content_height_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_fit_content_height_enabled**()

If `true`, **TextEdit** fits its minimum height to the number of visible lines instead of scrolling vertically. If a maximum height is set (for example via [Control.custom_maximum_size](class_control.md)) and content exceeds it, a vertical scrollbar is shown.

----

[bool](class_bool.md) **scroll_fit_content_width** = `false` [🔗](class_textedit.md)

- |void| **set_fit_content_width_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_fit_content_width_enabled**()

If `true`, **TextEdit** fits its minimum width to the widest line instead of scrolling horizontally. If a maximum width is set (for example via [Control.custom_maximum_size](class_control.md)) and content exceeds it, a horizontal scrollbar is shown.

----

[int](class_int.md) **scroll_horizontal** = `0` [🔗](class_textedit.md)

- |void| **set_h_scroll**(value\: [int](class_int.md))
- [int](class_int.md) **get_h_scroll**()

If there is a horizontal scrollbar, this determines the current horizontal scroll value in pixels.

----

[bool](class_bool.md) **scroll_past_end_of_file** = `false` [🔗](class_textedit.md)

- |void| **set_scroll_past_end_of_file_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_scroll_past_end_of_file_enabled**()

Allow scrolling past the last line into "virtual" space.

----

[bool](class_bool.md) **scroll_smooth** = `false` [🔗](class_textedit.md)

- |void| **set_smooth_scroll_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_smooth_scroll_enabled**()

Scroll smoothly over the text rather than jumping to the next location.

----

[float](class_float.md) **scroll_v_scroll_speed** = `80.0` [🔗](class_textedit.md)

- |void| **set_v_scroll_speed**(value\: [float](class_float.md))
- [float](class_float.md) **get_v_scroll_speed**()

Sets the scroll speed with the minimap or when [scroll_smooth](class_textedit.md) is enabled.

----

[float](class_float.md) **scroll_vertical** = `0.0` [🔗](class_textedit.md)

- |void| **set_v_scroll**(value\: [float](class_float.md))
- [float](class_float.md) **get_v_scroll**()

If there is a vertical scrollbar, this determines the current vertical scroll value in line numbers, starting at 0 for the top line.

----

[bool](class_bool.md) **selecting_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_selecting_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selecting_enabled**()

If `true`, text can be selected.

If `false`, text can not be selected by the user or by the [select()](class_textedit.md) or [select_all()](class_textedit.md) methods.

----

[bool](class_bool.md) **selection_handle_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_selection_handle_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selection_handle_enabled**()

If `true`, enables the handles used for text selection. These handles are only visible on touchscreen and can be dragged to adjust the selected text range.

----

[bool](class_bool.md) **shortcut_keys_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_shortcut_keys_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shortcut_keys_enabled**()

If `true`, shortcut keys for context menu items are enabled, even if the context menu is disabled.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_textedit.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_textedit.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[SyntaxHighlighter](class_syntaxhighlighter.md) **syntax_highlighter** [🔗](class_textedit.md)

- |void| **set_syntax_highlighter**(value\: [SyntaxHighlighter](class_syntaxhighlighter.md))
- [SyntaxHighlighter](class_syntaxhighlighter.md) **get_syntax_highlighter**()

The syntax highlighter to use.

**Note:** A [SyntaxHighlighter](class_syntaxhighlighter.md) instance should not be used across multiple **TextEdit** nodes.

----

[bool](class_bool.md) **tab_input_mode** = `true` [🔗](class_textedit.md)

- |void| **set_tab_input_mode**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_tab_input_mode**()

If `true`, [ProjectSettings.input/ui_text_indent](class_projectsettings.md) input `Tab` character, otherwise it moves keyboard focus to the next [Control](class_control.md) in the scene.

----

[String](class_string.md) **text** = `""` [🔗](class_textedit.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

String value of the **TextEdit**.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_textedit.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

[bool](class_bool.md) **use_custom_word_separators** = `false` [🔗](class_textedit.md)

- |void| **set_use_custom_word_separators**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_custom_word_separators_enabled**()

If `false`, using `Ctrl + Left` or `Ctrl + Right` (`Cmd + Left` or `Cmd + Right` on macOS) bindings will use the behavior of [use_default_word_separators](class_textedit.md). If `true`, it will also stop the caret if a character within [custom_word_separators](class_textedit.md) is detected. Useful for subword moving. This behavior also will be applied to the behavior of text selection.

----

[bool](class_bool.md) **use_default_word_separators** = `true` [🔗](class_textedit.md)

- |void| **set_use_default_word_separators**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_word_separators_enabled**()

If `false`, using `Ctrl + Left` or `Ctrl + Right` (`Cmd + Left` or `Cmd + Right` on macOS) bindings will stop moving caret only if a space or punctuation is detected. If `true`, it will also stop the caret if a character is part of ``!"#$%&'()*+,-./:;<=>?@[\]^`{|}~``, the Unicode General Punctuation table, or the Unicode CJK Punctuation table. Useful for subword moving. This behavior also will be applied to the behavior of text selection.

----

[bool](class_bool.md) **virtual_keyboard_enabled** = `true` [🔗](class_textedit.md)

- |void| **set_virtual_keyboard_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_virtual_keyboard_enabled**()

If `true`, the native virtual keyboard is enabled on platforms that support it.

----

[bool](class_bool.md) **virtual_keyboard_show_on_focus** = `true` [🔗](class_textedit.md)

- |void| **set_virtual_keyboard_show_on_focus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_virtual_keyboard_show_on_focus**()

If `true`, the native virtual keyboard is shown on focus events on platforms that support it.

----

[LineWrappingMode](class_textedit.md) **wrap_mode** = `0` [🔗](class_textedit.md)

- |void| **set_line_wrapping_mode**(value\: [LineWrappingMode](class_textedit.md))
- [LineWrappingMode](class_textedit.md) **get_line_wrapping_mode**()

Sets the line wrapping mode to use.

----

## Method Descriptions

|void| **_backspace**(caret_index\: [int](class_int.md)) |virtual| [🔗](class_textedit.md)

Override this method to define what happens when the user presses the backspace key.

----

|void| **_copy**(caret_index\: [int](class_int.md)) |virtual| [🔗](class_textedit.md)

Override this method to define what happens when the user performs a copy operation.

----

|void| **_cut**(caret_index\: [int](class_int.md)) |virtual| [🔗](class_textedit.md)

Override this method to define what happens when the user performs a cut operation.

----

|void| **_handle_unicode_input**(unicode_char\: [int](class_int.md), caret_index\: [int](class_int.md)) |virtual| [🔗](class_textedit.md)

Override this method to define what happens when the user types in the provided key `unicode_char`.

----

|void| **_paste**(caret_index\: [int](class_int.md)) |virtual| [🔗](class_textedit.md)

Override this method to define what happens when the user performs a paste operation.

----

|void| **_paste_primary_clipboard**(caret_index\: [int](class_int.md)) |virtual| [🔗](class_textedit.md)

Override this method to define what happens when the user performs a paste operation with middle mouse button.

**Note:** This method is only implemented on Linux.

----

[int](class_int.md) **add_caret**(line\: [int](class_int.md), column\: [int](class_int.md)) [🔗](class_textedit.md)

Adds a new caret at the given location. Returns the index of the new caret, or `-1` if the location is invalid.

----

|void| **add_caret_at_carets**(below\: [bool](class_bool.md)) [🔗](class_textedit.md)

Adds an additional caret above or below every caret. If `below` is `true` the new caret will be added below and above otherwise.

----

|void| **add_gutter**(at\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Register a new gutter to this **TextEdit**. Use `at` to have a specific gutter order. A value of `-1` appends the gutter to the right.

----

|void| **add_selection_for_next_occurrence**() [🔗](class_textedit.md)

Adds a selection and a caret for the next occurrence of the current selection. If there is no active selection, selects word under caret.

----

|void| **adjust_carets_after_edit**(caret\: [int](class_int.md), from_line\: [int](class_int.md), from_col\: [int](class_int.md), to_line\: [int](class_int.md), to_col\: [int](class_int.md)) [🔗](class_textedit.md)

**Deprecated:** No longer necessary since methods now adjust carets themselves.

This method does nothing.

----

|void| **adjust_viewport_to_caret**(caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Adjust the viewport so the caret is visible.

----

|void| **apply_ime**() [🔗](class_textedit.md)

Applies text from the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) (IME) to each caret and closes the IME if it is open.

----

|void| **backspace**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Called when the user presses the backspace key. Can be overridden with [_backspace()](class_textedit.md).

----

|void| **begin_complex_operation**() [🔗](class_textedit.md)

Starts a multipart edit. All edits will be treated as one action until [end_complex_operation()](class_textedit.md) is called.

----

|void| **begin_multicaret_edit**() [🔗](class_textedit.md)

Starts an edit for multiple carets. The edit must be ended with [end_multicaret_edit()](class_textedit.md). Multicaret edits can be used to edit text at multiple carets and delay merging the carets until the end, so the caret indexes aren't affected immediately. [begin_multicaret_edit()](class_textedit.md) and [end_multicaret_edit()](class_textedit.md) can be nested, and the merge will happen at the last [end_multicaret_edit()](class_textedit.md).

```
begin_complex_operation()
begin_multicaret_edit()
for i in range(get_caret_count()):
    if multicaret_edit_ignore_caret(i):
        continue
    # Logic here.
end_multicaret_edit()
end_complex_operation()
```

----

|void| **cancel_ime**() [🔗](class_textedit.md)

Closes the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) (IME) if it is open. Any text in the IME will be lost.

----

|void| **center_viewport_to_caret**(caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Centers the viewport on the line the editing caret is at. This also resets the [scroll_horizontal](class_textedit.md) value to `0`.

----

|void| **clear**() [🔗](class_textedit.md)

Clears all text and related state. This clears the text content, selections, carets, and gutter line data. If [editable](class_textedit.md) is `false`, clears the undo history, otherwise preserves it. Does **not** reset other values (such as [placeholder_text](class_textedit.md), font, colors) to their defaults.

----

|void| **clear_undo_history**() [🔗](class_textedit.md)

Clears the undo history.

----

|void| **collapse_carets**(from_line\: [int](class_int.md), from_column\: [int](class_int.md), to_line\: [int](class_int.md), to_column\: [int](class_int.md), inclusive\: [bool](class_bool.md) = false) [🔗](class_textedit.md)

Collapse all carets in the given range to the `from_line` and `from_column` position.

`inclusive` applies to both ends.

If [is_in_mulitcaret_edit()](class_textedit.md) is `true`, carets that are collapsed will be `true` for [multicaret_edit_ignore_caret()](class_textedit.md).

[merge_overlapping_carets()](class_textedit.md) will be called if any carets were collapsed.

----

|void| **copy**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Copies the current text selection. Can be overridden with [_copy()](class_textedit.md).

----

|void| **cut**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Cuts the current selection. Can be overridden with [_cut()](class_textedit.md).

----

|void| **delete_selection**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Deletes the selected text.

----

|void| **deselect**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Deselects the current selection.

----

|void| **end_action**() [🔗](class_textedit.md)

Marks the end of steps in the current action started with [start_action()](class_textedit.md).

----

|void| **end_complex_operation**() [🔗](class_textedit.md)

Ends a multipart edit, started with [begin_complex_operation()](class_textedit.md). If called outside a complex operation, the current operation is pushed onto the undo/redo stack.

----

|void| **end_multicaret_edit**() [🔗](class_textedit.md)

Ends an edit for multiple carets, that was started with [begin_multicaret_edit()](class_textedit.md). If this was the last [end_multicaret_edit()](class_textedit.md) and [merge_overlapping_carets()](class_textedit.md) was called, carets will be merged.

----

[int](class_int.md) **get_caret_column**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the column the editing caret is at.

----

[int](class_int.md) **get_caret_count**() |const| [🔗](class_textedit.md)

Returns the number of carets in this **TextEdit**.

----

[Vector2](class_vector2.md) **get_caret_draw_pos**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the caret pixel draw position.

----

[PackedInt32Array](class_packedint32array.md) **get_caret_index_edit_order**() [🔗](class_textedit.md)

**Deprecated:** Carets no longer need to be edited in any specific order. If the carets need to be sorted, use [get_sorted_carets()](class_textedit.md) instead.

Returns a list of caret indexes in their edit order, this done from bottom to top. Edit order refers to the way actions such as [insert_text_at_caret()](class_textedit.md) are applied.

----

[int](class_int.md) **get_caret_line**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the line the editing caret is on.

----

[int](class_int.md) **get_caret_wrap_index**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the wrap index the editing caret is on.

----

[int](class_int.md) **get_first_non_whitespace_column**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the first column containing a non-whitespace character on the given line. If there is only whitespace, returns the number of characters.

----

[int](class_int.md) **get_first_visible_line**() |const| [🔗](class_textedit.md)

Returns the first visible line.

----

[int](class_int.md) **get_gutter_count**() |const| [🔗](class_textedit.md)

Returns the number of gutters registered.

----

[String](class_string.md) **get_gutter_name**(gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the name of the gutter at the given index.

----

[GutterType](class_textedit.md) **get_gutter_type**(gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the type of the gutter at the given index. Gutters can contain icons, text, or custom visuals.

----

[int](class_int.md) **get_gutter_width**(gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the width of the gutter at the given index.

----

[HScrollBar](class_hscrollbar.md) **get_h_scroll_bar**() |const| [🔗](class_textedit.md)

Returns the [HScrollBar](class_hscrollbar.md) used by **TextEdit**.

----

[int](class_int.md) **get_indent_level**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the indent level of the given line. This is the number of spaces and tabs at the beginning of the line, with the tabs taking the tab size into account (see [get_tab_size()](class_textedit.md)).

----

[int](class_int.md) **get_last_full_visible_line**() |const| [🔗](class_textedit.md)

Returns the last visible line. Use [get_last_full_visible_line_wrap_index()](class_textedit.md) for the wrap index.

----

[int](class_int.md) **get_last_full_visible_line_wrap_index**() |const| [🔗](class_textedit.md)

Returns the last visible wrap index of the last visible line.

----

[int](class_int.md) **get_last_unhidden_line**() |const| [🔗](class_textedit.md)

Returns the last unhidden line in the entire **TextEdit**.

----

[String](class_string.md) **get_line**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the text of a specific line.

----

[Color](class_color.md) **get_line_background_color**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the custom background color of the given line. If no color is set, returns `Color(0, 0, 0, 0)`.

----

[Vector2i](class_vector2i.md) **get_line_column_at_pos**(position\: [Vector2i](class_vector2i.md), clamp_line\: [bool](class_bool.md) = true, clamp_column\: [bool](class_bool.md) = true) |const| [🔗](class_textedit.md)

Returns the line and column at the given position. In the returned vector, `x` is the column and `y` is the line.

If `clamp_line` is `false` and `position` is below the last line, `Vector2i(-1, -1)` is returned.

If `clamp_column` is `false` and `position` is outside the column range of the line, `Vector2i(-1, -1)` is returned.

----

[int](class_int.md) **get_line_count**() |const| [🔗](class_textedit.md)

Returns the number of lines in the text.

----

[Texture2D](class_texture2d.md) **get_line_gutter_icon**(line\: [int](class_int.md), gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the icon currently in `gutter` at `line`. This only works when the gutter type is [GUTTER_TYPE_ICON](class_textedit.md) (see [set_gutter_type()](class_textedit.md)).

----

[Color](class_color.md) **get_line_gutter_item_color**(line\: [int](class_int.md), gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the color currently in `gutter` at `line`.

----

[Variant](class_variant.md) **get_line_gutter_metadata**(line\: [int](class_int.md), gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the metadata currently in `gutter` at `line`.

----

[String](class_string.md) **get_line_gutter_text**(line\: [int](class_int.md), gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the text currently in `gutter` at `line`. This only works when the gutter type is [GUTTER_TYPE_STRING](class_textedit.md) (see [set_gutter_type()](class_textedit.md)).

----

[int](class_int.md) **get_line_height**() |const| [🔗](class_textedit.md)

Returns the maximum value of the line height among all lines.

**Note:** The return value is influenced by [line_spacing](class_textedit.md) and [font_size](class_textedit.md). And it will not be less than `1`.

----

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_line_ranges_from_carets**(only_selections\: [bool](class_bool.md) = false, merge_adjacent\: [bool](class_bool.md) = true) |const| [🔗](class_textedit.md)

Returns an [Array](class_array.md) of line ranges where `x` is the first line and `y` is the last line. All lines within these ranges will have a caret on them or be part of a selection. Each line will only be part of one line range, even if it has multiple carets on it.

If a selection's end column ([get_selection_to_column()](class_textedit.md)) is at column `0`, that line will not be included. If a selection begins on the line after another selection ends and `merge_adjacent` is `true`, or they begin and end on the same line, one line range will include both selections.

----

[int](class_int.md) **get_line_width**(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = -1) |const| [🔗](class_textedit.md)

Returns the width in pixels of the `wrap_index` on `line`.

----

[String](class_string.md) **get_line_with_ime**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns line text as it is currently displayed, including IME composition string.

----

[int](class_int.md) **get_line_wrap_count**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the number of times the given line is wrapped.

----

[int](class_int.md) **get_line_wrap_index_at_column**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the wrap index of the given column on the given line. This ranges from `0` to [get_line_wrap_count()](class_textedit.md).

----

[PackedStringArray](class_packedstringarray.md) **get_line_wrapped_text**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns an array of [String](class_string.md)s representing each wrapped index.

----

[Vector2](class_vector2.md) **get_local_mouse_pos**() |const| [🔗](class_textedit.md)

Returns the local mouse position adjusted for the text direction.

----

[PopupMenu](class_popupmenu.md) **get_menu**() |const| [🔗](class_textedit.md)

Returns the [PopupMenu](class_popupmenu.md) of this **TextEdit**. By default, this menu is displayed when right-clicking on the **TextEdit**.

You can add custom menu items or remove standard ones. Make sure your IDs don't conflict with the standard ones (see [MenuItems](class_textedit.md)). For example:

```gdscript
func _ready():
    var menu = get_menu()
    # Remove all items after "Redo".
    menu.item_count = menu.get_item_index(MENU_REDO) + 1
    # Add custom items.
    menu.add_separator()
    menu.add_item("Insert Date", MENU_MAX + 1)
    # Connect callback.
    menu.id_pressed.connect(_on_item_pressed)

func _on_item_pressed(id):
    if id == MENU_MAX + 1:
        insert_text_at_caret(Time.get_date_string_from_system())
```

```csharp
public override void _Ready()
{
    var menu = GetMenu();
    // Remove all items after "Redo".
    menu.ItemCount = menu.GetItemIndex(TextEdit.MenuItems.Redo) + 1;
    // Add custom items.
    menu.AddSeparator();
    menu.AddItem("Insert Date", TextEdit.MenuItems.Max + 1);
    // Add event handler.
    menu.IdPressed += OnItemPressed;
}

public void OnItemPressed(int id)
{
    if (id == TextEdit.MenuItems.Max + 1)
    {
        InsertTextAtCaret(Time.GetDateStringFromSystem());
    }
}
```

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

[int](class_int.md) **get_minimap_line_at_pos**(position\: [Vector2i](class_vector2i.md)) |const| [🔗](class_textedit.md)

Returns the equivalent minimap line at `position`.

----

[int](class_int.md) **get_minimap_visible_lines**() |const| [🔗](class_textedit.md)

Returns the number of lines that may be drawn on the minimap.

----

[int](class_int.md) **get_next_composite_character_column**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the correct column at the end of a composite character like ❤️‍🩹 (mending heart; Unicode: `U+2764 U+FE0F U+200D U+1FA79`) which is comprised of more than one Unicode code point, if the caret is at the start of the composite character. Also returns the correct column with the caret at mid grapheme and for non-composite characters.

**Note:** To check at caret location use `get_next_composite_character_column(get_caret_line(), get_caret_column())`

----

[Vector2i](class_vector2i.md) **get_next_visible_line_index_offset_from**(line\: [int](class_int.md), wrap_index\: [int](class_int.md), visible_amount\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Similar to [get_next_visible_line_offset_from()](class_textedit.md), but takes into account the line wrap indexes. In the returned vector, `x` is the line, `y` is the wrap index.

----

[int](class_int.md) **get_next_visible_line_offset_from**(line\: [int](class_int.md), visible_amount\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the count to the next visible line from `line` to `line + visible_amount`. Can also count backwards. For example if a **TextEdit** has 5 lines with lines 2 and 3 hidden, calling this with `line = 1, visible_amount = 1` would return 3.

----

[Vector2i](class_vector2i.md) **get_pos_at_line_column**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the local position for the given `line` and `column`. If `x` or `y` of the returned vector equal `-1`, the position is outside of the viewable area of the control.

**Note:** The Y position corresponds to the bottom side of the line. Use [get_rect_at_line_column()](class_textedit.md) to get the top side position.

----

[int](class_int.md) **get_previous_composite_character_column**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the correct column at the start of a composite character like ❤️‍🩹 (mending heart; Unicode: `U+2764 U+FE0F U+200D U+1FA79`) which is comprised of more than one Unicode code point, if the caret is at the end of the composite character. Also returns the correct column with the caret at mid grapheme and for non-composite characters.

**Note:** To check at caret location use `get_previous_composite_character_column(get_caret_line(), get_caret_column())`

----

[Rect2i](class_rect2i.md) **get_rect_at_line_column**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the local position and size for the grapheme at the given `line` and `column`. If `x` or `y` position of the returned rect equal `-1`, the position is outside of the viewable area of the control.

**Note:** The Y position of the returned rect corresponds to the top side of the line, unlike [get_pos_at_line_column()](class_textedit.md) which returns the bottom side.

----

[int](class_int.md) **get_saved_version**() |const| [🔗](class_textedit.md)

Returns the last tagged saved version from [tag_saved_version()](class_textedit.md).

----

[float](class_float.md) **get_scroll_pos_for_line**(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the scroll position for `wrap_index` of `line`.

----

[String](class_string.md) **get_selected_text**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Returns the text inside the selection of a caret, or all the carets if `caret_index` is its default value `-1`.

----

[int](class_int.md) **get_selection_at_line_column**(line\: [int](class_int.md), column\: [int](class_int.md), include_edges\: [bool](class_bool.md) = true, only_selections\: [bool](class_bool.md) = true) |const| [🔗](class_textedit.md)

Returns the caret index of the selection at the given `line` and `column`, or `-1` if there is none.

If `include_edges` is `false`, the position must be inside the selection and not at either end. If `only_selections` is `false`, carets without a selection will also be considered.

----

[int](class_int.md) **get_selection_column**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

**Deprecated:** Use [get_selection_origin_column()](class_textedit.md) instead.

Returns the original start column of the selection.

----

[int](class_int.md) **get_selection_from_column**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the selection begin column. Returns the caret column if there is no selection.

----

[int](class_int.md) **get_selection_from_line**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the selection begin line. Returns the caret line if there is no selection.

----

[int](class_int.md) **get_selection_line**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

**Deprecated:** Use [get_selection_origin_line()](class_textedit.md) instead.

Returns the original start line of the selection.

----

[SelectionMode](class_textedit.md) **get_selection_mode**() |const| [🔗](class_textedit.md)

Returns the current selection mode.

----

[int](class_int.md) **get_selection_origin_column**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the origin column of the selection. This is the opposite end from the caret.

----

[int](class_int.md) **get_selection_origin_line**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the origin line of the selection. This is the opposite end from the caret.

----

[int](class_int.md) **get_selection_to_column**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the selection end column. Returns the caret column if there is no selection.

----

[int](class_int.md) **get_selection_to_line**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns the selection end line. Returns the caret line if there is no selection.

----

[PackedInt32Array](class_packedint32array.md) **get_sorted_carets**(include_ignored_carets\: [bool](class_bool.md) = false) |const| [🔗](class_textedit.md)

Returns the carets sorted by selection beginning from lowest line and column to highest (from top to bottom of text).

If `include_ignored_carets` is `false`, carets from [multicaret_edit_ignore_caret()](class_textedit.md) will be ignored.

----

[int](class_int.md) **get_tab_size**() |const| [🔗](class_textedit.md)

Returns the **TextEdit**'s tab size.

----

[int](class_int.md) **get_total_gutter_width**() |const| [🔗](class_textedit.md)

Returns the total width of all gutters and internal padding.

----

[int](class_int.md) **get_total_visible_line_count**() |const| [🔗](class_textedit.md)

Returns the total number of lines in the text. This includes wrapped lines and excludes folded lines. If [wrap_mode](class_textedit.md) is set to [LINE_WRAPPING_NONE](class_textedit.md) and no lines are folded (see [CodeEdit.is_line_folded()](class_codeedit.md)) then this is equivalent to [get_line_count()](class_textedit.md). See [get_visible_line_count_in_range()](class_textedit.md) for a limited range of lines.

----

[VScrollBar](class_vscrollbar.md) **get_v_scroll_bar**() |const| [🔗](class_textedit.md)

Returns the [VScrollBar](class_vscrollbar.md) of the **TextEdit**.

----

[int](class_int.md) **get_version**() |const| [🔗](class_textedit.md)

Returns the current version of the **TextEdit**. The version is a count of recorded operations by the undo/redo history.

----

[int](class_int.md) **get_visible_line_count**() |const| [🔗](class_textedit.md)

Returns the number of lines that can visually fit, rounded down, based on this control's height.

----

[int](class_int.md) **get_visible_line_count_in_range**(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns the total number of lines between `from_line` and `to_line` (inclusive) in the text. This includes wrapped lines and excludes folded lines. If the range covers all lines it is equivalent to [get_total_visible_line_count()](class_textedit.md).

----

[String](class_string.md) **get_word_at_pos**(position\: [Vector2](class_vector2.md)) |const| [🔗](class_textedit.md)

Returns the word at `position` (in pixels).

----

[String](class_string.md) **get_word_under_caret**(caret_index\: [int](class_int.md) = -1) |const| [🔗](class_textedit.md)

Returns a [String](class_string.md) text with the word under the caret's location.

----

[bool](class_bool.md) **has_ime_text**() |const| [🔗](class_textedit.md)

Returns `true` if the user has text in the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) (IME).

----

[bool](class_bool.md) **has_redo**() |const| [🔗](class_textedit.md)

Returns `true` if a "redo" action is available.

----

[bool](class_bool.md) **has_selection**(caret_index\: [int](class_int.md) = -1) |const| [🔗](class_textedit.md)

Returns `true` if the user has selected text.

----

[bool](class_bool.md) **has_undo**() |const| [🔗](class_textedit.md)

Returns `true` if an "undo" action is available.

----

|void| **insert_line_at**(line\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_textedit.md)

Inserts a new line with `text` at `line`.

----

|void| **insert_text**(text\: [String](class_string.md), line\: [int](class_int.md), column\: [int](class_int.md), before_selection_begin\: [bool](class_bool.md) = true, before_selection_end\: [bool](class_bool.md) = false) [🔗](class_textedit.md)

Inserts the `text` at `line` and `column`.

If `before_selection_begin` is `true`, carets and selections that begin at `line` and `column` will moved to the end of the inserted text, along with all carets after it.

If `before_selection_end` is `true`, selections that end at `line` and `column` will be extended to the end of the inserted text. These parameters can be used to insert text inside of or outside of selections.

----

|void| **insert_text_at_caret**(text\: [String](class_string.md), caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Insert the specified text at the caret position.

----

[bool](class_bool.md) **is_caret_after_selection_origin**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns `true` if the caret of the selection is after the selection origin. This can be used to determine the direction of the selection.

----

[bool](class_bool.md) **is_caret_visible**(caret_index\: [int](class_int.md) = 0) |const| [🔗](class_textedit.md)

Returns `true` if the caret is visible, `false` otherwise. A caret will be considered hidden if it is outside the scrollable area when scrolling is enabled.

**Note:** [is_caret_visible()](class_textedit.md) does not account for a caret being off-screen if it is still within the scrollable area. It will return `true` even if the caret is off-screen as long as it meets **TextEdit**'s own conditions for being visible. This includes uses of [scroll_fit_content_width](class_textedit.md) and [scroll_fit_content_height](class_textedit.md) that cause the **TextEdit** to expand beyond the viewport's bounds.

**Note:** This method does *not* guarantee an accurate visibility check immediately after setting the caret position. The correct value may only be available in the next frame after the **TextEdit** has finished drawing. This also applies to any operation that causes the **TextEdit** to change in size.

----

[bool](class_bool.md) **is_dragging_cursor**() |const| [🔗](class_textedit.md)

Returns `true` if the user is dragging their mouse for scrolling, selecting, or text dragging.

----

[bool](class_bool.md) **is_gutter_clickable**(gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns `true` if the gutter at the given index is clickable. See [set_gutter_clickable()](class_textedit.md).

----

[bool](class_bool.md) **is_gutter_drawn**(gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns `true` if the gutter at the given index is currently drawn. See [set_gutter_draw()](class_textedit.md).

----

[bool](class_bool.md) **is_gutter_overwritable**(gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns `true` if the gutter at the given index is overwritable. See [set_gutter_overwritable()](class_textedit.md).

----

[bool](class_bool.md) **is_in_mulitcaret_edit**() |const| [🔗](class_textedit.md)

Returns `true` if a [begin_multicaret_edit()](class_textedit.md) has been called and [end_multicaret_edit()](class_textedit.md) has not yet been called.

----

[bool](class_bool.md) **is_line_gutter_clickable**(line\: [int](class_int.md), gutter\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns `true` if the gutter at the given index on the given line is clickable. See [set_line_gutter_clickable()](class_textedit.md).

----

[bool](class_bool.md) **is_line_in_viewport**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns `true` if the given line is within the scope of the scrollable area of the viewport.

----

[bool](class_bool.md) **is_line_wrapped**(line\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns if the given line is wrapped.

----

[bool](class_bool.md) **is_menu_visible**() |const| [🔗](class_textedit.md)

Returns `true` if the menu is visible. Use this instead of `get_menu().visible` to improve performance (so the creation of the menu is avoided). See [get_menu()](class_textedit.md).

----

[bool](class_bool.md) **is_mouse_over_selection**(edges\: [bool](class_bool.md), caret_index\: [int](class_int.md) = -1) |const| [🔗](class_textedit.md)

Returns `true` if the mouse is over a selection. If `edges` is `true`, the edges are considered part of the selection.

----

[bool](class_bool.md) **is_overtype_mode_enabled**() |const| [🔗](class_textedit.md)

Returns `true` if overtype mode is enabled. See [set_overtype_mode_enabled()](class_textedit.md).

----

|void| **menu_option**(option\: [int](class_int.md)) [🔗](class_textedit.md)

Executes a given action as defined in the [MenuItems](class_textedit.md) enum.

----

|void| **merge_gutters**(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) [🔗](class_textedit.md)

Merge the gutters from `from_line` into `to_line`. Only overwritable gutters will be copied. See [set_gutter_overwritable()](class_textedit.md).

----

|void| **merge_overlapping_carets**() [🔗](class_textedit.md)

Merges any overlapping carets. Will favor the newest caret, or the caret with a selection.

If [is_in_mulitcaret_edit()](class_textedit.md) is `true`, the merge will be queued to happen at the end of the multicaret edit. See [begin_multicaret_edit()](class_textedit.md) and [end_multicaret_edit()](class_textedit.md).

**Note:** This is not called when a caret changes position but after certain actions, so it is possible to get into a state where carets overlap.

----

[bool](class_bool.md) **multicaret_edit_ignore_caret**(caret_index\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Returns `true` if the given `caret_index` should be ignored as part of a multicaret edit. See [begin_multicaret_edit()](class_textedit.md) and [end_multicaret_edit()](class_textedit.md). Carets that should be ignored are ones that were part of removed text and will likely be merged at the end of the edit, or carets that were added during the edit.

It is recommended to `continue` within a loop iterating on multiple carets if a caret should be ignored.

----

|void| **paste**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Paste at the current location. Can be overridden with [_paste()](class_textedit.md).

----

|void| **paste_primary_clipboard**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Pastes the primary clipboard.

----

|void| **redo**() [🔗](class_textedit.md)

Perform redo operation.

----

|void| **remove_caret**(caret\: [int](class_int.md)) [🔗](class_textedit.md)

Removes the given caret index.

**Note:** This can result in adjustment of all other caret indices.

----

|void| **remove_gutter**(gutter\: [int](class_int.md)) [🔗](class_textedit.md)

Removes the gutter at the given index.

----

|void| **remove_line_at**(line\: [int](class_int.md), move_carets_down\: [bool](class_bool.md) = true) [🔗](class_textedit.md)

Removes the line of text at `line`. Carets on this line will attempt to match their previous visual x position.

If `move_carets_down` is `true` carets will move to the next line down, otherwise carets will move up.

----

|void| **remove_secondary_carets**() [🔗](class_textedit.md)

Removes all additional carets.

----

|void| **remove_text**(from_line\: [int](class_int.md), from_column\: [int](class_int.md), to_line\: [int](class_int.md), to_column\: [int](class_int.md)) [🔗](class_textedit.md)

Removes text between the given positions.

----

[Vector2i](class_vector2i.md) **search**(text\: [String](class_string.md), flags\: [int](class_int.md), from_line\: [int](class_int.md), from_column\: [int](class_int.md)) |const| [🔗](class_textedit.md)

Perform a search inside the text. Search flags can be specified in the [SearchFlags](class_textedit.md) enum.

In the returned vector, `x` is the column, `y` is the line. If no results are found, both are equal to `-1`.

```gdscript
var result = search("print", SEARCH_WHOLE_WORDS, 0, 0)
if result.x != -1:
    # Result found.
    var line_number = result.y
    var column_number = result.x
```

```csharp
Vector2I result = Search("print", (uint)TextEdit.SearchFlags.WholeWords, 0, 0);
if (result.X != -1)
{
    // Result found.
    int lineNumber = result.Y;
    int columnNumber = result.X;
}
```

----

|void| **select**(origin_line\: [int](class_int.md), origin_column\: [int](class_int.md), caret_line\: [int](class_int.md), caret_column\: [int](class_int.md), caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Selects text from `origin_line` and `origin_column` to `caret_line` and `caret_column` for the given `caret_index`. This moves the selection origin and the caret. If the positions are the same, the selection will be deselected.

If [selecting_enabled](class_textedit.md) is `false`, no selection will occur.

**Note:** If supporting multiple carets this will not check for any overlap. See [merge_overlapping_carets()](class_textedit.md).

----

|void| **select_all**() [🔗](class_textedit.md)

Select all the text.

If [selecting_enabled](class_textedit.md) is `false`, no selection will occur.

----

|void| **select_word_under_caret**(caret_index\: [int](class_int.md) = -1) [🔗](class_textedit.md)

Selects the word under the caret.

----

|void| **set_caret_column**(column\: [int](class_int.md), adjust_viewport\: [bool](class_bool.md) = true, caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Moves the caret to the specified `column` index.

If `adjust_viewport` is `true`, the viewport will center at the caret position after the move occurs.

**Note:** If supporting multiple carets this will not check for any overlap. See [merge_overlapping_carets()](class_textedit.md).

----

|void| **set_caret_line**(line\: [int](class_int.md), adjust_viewport\: [bool](class_bool.md) = true, can_be_hidden\: [bool](class_bool.md) = true, wrap_index\: [int](class_int.md) = 0, caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Moves the caret to the specified `line` index. The caret column will be moved to the same visual position it was at the last time [set_caret_column()](class_textedit.md) was called, or clamped to the end of the line.

If `adjust_viewport` is `true`, the viewport will center at the caret position after the move occurs.

If `can_be_hidden` is `true`, the specified `line` can be hidden.

If `wrap_index` is `-1`, the caret column will be clamped to the `line`'s length. If `wrap_index` is greater than `-1`, the column will be moved to attempt to match the visual x position on the line's `wrap_index` to the position from the last time [set_caret_column()](class_textedit.md) was called.

**Note:** If supporting multiple carets this will not check for any overlap. See [merge_overlapping_carets()](class_textedit.md).

----

|void| **set_gutter_clickable**(gutter\: [int](class_int.md), clickable\: [bool](class_bool.md)) [🔗](class_textedit.md)

If `true`, the mouse cursor will change to a pointing hand ([Control.CURSOR_POINTING_HAND](class_control.md)) when hovering over the gutter at the given index. See [is_gutter_clickable()](class_textedit.md) and [set_line_gutter_clickable()](class_textedit.md).

----

|void| **set_gutter_custom_draw**(column\: [int](class_int.md), draw_callback\: [Callable](class_callable.md)) [🔗](class_textedit.md)

Set a custom draw callback for the gutter at the given index. `draw_callback` must take the following arguments: A line index [int](class_int.md), a gutter index [int](class_int.md), and an area [Rect2](class_rect2.md). This callback only works when the gutter type is [GUTTER_TYPE_CUSTOM](class_textedit.md) (see [set_gutter_type()](class_textedit.md)).

----

|void| **set_gutter_draw**(gutter\: [int](class_int.md), draw\: [bool](class_bool.md)) [🔗](class_textedit.md)

If `true`, the gutter at the given index is drawn. The gutter type ([set_gutter_type()](class_textedit.md)) determines how it is drawn. See [is_gutter_drawn()](class_textedit.md).

----

|void| **set_gutter_name**(gutter\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_textedit.md)

Sets the name of the gutter at the given index.

----

|void| **set_gutter_overwritable**(gutter\: [int](class_int.md), overwritable\: [bool](class_bool.md)) [🔗](class_textedit.md)

If `true`, the line data of the gutter at the given index can be overridden when using [merge_gutters()](class_textedit.md). See [is_gutter_overwritable()](class_textedit.md).

----

|void| **set_gutter_type**(gutter\: [int](class_int.md), type\: [GutterType](class_textedit.md)) [🔗](class_textedit.md)

Sets the type of gutter at the given index. Gutters can contain icons, text, or custom visuals.

----

|void| **set_gutter_width**(gutter\: [int](class_int.md), width\: [int](class_int.md)) [🔗](class_textedit.md)

Set the width of the gutter at the given index.

----

|void| **set_line**(line\: [int](class_int.md), new_text\: [String](class_string.md)) [🔗](class_textedit.md)

Sets the text for a specific `line`.

Carets on the line will attempt to keep their visual x position.

----

|void| **set_line_as_center_visible**(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Positions the `wrap_index` of `line` at the center of the viewport.

----

|void| **set_line_as_first_visible**(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Positions the `wrap_index` of `line` at the top of the viewport.

----

|void| **set_line_as_last_visible**(line\: [int](class_int.md), wrap_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Positions the `wrap_index` of `line` at the bottom of the viewport.

----

|void| **set_line_background_color**(line\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_textedit.md)

Sets the custom background color of the given line. If transparent, this color is applied on top of the default background color (See [background_color](class_textedit.md)). If set to `Color(0, 0, 0, 0)`, no additional color is applied.

----

|void| **set_line_gutter_clickable**(line\: [int](class_int.md), gutter\: [int](class_int.md), clickable\: [bool](class_bool.md)) [🔗](class_textedit.md)

If `clickable` is `true`, makes the `gutter` on the given `line` clickable. This is like [set_gutter_clickable()](class_textedit.md), but for a single line. If [is_gutter_clickable()](class_textedit.md) is `true`, this will not have any effect. See [is_line_gutter_clickable()](class_textedit.md) and [gutter_clicked](class_textedit.md).

----

|void| **set_line_gutter_icon**(line\: [int](class_int.md), gutter\: [int](class_int.md), icon\: [Texture2D](class_texture2d.md)) [🔗](class_textedit.md)

Sets the icon for `gutter` on `line` to `icon`. This only works when the gutter type is [GUTTER_TYPE_ICON](class_textedit.md) (see [set_gutter_type()](class_textedit.md)).

----

|void| **set_line_gutter_item_color**(line\: [int](class_int.md), gutter\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_textedit.md)

Sets the color for `gutter` on `line` to `color`.

----

|void| **set_line_gutter_metadata**(line\: [int](class_int.md), gutter\: [int](class_int.md), metadata\: [Variant](class_variant.md)) [🔗](class_textedit.md)

Sets the metadata for `gutter` on `line` to `metadata`.

----

|void| **set_line_gutter_text**(line\: [int](class_int.md), gutter\: [int](class_int.md), text\: [String](class_string.md)) [🔗](class_textedit.md)

Sets the text for `gutter` on `line` to `text`. This only works when the gutter type is [GUTTER_TYPE_STRING](class_textedit.md) (see [set_gutter_type()](class_textedit.md)).

----

|void| **set_overtype_mode_enabled**(enabled\: [bool](class_bool.md)) [🔗](class_textedit.md)

If `true`, enables overtype mode. In this mode, typing overrides existing text instead of inserting text. The [ProjectSettings.input/ui_text_toggle_insert_mode](class_projectsettings.md) action toggles overtype mode. See [is_overtype_mode_enabled()](class_textedit.md).

----

|void| **set_search_flags**(flags\: [int](class_int.md)) [🔗](class_textedit.md)

Sets the search `flags`. This is used with [set_search_text()](class_textedit.md) to highlight occurrences of the searched text. Search flags can be specified from the [SearchFlags](class_textedit.md) enum.

----

|void| **set_search_text**(search_text\: [String](class_string.md)) [🔗](class_textedit.md)

Sets the search text. See [set_search_flags()](class_textedit.md).

----

|void| **set_selection_mode**(mode\: [SelectionMode](class_textedit.md)) [🔗](class_textedit.md)

Sets the current selection mode.

----

|void| **set_selection_origin_column**(column\: [int](class_int.md), caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Sets the selection origin column to the `column` for the given `caret_index`. If the selection origin is moved to the caret position, the selection will deselect.

----

|void| **set_selection_origin_line**(line\: [int](class_int.md), can_be_hidden\: [bool](class_bool.md) = true, wrap_index\: [int](class_int.md) = -1, caret_index\: [int](class_int.md) = 0) [🔗](class_textedit.md)

Sets the selection origin line to the `line` for the given `caret_index`. If the selection origin is moved to the caret position, the selection will deselect.

If `can_be_hidden` is `false`, The line will be set to the nearest unhidden line below or above.

If `wrap_index` is `-1`, the selection origin column will be clamped to the `line`'s length. If `wrap_index` is greater than `-1`, the column will be moved to attempt to match the visual x position on the line's `wrap_index` to the position from the last time [set_selection_origin_column()](class_textedit.md) or [select()](class_textedit.md) was called.

----

|void| **set_tab_size**(size\: [int](class_int.md)) [🔗](class_textedit.md)

Sets the tab size for the **TextEdit** to use.

----

|void| **set_tooltip_request_func**(callback\: [Callable](class_callable.md)) [🔗](class_textedit.md)

Provide custom tooltip text. The callback method must take the following args: `hovered_word: String`.

----

|void| **skip_selection_for_next_occurrence**() [🔗](class_textedit.md)

Moves a selection and a caret for the next occurrence of the current selection. If there is no active selection, moves to the next occurrence of the word under caret.

----

|void| **start_action**(action\: [EditAction](class_textedit.md)) [🔗](class_textedit.md)

Starts an action, will end the current action if `action` is different.

An action will also end after a call to [end_action()](class_textedit.md), after [ProjectSettings.gui/timers/text_edit_idle_detect_sec](class_projectsettings.md) is triggered or a new undoable step outside the [start_action()](class_textedit.md) and [end_action()](class_textedit.md) calls.

----

|void| **swap_lines**(from_line\: [int](class_int.md), to_line\: [int](class_int.md)) [🔗](class_textedit.md)

Swaps the two lines. Carets will be swapped with the lines.

----

|void| **tag_saved_version**() [🔗](class_textedit.md)

Tag the current version as saved.

----

|void| **undo**() [🔗](class_textedit.md)

Perform undo operation.

----

## Theme Property Descriptions

[Color](class_color.md) **background_color** = `Color(0, 0, 0, 0)` [🔗](class_textedit.md)

Sets the background [Color](class_color.md) of this **TextEdit**.

----

[Color](class_color.md) **caret_background_color** = `Color(0, 0, 0, 1)` [🔗](class_textedit.md)

[Color](class_color.md) of the text behind the caret when using a block caret.

----

[Color](class_color.md) **caret_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_textedit.md)

[Color](class_color.md) of the caret. This can be set to a fully transparent color to hide the caret entirely.

----

[Color](class_color.md) **current_line_color** = `Color(0.25, 0.25, 0.26, 0.8)` [🔗](class_textedit.md)

Background [Color](class_color.md) of the line containing the caret.

----

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_textedit.md)

Sets the font [Color](class_color.md).

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_textedit.md)

The tint of text outline of the **TextEdit**.

----

[Color](class_color.md) **font_placeholder_color** = `Color(0.875, 0.875, 0.875, 0.6)` [🔗](class_textedit.md)

Font color for [placeholder_text](class_textedit.md).

----

[Color](class_color.md) **font_readonly_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_textedit.md)

Sets the font [Color](class_color.md) when [editable](class_textedit.md) is disabled.

----

[Color](class_color.md) **font_selected_color** = `Color(0, 0, 0, 0)` [🔗](class_textedit.md)

Sets the [Color](class_color.md) of the selected text. If equal to `Color(0, 0, 0, 0)`, it will be ignored.

----

[Color](class_color.md) **search_result_border_color** = `Color(0.3, 0.3, 0.3, 0.4)` [🔗](class_textedit.md)

[Color](class_color.md) of the border around text that matches the search query.

----

[Color](class_color.md) **search_result_color** = `Color(0.3, 0.3, 0.3, 1)` [🔗](class_textedit.md)

[Color](class_color.md) behind the text that matches the search query.

----

[Color](class_color.md) **selection_color** = `Color(0.5, 0.5, 0.5, 1)` [🔗](class_textedit.md)

Sets the highlight [Color](class_color.md) of text selections.

----

[Color](class_color.md) **word_highlighted_color** = `Color(0.5, 0.5, 0.5, 0.25)` [🔗](class_textedit.md)

Sets the highlight [Color](class_color.md) of multiple occurrences. [highlight_all_occurrences](class_textedit.md) has to be enabled.

----

[int](class_int.md) **caret_width** = `1` [🔗](class_textedit.md)

The caret's width in pixels. Greater values can be used to improve accessibility by ensuring the caret is easily visible, or to ensure consistency with a large font size. If set to `0` or lower, the caret width is automatically set to 1 pixel and multiplied by the display scaling factor.

----

[int](class_int.md) **line_spacing** = `4` [🔗](class_textedit.md)

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

----

[int](class_int.md) **outline_size** = `0` [🔗](class_textedit.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_textedit.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[int](class_int.md) **wrap_offset** = `10` [🔗](class_textedit.md)

Sets an additional margin for line wrapping width.

----

[Font](class_font.md) **font** [🔗](class_textedit.md)

Sets the default [Font](class_font.md).

----

[int](class_int.md) **font_size** [🔗](class_textedit.md)

Sets default font size.

----

[Texture2D](class_texture2d.md) **space** [🔗](class_textedit.md)

Sets a custom [Texture2D](class_texture2d.md) for space text characters.

----

[Texture2D](class_texture2d.md) **tab** [🔗](class_textedit.md)

Sets a custom [Texture2D](class_texture2d.md) for tab text characters.

----

[AudioStream](class_audiostream.md) **caret_move_rejected_sound** [🔗](class_textedit.md)

Played when a caret is attempted to be moved using the arrow keys, `Home`, `End`, `Page Up`, or `Page Down`, but none of the carets actually move since they're already at the beginning/end of the text.

----

[AudioStream](class_audiostream.md) **caret_moved_sound** [🔗](class_textedit.md)

Played when a caret is moved using the arrow keys, `Home`, `End`, `Page Up`, `Page Down`, or mouse clicks.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_textedit.md)

Played when this **TextEdit** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **text_change_rejected_sound** [🔗](class_textedit.md)

Played when a text change is rejected (for instance, when pressing Backspace while there is no text).

----

[AudioStream](class_audiostream.md) **text_changed_sound** [🔗](class_textedit.md)

Played when text is successfully changed through keyboard input (physical or virtual). Calling methods that alter the text programmatically will also play this sound (but not setting the [text](class_textedit.md) property or calling [clear()](class_textedit.md)).

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_textedit.md)

Sets the [StyleBox](class_stylebox.md) when in focus. The [focus](class_textedit.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md), so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **normal** [🔗](class_textedit.md)

Sets the [StyleBox](class_stylebox.md) of this **TextEdit**.

----

[StyleBox](class_stylebox.md) **read_only** [🔗](class_textedit.md)

Sets the [StyleBox](class_stylebox.md) of this **TextEdit** when [editable](class_textedit.md) is disabled.
