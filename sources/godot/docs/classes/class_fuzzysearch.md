---
title: "FuzzySearch"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_fuzzysearch.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_fuzzysearch.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_fuzzysearch.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3f1d4c61b2523e4cda50b57c31dfad677048d9e7ef8c8faf4252166136de20a1
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# FuzzySearch

**Experimental:** The available options and handling of results may change in the future.

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides fuzzy string searching and matching capabilities.

## Description

The fuzzy search algorithm is designed to find target strings which mostly match a query string while allowing for breaks, typos, and out of order matches.

```gdscript
var items := ["Potion of Healing", "Greater Health Potion", "Poison Vial"]
var fuzzy := FuzzySearch.new()

for result in fuzzy.search_all("health potion", items):
    # Prints "Greater Health Potion", "Potion of Healing"
    print(result.target)
```

```csharp
string[] items = ["Potion of Healing", "Greater Health Potion", "Poison Vial"];
FuzzySearch fuzzy = new();

foreach (var result in fuzzy.SearchAll("health potion", items))
{
    // Prints "Greater Health Potion", "Potion of Healing"
    GD.Print(result.Target);
}
```

## Properties

| [bool](class_bool.md) | [case_sensitive](class_fuzzysearch.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [filter_cutoff](class_fuzzysearch.md) | `30.0` |
| [float](class_float.md) | [filter_factor](class_fuzzysearch.md) | `0.1` |
| [bool](class_bool.md) | [filter_low_scores](class_fuzzysearch.md) | `true` |
| [int](class_int.md) | [max_misses](class_fuzzysearch.md) | `2` |
| [int](class_int.md) | [max_results](class_fuzzysearch.md) | `100` |
| [int](class_int.md) | [start_offset](class_fuzzysearch.md) | `0` |
| [bool](class_bool.md) | [use_exact_tokens](class_fuzzysearch.md) | `false` |

## Methods

| [FuzzySearchMatch](class_fuzzysearchmatch.md) | [search](class_fuzzysearch.md)(query\: [String](class_string.md), target\: [String](class_string.md)) \|const\| |
| --- | --- |
| [Array](class_array.md)\[[FuzzySearchMatch](class_fuzzysearchmatch.md)\] | [search_all](class_fuzzysearch.md)(query\: [String](class_string.md), targets\: [PackedStringArray](class_packedstringarray.md)) \|const\| |

----

## Property Descriptions

[bool](class_bool.md) **case_sensitive** = `false` [🔗](class_fuzzysearch.md)

- |void| **set_case_sensitive**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_case_sensitive**()

Whether the query character casing should be matched exactly or not.

----

[float](class_float.md) **filter_cutoff** = `30.0` [🔗](class_fuzzysearch.md)

- |void| **set_filter_cutoff**(value\: [float](class_float.md))
- [float](class_float.md) **get_filter_cutoff**()

Minimum score for filtering results returned by [search_all()](class_fuzzysearch.md).

----

[float](class_float.md) **filter_factor** = `0.1` [🔗](class_fuzzysearch.md)

- |void| **set_filter_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_filter_factor**()

Biases the filtering cutoff score between the average score and max score. Value should be between `0` and `1`.

----

[bool](class_bool.md) **filter_low_scores** = `true` [🔗](class_fuzzysearch.md)

- |void| **set_filter_low_scores**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_filter_low_scores**()

If `true`, lower quality matches are not returned by [search_all()](class_fuzzysearch.md). The default filtering behavior is tuned to keep exact matches and reject significantly broken up matches. Setting this to `false` can potentially improve results when searching a small number of items.

----

[int](class_int.md) **max_misses** = `2` [🔗](class_fuzzysearch.md)

- |void| **set_max_misses**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_misses**()

Maximum number of non-matched characters in the query before skipping a target as non-matching. This option is ignored if [use_exact_tokens](class_fuzzysearch.md) is `true`.

----

[int](class_int.md) **max_results** = `100` [🔗](class_fuzzysearch.md)

- |void| **set_max_results**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_results**()

Maximum number of results which can be returned by [search_all()](class_fuzzysearch.md).

----

[int](class_int.md) **start_offset** = `0` [🔗](class_fuzzysearch.md)

- |void| **set_start_offset**(value\: [int](class_int.md))
- [int](class_int.md) **get_start_offset**()

Number of leading characters to omit from matching. For example, this can be used to skip a common prefix such as `res://`.

----

[bool](class_bool.md) **use_exact_tokens** = `false` [🔗](class_fuzzysearch.md)

- |void| **set_use_exact_tokens**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_exact_tokens**()

If `true`, only targets which contain each token as a non-overlapping substring are returned. Gaps and missed characters are not considered valid matches, but [case_sensitive](class_fuzzysearch.md) is still used.

----

## Method Descriptions

[FuzzySearchMatch](class_fuzzysearchmatch.md) **search**(query\: [String](class_string.md), target\: [String](class_string.md)) |const| [🔗](class_fuzzysearch.md)

Searches the `target` for `query`, returning a [FuzzySearchMatch](class_fuzzysearchmatch.md) instance on success or `null` otherwise.

----

[Array](class_array.md)\[[FuzzySearchMatch](class_fuzzysearchmatch.md)\] **search_all**(query\: [String](class_string.md), targets\: [PackedStringArray](class_packedstringarray.md)) |const| [🔗](class_fuzzysearch.md)

Searches all of `targets` for `query` and returns up to the top [max_results](class_fuzzysearch.md) scoring values. The results are sorted by score in descending order. Low quality results are removed if [filter_low_scores](class_fuzzysearch.md) is `true`.
