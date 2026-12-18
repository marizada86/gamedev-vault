---
title: "RegExMatch"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_regexmatch.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_regexmatch.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_regexmatch.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cb9f9219264c05f8c6e849508c869f9c838405bd475ea0733c6b9e54bd5f2d0d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RegExMatch

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Contains the results of a [RegEx](class_regex.md) search.

## Description

Contains the results of a single [RegEx](class_regex.md) match returned by [RegEx.search()](class_regex.md) and [RegEx.search_all()](class_regex.md). It can be used to find the position and range of the match and its capturing groups, and it can extract its substring for you.

## Properties

| [Dictionary](class_dictionary.md) | [names](class_regexmatch.md) | `{}` |
| --- | --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [strings](class_regexmatch.md) | `PackedStringArray()` |
| [String](class_string.md) | [subject](class_regexmatch.md) | `""` |

## Methods

| [int](class_int.md) | [get_end](class_regexmatch.md)(name\: [Variant](class_variant.md) = 0) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_group_count](class_regexmatch.md)() \|const\| |
| [int](class_int.md) | [get_start](class_regexmatch.md)(name\: [Variant](class_variant.md) = 0) \|const\| |
| [String](class_string.md) | [get_string](class_regexmatch.md)(name\: [Variant](class_variant.md) = 0) \|const\| |

----

## Property Descriptions

[Dictionary](class_dictionary.md) **names** = `{}` [🔗](class_regexmatch.md)

- [Dictionary](class_dictionary.md) **get_names**()

A dictionary of named groups and its corresponding group number. Only groups that were matched are included. If multiple groups have the same name, that name would refer to the first matching one.

----

[PackedStringArray](class_packedstringarray.md) **strings** = `PackedStringArray()` [🔗](class_regexmatch.md)

- [PackedStringArray](class_packedstringarray.md) **get_strings**()

An [Array](class_array.md) of the match and its capturing groups.

----

[String](class_string.md) **subject** = `""` [🔗](class_regexmatch.md)

- [String](class_string.md) **get_subject**()

The source string used with the search pattern to find this matching result.

----

## Method Descriptions

[int](class_int.md) **get_end**(name\: [Variant](class_variant.md) = 0) |const| [🔗](class_regexmatch.md)

Returns the end position of the match within the source string. The end position of capturing groups can be retrieved by providing its group number as an integer or its string name (if it's a named group). The default value of 0 refers to the whole pattern.

Returns -1 if the group did not match or doesn't exist.

----

[int](class_int.md) **get_group_count**() |const| [🔗](class_regexmatch.md)

Returns the number of capturing groups.

----

[int](class_int.md) **get_start**(name\: [Variant](class_variant.md) = 0) |const| [🔗](class_regexmatch.md)

Returns the starting position of the match within the source string. The starting position of capturing groups can be retrieved by providing its group number as an integer or its string name (if it's a named group). The default value of 0 refers to the whole pattern.

Returns -1 if the group did not match or doesn't exist.

----

[String](class_string.md) **get_string**(name\: [Variant](class_variant.md) = 0) |const| [🔗](class_regexmatch.md)

Returns the substring of the match from the source string. Capturing groups can be retrieved by providing its group number as an integer or its string name (if it's a named group). The default value of 0 refers to the whole pattern.

Returns an empty string if the group did not match or doesn't exist.
