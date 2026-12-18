---
title: "CodeEdit"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_codeedit.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_codeedit.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_codeedit.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0bc6905dd9a80c34d4faa39e325b7a5a4a9b6db76ac14b7ca246d7f41da7a54d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CodeEdit

**Inherits:** [TextEdit](class_textedit.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A multiline text editor designed for editing code.

## Description

CodeEdit is a specialized [TextEdit](class_textedit.md) designed for editing plain text code files. It has many features commonly found in code editors such as line numbers, line folding, code completion, indent management, and string/comment management.

**Note:** Regardless of locale, **CodeEdit** will by default always use left-to-right text direction to correctly display source code.

## Properties

| [bool](class_bool.md) | [auto_brace_completion_enabled](class_codeedit.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [auto_brace_completion_highlight_matching](class_codeedit.md) | `false` |
| [Dictionary](class_dictionary.md) | [auto_brace_completion_pairs](class_codeedit.md) | `{ "\"": "\"", "'": "'", "(": ")", "[": "]", "{": "}" }` |
| [bool](class_bool.md) | [code_completion_enabled](class_codeedit.md) | `false` |
| [Array](class_array.md)\[[String](class_string.md)\] | [code_completion_prefixes](class_codeedit.md) | `[]` |
| [Array](class_array.md)\[[String](class_string.md)\] | [delimiter_comments](class_codeedit.md) | `[]` |
| [Array](class_array.md)\[[String](class_string.md)\] | [delimiter_strings](class_codeedit.md) | `["' '", "\" \""]` |
| [bool](class_bool.md) | [gutters_draw_bookmarks](class_codeedit.md) | `false` |
| [bool](class_bool.md) | [gutters_draw_breakpoints_gutter](class_codeedit.md) | `false` |
| [bool](class_bool.md) | [gutters_draw_executing_lines](class_codeedit.md) | `false` |
| [bool](class_bool.md) | [gutters_draw_fold_gutter](class_codeedit.md) | `false` |
| [bool](class_bool.md) | [gutters_draw_line_numbers](class_codeedit.md) | `false` |
| [int](class_int.md) | [gutters_line_numbers_min_digits](class_codeedit.md) | `3` |
| [bool](class_bool.md) | [gutters_zero_pad_line_numbers](class_codeedit.md) | `false` |
| [bool](class_bool.md) | [indent_automatic](class_codeedit.md) | `false` |
| [Array](class_array.md)\[[String](class_string.md)\] | [indent_automatic_prefixes](class_codeedit.md) | `[":", "{", "[", "("]` |
| [int](class_int.md) | [indent_size](class_codeedit.md) | `4` |
| [bool](class_bool.md) | [indent_use_spaces](class_codeedit.md) | `false` |
| [LayoutDirection](class_control.md) | layout_direction | `2` (overrides [Control](class_control.md)) |
| [bool](class_bool.md) | [line_folding](class_codeedit.md) | `false` |
| [Array](class_array.md)\[[int](class_int.md)\] | [line_length_guidelines](class_codeedit.md) | `[]` |
| [bool](class_bool.md) | [symbol_lookup_on_click](class_codeedit.md) | `false` |
| [bool](class_bool.md) | [symbol_tooltip_on_hover](class_codeedit.md) | `false` |
| [TextDirection](class_control.md) | text_direction | `1` (overrides [TextEdit](class_textedit.md)) |

## Methods

| \|void\| | [_confirm_code_completion](class_codeedit.md)(replace\: [bool](class_bool.md)) \|virtual\| |
| --- | --- |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_filter_code_completion_candidates](class_codeedit.md)(candidates\: [Array](class_array.md)\[[Dictionary](class_dictionary.md)\]) \|virtual\| \|const\| |
| \|void\| | [_request_code_completion](class_codeedit.md)(force\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [add_auto_brace_completion_pair](class_codeedit.md)(start_key\: [String](class_string.md), end_key\: [String](class_string.md)) |
| \|void\| | [add_code_completion_option](class_codeedit.md)(type\: [CodeCompletionKind](class_codeedit.md), display_text\: [String](class_string.md), insert_text\: [String](class_string.md), text_color\: [Color](class_color.md) = Color(1, 1, 1, 1), icon\: [Resource](class_resource.md) = null, value\: [Variant](class_variant.md) = null, location\: [int](class_int.md) = 1024) |
| \|void\| | [add_comment_delimiter](class_codeedit.md)(start_key\: [String](class_string.md), end_key\: [String](class_string.md), line_only\: [bool](class_bool.md) = false) |
| \|void\| | [add_string_delimiter](class_codeedit.md)(start_key\: [String](class_string.md), end_key\: [String](class_string.md), line_only\: [bool](class_bool.md) = false) |
| [bool](class_bool.md) | [can_fold_line](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| \|void\| | [cancel_code_completion](class_codeedit.md)() |
| \|void\| | [clear_bookmarked_lines](class_codeedit.md)() |
| \|void\| | [clear_breakpointed_lines](class_codeedit.md)() |
| \|void\| | [clear_comment_delimiters](class_codeedit.md)() |
| \|void\| | [clear_executing_lines](class_codeedit.md)() |
| \|void\| | [clear_string_delimiters](class_codeedit.md)() |
| \|void\| | [confirm_code_completion](class_codeedit.md)(replace\: [bool](class_bool.md) = false) |
| \|void\| | [convert_indent](class_codeedit.md)(from_line\: [int](class_int.md) = -1, to_line\: [int](class_int.md) = -1) |
| \|void\| | [create_code_region](class_codeedit.md)() |
| \|void\| | [delete_lines](class_codeedit.md)() |
| \|void\| | [do_indent](class_codeedit.md)() |
| \|void\| | [duplicate_lines](class_codeedit.md)() |
| \|void\| | [duplicate_selection](class_codeedit.md)() |
| \|void\| | [fold_all_lines](class_codeedit.md)() |
| \|void\| | [fold_line](class_codeedit.md)(line\: [int](class_int.md)) |
| [String](class_string.md) | [get_auto_brace_completion_close_key](class_codeedit.md)(open_key\: [String](class_string.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_bookmarked_lines](class_codeedit.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_breakpointed_lines](class_codeedit.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_code_completion_option](class_codeedit.md)(index\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_code_completion_options](class_codeedit.md)() \|const\| |
| [int](class_int.md) | [get_code_completion_selected_index](class_codeedit.md)() \|const\| |
| [String](class_string.md) | [get_code_region_end_tag](class_codeedit.md)() \|const\| |
| [String](class_string.md) | [get_code_region_start_tag](class_codeedit.md)() \|const\| |
| [String](class_string.md) | [get_delimiter_end_key](class_codeedit.md)(delimiter_index\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_delimiter_end_position](class_codeedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_delimiter_start_key](class_codeedit.md)(delimiter_index\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_delimiter_start_position](class_codeedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_executing_lines](class_codeedit.md)() \|const\| |
| [Array](class_array.md)\[[int](class_int.md)\] | [get_folded_lines](class_codeedit.md)() \|const\| |
| [String](class_string.md) | [get_text_for_code_completion](class_codeedit.md)() \|const\| |
| [String](class_string.md) | [get_text_for_symbol_lookup](class_codeedit.md)() \|const\| |
| [String](class_string.md) | [get_text_with_cursor_char](class_codeedit.md)(line\: [int](class_int.md), column\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_auto_brace_completion_close_key](class_codeedit.md)(close_key\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_auto_brace_completion_open_key](class_codeedit.md)(open_key\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_comment_delimiter](class_codeedit.md)(start_key\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_string_delimiter](class_codeedit.md)(start_key\: [String](class_string.md)) \|const\| |
| \|void\| | [indent_lines](class_codeedit.md)() |
| [int](class_int.md) | [is_in_comment](class_codeedit.md)(line\: [int](class_int.md), column\: [int](class_int.md) = -1) \|const\| |
| [int](class_int.md) | [is_in_string](class_codeedit.md)(line\: [int](class_int.md), column\: [int](class_int.md) = -1) \|const\| |
| [bool](class_bool.md) | [is_line_bookmarked](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_breakpointed](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_code_region_end](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_code_region_start](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_executing](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_line_folded](class_codeedit.md)(line\: [int](class_int.md)) \|const\| |
| \|void\| | [join_lines](class_codeedit.md)(line_ending\: [String](class_string.md) = " ") |
| \|void\| | [move_lines_down](class_codeedit.md)() |
| \|void\| | [move_lines_up](class_codeedit.md)() |
| \|void\| | [remove_comment_delimiter](class_codeedit.md)(start_key\: [String](class_string.md)) |
| \|void\| | [remove_string_delimiter](class_codeedit.md)(start_key\: [String](class_string.md)) |
| \|void\| | [request_code_completion](class_codeedit.md)(force\: [bool](class_bool.md) = false) |
| \|void\| | [set_code_completion_selected_index](class_codeedit.md)(index\: [int](class_int.md)) |
| \|void\| | [set_code_hint](class_codeedit.md)(code_hint\: [String](class_string.md)) |
| \|void\| | [set_code_hint_draw_below](class_codeedit.md)(draw_below\: [bool](class_bool.md)) |
| \|void\| | [set_code_region_tags](class_codeedit.md)(start\: [String](class_string.md) = "region", end\: [String](class_string.md) = "endregion") |
| \|void\| | [set_line_as_bookmarked](class_codeedit.md)(line\: [int](class_int.md), bookmarked\: [bool](class_bool.md)) |
| \|void\| | [set_line_as_breakpoint](class_codeedit.md)(line\: [int](class_int.md), breakpointed\: [bool](class_bool.md)) |
| \|void\| | [set_line_as_executing](class_codeedit.md)(line\: [int](class_int.md), executing\: [bool](class_bool.md)) |
| \|void\| | [set_symbol_lookup_word_as_valid](class_codeedit.md)(valid\: [bool](class_bool.md)) |
| \|void\| | [toggle_foldable_line](class_codeedit.md)(line\: [int](class_int.md)) |
| \|void\| | [toggle_foldable_lines_at_carets](class_codeedit.md)() |
| \|void\| | [unfold_all_lines](class_codeedit.md)() |
| \|void\| | [unfold_line](class_codeedit.md)(line\: [int](class_int.md)) |
| \|void\| | [unindent_lines](class_codeedit.md)() |
| \|void\| | [update_code_completion_options](class_codeedit.md)(force\: [bool](class_bool.md)) |

## Theme Properties

| [Color](class_color.md) | [bookmark_color](class_codeedit.md) | `Color(0.5, 0.64, 1, 0.8)` |
| --- | --- | --- |
| [Color](class_color.md) | [brace_mismatch_color](class_codeedit.md) | `Color(1, 0.2, 0.2, 1)` |
| [Color](class_color.md) | [breakpoint_color](class_codeedit.md) | `Color(0.9, 0.29, 0.3, 1)` |
| [Color](class_color.md) | [code_folding_color](class_codeedit.md) | `Color(0.8, 0.8, 0.8, 0.8)` |
| [Color](class_color.md) | [completion_background_color](class_codeedit.md) | `Color(0.17, 0.16, 0.2, 1)` |
| [Color](class_color.md) | [completion_existing_color](class_codeedit.md) | `Color(0.87, 0.87, 0.87, 0.13)` |
| [Color](class_color.md) | [completion_scroll_color](class_codeedit.md) | `Color(1, 1, 1, 0.29)` |
| [Color](class_color.md) | [completion_scroll_hovered_color](class_codeedit.md) | `Color(1, 1, 1, 0.4)` |
| [Color](class_color.md) | [completion_selected_color](class_codeedit.md) | `Color(0.26, 0.26, 0.27, 1)` |
| [Color](class_color.md) | [executing_line_color](class_codeedit.md) | `Color(0.98, 0.89, 0.27, 1)` |
| [Color](class_color.md) | [folded_code_region_color](class_codeedit.md) | `Color(0.68, 0.46, 0.77, 0.2)` |
| [Color](class_color.md) | [line_length_guideline_color](class_codeedit.md) | `Color(0.3, 0.5, 0.8, 0.1)` |
| [Color](class_color.md) | [line_number_color](class_codeedit.md) | `Color(0.67, 0.67, 0.67, 0.4)` |
| [int](class_int.md) | [completion_lines](class_codeedit.md) | `7` |
| [int](class_int.md) | [completion_max_width](class_codeedit.md) | `50` |
| [int](class_int.md) | [completion_scroll_width](class_codeedit.md) | `6` |
| [Texture2D](class_texture2d.md) | [bookmark](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [breakpoint](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [can_fold](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [can_fold_code_region](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [completion_color_bg](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [executing_line](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [folded](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [folded_code_region](class_codeedit.md) |  |
| [Texture2D](class_texture2d.md) | [folded_eol_icon](class_codeedit.md) |  |
| [StyleBox](class_stylebox.md) | [completion](class_codeedit.md) |  |

----

## Signals

**breakpoint_toggled**(line\: [int](class_int.md)) [🔗](class_codeedit.md)

Emitted when a breakpoint is added or removed from a line. If the line is removed via backspace, a signal is emitted at the old line.

----

**code_completion_requested**() [🔗](class_codeedit.md)

Emitted when the user requests code completion. This signal will not be sent if [_request_code_completion()](class_codeedit.md) is overridden or [code_completion_enabled](class_codeedit.md) is `false`.

----

**symbol_hovered**(symbol\: [String](class_string.md), line\: [int](class_int.md), column\: [int](class_int.md)) [🔗](class_codeedit.md)

Emitted when the user hovers over a symbol. Unlike [Control.mouse_entered](class_control.md), this signal is not emitted immediately, but when the cursor is over the symbol for [ProjectSettings.gui/timers/tooltip_delay_sec](class_projectsettings.md) seconds.

**Note:** [symbol_tooltip_on_hover](class_codeedit.md) must be `true` for this signal to be emitted.

----

**symbol_lookup**(symbol\: [String](class_string.md), line\: [int](class_int.md), column\: [int](class_int.md)) [🔗](class_codeedit.md)

Emitted when the user has clicked on a valid symbol.

----

**symbol_validate**(symbol\: [String](class_string.md)) [🔗](class_codeedit.md)

Emitted when the user hovers over a symbol. The symbol should be validated and responded to, by calling [set_symbol_lookup_word_as_valid()](class_codeedit.md).

**Note:** [symbol_lookup_on_click](class_codeedit.md) must be `true` for this signal to be emitted.

----

## Enumerations

enum **CodeCompletionKind**: [🔗](class_codeedit.md)

[CodeCompletionKind](class_codeedit.md) **KIND_CLASS** = `0`

Marks the option as a class.

[CodeCompletionKind](class_codeedit.md) **KIND_FUNCTION** = `1`

Marks the option as a function.

[CodeCompletionKind](class_codeedit.md) **KIND_SIGNAL** = `2`

Marks the option as a Godot signal.

[CodeCompletionKind](class_codeedit.md) **KIND_VARIABLE** = `3`

Marks the option as a variable.

[CodeCompletionKind](class_codeedit.md) **KIND_MEMBER** = `4`

Marks the option as a member.

[CodeCompletionKind](class_codeedit.md) **KIND_ENUM** = `5`

Marks the option as an enum entry.

[CodeCompletionKind](class_codeedit.md) **KIND_CONSTANT** = `6`

Marks the option as a constant.

[CodeCompletionKind](class_codeedit.md) **KIND_NODE_PATH** = `7`

Marks the option as a Godot node path.

[CodeCompletionKind](class_codeedit.md) **KIND_FILE_PATH** = `8`

Marks the option as a file path.

[CodeCompletionKind](class_codeedit.md) **KIND_PLAIN_TEXT** = `9`

Marks the option as unclassified or plain text.

[CodeCompletionKind](class_codeedit.md) **KIND_KEYWORD** = `10`

Marks the option as a keyword.

----

enum **CodeCompletionLocation**: [🔗](class_codeedit.md)

[CodeCompletionLocation](class_codeedit.md) **LOCATION_LOCAL** = `0`

The option is local to the location of the code completion query - e.g. a local variable. Subsequent value of location represent options from the outer class, the exact value represent how far they are (in terms of inner classes).

[CodeCompletionLocation](class_codeedit.md) **LOCATION_PARENT_MASK** = `256`

The option is from the containing class or a parent class, relative to the location of the code completion query. Perform a bitwise OR with the class depth (e.g. `0` for the local class, `1` for the parent, `2` for the grandparent, etc.) to store the depth of an option in the class or a parent class.

[CodeCompletionLocation](class_codeedit.md) **LOCATION_OTHER_USER_CODE** = `512`

The option is from user code which is not local and not in a derived class (e.g. Autoload Singletons).

[CodeCompletionLocation](class_codeedit.md) **LOCATION_OTHER** = `1024`

The option is from other engine code, not covered by the other enum constants - e.g. built-in classes.

----

## Property Descriptions

[bool](class_bool.md) **auto_brace_completion_enabled** = `false` [🔗](class_codeedit.md)

- |void| **set_auto_brace_completion_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_brace_completion_enabled**()

If `true`, uses [auto_brace_completion_pairs](class_codeedit.md) to automatically insert the closing brace when the opening brace is inserted by typing or autocompletion. Also automatically removes the closing brace when using backspace on the opening brace.

----

[bool](class_bool.md) **auto_brace_completion_highlight_matching** = `false` [🔗](class_codeedit.md)

- |void| **set_highlight_matching_braces_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_highlight_matching_braces_enabled**()

If `true`, highlights brace pairs when the caret is on either one, using [auto_brace_completion_pairs](class_codeedit.md). If matching, the pairs will be underlined. If a brace is unmatched, it is colored with [brace_mismatch_color](class_codeedit.md).

----

[Dictionary](class_dictionary.md) **auto_brace_completion_pairs** = `{ "\"": "\"", "'": "'", "(": ")", "[": "]", "{": "}" }` [🔗](class_codeedit.md)

- |void| **set_auto_brace_completion_pairs**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_auto_brace_completion_pairs**()

Sets the brace pairs to be autocompleted. For each entry in the dictionary, the key is the opening brace and the value is the closing brace that matches it. A brace is a [String](class_string.md) made of symbols. See [auto_brace_completion_enabled](class_codeedit.md) and [auto_brace_completion_highlight_matching](class_codeedit.md).

----

[bool](class_bool.md) **code_completion_enabled** = `false` [🔗](class_codeedit.md)

- |void| **set_code_completion_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_code_completion_enabled**()

If `true`, the [ProjectSettings.input/ui_text_completion_query](class_projectsettings.md) action requests code completion. To handle it, see [_request_code_completion()](class_codeedit.md) or [code_completion_requested](class_codeedit.md).

----

[Array](class_array.md)\[[String](class_string.md)\] **code_completion_prefixes** = `[]` [🔗](class_codeedit.md)

- |void| **set_code_completion_prefixes**(value\: [Array](class_array.md)\[[String](class_string.md)\])
- [Array](class_array.md)\[[String](class_string.md)\] **get_code_completion_prefixes**()

Sets prefixes that will trigger code completion.

----

[Array](class_array.md)\[[String](class_string.md)\] **delimiter_comments** = `[]` [🔗](class_codeedit.md)

- |void| **set_comment_delimiters**(value\: [Array](class_array.md)\[[String](class_string.md)\])
- [Array](class_array.md)\[[String](class_string.md)\] **get_comment_delimiters**()

Sets the comment delimiters. All existing comment delimiters will be removed.

----

[Array](class_array.md)\[[String](class_string.md)\] **delimiter_strings** = `["' '", "\" \""]` [🔗](class_codeedit.md)

- |void| **set_string_delimiters**(value\: [Array](class_array.md)\[[String](class_string.md)\])
- [Array](class_array.md)\[[String](class_string.md)\] **get_string_delimiters**()

Sets the string delimiters. All existing string delimiters will be removed.

----

[bool](class_bool.md) **gutters_draw_bookmarks** = `false` [🔗](class_codeedit.md)

- |void| **set_draw_bookmarks_gutter**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_bookmarks_gutter**()

If `true`, bookmarks are drawn in the gutter. This gutter is shared with breakpoints and executing lines. See [set_line_as_bookmarked()](class_codeedit.md).

----

[bool](class_bool.md) **gutters_draw_breakpoints_gutter** = `false` [🔗](class_codeedit.md)

- |void| **set_draw_breakpoints_gutter**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_breakpoints_gutter**()

If `true`, breakpoints are drawn in the gutter. This gutter is shared with bookmarks and executing lines. Clicking the gutter will toggle the breakpoint for the line, see [set_line_as_breakpoint()](class_codeedit.md).

----

[bool](class_bool.md) **gutters_draw_executing_lines** = `false` [🔗](class_codeedit.md)

- |void| **set_draw_executing_lines_gutter**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_executing_lines_gutter**()

If `true`, executing lines are marked in the gutter. This gutter is shared with breakpoints and bookmarks. See [set_line_as_executing()](class_codeedit.md).

----

[bool](class_bool.md) **gutters_draw_fold_gutter** = `false` [🔗](class_codeedit.md)

- |void| **set_draw_fold_gutter**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drawing_fold_gutter**()

If `true`, the fold gutter is drawn. In this gutter, the [can_fold_code_region](class_codeedit.md) icon is drawn for each foldable line (see [can_fold_line()](class_codeedit.md)) and the [folded_code_region](class_codeedit.md) icon is drawn for each folded line (see [is_line_folded()](class_codeedit.md)). These icons can be clicked to toggle the fold state, see [toggle_foldable_line()](class_codeedit.md). [line_folding](class_codeedit.md) must be `true` to show icons.

----

[bool](class_bool.md) **gutters_draw_line_numbers** = `false` [🔗](class_codeedit.md)

- |void| **set_draw_line_numbers**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_line_numbers_enabled**()

If `true`, the line number gutter is drawn. Line numbers start at `1` and are incremented for each line of text. Clicking and dragging in the line number gutter will select entire lines of text.

----

[int](class_int.md) **gutters_line_numbers_min_digits** = `3` [🔗](class_codeedit.md)

- |void| **set_line_numbers_min_digits**(value\: [int](class_int.md))
- [int](class_int.md) **get_line_numbers_min_digits**()

The minimum width in digits reserved for the line number gutter.

----

[bool](class_bool.md) **gutters_zero_pad_line_numbers** = `false` [🔗](class_codeedit.md)

- |void| **set_line_numbers_zero_padded**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_line_numbers_zero_padded**()

If `true`, line numbers drawn in the gutter are zero padded based on the total line count. Requires [gutters_draw_line_numbers](class_codeedit.md) to be set to `true`.

----

[bool](class_bool.md) **indent_automatic** = `false` [🔗](class_codeedit.md)

- |void| **set_auto_indent_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_indent_enabled**()

If `true`, an extra indent is automatically inserted when a new line is added and a prefix in [indent_automatic_prefixes](class_codeedit.md) is found. If a brace pair opening key is found, the matching closing brace will be moved to another new line (see [auto_brace_completion_pairs](class_codeedit.md)).

----

[Array](class_array.md)\[[String](class_string.md)\] **indent_automatic_prefixes** = `[":", "{", "[", "("]` [🔗](class_codeedit.md)

- |void| **set_auto_indent_prefixes**(value\: [Array](class_array.md)\[[String](class_string.md)\])
- [Array](class_array.md)\[[String](class_string.md)\] **get_auto_indent_prefixes**()

Prefixes to trigger an automatic indent. Used when [indent_automatic](class_codeedit.md) is set to `true`.

----

[int](class_int.md) **indent_size** = `4` [🔗](class_codeedit.md)

- |void| **set_indent_size**(value\: [int](class_int.md))
- [int](class_int.md) **get_indent_size**()

Size of the tabulation indent (one `Tab` press) in characters. If [indent_use_spaces](class_codeedit.md) is enabled the number of spaces to use.

----

[bool](class_bool.md) **indent_use_spaces** = `false` [🔗](class_codeedit.md)

- |void| **set_indent_using_spaces**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_indent_using_spaces**()

Use spaces instead of tabs for indentation.

----

[bool](class_bool.md) **line_folding** = `false` [🔗](class_codeedit.md)

- |void| **set_line_folding_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_line_folding_enabled**()

If `true`, lines can be folded. Otherwise, line folding methods like [fold_line()](class_codeedit.md) will not work and [can_fold_line()](class_codeedit.md) will always return `false`. See [gutters_draw_fold_gutter](class_codeedit.md).

----

[Array](class_array.md)\[[int](class_int.md)\] **line_length_guidelines** = `[]` [🔗](class_codeedit.md)

- |void| **set_line_length_guidelines**(value\: [Array](class_array.md)\[[int](class_int.md)\])
- [Array](class_array.md)\[[int](class_int.md)\] **get_line_length_guidelines**()

Draws vertical lines at the provided columns. The first entry is considered a main hard guideline and is drawn more prominently.

----

[bool](class_bool.md) **symbol_lookup_on_click** = `false` [🔗](class_codeedit.md)

- |void| **set_symbol_lookup_on_click_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_symbol_lookup_on_click_enabled**()

Set when a validated word from [symbol_validate](class_codeedit.md) is clicked, the [symbol_lookup](class_codeedit.md) should be emitted.

----

[bool](class_bool.md) **symbol_tooltip_on_hover** = `false` [🔗](class_codeedit.md)

- |void| **set_symbol_tooltip_on_hover_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_symbol_tooltip_on_hover_enabled**()

If `true`, the [symbol_hovered](class_codeedit.md) signal is emitted when hovering over a word.

----

## Method Descriptions

|void| **_confirm_code_completion**(replace\: [bool](class_bool.md)) |virtual| [🔗](class_codeedit.md)

Override this method to define how the selected entry should be inserted. If `replace` is `true`, any existing text should be replaced.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_filter_code_completion_candidates**(candidates\: [Array](class_array.md)\[[Dictionary](class_dictionary.md)\]) |virtual| |const| [🔗](class_codeedit.md)

Override this method to define what items in `candidates` should be displayed.

Both `candidates` and the return is an [Array](class_array.md) of [Dictionary](class_dictionary.md), see [get_code_completion_option()](class_codeedit.md) for [Dictionary](class_dictionary.md) content.

----

|void| **_request_code_completion**(force\: [bool](class_bool.md)) |virtual| [🔗](class_codeedit.md)

Override this method to define what happens when the user requests code completion. If `force` is `true`, any checks should be bypassed.

----

|void| **add_auto_brace_completion_pair**(start_key\: [String](class_string.md), end_key\: [String](class_string.md)) [🔗](class_codeedit.md)

Adds a brace pair.

Both the start and end keys must be symbols. Only the start key has to be unique.

----

|void| **add_code_completion_option**(type\: [CodeCompletionKind](class_codeedit.md), display_text\: [String](class_string.md), insert_text\: [String](class_string.md), text_color\: [Color](class_color.md) = Color(1, 1, 1, 1), icon\: [Resource](class_resource.md) = null, value\: [Variant](class_variant.md) = null, location\: [int](class_int.md) = 1024) [🔗](class_codeedit.md)

Submits an item to the queue of potential candidates for the autocomplete menu. Call [update_code_completion_options()](class_codeedit.md) to update the list.

`location` indicates location of the option relative to the location of the code completion query. See [CodeCompletionLocation](class_codeedit.md) for how to set this value.

**Note:** This list will replace all current candidates.

----

|void| **add_comment_delimiter**(start_key\: [String](class_string.md), end_key\: [String](class_string.md), line_only\: [bool](class_bool.md) = false) [🔗](class_codeedit.md)

Adds a comment delimiter from `start_key` to `end_key`. Both keys should be symbols, and `start_key` must not be shared with other delimiters.

If `line_only` is `true` or `end_key` is an empty [String](class_string.md), the region does not carry over to the next line.

----

|void| **add_string_delimiter**(start_key\: [String](class_string.md), end_key\: [String](class_string.md), line_only\: [bool](class_bool.md) = false) [🔗](class_codeedit.md)

Defines a string delimiter from `start_key` to `end_key`. Both keys should be symbols, and `start_key` must not be shared with other delimiters.

If `line_only` is `true` or `end_key` is an empty [String](class_string.md), the region does not carry over to the next line.

----

[bool](class_bool.md) **can_fold_line**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is foldable. A line is foldable if it is the start of a valid code region (see [get_code_region_start_tag()](class_codeedit.md)), if it is the start of a comment or string block, or if the next non-empty line is more indented (see [TextEdit.get_indent_level()](class_textedit.md)).

----

|void| **cancel_code_completion**() [🔗](class_codeedit.md)

Cancels the autocomplete menu.

----

|void| **clear_bookmarked_lines**() [🔗](class_codeedit.md)

Clears all bookmarked lines.

----

|void| **clear_breakpointed_lines**() [🔗](class_codeedit.md)

Clears all breakpointed lines.

----

|void| **clear_comment_delimiters**() [🔗](class_codeedit.md)

Removes all comment delimiters.

----

|void| **clear_executing_lines**() [🔗](class_codeedit.md)

Clears all executed lines.

----

|void| **clear_string_delimiters**() [🔗](class_codeedit.md)

Removes all string delimiters.

----

|void| **confirm_code_completion**(replace\: [bool](class_bool.md) = false) [🔗](class_codeedit.md)

Inserts the selected entry into the text. If `replace` is `true`, any existing text is replaced rather than merged.

----

|void| **convert_indent**(from_line\: [int](class_int.md) = -1, to_line\: [int](class_int.md) = -1) [🔗](class_codeedit.md)

Converts the indents of lines between `from_line` and `to_line` to tabs or spaces as set by [indent_use_spaces](class_codeedit.md).

Values of `-1` convert the entire text.

----

|void| **create_code_region**() [🔗](class_codeedit.md)

Creates a new code region with the selection. At least one single line comment delimiter have to be defined (see [add_comment_delimiter()](class_codeedit.md)).

A code region is a part of code that is highlighted when folded and can help organize your script.

Code region start and end tags can be customized (see [set_code_region_tags()](class_codeedit.md)).

Code regions are delimited using start and end tags (respectively `region` and `endregion` by default) preceded by one line comment delimiter. (eg. `#region` and `#endregion`)

----

|void| **delete_lines**() [🔗](class_codeedit.md)

Deletes all lines that are selected or have a caret on them.

----

|void| **do_indent**() [🔗](class_codeedit.md)

If there is no selection, indentation is inserted at the caret. Otherwise, the selected lines are indented like [indent_lines()](class_codeedit.md). Equivalent to the [ProjectSettings.input/ui_text_indent](class_projectsettings.md) action. The indentation characters used depend on [indent_use_spaces](class_codeedit.md) and [indent_size](class_codeedit.md).

----

|void| **duplicate_lines**() [🔗](class_codeedit.md)

Duplicates all lines currently selected with any caret. Duplicates the entire line beneath the current one no matter where the caret is within the line.

----

|void| **duplicate_selection**() [🔗](class_codeedit.md)

Duplicates all selected text and duplicates all lines with a caret on them.

----

|void| **fold_all_lines**() [🔗](class_codeedit.md)

Folds all lines that are possible to be folded (see [can_fold_line()](class_codeedit.md)).

----

|void| **fold_line**(line\: [int](class_int.md)) [🔗](class_codeedit.md)

Folds the given line, if possible (see [can_fold_line()](class_codeedit.md)).

----

[String](class_string.md) **get_auto_brace_completion_close_key**(open_key\: [String](class_string.md)) |const| [🔗](class_codeedit.md)

Gets the matching auto brace close key for `open_key`.

----

[PackedInt32Array](class_packedint32array.md) **get_bookmarked_lines**() |const| [🔗](class_codeedit.md)

Gets all bookmarked lines.

----

[PackedInt32Array](class_packedint32array.md) **get_breakpointed_lines**() |const| [🔗](class_codeedit.md)

Gets all breakpointed lines.

----

[Dictionary](class_dictionary.md) **get_code_completion_option**(index\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Gets the completion option at `index`. The return [Dictionary](class_dictionary.md) has the following key-values:

`kind`: [CodeCompletionKind](class_codeedit.md)

`display_text`: Text that is shown on the autocomplete menu.

`insert_text`: Text that is to be inserted when this item is selected.

`font_color`: Color of the text on the autocomplete menu.

`icon`: Icon to draw on the autocomplete menu.

`default_value`: Value of the symbol.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_code_completion_options**() |const| [🔗](class_codeedit.md)

Gets all completion options, see [get_code_completion_option()](class_codeedit.md) for return content.

----

[int](class_int.md) **get_code_completion_selected_index**() |const| [🔗](class_codeedit.md)

Gets the index of the current selected completion option.

----

[String](class_string.md) **get_code_region_end_tag**() |const| [🔗](class_codeedit.md)

Returns the code region end tag (without comment delimiter).

----

[String](class_string.md) **get_code_region_start_tag**() |const| [🔗](class_codeedit.md)

Returns the code region start tag (without comment delimiter).

----

[String](class_string.md) **get_delimiter_end_key**(delimiter_index\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Gets the end key for a string or comment region index.

----

[Vector2](class_vector2.md) **get_delimiter_end_position**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

If `line` `column` is in a string or comment, returns the end position of the region. If not or no end could be found, both [Vector2](class_vector2.md) values will be `-1`.

----

[String](class_string.md) **get_delimiter_start_key**(delimiter_index\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Gets the start key for a string or comment region index.

----

[Vector2](class_vector2.md) **get_delimiter_start_position**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

If `line` `column` is in a string or comment, returns the start position of the region. If not or no start could be found, both [Vector2](class_vector2.md) values will be `-1`.

----

[PackedInt32Array](class_packedint32array.md) **get_executing_lines**() |const| [🔗](class_codeedit.md)

Gets all executing lines.

----

[Array](class_array.md)\[[int](class_int.md)\] **get_folded_lines**() |const| [🔗](class_codeedit.md)

Returns all lines that are currently folded.

----

[String](class_string.md) **get_text_for_code_completion**() |const| [🔗](class_codeedit.md)

Returns the full text with char `0xFFFF` at the caret location.

----

[String](class_string.md) **get_text_for_symbol_lookup**() |const| [🔗](class_codeedit.md)

Returns the full text with char `0xFFFF` at the cursor location.

----

[String](class_string.md) **get_text_with_cursor_char**(line\: [int](class_int.md), column\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns the full text with char `0xFFFF` at the specified location.

----

[bool](class_bool.md) **has_auto_brace_completion_close_key**(close_key\: [String](class_string.md)) |const| [🔗](class_codeedit.md)

Returns `true` if close key `close_key` exists.

----

[bool](class_bool.md) **has_auto_brace_completion_open_key**(open_key\: [String](class_string.md)) |const| [🔗](class_codeedit.md)

Returns `true` if open key `open_key` exists.

----

[bool](class_bool.md) **has_comment_delimiter**(start_key\: [String](class_string.md)) |const| [🔗](class_codeedit.md)

Returns `true` if comment `start_key` exists.

----

[bool](class_bool.md) **has_string_delimiter**(start_key\: [String](class_string.md)) |const| [🔗](class_codeedit.md)

Returns `true` if string `start_key` exists.

----

|void| **indent_lines**() [🔗](class_codeedit.md)

Indents all lines that are selected or have a caret on them. Uses spaces or a tab depending on [indent_use_spaces](class_codeedit.md). See [unindent_lines()](class_codeedit.md).

----

[int](class_int.md) **is_in_comment**(line\: [int](class_int.md), column\: [int](class_int.md) = -1) |const| [🔗](class_codeedit.md)

Returns delimiter index if `line` `column` is in a comment. If `column` is not provided, will return delimiter index if the entire `line` is a comment. Otherwise `-1`.

----

[int](class_int.md) **is_in_string**(line\: [int](class_int.md), column\: [int](class_int.md) = -1) |const| [🔗](class_codeedit.md)

Returns the delimiter index if `line` `column` is in a string. If `column` is not provided, will return the delimiter index if the entire `line` is a string. Otherwise `-1`.

----

[bool](class_bool.md) **is_line_bookmarked**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is bookmarked. See [set_line_as_bookmarked()](class_codeedit.md).

----

[bool](class_bool.md) **is_line_breakpointed**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is breakpointed. See [set_line_as_breakpoint()](class_codeedit.md).

----

[bool](class_bool.md) **is_line_code_region_end**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is a code region end. See [set_code_region_tags()](class_codeedit.md).

----

[bool](class_bool.md) **is_line_code_region_start**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is a code region start. See [set_code_region_tags()](class_codeedit.md).

----

[bool](class_bool.md) **is_line_executing**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is marked as executing. See [set_line_as_executing()](class_codeedit.md).

----

[bool](class_bool.md) **is_line_folded**(line\: [int](class_int.md)) |const| [🔗](class_codeedit.md)

Returns `true` if the given line is folded. See [fold_line()](class_codeedit.md).

----

|void| **join_lines**(line_ending\: [String](class_string.md) = " ") [🔗](class_codeedit.md)

Joins all selected lines or lines containing a caret with their next line. Whitespace in between will be removed. If the next line has content, the `line_ending` will be inserted in between.

----

|void| **move_lines_down**() [🔗](class_codeedit.md)

Moves all lines down that are selected or have a caret on them.

----

|void| **move_lines_up**() [🔗](class_codeedit.md)

Moves all lines up that are selected or have a caret on them.

----

|void| **remove_comment_delimiter**(start_key\: [String](class_string.md)) [🔗](class_codeedit.md)

Removes the comment delimiter with `start_key`.

----

|void| **remove_string_delimiter**(start_key\: [String](class_string.md)) [🔗](class_codeedit.md)

Removes the string delimiter with `start_key`.

----

|void| **request_code_completion**(force\: [bool](class_bool.md) = false) [🔗](class_codeedit.md)

Emits [code_completion_requested](class_codeedit.md), if `force` is `true` will bypass all checks. Otherwise will check that the caret is in a word or in front of a prefix. Will ignore the request if all current options are of type file path, node path, or signal.

----

|void| **set_code_completion_selected_index**(index\: [int](class_int.md)) [🔗](class_codeedit.md)

Sets the current selected completion option.

----

|void| **set_code_hint**(code_hint\: [String](class_string.md)) [🔗](class_codeedit.md)

Sets the code hint text. Pass an empty string to clear.

----

|void| **set_code_hint_draw_below**(draw_below\: [bool](class_bool.md)) [🔗](class_codeedit.md)

If `true`, the code hint will draw below the main caret. If `false`, the code hint will draw above the main caret. See [set_code_hint()](class_codeedit.md).

----

|void| **set_code_region_tags**(start\: [String](class_string.md) = "region", end\: [String](class_string.md) = "endregion") [🔗](class_codeedit.md)

Sets the code region start and end tags (without comment delimiter).

----

|void| **set_line_as_bookmarked**(line\: [int](class_int.md), bookmarked\: [bool](class_bool.md)) [🔗](class_codeedit.md)

Sets the given line as bookmarked. If `true` and [gutters_draw_bookmarks](class_codeedit.md) is `true`, draws the [bookmark](class_codeedit.md) icon in the gutter for this line. See [get_bookmarked_lines()](class_codeedit.md) and [is_line_bookmarked()](class_codeedit.md).

----

|void| **set_line_as_breakpoint**(line\: [int](class_int.md), breakpointed\: [bool](class_bool.md)) [🔗](class_codeedit.md)

Sets the given line as a breakpoint. If `true` and [gutters_draw_breakpoints_gutter](class_codeedit.md) is `true`, draws the [breakpoint](class_codeedit.md) icon in the gutter for this line. See [get_breakpointed_lines()](class_codeedit.md) and [is_line_breakpointed()](class_codeedit.md).

----

|void| **set_line_as_executing**(line\: [int](class_int.md), executing\: [bool](class_bool.md)) [🔗](class_codeedit.md)

Sets the given line as executing. If `true` and [gutters_draw_executing_lines](class_codeedit.md) is `true`, draws the [executing_line](class_codeedit.md) icon in the gutter for this line. See [get_executing_lines()](class_codeedit.md) and [is_line_executing()](class_codeedit.md).

----

|void| **set_symbol_lookup_word_as_valid**(valid\: [bool](class_bool.md)) [🔗](class_codeedit.md)

Sets the symbol emitted by [symbol_validate](class_codeedit.md) as a valid lookup.

----

|void| **toggle_foldable_line**(line\: [int](class_int.md)) [🔗](class_codeedit.md)

Toggle the folding of the code block at the given line.

----

|void| **toggle_foldable_lines_at_carets**() [🔗](class_codeedit.md)

Toggle the folding of the code block on all lines with a caret on them.

----

|void| **unfold_all_lines**() [🔗](class_codeedit.md)

Unfolds all lines that are folded.

----

|void| **unfold_line**(line\: [int](class_int.md)) [🔗](class_codeedit.md)

Unfolds the given line if it is folded or if it is hidden under a folded line.

----

|void| **unindent_lines**() [🔗](class_codeedit.md)

Unindents all lines that are selected or have a caret on them. Uses spaces or a tab depending on [indent_use_spaces](class_codeedit.md). Equivalent to the [ProjectSettings.input/ui_text_dedent](class_projectsettings.md) action. See [indent_lines()](class_codeedit.md).

----

|void| **update_code_completion_options**(force\: [bool](class_bool.md)) [🔗](class_codeedit.md)

Submits all completion options added with [add_code_completion_option()](class_codeedit.md). Will try to force the autocomplete menu to popup, if `force` is `true`.

**Note:** This will replace all current candidates.

----

## Theme Property Descriptions

[Color](class_color.md) **bookmark_color** = `Color(0.5, 0.64, 1, 0.8)` [🔗](class_codeedit.md)

[Color](class_color.md) of the bookmark icon for bookmarked lines.

----

[Color](class_color.md) **brace_mismatch_color** = `Color(1, 0.2, 0.2, 1)` [🔗](class_codeedit.md)

[Color](class_color.md) of the text to highlight mismatched braces.

----

[Color](class_color.md) **breakpoint_color** = `Color(0.9, 0.29, 0.3, 1)` [🔗](class_codeedit.md)

[Color](class_color.md) of the breakpoint icon for bookmarked lines.

----

[Color](class_color.md) **code_folding_color** = `Color(0.8, 0.8, 0.8, 0.8)` [🔗](class_codeedit.md)

[Color](class_color.md) for all icons related to line folding.

----

[Color](class_color.md) **completion_background_color** = `Color(0.17, 0.16, 0.2, 1)` [🔗](class_codeedit.md)

Sets the background [Color](class_color.md) for the code completion popup.

----

[Color](class_color.md) **completion_existing_color** = `Color(0.87, 0.87, 0.87, 0.13)` [🔗](class_codeedit.md)

Background highlight [Color](class_color.md) for matching text in code completion options.

----

[Color](class_color.md) **completion_scroll_color** = `Color(1, 1, 1, 0.29)` [🔗](class_codeedit.md)

[Color](class_color.md) of the scrollbar in the code completion popup.

----

[Color](class_color.md) **completion_scroll_hovered_color** = `Color(1, 1, 1, 0.4)` [🔗](class_codeedit.md)

[Color](class_color.md) of the scrollbar in the code completion popup when hovered.

----

[Color](class_color.md) **completion_selected_color** = `Color(0.26, 0.26, 0.27, 1)` [🔗](class_codeedit.md)

Background highlight [Color](class_color.md) for the current selected option item in the code completion popup.

----

[Color](class_color.md) **executing_line_color** = `Color(0.98, 0.89, 0.27, 1)` [🔗](class_codeedit.md)

[Color](class_color.md) of the executing icon for executing lines.

----

[Color](class_color.md) **folded_code_region_color** = `Color(0.68, 0.46, 0.77, 0.2)` [🔗](class_codeedit.md)

[Color](class_color.md) of background line highlight for folded code region.

----

[Color](class_color.md) **line_length_guideline_color** = `Color(0.3, 0.5, 0.8, 0.1)` [🔗](class_codeedit.md)

[Color](class_color.md) of the main line length guideline, secondary guidelines will have 50% alpha applied.

----

[Color](class_color.md) **line_number_color** = `Color(0.67, 0.67, 0.67, 0.4)` [🔗](class_codeedit.md)

Sets the [Color](class_color.md) of line numbers.

----

[int](class_int.md) **completion_lines** = `7` [🔗](class_codeedit.md)

Max number of options to display in the code completion popup at any one time.

----

[int](class_int.md) **completion_max_width** = `50` [🔗](class_codeedit.md)

Max width of options in the code completion popup. Options longer than this will be cut off.

----

[int](class_int.md) **completion_scroll_width** = `6` [🔗](class_codeedit.md)

Width of the scrollbar in the code completion popup.

----

[Texture2D](class_texture2d.md) **bookmark** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw in the bookmark gutter for bookmarked lines.

----

[Texture2D](class_texture2d.md) **breakpoint** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw in the breakpoint gutter for breakpointed lines.

----

[Texture2D](class_texture2d.md) **can_fold** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw in the line folding gutter when a line can be folded.

----

[Texture2D](class_texture2d.md) **can_fold_code_region** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw in the line folding gutter when a code region can be folded.

----

[Texture2D](class_texture2d.md) **completion_color_bg** [🔗](class_codeedit.md)

Background panel for the color preview box in autocompletion (visible when the color is translucent).

----

[Texture2D](class_texture2d.md) **executing_line** [🔗](class_codeedit.md)

Icon to draw in the executing gutter for executing lines.

----

[Texture2D](class_texture2d.md) **folded** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw in the line folding gutter when a line is folded and can be unfolded.

----

[Texture2D](class_texture2d.md) **folded_code_region** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw in the line folding gutter when a code region is folded and can be unfolded.

----

[Texture2D](class_texture2d.md) **folded_eol_icon** [🔗](class_codeedit.md)

Sets a custom [Texture2D](class_texture2d.md) to draw at the end of a folded line.

----

[StyleBox](class_stylebox.md) **completion** [🔗](class_codeedit.md)

[StyleBox](class_stylebox.md) for the code completion popup.
