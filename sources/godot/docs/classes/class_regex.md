---
title: "RegEx"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_regex.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_regex.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_regex.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8da8406901c53873cdd3bae1068d6ead0f2ac1f8a18158af7bc0f06915cd2538
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RegEx

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Class for searching text for patterns using regular expressions.

## Description

A regular expression (or regex) is a compact language that can be used to recognize strings that follow a specific pattern, such as URLs, email addresses, complete sentences, etc. For example, a regex of `ab[0-9]` would find any string that is `ab` followed by any number from `0` to `9`. For a more in-depth look, you can easily find various tutorials and detailed explanations on the Internet.

To begin, the RegEx object needs to be compiled with the search pattern using [compile()](class_regex.md) before it can be used. Alternatively, the static method [create_from_string()](class_regex.md) can be used to create and compile a RegEx object in a single method call.

```
var regex = RegEx.new()
regex.compile("\\w-(\\d+)")
# Shorthand to create and compile a regex (used in the examples below):
var regex2 = RegEx.create_from_string("\\w-(\\d+)")
```

The search pattern must be escaped first for GDScript before it is escaped for the expression. For example, `compile("\\d+")` would be read by RegEx as `\d+`. Similarly, `compile("\"(?:\\\\.|[^\"])*\"")` would be read as `"(?:\\.|[^"])*"`. In GDScript, you can also use raw string literals (r-strings). For example, `compile(r'"(?:\\.|[^"])*"')` would be read the same.

Using [search()](class_regex.md), you can find the pattern within the given text. If a pattern is found, [RegExMatch](class_regexmatch.md) is returned and you can retrieve details of the results using methods such as [RegExMatch.get_string()](class_regexmatch.md) and [RegExMatch.get_start()](class_regexmatch.md).

```
var regex = RegEx.create_from_string("\\w-(\\d+)")
var result = regex.search("abc n-0123")
if result:
    print(result.get_string()) # Prints "n-0123"
```

The results of capturing groups `()` can be retrieved by passing the group number to the various methods in [RegExMatch](class_regexmatch.md). Group 0 is the default and will always refer to the entire pattern. In the above example, calling `result.get_string(1)` would give you `0123`.

This version of RegEx also supports named capturing groups, and the names can be used to retrieve the results. If two or more groups have the same name, the name would only refer to the first one with a match.

```
var regex = RegEx.create_from_string("d(?<digit>[0-9]+)|x(?<digit>[0-9a-f]+)")
var result = regex.search("the number is x2f")
if result:
    print(result.get_string("digit")) # Prints "2f"
```

If you need to process multiple results, [search_all()](class_regex.md) generates a list of all non-overlapping results. This can be combined with a `for` loop for convenience.

```
# Prints "01 03 0 3f 42"
for result in regex.search_all("d01, d03, d0c, x3f and x42"):
    print(result.get_string("digit"))
```

**Example:** Split a string using a RegEx:

```
var regex = RegEx.create_from_string("\\S+") # Negated whitespace character class.
var results = []
for result in regex.search_all("One  Two \n\tThree"):
    results.push_back(result.get_string())
print(results) # Prints ["One", "Two", "Three"]
```

**Note:** Godot's regex implementation is based on the [PCRE2](https://pcre2project.github.io/pcre2/) library. You can view the full pattern reference [here](https://pcre2project.github.io/pcre2/doc/pcre2pattern/).

**Tip:** You can use [Regexr](https://regexr.com/) to test regular expressions online.

## Methods

| \|void\| | [clear](class_regex.md)() |
| --- | --- |
| [Error](class_@globalscope.md) | [compile](class_regex.md)(pattern\: [String](class_string.md), show_error\: [bool](class_bool.md) = true) |
| [RegEx](class_regex.md) | [create_from_string](class_regex.md)(pattern\: [String](class_string.md), show_error\: [bool](class_bool.md) = true) \|static\| |
| [int](class_int.md) | [get_group_count](class_regex.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [get_names](class_regex.md)() \|const\| |
| [String](class_string.md) | [get_pattern](class_regex.md)() \|const\| |
| [bool](class_bool.md) | [is_valid](class_regex.md)() \|const\| |
| [RegExMatch](class_regexmatch.md) | [search](class_regex.md)(subject\: [String](class_string.md), offset\: [int](class_int.md) = 0, end\: [int](class_int.md) = -1) \|const\| |
| [Array](class_array.md)\[[RegExMatch](class_regexmatch.md)\] | [search_all](class_regex.md)(subject\: [String](class_string.md), offset\: [int](class_int.md) = 0, end\: [int](class_int.md) = -1) \|const\| |
| [String](class_string.md) | [sub](class_regex.md)(subject\: [String](class_string.md), replacement\: [String](class_string.md), all\: [bool](class_bool.md) = false, offset\: [int](class_int.md) = 0, end\: [int](class_int.md) = -1) \|const\| |

----

## Method Descriptions

|void| **clear**() [🔗](class_regex.md)

This method resets the state of the object, as if it was freshly created. Namely, it unassigns the regular expression of this object.

----

[Error](class_@globalscope.md) **compile**(pattern\: [String](class_string.md), show_error\: [bool](class_bool.md) = true) [🔗](class_regex.md)

Compiles and assign the search pattern to use. Returns [@GlobalScope.OK](class_@globalscope.md) if the compilation is successful. If compilation fails, returns [@GlobalScope.FAILED](class_@globalscope.md) and when `show_error` is `true`, details are printed to standard output.

----

[RegEx](class_regex.md) **create_from_string**(pattern\: [String](class_string.md), show_error\: [bool](class_bool.md) = true) |static| [🔗](class_regex.md)

Creates and compiles a new **RegEx** object. See also [compile()](class_regex.md).

----

[int](class_int.md) **get_group_count**() |const| [🔗](class_regex.md)

Returns the number of capturing groups in compiled pattern.

----

[PackedStringArray](class_packedstringarray.md) **get_names**() |const| [🔗](class_regex.md)

Returns an array of names of named capturing groups in the compiled pattern. They are ordered by appearance.

----

[String](class_string.md) **get_pattern**() |const| [🔗](class_regex.md)

Returns the original search pattern that was compiled.

----

[bool](class_bool.md) **is_valid**() |const| [🔗](class_regex.md)

Returns whether this object has a valid search pattern assigned.

----

[RegExMatch](class_regexmatch.md) **search**(subject\: [String](class_string.md), offset\: [int](class_int.md) = 0, end\: [int](class_int.md) = -1) |const| [🔗](class_regex.md)

Searches the text for the compiled pattern. Returns a [RegExMatch](class_regexmatch.md) container of the first matching result if found, otherwise `null`.

The region to search within can be specified with `offset` and `end`. This is useful when searching for another match in the same `subject` by calling this method again after a previous success. Note that setting these parameters differs from passing over a shortened string. For example, the start anchor `^` is not affected by `offset`, and the character before `offset` will be checked for the word boundary `\b`.

----

[Array](class_array.md)\[[RegExMatch](class_regexmatch.md)\] **search_all**(subject\: [String](class_string.md), offset\: [int](class_int.md) = 0, end\: [int](class_int.md) = -1) |const| [🔗](class_regex.md)

Searches the text for the compiled pattern. Returns an array of [RegExMatch](class_regexmatch.md) containers for each non-overlapping result. If no results were found, an empty array is returned instead.

The region to search within can be specified with `offset` and `end`. This is useful when searching for another match in the same `subject` by calling this method again after a previous success. Note that setting these parameters differs from passing over a shortened string. For example, the start anchor `^` is not affected by `offset`, and the character before `offset` will be checked for the word boundary `\b`.

----

[String](class_string.md) **sub**(subject\: [String](class_string.md), replacement\: [String](class_string.md), all\: [bool](class_bool.md) = false, offset\: [int](class_int.md) = 0, end\: [int](class_int.md) = -1) |const| [🔗](class_regex.md)

Searches the text for the compiled pattern and replaces it with the specified string. Escapes and backreferences such as `$1` and `$name` are expanded and resolved. By default, only the first instance is replaced, but it can be changed for all instances (global replacement).

The region to search within can be specified with `offset` and `end`. This is useful when searching for another match in the same `subject` by calling this method again after a previous success. Note that setting these parameters differs from passing over a shortened string. For example, the start anchor `^` is not affected by `offset`, and the character before `offset` will be checked for the word boundary `\b`.
