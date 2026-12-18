---
title: "PackedInt32Array"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedint32array.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedint32array.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedint32array.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6bcaa613c379021a28ad03222440970be76b8c5e7e94a80be67dc82a811b7c10
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedInt32Array

A packed array of 32-bit integers.

## Description

An array specifically designed to hold 32-bit integer values. Packs data tightly, so it saves memory for large array sizes.

**Note:** This type stores signed 32-bit integers, which means it can take values in the interval `[-2^31, 2^31 - 1]`, i.e. `[-2147483648, 2147483647]`. Exceeding those bounds will wrap around. In comparison, [int](class_int.md) uses signed 64-bit integers which can hold much larger values. If you need to pack 64-bit integers tightly, see [PackedInt64Array](class_packedint64array.md).

**Note:** Packed arrays are always passed by reference. To get a copy of an array that can be modified independently of the original array, use [duplicate()](class_packedint32array.md). This is *not* the case for built-in properties and methods. In these cases the returned packed array is a copy, and changing it will *not* affect the original value. To update a built-in property of this type, modify the returned array and then assign it to the property again.

**Note:** In a boolean context, a packed array will evaluate to `false` if it's empty. Otherwise, a packed array will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [PackedInt32Array](class_packedint32array.md) | [PackedInt32Array](class_packedint32array.md)() |
| --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [PackedInt32Array](class_packedint32array.md)(from\: [PackedInt32Array](class_packedint32array.md)) |
| [PackedInt32Array](class_packedint32array.md) | [PackedInt32Array](class_packedint32array.md)(from\: [Array](class_array.md)) |

## Methods

| [bool](class_bool.md) | [append](class_packedint32array.md)(value\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [append_array](class_packedint32array.md)(array\: [PackedInt32Array](class_packedint32array.md)) |
| [int](class_int.md) | [bsearch](class_packedint32array.md)(value\: [int](class_int.md), before\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [clear](class_packedint32array.md)() |
| [int](class_int.md) | [count](class_packedint32array.md)(value\: [int](class_int.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [duplicate](class_packedint32array.md)() \|const\| |
| [bool](class_bool.md) | [erase](class_packedint32array.md)(value\: [int](class_int.md)) |
| \|void\| | [fill](class_packedint32array.md)(value\: [int](class_int.md)) |
| [int](class_int.md) | [find](class_packedint32array.md)(value\: [int](class_int.md), from\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get](class_packedint32array.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has](class_packedint32array.md)(value\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [insert](class_packedint32array.md)(at_index\: [int](class_int.md), value\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_empty](class_packedint32array.md)() \|const\| |
| [bool](class_bool.md) | [push_back](class_packedint32array.md)(value\: [int](class_int.md)) |
| \|void\| | [remove_at](class_packedint32array.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [resize](class_packedint32array.md)(new_size\: [int](class_int.md)) |
| \|void\| | [reverse](class_packedint32array.md)() |
| [int](class_int.md) | [rfind](class_packedint32array.md)(value\: [int](class_int.md), from\: [int](class_int.md) = -1) \|const\| |
| \|void\| | [set](class_packedint32array.md)(index\: [int](class_int.md), value\: [int](class_int.md)) |
| [int](class_int.md) | [size](class_packedint32array.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [slice](class_packedint32array.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |
| \|void\| | [sort](class_packedint32array.md)() |
| [PackedByteArray](class_packedbytearray.md) | [to_byte_array](class_packedint32array.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_packedint32array.md)(right\: [PackedInt32Array](class_packedint32array.md)) |
| --- | --- |
| [PackedInt32Array](class_packedint32array.md) | [operator +](class_packedint32array.md)(right\: [PackedInt32Array](class_packedint32array.md)) |
| [bool](class_bool.md) | [operator ==](class_packedint32array.md)(right\: [PackedInt32Array](class_packedint32array.md)) |
| [int](class_int.md) | [operator []](class_packedint32array.md)(index\: [int](class_int.md)) |

----

## Constructor Descriptions

[PackedInt32Array](class_packedint32array.md) **PackedInt32Array**() [🔗](class_packedint32array.md)

Constructs an empty **PackedInt32Array**.

----

[PackedInt32Array](class_packedint32array.md) **PackedInt32Array**(from\: [PackedInt32Array](class_packedint32array.md))

Constructs a **PackedInt32Array** as a copy of the given **PackedInt32Array**.

----

[PackedInt32Array](class_packedint32array.md) **PackedInt32Array**(from\: [Array](class_array.md))

Constructs a new **PackedInt32Array**. Optionally, you can pass in a generic [Array](class_array.md) that will be converted.

----

## Method Descriptions

[bool](class_bool.md) **append**(value\: [int](class_int.md)) [🔗](class_packedint32array.md)

Appends an element at the end of the array (alias of [push_back()](class_packedint32array.md)).

----

|void| **append_array**(array\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_packedint32array.md)

Appends a **PackedInt32Array** at the end of this array.

----

[int](class_int.md) **bsearch**(value\: [int](class_int.md), before\: [bool](class_bool.md) = true) |const| [🔗](class_packedint32array.md)

Finds the index of an existing value (or the insertion index that maintains sorting order, if the value is not yet present in the array) using binary search. Optionally, a `before` specifier can be passed. If `false`, the returned index comes after all existing entries of the value in the array.

**Note:** Calling [bsearch()](class_packedint32array.md) on an unsorted array results in unexpected behavior.

----

|void| **clear**() [🔗](class_packedint32array.md)

Clears the array. This is equivalent to using [resize()](class_packedint32array.md) with a size of `0`.

----

[int](class_int.md) **count**(value\: [int](class_int.md)) |const| [🔗](class_packedint32array.md)

Returns the number of times an element is in the array.

----

[PackedInt32Array](class_packedint32array.md) **duplicate**() |const| [🔗](class_packedint32array.md)

Creates a copy of the array, and returns it.

----

[bool](class_bool.md) **erase**(value\: [int](class_int.md)) [🔗](class_packedint32array.md)

Removes the first occurrence of a value from the array and returns `true`. If the value does not exist in the array, nothing happens and `false` is returned. To remove an element by index, use [remove_at()](class_packedint32array.md) instead.

----

|void| **fill**(value\: [int](class_int.md)) [🔗](class_packedint32array.md)

Assigns the given value to all elements in the array. This can typically be used together with [resize()](class_packedint32array.md) to create an array with a given size and initialized elements.

----

[int](class_int.md) **find**(value\: [int](class_int.md), from\: [int](class_int.md) = 0) |const| [🔗](class_packedint32array.md)

Searches the array for a value and returns its index or `-1` if not found. Optionally, the initial search index can be passed.

----

[int](class_int.md) **get**(index\: [int](class_int.md)) |const| [🔗](class_packedint32array.md)

Returns the 32-bit integer at the given `index` in the array. If `index` is out-of-bounds or negative, this method fails and returns `0`.

This method is similar (but not identical) to the `[]` operator. Most notably, when this method fails, it doesn't pause project execution if run from the editor.

----

[bool](class_bool.md) **has**(value\: [int](class_int.md)) |const| [🔗](class_packedint32array.md)

Returns `true` if the array contains `value`.

----

[int](class_int.md) **insert**(at_index\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedint32array.md)

Inserts a new integer at a given position in the array. The position must be valid, or at the end of the array (`idx == size()`).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_packedint32array.md)

Returns `true` if the array is empty.

----

[bool](class_bool.md) **push_back**(value\: [int](class_int.md)) [🔗](class_packedint32array.md)

Appends a value to the array.

----

|void| **remove_at**(index\: [int](class_int.md)) [🔗](class_packedint32array.md)

Removes an element from the array by index. If `index` is out-of-bounds or negative, this method fails.

----

[int](class_int.md) **resize**(new_size\: [int](class_int.md)) [🔗](class_packedint32array.md)

Sets the size of the array. If the array is grown, reserves elements at the end of the array. If the array is shrunk, truncates the array to the new size. Calling [resize()](class_packedint32array.md) once and assigning the new values is faster than adding new elements one by one.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the following [Error](class_@globalscope.md) constants if this method fails: [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the size is negative, or [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md) if allocations fail. Use [size()](class_packedint32array.md) to find the actual size of the array after resize.

----

|void| **reverse**() [🔗](class_packedint32array.md)

Reverses the order of the elements in the array.

----

[int](class_int.md) **rfind**(value\: [int](class_int.md), from\: [int](class_int.md) = -1) |const| [🔗](class_packedint32array.md)

Searches the array in reverse order. Optionally, a start search index can be passed. If negative, the start index is considered relative to the end of the array.

----

|void| **set**(index\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedint32array.md)

Changes the integer at the given index.

----

[int](class_int.md) **size**() |const| [🔗](class_packedint32array.md)

Returns the number of elements in the array.

----

[PackedInt32Array](class_packedint32array.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_packedint32array.md)

Returns the slice of the **PackedInt32Array**, from `begin` (inclusive) to `end` (exclusive), as a new **PackedInt32Array**.

The absolute value of `begin` and `end` will be clamped to the array size, so the default value for `end` makes it slice to the size of the array by default (i.e. `arr.slice(1)` is a shorthand for `arr.slice(1, arr.size())`).

If either `begin` or `end` are negative, they will be relative to the end of the array (i.e. `arr.slice(0, -2)` is a shorthand for `arr.slice(0, arr.size() - 2)`).

----

|void| **sort**() [🔗](class_packedint32array.md)

Sorts the elements of the array in ascending order.

----

[PackedByteArray](class_packedbytearray.md) **to_byte_array**() |const| [🔗](class_packedint32array.md)

Returns a copy of the data converted to a [PackedByteArray](class_packedbytearray.md), where each element has been encoded as 4 bytes.

The size of the new array will be `int32_array.size() * 4`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_packedint32array.md)

Returns `true` if contents of the arrays differ.

----

[PackedInt32Array](class_packedint32array.md) **operator +**(right\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_packedint32array.md)

Returns a new **PackedInt32Array** with contents of `right` added at the end of this array. For better performance, consider using [append_array()](class_packedint32array.md) instead.

----

[bool](class_bool.md) **operator ==**(right\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_packedint32array.md)

Returns `true` if contents of both arrays are the same, i.e. they have all equal ints at the corresponding indices.

----

[int](class_int.md) **operator []**(index\: [int](class_int.md)) [🔗](class_packedint32array.md)

Returns the [int](class_int.md) at index `index`. Negative indices can be used to access the elements starting from the end. Using index out of array's bounds will result in an error.

Note that [int](class_int.md) type is 64-bit, unlike the values stored in the array.
