---
title: "FuzzySearchMatch"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fuzzysearchmatch.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fuzzysearchmatch.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fuzzysearchmatch.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0825ad343e495aaea807c5b869b3f304a6cf274dcd05e0ce2066cb0b6342563d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FuzzySearchMatch

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Result returned by [FuzzySearch](class_fuzzysearch.md) containing match information.

## Properties

| [int](class_int.md) | [original_index](class_fuzzysearchmatch.md) | `-1` |
| --- | --- | --- |
| [int](class_int.md) | [score](class_fuzzysearchmatch.md) | `0` |
| [String](class_string.md) | [target](class_fuzzysearchmatch.md) | `""` |

## Methods

| [Array](class_array.md)\[[Vector2i](class_vector2i.md)\] | [get_matched_substrings](class_fuzzysearchmatch.md)() \|const\| |
| --- | --- |

----

## Property Descriptions

[int](class_int.md) **original_index** = `-1` [🔗](class_fuzzysearchmatch.md)

- |void| **set_original_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_original_index**()

The original index of [target](class_fuzzysearchmatch.md) in the provided array of targets when using [FuzzySearch.search_all()](class_fuzzysearch.md) otherwise `-1`.

----

[int](class_int.md) **score** = `0` [🔗](class_fuzzysearchmatch.md)

- |void| **set_score**(value\: [int](class_int.md))
- [int](class_int.md) **get_score**()

Match score determined by [FuzzySearch](class_fuzzysearch.md). Scores are not normalized and generally should not be directly compared between different queries.

----

[String](class_string.md) **target** = `""` [🔗](class_fuzzysearchmatch.md)

- |void| **set_target**(value\: [String](class_string.md))
- [String](class_string.md) **get_target**()

Target string which was matched against.

----

## Method Descriptions

[Array](class_array.md)\[[Vector2i](class_vector2i.md)\] **get_matched_substrings**() |const| [🔗](class_fuzzysearchmatch.md)

Returns each matched substring interval of [target](class_fuzzysearchmatch.md). The [Vector2i.x](class_vector2i.md) component is the start of the interval and the [Vector2i.y](class_vector2i.md) component is the length, corresponding to the arguments for [String.substr()](class_string.md).
