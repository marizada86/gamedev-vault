---
title: "LineEdit"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_lineedit.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_lineedit.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_lineedit.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a80afcacab6736f6dc662ce2c79605dc5f2467724a568dd1ca9d4b664dd00545
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# LineEdit

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

An input field for single-line text.

## Description

**LineEdit** provides an input field for editing a single line of text.

- When the **LineEdit** control is focused using the keyboard arrow keys, it will only gain focus and not enter edit mode.

- To enter edit mode, click on the control with the mouse, see also [keep_editing_on_text_submit](class_lineedit.md).

- To exit edit mode, press `ui_text_submit` or `ui_cancel` (by default `Escape`) actions.

- Check [edit()](class_lineedit.md), [unedit()](class_lineedit.md), [is_editing()](class_lineedit.md), and [editing_toggled](class_lineedit.md) for more information.

While entering text, it is possible to insert special characters using Unicode, OEM or Windows alt codes:

- To enter Unicode codepoints, hold `Alt` and type the codepoint on the numpad. For example, to enter the character `á` (U+00E1), hold `Alt` and type `+E1` on the numpad (the leading zeroes can be omitted).

- To enter OEM codepoints, hold `Alt` and type the code on the numpad. For example, to enter the character `á` (OEM 160), hold `Alt` and type `160` on the numpad.

- To enter Windows codepoints, hold `Alt` and type the code on the numpad. For example, to enter the character `á` (Windows 0225), hold `Alt` and type `0`, `2`, `2`, `5` on the numpad. The leading zero here must **not** be omitted, as this is how Windows codepoints are distinguished from OEM codepoints.

**Important:**

- Focusing the **LineEdit** with `ui_focus_next` (by default `Tab`) or `ui_focus_prev` (by default `Shift + Tab`) or [Control.grab_focus()](class_control.md) still enters edit mode (for compatibility).

**LineEdit** features many built-in shortcuts that are always available (`Ctrl` here maps to `Cmd` on macOS):

- `Ctrl + C`: Copy

- `Ctrl + X`: Cut

- `Ctrl + V` or `Ctrl + Y`: Paste/"yank"

- `Ctrl + Z`: Undo

- `Ctrl + ~`: Swap input direction.

- `Ctrl + Shift + Z`: Redo

- `Ctrl + U`: Delete text from the caret position to the beginning of the line

- `Ctrl + K`: Delete text from the caret position to the end of the line

- `Ctrl + A`: Select all text

- `Up Arrow`/`Down Arrow`: Move the caret to the beginning/end of the line

On macOS, some extra keyboard shortcuts are available:

- `Cmd + F`: Same as `Right Arrow`, move the caret one character right

- `Cmd + B`: Same as `Left Arrow`, move the caret one character left

- `Cmd + P`: Same as `Up Arrow`, move the caret to the previous line

- `Cmd + N`: Same as `Down Arrow`, move the caret to the next line

- `Cmd + D`: Same as `Delete`, delete the character on the right side of caret

- `Cmd + H`: Same as `Backspace`, delete the character on the left side of the caret

- `Cmd + A`: Same as `Home`, move the caret to the beginning of the line

- `Cmd + E`: Same as `End`, move the caret to the end of the line

- `Cmd + Left Arrow`: Same as `Home`, move the caret to the beginning of the line

- `Cmd + Right Arrow`: Same as `End`, move the caret to the end of the line

**Note:** Caret movement shortcuts listed above are not affected by [shortcut_keys_enabled](class_lineedit.md).

## Properties

| [HorizontalAlignment](class_@globalscope.md) | [alignment](class_lineedit.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [backspace_deletes_composite_character_enabled](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [caret_blink](class_lineedit.md) | `false` |
| [float](class_float.md) | [caret_blink_interval](class_lineedit.md) | `0.65` |
| [int](class_int.md) | [caret_column](class_lineedit.md) | `0` |
| [bool](class_bool.md) | [caret_force_displayed](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [caret_mid_grapheme](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [clear_button_enabled](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [context_menu_enabled](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [deselect_on_focus_loss_enabled](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [drag_and_drop_selection_enabled](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [draw_control_chars](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [editable](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [emoji_menu_enabled](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [expand_to_text_length](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [flat](class_lineedit.md) | `false` |
| [FocusMode](class_control.md) | focus_mode | `2` (overrides [Control](class_control.md)) |
| [ExpandMode](class_lineedit.md) | [icon_expand_mode](class_lineedit.md) | `0` |
| [bool](class_bool.md) | [keep_editing_on_text_submit](class_lineedit.md) | `false` |
| [String](class_string.md) | [language](class_lineedit.md) | `""` |
| [int](class_int.md) | [max_length](class_lineedit.md) | `0` |
| [bool](class_bool.md) | [middle_mouse_paste_enabled](class_lineedit.md) | `true` |
| [CursorShape](class_control.md) | mouse_default_cursor_shape | `1` (overrides [Control](class_control.md)) |
| [String](class_string.md) | [placeholder_text](class_lineedit.md) | `""` |
| [Texture2D](class_texture2d.md) | [right_icon](class_lineedit.md) |  |
| [float](class_float.md) | [right_icon_scale](class_lineedit.md) | `1.0` |
| [bool](class_bool.md) | [secret](class_lineedit.md) | `false` |
| [String](class_string.md) | [secret_character](class_lineedit.md) | `"•"` |
| [bool](class_bool.md) | [select_all_on_focus](class_lineedit.md) | `false` |
| [bool](class_bool.md) | [selecting_enabled](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [shortcut_keys_enabled](class_lineedit.md) | `true` |
| [StructuredTextParser](class_textserver.md) | [structured_text_bidi_override](class_lineedit.md) | `0` |
| [Array](class_array.md) | [structured_text_bidi_override_options](class_lineedit.md) | `[]` |
| [String](class_string.md) | [text](class_lineedit.md) | `""` |
| [TextDirection](class_control.md) | [text_direction](class_lineedit.md) | `0` |
| [bool](class_bool.md) | [virtual_keyboard_enabled](class_lineedit.md) | `true` |
| [bool](class_bool.md) | [virtual_keyboard_show_on_focus](class_lineedit.md) | `true` |
| [VirtualKeyboardType](class_lineedit.md) | [virtual_keyboard_type](class_lineedit.md) | `0` |

## Methods

| \|void\| | [apply_ime](class_lineedit.md)() |
| --- | --- |
| \|void\| | [cancel_ime](class_lineedit.md)() |
| \|void\| | [clear](class_lineedit.md)() |
| \|void\| | [delete_char_at_caret](class_lineedit.md)() |
| \|void\| | [delete_text](class_lineedit.md)(from_column\: [int](class_int.md), to_column\: [int](class_int.md)) |
| \|void\| | [deselect](class_lineedit.md)() |
| \|void\| | [edit](class_lineedit.md)(hide_focus\: [bool](class_bool.md) = false) |
| [PopupMenu](class_popupmenu.md) | [get_menu](class_lineedit.md)() \|const\| |
| [int](class_int.md) | [get_next_composite_character_column](class_lineedit.md)(column\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_previous_composite_character_column](class_lineedit.md)(column\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_scroll_offset](class_lineedit.md)() \|const\| |
| [String](class_string.md) | [get_selected_text](class_lineedit.md)() |
| [int](class_int.md) | [get_selection_from_column](class_lineedit.md)() \|const\| |
| [int](class_int.md) | [get_selection_to_column](class_lineedit.md)() \|const\| |
| [bool](class_bool.md) | [has_ime_text](class_lineedit.md)() \|const\| |
| [bool](class_bool.md) | [has_redo](class_lineedit.md)() \|const\| |
| [bool](class_bool.md) | [has_selection](class_lineedit.md)() \|const\| |
| [bool](class_bool.md) | [has_undo](class_lineedit.md)() \|const\| |
| \|void\| | [insert_text_at_caret](class_lineedit.md)(text\: [String](class_string.md)) |
| [bool](class_bool.md) | [is_editing](class_lineedit.md)() \|const\| |
| [bool](class_bool.md) | [is_menu_visible](class_lineedit.md)() \|const\| |
| \|void\| | [menu_option](class_lineedit.md)(option\: [int](class_int.md)) |
| \|void\| | [select](class_lineedit.md)(from\: [int](class_int.md) = 0, to\: [int](class_int.md) = -1) |
| \|void\| | [select_all](class_lineedit.md)() |
| \|void\| | [unedit](class_lineedit.md)() |

## Theme Properties

| [Color](class_color.md) | [caret_color](class_lineedit.md) | `Color(0.95, 0.95, 0.95, 1)` |
| --- | --- | --- |
| [Color](class_color.md) | [clear_button_color](class_lineedit.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [clear_button_color_pressed](class_lineedit.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_color](class_lineedit.md) | `Color(0.875, 0.875, 0.875, 1)` |
| [Color](class_color.md) | [font_outline_color](class_lineedit.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [font_placeholder_color](class_lineedit.md) | `Color(0.875, 0.875, 0.875, 0.6)` |
| [Color](class_color.md) | [font_selected_color](class_lineedit.md) | `Color(1, 1, 1, 1)` |
| [Color](class_color.md) | [font_uneditable_color](class_lineedit.md) | `Color(0.875, 0.875, 0.875, 0.5)` |
| [Color](class_color.md) | [selection_color](class_lineedit.md) | `Color(0.5, 0.5, 0.5, 1)` |
| [int](class_int.md) | [caret_width](class_lineedit.md) | `1` |
| [int](class_int.md) | [minimum_character_width](class_lineedit.md) | `4` |
| [int](class_int.md) | [outline_size](class_lineedit.md) | `0` |
| [Font](class_font.md) | [font](class_lineedit.md) |  |
| [int](class_int.md) | [font_size](class_lineedit.md) |  |
| [Texture2D](class_texture2d.md) | [clear](class_lineedit.md) |  |
| [AudioStream](class_audiostream.md) | [caret_move_rejected_sound](class_lineedit.md) |  |
| [AudioStream](class_audiostream.md) | [caret_moved_sound](class_lineedit.md) |  |
| [AudioStream](class_audiostream.md) | [focus_sound](class_lineedit.md) |  |
| [AudioStream](class_audiostream.md) | [text_change_rejected_sound](class_lineedit.md) |  |
| [AudioStream](class_audiostream.md) | [text_changed_sound](class_lineedit.md) |  |
| [AudioStream](class_audiostream.md) | [text_submitted_sound](class_lineedit.md) |  |
| [StyleBox](class_stylebox.md) | [focus](class_lineedit.md) |  |
| [StyleBox](class_stylebox.md) | [normal](class_lineedit.md) |  |
| [StyleBox](class_stylebox.md) | [read_only](class_lineedit.md) |  |

----

## Signals

**editing_toggled**(toggled_on\: [bool](class_bool.md)) [🔗](class_lineedit.md)

Emitted when the **LineEdit** switches in or out of edit mode.

----

**text_change_rejected**(rejected_substring\: [String](class_string.md)) [🔗](class_lineedit.md)

Emitted when appending text that overflows the [max_length](class_lineedit.md). The appended text is truncated to fit [max_length](class_lineedit.md), and the part that couldn't fit is passed as the `rejected_substring` argument.

----

**text_changed**(new_text\: [String](class_string.md)) [🔗](class_lineedit.md)

Emitted when the text changes.

----

**text_submitted**(new_text\: [String](class_string.md)) [🔗](class_lineedit.md)

Emitted when the user presses the `ui_text_submit` action (by default: `Enter` or `Kp Enter`) while the **LineEdit** has focus.

----

## Enumerations

enum **MenuItems**: [🔗](class_lineedit.md)

[MenuItems](class_lineedit.md) **MENU_CUT** = `0`

Cuts (copies and clears) the selected text.

[MenuItems](class_lineedit.md) **MENU_COPY** = `1`

Copies the selected text.

[MenuItems](class_lineedit.md) **MENU_PASTE** = `2`

Pastes the clipboard text over the selected text (or at the caret's position).

Non-printable escape characters are automatically stripped from the OS clipboard via [String.strip_escapes()](class_string.md).

[MenuItems](class_lineedit.md) **MENU_CLEAR** = `3`

Erases the whole **LineEdit** text.

[MenuItems](class_lineedit.md) **MENU_SELECT_ALL** = `4`

Selects the whole **LineEdit** text.

[MenuItems](class_lineedit.md) **MENU_UNDO** = `5`

Undoes the previous action.

[MenuItems](class_lineedit.md) **MENU_REDO** = `6`

Reverse the last undo action.

[MenuItems](class_lineedit.md) **MENU_SUBMENU_TEXT_DIR** = `7`

ID of "Text Writing Direction" submenu.

[MenuItems](class_lineedit.md) **MENU_DIR_INHERITED** = `8`

Sets text direction to inherited.

[MenuItems](class_lineedit.md) **MENU_DIR_AUTO** = `9`

Sets text direction to automatic.

[MenuItems](class_lineedit.md) **MENU_DIR_LTR** = `10`

Sets text direction to left-to-right.

[MenuItems](class_lineedit.md) **MENU_DIR_RTL** = `11`

Sets text direction to right-to-left.

[MenuItems](class_lineedit.md) **MENU_DISPLAY_UCC** = `12`

Toggles control character display.

[MenuItems](class_lineedit.md) **MENU_SUBMENU_INSERT_UCC** = `13`

ID of "Insert Control Character" submenu.

[MenuItems](class_lineedit.md) **MENU_INSERT_LRM** = `14`

Inserts left-to-right mark (LRM) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_RLM** = `15`

Inserts right-to-left mark (RLM) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_LRE** = `16`

Inserts start of left-to-right embedding (LRE) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_RLE** = `17`

Inserts start of right-to-left embedding (RLE) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_LRO** = `18`

Inserts start of left-to-right override (LRO) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_RLO** = `19`

Inserts start of right-to-left override (RLO) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_PDF** = `20`

Inserts pop direction formatting (PDF) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_ALM** = `21`

Inserts Arabic letter mark (ALM) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_LRI** = `22`

Inserts left-to-right isolate (LRI) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_RLI** = `23`

Inserts right-to-left isolate (RLI) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_FSI** = `24`

Inserts first strong isolate (FSI) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_PDI** = `25`

Inserts pop direction isolate (PDI) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_ZWJ** = `26`

Inserts zero width joiner (ZWJ) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_ZWNJ** = `27`

Inserts zero width non-joiner (ZWNJ) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_WJ** = `28`

Inserts word joiner (WJ) character.

[MenuItems](class_lineedit.md) **MENU_INSERT_SHY** = `29`

Inserts soft hyphen (SHY) character.

[MenuItems](class_lineedit.md) **MENU_EMOJI_AND_SYMBOL** = `30`

Opens system emoji and symbol picker.

[MenuItems](class_lineedit.md) **MENU_MAX** = `31`

Represents the size of the [MenuItems](class_lineedit.md) enum.

----

enum **VirtualKeyboardType**: [🔗](class_lineedit.md)

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_DEFAULT** = `0`

Default text virtual keyboard.

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_MULTILINE** = `1`

Multiline virtual keyboard.

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_NUMBER** = `2`

Virtual number keypad, useful for PIN entry.

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_NUMBER_DECIMAL** = `3`

Virtual number keypad, useful for entering fractional numbers.

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_PHONE** = `4`

Virtual phone number keypad.

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_EMAIL_ADDRESS** = `5`

Virtual keyboard with additional keys to assist with typing email addresses.

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_PASSWORD** = `6`

Virtual keyboard for entering a password. On most platforms, this should disable autocomplete and autocapitalization.

**Note:** This is not supported on Web. Instead, this behaves identically to [KEYBOARD_TYPE_DEFAULT](class_lineedit.md).

[VirtualKeyboardType](class_lineedit.md) **KEYBOARD_TYPE_URL** = `7`

Virtual keyboard with additional keys to assist with typing URLs.

----

enum **ExpandMode**: [🔗](class_lineedit.md)

[ExpandMode](class_lineedit.md) **EXPAND_MODE_ORIGINAL_SIZE** = `0`

Use the original size for the right icon.

[ExpandMode](class_lineedit.md) **EXPAND_MODE_FIT_TO_TEXT** = `1`

Scale the right icon's size to match the size of the text.

[ExpandMode](class_lineedit.md) **EXPAND_MODE_FIT_TO_LINE_EDIT** = `2`

Scale the right icon to fit the LineEdit.

----

## Property Descriptions

[HorizontalAlignment](class_@globalscope.md) **alignment** = `0` [🔗](class_lineedit.md)

- |void| **set_horizontal_alignment**(value\: [HorizontalAlignment](class_@globalscope.md))
- [HorizontalAlignment](class_@globalscope.md) **get_horizontal_alignment**()

The text's horizontal alignment.

----

[bool](class_bool.md) **backspace_deletes_composite_character_enabled** = `false` [🔗](class_lineedit.md)

- |void| **set_backspace_deletes_composite_character_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_backspace_deletes_composite_character_enabled**()

If `true` and [caret_mid_grapheme](class_lineedit.md) is `false`, backspace deletes an entire composite character such as ❤️‍🩹, instead of deleting part of the composite character.

----

[bool](class_bool.md) **caret_blink** = `false` [🔗](class_lineedit.md)

- |void| **set_caret_blink_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_caret_blink_enabled**()

If `true`, makes the caret blink.

----

[float](class_float.md) **caret_blink_interval** = `0.65` [🔗](class_lineedit.md)

- |void| **set_caret_blink_interval**(value\: [float](class_float.md))
- [float](class_float.md) **get_caret_blink_interval**()

The interval at which the caret blinks (in seconds).

----

[int](class_int.md) **caret_column** = `0` [🔗](class_lineedit.md)

- |void| **set_caret_column**(value\: [int](class_int.md))
- [int](class_int.md) **get_caret_column**()

The caret's column position inside the **LineEdit**. When set, the text may scroll to accommodate it.

----

[bool](class_bool.md) **caret_force_displayed** = `false` [🔗](class_lineedit.md)

- |void| **set_caret_force_displayed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_caret_force_displayed**()

If `true`, the **LineEdit** will always show the caret, even if not editing or focus is lost.

----

[bool](class_bool.md) **caret_mid_grapheme** = `false` [🔗](class_lineedit.md)

- |void| **set_caret_mid_grapheme_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_caret_mid_grapheme_enabled**()

Allow moving caret, selecting and removing the individual composite character components.

**Note:** `Backspace` is always removing individual composite character components.

----

[bool](class_bool.md) **clear_button_enabled** = `false` [🔗](class_lineedit.md)

- |void| **set_clear_button_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_clear_button_enabled**()

If `true`, the **LineEdit** will show a clear button if [text](class_lineedit.md) is not empty, which can be used to clear the text quickly.

----

[bool](class_bool.md) **context_menu_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_context_menu_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_context_menu_enabled**()

If `true`, the context menu will appear when right-clicked.

----

[bool](class_bool.md) **deselect_on_focus_loss_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_deselect_on_focus_loss_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_deselect_on_focus_loss_enabled**()

If `true`, the selected text will be deselected when focus is lost.

----

[bool](class_bool.md) **drag_and_drop_selection_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_drag_and_drop_selection_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_drag_and_drop_selection_enabled**()

If `true`, allow drag and drop of selected text.

----

[bool](class_bool.md) **draw_control_chars** = `false` [🔗](class_lineedit.md)

- |void| **set_draw_control_chars**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_control_chars**()

If `true`, control characters are displayed.

----

[bool](class_bool.md) **editable** = `true` [🔗](class_lineedit.md)

- |void| **set_editable**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editable**()

If `false`, existing text cannot be modified and new text cannot be added.

----

[bool](class_bool.md) **emoji_menu_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_emoji_menu_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emoji_menu_enabled**()

If `true`, "Emoji and Symbols" menu is enabled.

----

[bool](class_bool.md) **expand_to_text_length** = `false` [🔗](class_lineedit.md)

- |void| **set_expand_to_text_length_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_expand_to_text_length_enabled**()

If `true`, the **LineEdit** width will increase to stay longer than the [text](class_lineedit.md). It will **not** compress if the [text](class_lineedit.md) is shortened.

----

[bool](class_bool.md) **flat** = `false` [🔗](class_lineedit.md)

- |void| **set_flat**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flat**()

If `true`, the **LineEdit** doesn't display decoration.

----

[ExpandMode](class_lineedit.md) **icon_expand_mode** = `0` [🔗](class_lineedit.md)

- |void| **set_icon_expand_mode**(value\: [ExpandMode](class_lineedit.md))
- [ExpandMode](class_lineedit.md) **get_icon_expand_mode**()

Define the scaling behavior of the [right_icon](class_lineedit.md) and the [clear](class_lineedit.md) button.

----

[bool](class_bool.md) **keep_editing_on_text_submit** = `false` [🔗](class_lineedit.md)

- |void| **set_keep_editing_on_text_submit**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_editing_kept_on_text_submit**()

If `true`, the **LineEdit** will not exit edit mode when text is submitted by pressing `ui_text_submit` action (by default: `Enter` or `Kp Enter`).

----

[String](class_string.md) **language** = `""` [🔗](class_lineedit.md)

- |void| **set_language**(value\: [String](class_string.md))
- [String](class_string.md) **get_language**()

Language code used for line-breaking and text shaping algorithms. If left empty, the current locale is used instead.

----

[int](class_int.md) **max_length** = `0` [🔗](class_lineedit.md)

- |void| **set_max_length**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_length**()

Maximum number of characters that can be entered inside the **LineEdit**. If `0`, there is no limit.

When a limit is defined, characters that would exceed [max_length](class_lineedit.md) are truncated. This happens both for existing [text](class_lineedit.md) contents when setting the max length, or for new text inserted in the **LineEdit**, including pasting.

If any input text is truncated, the [text_change_rejected](class_lineedit.md) signal is emitted with the truncated substring as a parameter:

```gdscript
text = "Hello world"
max_length = 5
# `text` becomes "Hello".
max_length = 10
text += " goodbye"
# `text` becomes "Hello good".
# `text_change_rejected` is emitted with "bye" as a parameter.
```

```csharp
Text = "Hello world";
MaxLength = 5;
// `Text` becomes "Hello".
MaxLength = 10;
Text += " goodbye";
// `Text` becomes "Hello good".
// `text_change_rejected` is emitted with "bye" as a parameter.
```

----

[bool](class_bool.md) **middle_mouse_paste_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_middle_mouse_paste_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_middle_mouse_paste_enabled**()

If `false`, using middle mouse button to paste clipboard will be disabled.

**Note:** This method is only implemented on Linux.

----

[String](class_string.md) **placeholder_text** = `""` [🔗](class_lineedit.md)

- |void| **set_placeholder**(value\: [String](class_string.md))
- [String](class_string.md) **get_placeholder**()

Text shown when the **LineEdit** is empty. It is **not** the **LineEdit**'s default value (see [text](class_lineedit.md)).

----

[Texture2D](class_texture2d.md) **right_icon** [🔗](class_lineedit.md)

- |void| **set_right_icon**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_right_icon**()

Sets the icon that will appear in the right end of the **LineEdit** if there's no [text](class_lineedit.md), or always, if [clear_button_enabled](class_lineedit.md) is set to `false`.

----

[float](class_float.md) **right_icon_scale** = `1.0` [🔗](class_lineedit.md)

- |void| **set_right_icon_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_right_icon_scale**()

Scale ratio of the icon when [icon_expand_mode](class_lineedit.md) is set to [EXPAND_MODE_FIT_TO_LINE_EDIT](class_lineedit.md).

----

[bool](class_bool.md) **secret** = `false` [🔗](class_lineedit.md)

- |void| **set_secret**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_secret**()

If `true`, every character is replaced with the secret character (see [secret_character](class_lineedit.md)).

----

[String](class_string.md) **secret_character** = `"•"` [🔗](class_lineedit.md)

- |void| **set_secret_character**(value\: [String](class_string.md))
- [String](class_string.md) **get_secret_character**()

The character to use to mask secret input. Only a single character can be used as the secret character. If it is longer than one character, only the first one will be used. If it is empty, a space will be used instead.

----

[bool](class_bool.md) **select_all_on_focus** = `false` [🔗](class_lineedit.md)

- |void| **set_select_all_on_focus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_select_all_on_focus**()

If `true`, the **LineEdit** will select the whole text when it gains focus.

----

[bool](class_bool.md) **selecting_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_selecting_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_selecting_enabled**()

If `false`, it's impossible to select the text using mouse nor keyboard.

----

[bool](class_bool.md) **shortcut_keys_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_shortcut_keys_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shortcut_keys_enabled**()

If `true`, shortcut keys for context menu items are enabled, even if the context menu is disabled.

----

[StructuredTextParser](class_textserver.md) **structured_text_bidi_override** = `0` [🔗](class_lineedit.md)

- |void| **set_structured_text_bidi_override**(value\: [StructuredTextParser](class_textserver.md))
- [StructuredTextParser](class_textserver.md) **get_structured_text_bidi_override**()

Set BiDi algorithm override for the structured text.

----

[Array](class_array.md) **structured_text_bidi_override_options** = `[]` [🔗](class_lineedit.md)

- |void| **set_structured_text_bidi_override_options**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_structured_text_bidi_override_options**()

Set additional options for BiDi override.

----

[String](class_string.md) **text** = `""` [🔗](class_lineedit.md)

- |void| **set_text**(value\: [String](class_string.md))
- [String](class_string.md) **get_text**()

String value of the **LineEdit**.

**Note:** Changing text using this property won't emit the [text_changed](class_lineedit.md) signal.

----

[TextDirection](class_control.md) **text_direction** = `0` [🔗](class_lineedit.md)

- |void| **set_text_direction**(value\: [TextDirection](class_control.md))
- [TextDirection](class_control.md) **get_text_direction**()

Base text writing direction.

----

[bool](class_bool.md) **virtual_keyboard_enabled** = `true` [🔗](class_lineedit.md)

- |void| **set_virtual_keyboard_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_virtual_keyboard_enabled**()

If `true`, the native virtual keyboard is enabled on platforms that support it.

----

[bool](class_bool.md) **virtual_keyboard_show_on_focus** = `true` [🔗](class_lineedit.md)

- |void| **set_virtual_keyboard_show_on_focus**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_virtual_keyboard_show_on_focus**()

If `true`, the native virtual keyboard is shown on focus events on platforms that support it.

----

[VirtualKeyboardType](class_lineedit.md) **virtual_keyboard_type** = `0` [🔗](class_lineedit.md)

- |void| **set_virtual_keyboard_type**(value\: [VirtualKeyboardType](class_lineedit.md))
- [VirtualKeyboardType](class_lineedit.md) **get_virtual_keyboard_type**()

Specifies the type of virtual keyboard to show.

----

## Method Descriptions

|void| **apply_ime**() [🔗](class_lineedit.md)

Applies text from the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) (IME) and closes the IME if it is open.

----

|void| **cancel_ime**() [🔗](class_lineedit.md)

Closes the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) (IME) if it is open. Any text in the IME will be lost.

----

|void| **clear**() [🔗](class_lineedit.md)

Erases the **LineEdit**'s [text](class_lineedit.md).

----

|void| **delete_char_at_caret**() [🔗](class_lineedit.md)

Deletes one character at the caret's current position (equivalent to pressing `Delete`).

----

|void| **delete_text**(from_column\: [int](class_int.md), to_column\: [int](class_int.md)) [🔗](class_lineedit.md)

Deletes a section of the [text](class_lineedit.md) going from position `from_column` to `to_column`. Both parameters should be within the text's length.

----

|void| **deselect**() [🔗](class_lineedit.md)

Clears the current selection.

----

|void| **edit**(hide_focus\: [bool](class_bool.md) = false) [🔗](class_lineedit.md)

Allows entering edit mode whether the **LineEdit** is focused or not. If `hide_focus` is `true`, the focused state will not be shown (see [Control.grab_focus()](class_control.md)).

See also [keep_editing_on_text_submit](class_lineedit.md).

----

[PopupMenu](class_popupmenu.md) **get_menu**() |const| [🔗](class_lineedit.md)

Returns the [PopupMenu](class_popupmenu.md) of this **LineEdit**. By default, this menu is displayed when right-clicking on the **LineEdit**.

You can add custom menu items or remove standard ones. Make sure your IDs don't conflict with the standard ones (see [MenuItems](class_lineedit.md)). For example:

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
    menu.ItemCount = menu.GetItemIndex(LineEdit.MenuItems.Redo) + 1;
    // Add custom items.
    menu.AddSeparator();
    menu.AddItem("Insert Date", LineEdit.MenuItems.Max + 1);
    // Add event handler.
    menu.IdPressed += OnItemPressed;
}

public void OnItemPressed(int id)
{
    if (id == LineEdit.MenuItems.Max + 1)
    {
        InsertTextAtCaret(Time.GetDateStringFromSystem());
    }
}
```

**Warning:** This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.md) property.

----

[int](class_int.md) **get_next_composite_character_column**(column\: [int](class_int.md)) |const| [🔗](class_lineedit.md)

Returns the correct column at the end of a composite character like ❤️‍🩹 (mending heart; Unicode: `U+2764 U+FE0F U+200D U+1FA79`) which is comprised of more than one Unicode code point, if the caret is at the start of the composite character. Also returns the correct column with the caret at mid grapheme and for non-composite characters.

**Note:** To check at caret location use `get_next_composite_character_column(get_caret_column())`

----

[int](class_int.md) **get_previous_composite_character_column**(column\: [int](class_int.md)) |const| [🔗](class_lineedit.md)

Returns the correct column at the start of a composite character like ❤️‍🩹 (mending heart; Unicode: `U+2764 U+FE0F U+200D U+1FA79`) which is comprised of more than one Unicode code point, if the caret is at the end of the composite character. Also returns the correct column with the caret at mid grapheme and for non-composite characters.

**Note:** To check at caret location use `get_previous_composite_character_column(get_caret_column())`

----

[float](class_float.md) **get_scroll_offset**() |const| [🔗](class_lineedit.md)

Returns the scroll offset due to [caret_column](class_lineedit.md), as a number of characters.

----

[String](class_string.md) **get_selected_text**() [🔗](class_lineedit.md)

Returns the text inside the selection.

----

[int](class_int.md) **get_selection_from_column**() |const| [🔗](class_lineedit.md)

Returns the selection begin column.

----

[int](class_int.md) **get_selection_to_column**() |const| [🔗](class_lineedit.md)

Returns the selection end column.

----

[bool](class_bool.md) **has_ime_text**() |const| [🔗](class_lineedit.md)

Returns `true` if the user has text in the [Input Method Editor](https://en.wikipedia.org/wiki/Input_method) (IME).

----

[bool](class_bool.md) **has_redo**() |const| [🔗](class_lineedit.md)

Returns `true` if a "redo" action is available.

----

[bool](class_bool.md) **has_selection**() |const| [🔗](class_lineedit.md)

Returns `true` if the user has selected text.

----

[bool](class_bool.md) **has_undo**() |const| [🔗](class_lineedit.md)

Returns `true` if an "undo" action is available.

----

|void| **insert_text_at_caret**(text\: [String](class_string.md)) [🔗](class_lineedit.md)

Inserts `text` at the caret. If the resulting value is longer than [max_length](class_lineedit.md), nothing happens.

----

[bool](class_bool.md) **is_editing**() |const| [🔗](class_lineedit.md)

Returns whether the **LineEdit** is being edited.

----

[bool](class_bool.md) **is_menu_visible**() |const| [🔗](class_lineedit.md)

Returns whether the menu is visible. Use this instead of `get_menu().visible` to improve performance (so the creation of the menu is avoided).

----

|void| **menu_option**(option\: [int](class_int.md)) [🔗](class_lineedit.md)

Executes a given action as defined in the [MenuItems](class_lineedit.md) enum.

----

|void| **select**(from\: [int](class_int.md) = 0, to\: [int](class_int.md) = -1) [🔗](class_lineedit.md)

Selects characters inside **LineEdit** between `from` and `to`. By default, `from` is at the beginning and `to` at the end.

```gdscript
text = "Welcome"
select() # Will select "Welcome".
select(4) # Will select "ome".
select(2, 5) # Will select "lco".
```

```csharp
Text = "Welcome";
Select(); // Will select "Welcome".
Select(4); // Will select "ome".
Select(2, 5); // Will select "lco".
```

----

|void| **select_all**() [🔗](class_lineedit.md)

Selects the whole [String](class_string.md).

----

|void| **unedit**() [🔗](class_lineedit.md)

Allows exiting edit mode while preserving focus.

----

## Theme Property Descriptions

[Color](class_color.md) **caret_color** = `Color(0.95, 0.95, 0.95, 1)` [🔗](class_lineedit.md)

Color of the **LineEdit**'s caret (text cursor). This can be set to a fully transparent color to hide the caret entirely.

----

[Color](class_color.md) **clear_button_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_lineedit.md)

Color used as default tint for the clear button.

----

[Color](class_color.md) **clear_button_color_pressed** = `Color(1, 1, 1, 1)` [🔗](class_lineedit.md)

Color used for the clear button when it's pressed.

----

[Color](class_color.md) **font_color** = `Color(0.875, 0.875, 0.875, 1)` [🔗](class_lineedit.md)

Default font color.

----

[Color](class_color.md) **font_outline_color** = `Color(0, 0, 0, 1)` [🔗](class_lineedit.md)

The tint of text outline of the **LineEdit**.

----

[Color](class_color.md) **font_placeholder_color** = `Color(0.875, 0.875, 0.875, 0.6)` [🔗](class_lineedit.md)

Font color for [placeholder_text](class_lineedit.md).

----

[Color](class_color.md) **font_selected_color** = `Color(1, 1, 1, 1)` [🔗](class_lineedit.md)

Font color for selected text (inside the selection rectangle).

----

[Color](class_color.md) **font_uneditable_color** = `Color(0.875, 0.875, 0.875, 0.5)` [🔗](class_lineedit.md)

Font color when editing is disabled.

----

[Color](class_color.md) **selection_color** = `Color(0.5, 0.5, 0.5, 1)` [🔗](class_lineedit.md)

Color of the selection rectangle.

----

[int](class_int.md) **caret_width** = `1` [🔗](class_lineedit.md)

The caret's width in pixels. Greater values can be used to improve accessibility by ensuring the caret is easily visible, or to ensure consistency with a large font size.

----

[int](class_int.md) **minimum_character_width** = `4` [🔗](class_lineedit.md)

Minimum horizontal space for the text (not counting the clear button and content margins). This value is measured in count of 'W' characters (i.e. this number of 'W' characters can be displayed without scrolling).

----

[int](class_int.md) **outline_size** = `0` [🔗](class_lineedit.md)

The size of the text outline.

**Note:** If using a font with [FontFile.multichannel_signed_distance_field](class_fontfile.md) enabled, its [FontFile.msdf_pixel_range](class_fontfile.md) must be set to at least *twice* the value of [outline_size](class_lineedit.md) for outline rendering to look correct. Otherwise, the outline may appear to be cut off earlier than intended.

----

[Font](class_font.md) **font** [🔗](class_lineedit.md)

Font used for the text.

----

[int](class_int.md) **font_size** [🔗](class_lineedit.md)

Font size of the **LineEdit**'s text.

----

[Texture2D](class_texture2d.md) **clear** [🔗](class_lineedit.md)

Texture for the clear button. See [clear_button_enabled](class_lineedit.md).

----

[AudioStream](class_audiostream.md) **caret_move_rejected_sound** [🔗](class_lineedit.md)

Played when the caret is attempted to be moved using the arrow keys, `Home`, `End`, `Page Up`, or `Page Down`, but the caret doesn't actually move since it's already at the beginning/end of the text.

----

[AudioStream](class_audiostream.md) **caret_moved_sound** [🔗](class_lineedit.md)

Played when the caret is moved using the arrow keys, `Home`, `End`, `Page Up`, `Page Down`, or mouse clicks.

----

[AudioStream](class_audiostream.md) **focus_sound** [🔗](class_lineedit.md)

Played when this **LineEdit** receives keyboard or gamepad-induced focus. Mouse or touch-induced focus does not play a focus sound.

----

[AudioStream](class_audiostream.md) **text_change_rejected_sound** [🔗](class_lineedit.md)

Played when a text change is rejected (for instance, when pressing Backspace while there is no text or when [max_length](class_lineedit.md) is exceeded).

----

[AudioStream](class_audiostream.md) **text_changed_sound** [🔗](class_lineedit.md)

Played when text is successfully changed through keyboard input (physical or virtual).

----

[AudioStream](class_audiostream.md) **text_submitted_sound** [🔗](class_lineedit.md)

Played when text is submitted using the `ui_text_submit` action.

----

[StyleBox](class_stylebox.md) **focus** [🔗](class_lineedit.md)

Background used when **LineEdit** has GUI focus. The [focus](class_lineedit.md) [StyleBox](class_stylebox.md) is displayed *over* the base [StyleBox](class_stylebox.md), so a partially transparent [StyleBox](class_stylebox.md) should be used to ensure the base [StyleBox](class_stylebox.md) remains visible. A [StyleBox](class_stylebox.md) that represents an outline or an underline works well for this purpose. To disable the focus visual effect, assign a [StyleBoxEmpty](class_styleboxempty.md) resource. Note that disabling the focus visual effect will harm keyboard/controller navigation usability, so this is not recommended for accessibility reasons.

----

[StyleBox](class_stylebox.md) **normal** [🔗](class_lineedit.md)

Default background for the **LineEdit**.

----

[StyleBox](class_stylebox.md) **read_only** [🔗](class_lineedit.md)

Background used when **LineEdit** is in read-only mode ([editable](class_lineedit.md) is set to `false`).
