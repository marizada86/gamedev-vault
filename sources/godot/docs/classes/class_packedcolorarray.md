---
title: "PackedColorArray"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedcolorarray.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedcolorarray.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedcolorarray.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 32ca7d0288bc60c7ee6afb79254144212ffec4d6959d3acd717bcfe26786cd28
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedColorArray

A packed array of [Color](class_color.md)s.

## Description

An array specifically designed to hold [Color](class_color.md). Packs data tightly, so it saves memory for large array sizes.

**Differences between packed arrays, typed arrays, and untyped arrays:** Packed arrays are generally faster to iterate on and modify compared to a typed array of the same type (e.g. **PackedColorArray** versus `Array[Color]`). Also, packed arrays consume less memory. As a downside, packed arrays are less flexible as they don't offer as many convenience methods such as [Array.map()](class_array.md). Typed arrays are in turn faster to iterate on and modify than untyped arrays.

**Note:** Packed arrays are always passed by reference. To get a copy of an array that can be modified independently of the original array, use [duplicate()](class_packedcolorarray.md). This is *not* the case for built-in properties and methods. In these cases the returned packed array is a copy, and changing it will *not* affect the original value. To update a built-in property of this type, modify the returned array and then assign it to the property again.

**Note:** In a boolean context, a packed array will evaluate to `false` if it's empty. Otherwise, a packed array will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [PackedColorArray](class_packedcolorarray.md) | [PackedColorArray](class_packedcolorarray.md)() |
| --- | --- |
| [PackedColorArray](class_packedcolorarray.md) | [PackedColorArray](class_packedcolorarray.md)(from\: [PackedColorArray](class_packedcolorarray.md)) |
| [PackedColorArray](class_packedcolorarray.md) | [PackedColorArray](class_packedcolorarray.md)(from\: [Array](class_array.md)) |

## Methods

| [bool](class_bool.md) | [append](class_packedcolorarray.md)(value\: [Color](class_color.md)) |
| --- | --- |
| \|void\| | [append_array](class_packedcolorarray.md)(array\: [PackedColorArray](class_packedcolorarray.md)) |
| [int](class_int.md) | [bsearch](class_packedcolorarray.md)(value\: [Color](class_color.md), before\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [clear](class_packedcolorarray.md)() |
| [int](class_int.md) | [count](class_packedcolorarray.md)(value\: [Color](class_color.md)) \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [duplicate](class_packedcolorarray.md)() \|const\| |
| [bool](class_bool.md) | [erase](class_packedcolorarray.md)(value\: [Color](class_color.md)) |
| \|void\| | [fill](class_packedcolorarray.md)(value\: [Color](class_color.md)) |
| [int](class_int.md) | [find](class_packedcolorarray.md)(value\: [Color](class_color.md), from\: [int](class_int.md) = 0) \|const\| |
| [Color](class_color.md) | [get](class_packedcolorarray.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has](class_packedcolorarray.md)(value\: [Color](class_color.md)) \|const\| |
| [int](class_int.md) | [insert](class_packedcolorarray.md)(at_index\: [int](class_int.md), value\: [Color](class_color.md)) |
| [bool](class_bool.md) | [is_empty](class_packedcolorarray.md)() \|const\| |
| [bool](class_bool.md) | [push_back](class_packedcolorarray.md)(value\: [Color](class_color.md)) |
| \|void\| | [remove_at](class_packedcolorarray.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [resize](class_packedcolorarray.md)(new_size\: [int](class_int.md)) |
| \|void\| | [reverse](class_packedcolorarray.md)() |
| [int](class_int.md) | [rfind](class_packedcolorarray.md)(value\: [Color](class_color.md), from\: [int](class_int.md) = -1) \|const\| |
| \|void\| | [set](class_packedcolorarray.md)(index\: [int](class_int.md), value\: [Color](class_color.md)) |
| [int](class_int.md) | [size](class_packedcolorarray.md)() \|const\| |
| [PackedColorArray](class_packedcolorarray.md) | [slice](class_packedcolorarray.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |
| \|void\| | [sort](class_packedcolorarray.md)() |
| [PackedByteArray](class_packedbytearray.md) | [to_byte_array](class_packedcolorarray.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_packedcolorarray.md)(right\: [PackedColorArray](class_packedcolorarray.md)) |
| --- | --- |
| [PackedColorArray](class_packedcolorarray.md) | [operator +](class_packedcolorarray.md)(right\: [PackedColorArray](class_packedcolorarray.md)) |
| [bool](class_bool.md) | [operator ==](class_packedcolorarray.md)(right\: [PackedColorArray](class_packedcolorarray.md)) |
| [Color](class_color.md) | [operator []](class_packedcolorarray.md)(index\: [int](class_int.md)) |

----

## Constructor Descriptions

[PackedColorArray](class_packedcolorarray.md) **PackedColorArray**() [🔗](class_packedcolorarray.md)

Constructs an empty **PackedColorArray**.

----

[PackedColorArray](class_packedcolorarray.md) **PackedColorArray**(from\: [PackedColorArray](class_packedcolorarray.md))

Constructs a **PackedColorArray** as a copy of the given **PackedColorArray**.

----

[PackedColorArray](class_packedcolorarray.md) **PackedColorArray**(from\: [Array](class_array.md))

Constructs a new **PackedColorArray**. Optionally, you can pass in a generic [Array](class_array.md) that will be converted.

**Note:** When initializing a **PackedColorArray** with elements, it must be initialized with an [Array](class_array.md) of [Color](class_color.md) values:

```
var array = PackedColorArray([Color(0.1, 0.2, 0.3), Color(0.4, 0.5, 0.6)])
```

----

## Method Descriptions

[bool](class_bool.md) **append**(value\: [Color](class_color.md)) [🔗](class_packedcolorarray.md)

Appends an element at the end of the array (alias of [push_back()](class_packedcolorarray.md)).

----

|void| **append_array**(array\: [PackedColorArray](class_packedcolorarray.md)) [🔗](class_packedcolorarray.md)

Appends a **PackedColorArray** at the end of this array.

----

[int](class_int.md) **bsearch**(value\: [Color](class_color.md), before\: [bool](class_bool.md) = true) |const| [🔗](class_packedcolorarray.md)

Finds the index of an existing value (or the insertion index that maintains sorting order, if the value is not yet present in the array) using binary search. Optionally, a `before` specifier can be passed. If `false`, the returned index comes after all existing entries of the value in the array.

**Note:** Calling [bsearch()](class_packedcolorarray.md) on an unsorted array results in unexpected behavior.

----

|void| **clear**() [🔗](class_packedcolorarray.md)

Clears the array. This is equivalent to using [resize()](class_packedcolorarray.md) with a size of `0`.

----

[int](class_int.md) **count**(value\: [Color](class_color.md)) |const| [🔗](class_packedcolorarray.md)

Returns the number of times an element is in the array.

----

[PackedColorArray](class_packedcolorarray.md) **duplicate**() |const| [🔗](class_packedcolorarray.md)

Creates a copy of the array, and returns it.

----

[bool](class_bool.md) **erase**(value\: [Color](class_color.md)) [🔗](class_packedcolorarray.md)

Removes the first occurrence of a value from the array and returns `true`. If the value does not exist in the array, nothing happens and `false` is returned. To remove an element by index, use [remove_at()](class_packedcolorarray.md) instead.

----

|void| **fill**(value\: [Color](class_color.md)) [🔗](class_packedcolorarray.md)

Assigns the given value to all elements in the array. This can typically be used together with [resize()](class_packedcolorarray.md) to create an array with a given size and initialized elements.

----

[int](class_int.md) **find**(value\: [Color](class_color.md), from\: [int](class_int.md) = 0) |const| [🔗](class_packedcolorarray.md)

Searches the array for a value and returns its index or `-1` if not found. Optionally, the initial search index can be passed.

----

[Color](class_color.md) **get**(index\: [int](class_int.md)) |const| [🔗](class_packedcolorarray.md)

Returns the [Color](class_color.md) at the given `index` in the array. If `index` is out-of-bounds or negative, this method fails and returns `Color(0, 0, 0, 1)`.

This method is similar (but not identical) to the `[]` operator. Most notably, when this method fails, it doesn't pause project execution if run from the editor.

----

[bool](class_bool.md) **has**(value\: [Color](class_color.md)) |const| [🔗](class_packedcolorarray.md)

Returns `true` if the array contains `value`.

----

[int](class_int.md) **insert**(at_index\: [int](class_int.md), value\: [Color](class_color.md)) [🔗](class_packedcolorarray.md)

Inserts a new element at a given position in the array. The position must be valid, or at the end of the array (`idx == size()`).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_packedcolorarray.md)

Returns `true` if the array is empty.

----

[bool](class_bool.md) **push_back**(value\: [Color](class_color.md)) [🔗](class_packedcolorarray.md)

Appends a value to the array.

----

|void| **remove_at**(index\: [int](class_int.md)) [🔗](class_packedcolorarray.md)

Removes an element from the array by index. If `index` is out-of-bounds or negative, this method fails.

----

[int](class_int.md) **resize**(new_size\: [int](class_int.md)) [🔗](class_packedcolorarray.md)

Sets the size of the array. If the array is grown, reserves elements at the end of the array. If the array is shrunk, truncates the array to the new size. Calling [resize()](class_packedcolorarray.md) once and assigning the new values is faster than adding new elements one by one.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the following [Error](class_@globalscope.md) constants if this method fails: [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the size is negative, or [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md) if allocations fail. Use [size()](class_packedcolorarray.md) to find the actual size of the array after resize.

----

|void| **reverse**() [🔗](class_packedcolorarray.md)

Reverses the order of the elements in the array.

----

[int](class_int.md) **rfind**(value\: [Color](class_color.md), from\: [int](class_int.md) = -1) |const| [🔗](class_packedcolorarray.md)

Searches the array in reverse order. Optionally, a start search index can be passed. If negative, the start index is considered relative to the end of the array.

----

|void| **set**(index\: [int](class_int.md), value\: [Color](class_color.md)) [🔗](class_packedcolorarray.md)

Changes the [Color](class_color.md) at the given index.

----

[int](class_int.md) **size**() |const| [🔗](class_packedcolorarray.md)

Returns the number of elements in the array.

----

[PackedColorArray](class_packedcolorarray.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_packedcolorarray.md)

Returns the slice of the **PackedColorArray**, from `begin` (inclusive) to `end` (exclusive), as a new **PackedColorArray**.

The absolute value of `begin` and `end` will be clamped to the array size, so the default value for `end` makes it slice to the size of the array by default (i.e. `arr.slice(1)` is a shorthand for `arr.slice(1, arr.size())`).

If either `begin` or `end` are negative, they will be relative to the end of the array (i.e. `arr.slice(0, -2)` is a shorthand for `arr.slice(0, arr.size() - 2)`).

----

|void| **sort**() [🔗](class_packedcolorarray.md)

Sorts the elements of the array in ascending order.

----

[PackedByteArray](class_packedbytearray.md) **to_byte_array**() |const| [🔗](class_packedcolorarray.md)

Returns a [PackedByteArray](class_packedbytearray.md) with each color encoded as bytes.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [PackedColorArray](class_packedcolorarray.md)) [🔗](class_packedcolorarray.md)

Returns `true` if contents of the arrays differ.

----

[PackedColorArray](class_packedcolorarray.md) **operator +**(right\: [PackedColorArray](class_packedcolorarray.md)) [🔗](class_packedcolorarray.md)

Returns a new **PackedColorArray** with contents of `right` added at the end of this array. For better performance, consider using [append_array()](class_packedcolorarray.md) instead.

----

[bool](class_bool.md) **operator ==**(right\: [PackedColorArray](class_packedcolorarray.md)) [🔗](class_packedcolorarray.md)

Returns `true` if contents of both arrays are the same, i.e. they have all equal [Color](class_color.md)s at the corresponding indices.

----

[Color](class_color.md) **operator []**(index\: [int](class_int.md)) [🔗](class_packedcolorarray.md)

Returns the [Color](class_color.md) at index `index`. Negative indices can be used to access the elements starting from the end. Using index out of array's bounds will result in an error.
