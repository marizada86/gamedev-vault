---
title: "PackedFloat64Array"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedfloat64array.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedfloat64array.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedfloat64array.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b25d925d21d05c385e3d14135f03b37cdc17548f01c93449d1a8338c1aa17191
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedFloat64Array

A packed array of 64-bit floating-point values.

## Description

An array specifically designed to hold 64-bit floating-point values (double). Packs data tightly, so it saves memory for large array sizes.

If you only need to pack 32-bit floats tightly, see [PackedFloat32Array](class_packedfloat32array.md) for a more memory-friendly alternative.

**Differences between packed arrays, typed arrays, and untyped arrays:** Packed arrays are generally faster to iterate on and modify compared to a typed array of the same type (e.g. **PackedFloat64Array** versus `Array[float]`). Also, packed arrays consume less memory. As a downside, packed arrays are less flexible as they don't offer as many convenience methods such as [Array.map()](class_array.md). Typed arrays are in turn faster to iterate on and modify than untyped arrays.

**Note:** Packed arrays are always passed by reference. To get a copy of an array that can be modified independently of the original array, use [duplicate()](class_packedfloat64array.md). This is *not* the case for built-in properties and methods. In these cases the returned packed array is a copy, and changing it will *not* affect the original value. To update a built-in property of this type, modify the returned array and then assign it to the property again.

**Note:** In a boolean context, a packed array will evaluate to `false` if it's empty. Otherwise, a packed array will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [PackedFloat64Array](class_packedfloat64array.md) | [PackedFloat64Array](class_packedfloat64array.md)() |
| --- | --- |
| [PackedFloat64Array](class_packedfloat64array.md) | [PackedFloat64Array](class_packedfloat64array.md)(from\: [PackedFloat64Array](class_packedfloat64array.md)) |
| [PackedFloat64Array](class_packedfloat64array.md) | [PackedFloat64Array](class_packedfloat64array.md)(from\: [Array](class_array.md)) |

## Methods

| [bool](class_bool.md) | [append](class_packedfloat64array.md)(value\: [float](class_float.md)) |
| --- | --- |
| \|void\| | [append_array](class_packedfloat64array.md)(array\: [PackedFloat64Array](class_packedfloat64array.md)) |
| [int](class_int.md) | [bsearch](class_packedfloat64array.md)(value\: [float](class_float.md), before\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [clear](class_packedfloat64array.md)() |
| [int](class_int.md) | [count](class_packedfloat64array.md)(value\: [float](class_float.md)) \|const\| |
| [PackedFloat64Array](class_packedfloat64array.md) | [duplicate](class_packedfloat64array.md)() \|const\| |
| [bool](class_bool.md) | [erase](class_packedfloat64array.md)(value\: [float](class_float.md)) |
| \|void\| | [fill](class_packedfloat64array.md)(value\: [float](class_float.md)) |
| [int](class_int.md) | [find](class_packedfloat64array.md)(value\: [float](class_float.md), from\: [int](class_int.md) = 0) \|const\| |
| [float](class_float.md) | [get](class_packedfloat64array.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has](class_packedfloat64array.md)(value\: [float](class_float.md)) \|const\| |
| [int](class_int.md) | [insert](class_packedfloat64array.md)(at_index\: [int](class_int.md), value\: [float](class_float.md)) |
| [bool](class_bool.md) | [is_empty](class_packedfloat64array.md)() \|const\| |
| [bool](class_bool.md) | [push_back](class_packedfloat64array.md)(value\: [float](class_float.md)) |
| \|void\| | [remove_at](class_packedfloat64array.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [resize](class_packedfloat64array.md)(new_size\: [int](class_int.md)) |
| \|void\| | [reverse](class_packedfloat64array.md)() |
| [int](class_int.md) | [rfind](class_packedfloat64array.md)(value\: [float](class_float.md), from\: [int](class_int.md) = -1) \|const\| |
| \|void\| | [set](class_packedfloat64array.md)(index\: [int](class_int.md), value\: [float](class_float.md)) |
| [int](class_int.md) | [size](class_packedfloat64array.md)() \|const\| |
| [PackedFloat64Array](class_packedfloat64array.md) | [slice](class_packedfloat64array.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |
| \|void\| | [sort](class_packedfloat64array.md)() |
| [PackedByteArray](class_packedbytearray.md) | [to_byte_array](class_packedfloat64array.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_packedfloat64array.md)(right\: [PackedFloat64Array](class_packedfloat64array.md)) |
| --- | --- |
| [PackedFloat64Array](class_packedfloat64array.md) | [operator +](class_packedfloat64array.md)(right\: [PackedFloat64Array](class_packedfloat64array.md)) |
| [bool](class_bool.md) | [operator ==](class_packedfloat64array.md)(right\: [PackedFloat64Array](class_packedfloat64array.md)) |
| [float](class_float.md) | [operator []](class_packedfloat64array.md)(index\: [int](class_int.md)) |

----

## Constructor Descriptions

[PackedFloat64Array](class_packedfloat64array.md) **PackedFloat64Array**() [🔗](class_packedfloat64array.md)

Constructs an empty **PackedFloat64Array**.

----

[PackedFloat64Array](class_packedfloat64array.md) **PackedFloat64Array**(from\: [PackedFloat64Array](class_packedfloat64array.md))

Constructs a **PackedFloat64Array** as a copy of the given **PackedFloat64Array**.

----

[PackedFloat64Array](class_packedfloat64array.md) **PackedFloat64Array**(from\: [Array](class_array.md))

Constructs a new **PackedFloat64Array**. Optionally, you can pass in a generic [Array](class_array.md) that will be converted.

----

## Method Descriptions

[bool](class_bool.md) **append**(value\: [float](class_float.md)) [🔗](class_packedfloat64array.md)

Appends an element at the end of the array (alias of [push_back()](class_packedfloat64array.md)).

----

|void| **append_array**(array\: [PackedFloat64Array](class_packedfloat64array.md)) [🔗](class_packedfloat64array.md)

Appends a **PackedFloat64Array** at the end of this array.

----

[int](class_int.md) **bsearch**(value\: [float](class_float.md), before\: [bool](class_bool.md) = true) |const| [🔗](class_packedfloat64array.md)

Finds the index of an existing value (or the insertion index that maintains sorting order, if the value is not yet present in the array) using binary search. Optionally, a `before` specifier can be passed. If `false`, the returned index comes after all existing entries of the value in the array.

**Note:** Calling [bsearch()](class_packedfloat64array.md) on an unsorted array results in unexpected behavior.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

|void| **clear**() [🔗](class_packedfloat64array.md)

Clears the array. This is equivalent to using [resize()](class_packedfloat64array.md) with a size of `0`.

----

[int](class_int.md) **count**(value\: [float](class_float.md)) |const| [🔗](class_packedfloat64array.md)

Returns the number of times an element is in the array.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

[PackedFloat64Array](class_packedfloat64array.md) **duplicate**() |const| [🔗](class_packedfloat64array.md)

Creates a copy of the array, and returns it.

----

[bool](class_bool.md) **erase**(value\: [float](class_float.md)) [🔗](class_packedfloat64array.md)

Removes the first occurrence of a value from the array and returns `true`. If the value does not exist in the array, nothing happens and `false` is returned. To remove an element by index, use [remove_at()](class_packedfloat64array.md) instead.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

|void| **fill**(value\: [float](class_float.md)) [🔗](class_packedfloat64array.md)

Assigns the given value to all elements in the array. This can typically be used together with [resize()](class_packedfloat64array.md) to create an array with a given size and initialized elements.

----

[int](class_int.md) **find**(value\: [float](class_float.md), from\: [int](class_int.md) = 0) |const| [🔗](class_packedfloat64array.md)

Searches the array for a value and returns its index or `-1` if not found. Optionally, the initial search index can be passed.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

[float](class_float.md) **get**(index\: [int](class_int.md)) |const| [🔗](class_packedfloat64array.md)

Returns the 64-bit float at the given `index` in the array. If `index` is out-of-bounds or negative, this method fails and returns `0.0`.

This method is similar (but not identical) to the `[]` operator. Most notably, when this method fails, it doesn't pause project execution if run from the editor.

----

[bool](class_bool.md) **has**(value\: [float](class_float.md)) |const| [🔗](class_packedfloat64array.md)

Returns `true` if the array contains `value`.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

[int](class_int.md) **insert**(at_index\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_packedfloat64array.md)

Inserts a new element at a given position in the array. The position must be valid, or at the end of the array (`idx == size()`).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_packedfloat64array.md)

Returns `true` if the array is empty.

----

[bool](class_bool.md) **push_back**(value\: [float](class_float.md)) [🔗](class_packedfloat64array.md)

Appends an element at the end of the array.

----

|void| **remove_at**(index\: [int](class_int.md)) [🔗](class_packedfloat64array.md)

Removes an element from the array by index. If `index` is out-of-bounds or negative, this method fails.

----

[int](class_int.md) **resize**(new_size\: [int](class_int.md)) [🔗](class_packedfloat64array.md)

Sets the size of the array. If the array is grown, reserves elements at the end of the array. If the array is shrunk, truncates the array to the new size. Calling [resize()](class_packedfloat64array.md) once and assigning the new values is faster than adding new elements one by one.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the following [Error](class_@globalscope.md) constants if this method fails: [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the size is negative, or [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md) if allocations fail. Use [size()](class_packedfloat64array.md) to find the actual size of the array after resize.

----

|void| **reverse**() [🔗](class_packedfloat64array.md)

Reverses the order of the elements in the array.

----

[int](class_int.md) **rfind**(value\: [float](class_float.md), from\: [int](class_int.md) = -1) |const| [🔗](class_packedfloat64array.md)

Searches the array in reverse order. Optionally, a start search index can be passed. If negative, the start index is considered relative to the end of the array.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

|void| **set**(index\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_packedfloat64array.md)

Changes the float at the given index.

----

[int](class_int.md) **size**() |const| [🔗](class_packedfloat64array.md)

Returns the number of elements in the array.

----

[PackedFloat64Array](class_packedfloat64array.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_packedfloat64array.md)

Returns the slice of the **PackedFloat64Array**, from `begin` (inclusive) to `end` (exclusive), as a new **PackedFloat64Array**.

The absolute value of `begin` and `end` will be clamped to the array size, so the default value for `end` makes it slice to the size of the array by default (i.e. `arr.slice(1)` is a shorthand for `arr.slice(1, arr.size())`).

If either `begin` or `end` are negative, they will be relative to the end of the array (i.e. `arr.slice(0, -2)` is a shorthand for `arr.slice(0, arr.size() - 2)`).

----

|void| **sort**() [🔗](class_packedfloat64array.md)

Sorts the elements of the array in ascending order.

**Note:** [@GDScript.NAN](class_@gdscript.md) doesn't behave the same as other numbers. Therefore, the results from this method may not be accurate if NaNs are included.

----

[PackedByteArray](class_packedbytearray.md) **to_byte_array**() |const| [🔗](class_packedfloat64array.md)

Returns a copy of the data converted to a [PackedByteArray](class_packedbytearray.md), where each element has been encoded as 8 bytes.

The size of the new array will be `float64_array.size() * 8`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [PackedFloat64Array](class_packedfloat64array.md)) [🔗](class_packedfloat64array.md)

Returns `true` if contents of the arrays differ.

----

[PackedFloat64Array](class_packedfloat64array.md) **operator +**(right\: [PackedFloat64Array](class_packedfloat64array.md)) [🔗](class_packedfloat64array.md)

Returns a new **PackedFloat64Array** with contents of `right` added at the end of this array. For better performance, consider using [append_array()](class_packedfloat64array.md) instead.

----

[bool](class_bool.md) **operator ==**(right\: [PackedFloat64Array](class_packedfloat64array.md)) [🔗](class_packedfloat64array.md)

Returns `true` if contents of both arrays are the same, i.e. they have all equal doubles at the corresponding indices.

----

[float](class_float.md) **operator []**(index\: [int](class_int.md)) [🔗](class_packedfloat64array.md)

Returns the [float](class_float.md) at index `index`. Negative indices can be used to access the elements starting from the end. Using index out of array's bounds will result in an error.
