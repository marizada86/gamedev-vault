---
title: "PackedStringArray"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedstringarray.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedstringarray.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedstringarray.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc949b7ae7d84b1682e022432e359a697d94f100c5455bff14cc1b51b847aecb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedStringArray

A packed array of [String](class_string.md)s.

## Description

An array specifically designed to hold [String](class_string.md)s. Packs data tightly, so it saves memory for large array sizes.

If you want to join the strings in the array, use [String.join()](class_string.md).

```
var string_array = PackedStringArray(["hello", "world"])
var string = " ".join(string_array)
print(string) # "hello world"
```

**Differences between packed arrays, typed arrays, and untyped arrays:** Packed arrays are generally faster to iterate on and modify compared to a typed array of the same type (e.g. **PackedStringArray** versus `Array[String]`). Also, packed arrays consume less memory. As a downside, packed arrays are less flexible as they don't offer as many convenience methods such as [Array.map()](class_array.md). Typed arrays are in turn faster to iterate on and modify than untyped arrays.

**Note:** Packed arrays are always passed by reference. To get a copy of an array that can be modified independently of the original array, use [duplicate()](class_packedstringarray.md). This is *not* the case for built-in properties and methods. In these cases the returned packed array is a copy, and changing it will *not* affect the original value. To update a built-in property of this type, modify the returned array and then assign it to the property again.

**Note:** In a boolean context, a packed array will evaluate to `false` if it's empty. Otherwise, a packed array will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [Operating System Testing Demo](https://store.godotengine.org/asset/godot-foundation/operating-system-testing-demo/)

## Constructors

| [PackedStringArray](class_packedstringarray.md) | [PackedStringArray](class_packedstringarray.md)() |
| --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [PackedStringArray](class_packedstringarray.md)(from\: [PackedStringArray](class_packedstringarray.md)) |
| [PackedStringArray](class_packedstringarray.md) | [PackedStringArray](class_packedstringarray.md)(from\: [Array](class_array.md)) |

## Methods

| [bool](class_bool.md) | [append](class_packedstringarray.md)(value\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [append_array](class_packedstringarray.md)(array\: [PackedStringArray](class_packedstringarray.md)) |
| [int](class_int.md) | [bsearch](class_packedstringarray.md)(value\: [String](class_string.md), before\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [clear](class_packedstringarray.md)() |
| [int](class_int.md) | [count](class_packedstringarray.md)(value\: [String](class_string.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [duplicate](class_packedstringarray.md)() \|const\| |
| [bool](class_bool.md) | [erase](class_packedstringarray.md)(value\: [String](class_string.md)) |
| \|void\| | [fill](class_packedstringarray.md)(value\: [String](class_string.md)) |
| [int](class_int.md) | [find](class_packedstringarray.md)(value\: [String](class_string.md), from\: [int](class_int.md) = 0) \|const\| |
| [String](class_string.md) | [get](class_packedstringarray.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has](class_packedstringarray.md)(value\: [String](class_string.md)) \|const\| |
| [int](class_int.md) | [insert](class_packedstringarray.md)(at_index\: [int](class_int.md), value\: [String](class_string.md)) |
| [bool](class_bool.md) | [is_empty](class_packedstringarray.md)() \|const\| |
| [bool](class_bool.md) | [push_back](class_packedstringarray.md)(value\: [String](class_string.md)) |
| \|void\| | [remove_at](class_packedstringarray.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [resize](class_packedstringarray.md)(new_size\: [int](class_int.md)) |
| \|void\| | [reverse](class_packedstringarray.md)() |
| [int](class_int.md) | [rfind](class_packedstringarray.md)(value\: [String](class_string.md), from\: [int](class_int.md) = -1) \|const\| |
| \|void\| | [set](class_packedstringarray.md)(index\: [int](class_int.md), value\: [String](class_string.md)) |
| [int](class_int.md) | [size](class_packedstringarray.md)() \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [slice](class_packedstringarray.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |
| \|void\| | [sort](class_packedstringarray.md)() |
| [PackedByteArray](class_packedbytearray.md) | [to_byte_array](class_packedstringarray.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_packedstringarray.md)(right\: [PackedStringArray](class_packedstringarray.md)) |
| --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [operator +](class_packedstringarray.md)(right\: [PackedStringArray](class_packedstringarray.md)) |
| [bool](class_bool.md) | [operator ==](class_packedstringarray.md)(right\: [PackedStringArray](class_packedstringarray.md)) |
| [String](class_string.md) | [operator []](class_packedstringarray.md)(index\: [int](class_int.md)) |

----

## Constructor Descriptions

[PackedStringArray](class_packedstringarray.md) **PackedStringArray**() [🔗](class_packedstringarray.md)

Constructs an empty **PackedStringArray**.

----

[PackedStringArray](class_packedstringarray.md) **PackedStringArray**(from\: [PackedStringArray](class_packedstringarray.md))

Constructs a **PackedStringArray** as a copy of the given **PackedStringArray**.

----

[PackedStringArray](class_packedstringarray.md) **PackedStringArray**(from\: [Array](class_array.md))

Constructs a new **PackedStringArray**. Optionally, you can pass in a generic [Array](class_array.md) that will be converted.

----

## Method Descriptions

[bool](class_bool.md) **append**(value\: [String](class_string.md)) [🔗](class_packedstringarray.md)

Appends an element at the end of the array (alias of [push_back()](class_packedstringarray.md)).

----

|void| **append_array**(array\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_packedstringarray.md)

Appends a **PackedStringArray** at the end of this array.

----

[int](class_int.md) **bsearch**(value\: [String](class_string.md), before\: [bool](class_bool.md) = true) |const| [🔗](class_packedstringarray.md)

Finds the index of an existing value (or the insertion index that maintains sorting order, if the value is not yet present in the array) using binary search. Optionally, a `before` specifier can be passed. If `false`, the returned index comes after all existing entries of the value in the array.

**Note:** Calling [bsearch()](class_packedstringarray.md) on an unsorted array results in unexpected behavior.

----

|void| **clear**() [🔗](class_packedstringarray.md)

Clears the array. This is equivalent to using [resize()](class_packedstringarray.md) with a size of `0`.

----

[int](class_int.md) **count**(value\: [String](class_string.md)) |const| [🔗](class_packedstringarray.md)

Returns the number of times an element is in the array.

----

[PackedStringArray](class_packedstringarray.md) **duplicate**() |const| [🔗](class_packedstringarray.md)

Creates a copy of the array, and returns it.

----

[bool](class_bool.md) **erase**(value\: [String](class_string.md)) [🔗](class_packedstringarray.md)

Removes the first occurrence of a value from the array and returns `true`. If the value does not exist in the array, nothing happens and `false` is returned. To remove an element by index, use [remove_at()](class_packedstringarray.md) instead.

----

|void| **fill**(value\: [String](class_string.md)) [🔗](class_packedstringarray.md)

Assigns the given value to all elements in the array. This can typically be used together with [resize()](class_packedstringarray.md) to create an array with a given size and initialized elements.

----

[int](class_int.md) **find**(value\: [String](class_string.md), from\: [int](class_int.md) = 0) |const| [🔗](class_packedstringarray.md)

Searches the array for a value and returns its index or `-1` if not found. Optionally, the initial search index can be passed.

----

[String](class_string.md) **get**(index\: [int](class_int.md)) |const| [🔗](class_packedstringarray.md)

Returns the [String](class_string.md) at the given `index` in the array. If `index` is out-of-bounds or negative, this method fails and returns an empty string.

This method is similar (but not identical) to the `[]` operator. Most notably, when this method fails, it doesn't pause project execution if run from the editor.

----

[bool](class_bool.md) **has**(value\: [String](class_string.md)) |const| [🔗](class_packedstringarray.md)

Returns `true` if the array contains `value`.

----

[int](class_int.md) **insert**(at_index\: [int](class_int.md), value\: [String](class_string.md)) [🔗](class_packedstringarray.md)

Inserts a new element at a given position in the array. The position must be valid, or at the end of the array (`idx == size()`).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_packedstringarray.md)

Returns `true` if the array is empty.

----

[bool](class_bool.md) **push_back**(value\: [String](class_string.md)) [🔗](class_packedstringarray.md)

Appends a string element at end of the array.

----

|void| **remove_at**(index\: [int](class_int.md)) [🔗](class_packedstringarray.md)

Removes an element from the array by index. If `index` is out-of-bounds or negative, this method fails.

----

[int](class_int.md) **resize**(new_size\: [int](class_int.md)) [🔗](class_packedstringarray.md)

Sets the size of the array. If the array is grown, reserves elements at the end of the array. If the array is shrunk, truncates the array to the new size. Calling [resize()](class_packedstringarray.md) once and assigning the new values is faster than adding new elements one by one.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the following [Error](class_@globalscope.md) constants if this method fails: [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the size is negative, or [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md) if allocations fail. Use [size()](class_packedstringarray.md) to find the actual size of the array after resize.

----

|void| **reverse**() [🔗](class_packedstringarray.md)

Reverses the order of the elements in the array.

----

[int](class_int.md) **rfind**(value\: [String](class_string.md), from\: [int](class_int.md) = -1) |const| [🔗](class_packedstringarray.md)

Searches the array in reverse order. Optionally, a start search index can be passed. If negative, the start index is considered relative to the end of the array.

----

|void| **set**(index\: [int](class_int.md), value\: [String](class_string.md)) [🔗](class_packedstringarray.md)

Changes the [String](class_string.md) at the given index.

----

[int](class_int.md) **size**() |const| [🔗](class_packedstringarray.md)

Returns the number of elements in the array.

----

[PackedStringArray](class_packedstringarray.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_packedstringarray.md)

Returns the slice of the **PackedStringArray**, from `begin` (inclusive) to `end` (exclusive), as a new **PackedStringArray**.

The absolute value of `begin` and `end` will be clamped to the array size, so the default value for `end` makes it slice to the size of the array by default (i.e. `arr.slice(1)` is a shorthand for `arr.slice(1, arr.size())`).

If either `begin` or `end` are negative, they will be relative to the end of the array (i.e. `arr.slice(0, -2)` is a shorthand for `arr.slice(0, arr.size() - 2)`).

----

|void| **sort**() [🔗](class_packedstringarray.md)

Sorts the elements of the array in ascending order.

----

[PackedByteArray](class_packedbytearray.md) **to_byte_array**() |const| [🔗](class_packedstringarray.md)

Returns a [PackedByteArray](class_packedbytearray.md) with each string encoded as UTF-8. Strings are `null` terminated.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_packedstringarray.md)

Returns `true` if contents of the arrays differ.

----

[PackedStringArray](class_packedstringarray.md) **operator +**(right\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_packedstringarray.md)

Returns a new **PackedStringArray** with contents of `right` added at the end of this array. For better performance, consider using [append_array()](class_packedstringarray.md) instead.

----

[bool](class_bool.md) **operator ==**(right\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_packedstringarray.md)

Returns `true` if contents of both arrays are the same, i.e. they have all equal [String](class_string.md)s at the corresponding indices.

----

[String](class_string.md) **operator []**(index\: [int](class_int.md)) [🔗](class_packedstringarray.md)

Returns the [String](class_string.md) at index `index`. Negative indices can be used to access the elements starting from the end. Using index out of array's bounds will result in an error.
