---
title: "CodeHighlighter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_codehighlighter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_codehighlighter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_codehighlighter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4121745e2d71fbeb407867ca400d1bb47798731e6c5172bc43ada50aab6d710f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CodeHighlighter

**Inherits:** [SyntaxHighlighter](class_syntaxhighlighter.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A syntax highlighter intended for code.

## Description

By adjusting various properties of this resource, you can change the colors of strings, comments, numbers, and other text patterns inside a [TextEdit](class_textedit.md) control.

## Properties

| [Dictionary](class_dictionary.md) | [color_regions](class_codehighlighter.md) | `{}` |
| --- | --- | --- |
| [Color](class_color.md) | [function_color](class_codehighlighter.md) | `Color(0, 0, 0, 1)` |
| [Dictionary](class_dictionary.md) | [keyword_colors](class_codehighlighter.md) | `{}` |
| [Dictionary](class_dictionary.md) | [member_keyword_colors](class_codehighlighter.md) | `{}` |
| [Color](class_color.md) | [member_variable_color](class_codehighlighter.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [number_color](class_codehighlighter.md) | `Color(0, 0, 0, 1)` |
| [Color](class_color.md) | [symbol_color](class_codehighlighter.md) | `Color(0, 0, 0, 1)` |

## Methods

| \|void\| | [add_color_region](class_codehighlighter.md)(start_key\: [String](class_string.md), end_key\: [String](class_string.md), color\: [Color](class_color.md), line_only\: [bool](class_bool.md) = false) |
| --- | --- |
| \|void\| | [add_keyword_color](class_codehighlighter.md)(keyword\: [String](class_string.md), color\: [Color](class_color.md)) |
| \|void\| | [add_member_keyword_color](class_codehighlighter.md)(member_keyword\: [String](class_string.md), color\: [Color](class_color.md)) |
| \|void\| | [clear_color_regions](class_codehighlighter.md)() |
| \|void\| | [clear_keyword_colors](class_codehighlighter.md)() |
| \|void\| | [clear_member_keyword_colors](class_codehighlighter.md)() |
| [Color](class_color.md) | [get_keyword_color](class_codehighlighter.md)(keyword\: [String](class_string.md)) \|const\| |
| [Color](class_color.md) | [get_member_keyword_color](class_codehighlighter.md)(member_keyword\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_color_region](class_codehighlighter.md)(start_key\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_keyword_color](class_codehighlighter.md)(keyword\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [has_member_keyword_color](class_codehighlighter.md)(member_keyword\: [String](class_string.md)) \|const\| |
| \|void\| | [remove_color_region](class_codehighlighter.md)(start_key\: [String](class_string.md)) |
| \|void\| | [remove_keyword_color](class_codehighlighter.md)(keyword\: [String](class_string.md)) |
| \|void\| | [remove_member_keyword_color](class_codehighlighter.md)(member_keyword\: [String](class_string.md)) |

----

## Property Descriptions

[Dictionary](class_dictionary.md) **color_regions** = `{}` [🔗](class_codehighlighter.md)

- |void| **set_color_regions**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_color_regions**()

Sets the color regions. All existing regions will be removed. The [Dictionary](class_dictionary.md) key is the region start and end key, separated by a space. The value is the region color.

----

[Color](class_color.md) **function_color** = `Color(0, 0, 0, 1)` [🔗](class_codehighlighter.md)

- |void| **set_function_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_function_color**()

Sets color for functions. A function is a non-keyword string followed by a '('.

----

[Dictionary](class_dictionary.md) **keyword_colors** = `{}` [🔗](class_codehighlighter.md)

- |void| **set_keyword_colors**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_keyword_colors**()

Sets the keyword colors. All existing keywords will be removed. The [Dictionary](class_dictionary.md) key is the keyword. The value is the keyword color.

----

[Dictionary](class_dictionary.md) **member_keyword_colors** = `{}` [🔗](class_codehighlighter.md)

- |void| **set_member_keyword_colors**(value\: [Dictionary](class_dictionary.md))
- [Dictionary](class_dictionary.md) **get_member_keyword_colors**()

Sets the member keyword colors. All existing member keyword will be removed. The [Dictionary](class_dictionary.md) key is the member keyword. The value is the member keyword color.

----

[Color](class_color.md) **member_variable_color** = `Color(0, 0, 0, 1)` [🔗](class_codehighlighter.md)

- |void| **set_member_variable_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_member_variable_color**()

Sets color for member variables. A member variable is non-keyword, non-function string proceeded with a '.'.

----

[Color](class_color.md) **number_color** = `Color(0, 0, 0, 1)` [🔗](class_codehighlighter.md)

- |void| **set_number_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_number_color**()

Sets the color for numbers.

----

[Color](class_color.md) **symbol_color** = `Color(0, 0, 0, 1)` [🔗](class_codehighlighter.md)

- |void| **set_symbol_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_symbol_color**()

Sets the color for symbols.

----

## Method Descriptions

|void| **add_color_region**(start_key\: [String](class_string.md), end_key\: [String](class_string.md), color\: [Color](class_color.md), line_only\: [bool](class_bool.md) = false) [🔗](class_codehighlighter.md)

Adds a color region (such as for comments or strings) from `start_key` to `end_key`. Both keys should be symbols, and `start_key` must not be shared with other delimiters.

If `line_only` is `true` or `end_key` is an empty [String](class_string.md), the region does not carry over to the next line.

----

|void| **add_keyword_color**(keyword\: [String](class_string.md), color\: [Color](class_color.md)) [🔗](class_codehighlighter.md)

Sets the color for a keyword.

The keyword cannot contain any symbols except '_'.

----

|void| **add_member_keyword_color**(member_keyword\: [String](class_string.md), color\: [Color](class_color.md)) [🔗](class_codehighlighter.md)

Sets the color for a member keyword.

The member keyword cannot contain any symbols except '_'.

It will not be highlighted if preceded by a '.'.

----

|void| **clear_color_regions**() [🔗](class_codehighlighter.md)

Removes all color regions.

----

|void| **clear_keyword_colors**() [🔗](class_codehighlighter.md)

Removes all keywords.

----

|void| **clear_member_keyword_colors**() [🔗](class_codehighlighter.md)

Removes all member keywords.

----

[Color](class_color.md) **get_keyword_color**(keyword\: [String](class_string.md)) |const| [🔗](class_codehighlighter.md)

Returns the color for a keyword.

----

[Color](class_color.md) **get_member_keyword_color**(member_keyword\: [String](class_string.md)) |const| [🔗](class_codehighlighter.md)

Returns the color for a member keyword.

----

[bool](class_bool.md) **has_color_region**(start_key\: [String](class_string.md)) |const| [🔗](class_codehighlighter.md)

Returns `true` if the start key exists, else `false`.

----

[bool](class_bool.md) **has_keyword_color**(keyword\: [String](class_string.md)) |const| [🔗](class_codehighlighter.md)

Returns `true` if the keyword exists, else `false`.

----

[bool](class_bool.md) **has_member_keyword_color**(member_keyword\: [String](class_string.md)) |const| [🔗](class_codehighlighter.md)

Returns `true` if the member keyword exists, else `false`.

----

|void| **remove_color_region**(start_key\: [String](class_string.md)) [🔗](class_codehighlighter.md)

Removes the color region that uses that start key.

----

|void| **remove_keyword_color**(keyword\: [String](class_string.md)) [🔗](class_codehighlighter.md)

Removes the keyword.

----

|void| **remove_member_keyword_color**(member_keyword\: [String](class_string.md)) [🔗](class_codehighlighter.md)

Removes the member keyword.
