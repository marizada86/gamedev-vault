---
title: "PackedVector4Array"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedvector4array.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedvector4array.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedvector4array.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b95eb596b21c678347c086de79b4d83abe5e08dea93a3e3b75126e501448674d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedVector4Array

A packed array of [Vector4](class_vector4.md)s.

## Description

An array specifically designed to hold [Vector4](class_vector4.md). Packs data tightly, so it saves memory for large array sizes.

**Differences between packed arrays, typed arrays, and untyped arrays:** Packed arrays are generally faster to iterate on and modify compared to a typed array of the same type (e.g. **PackedVector4Array** versus `Array[Vector4]`). Also, packed arrays consume less memory. As a downside, packed arrays are less flexible as they don't offer as many convenience methods such as [Array.map()](class_array.md). Typed arrays are in turn faster to iterate on and modify than untyped arrays.

**Note:** Packed arrays are always passed by reference. To get a copy of an array that can be modified independently of the original array, use [duplicate()](class_packedvector4array.md). This is *not* the case for built-in properties and methods. In these cases the returned packed array is a copy, and changing it will *not* affect the original value. To update a built-in property of this type, modify the returned array and then assign it to the property again.

**Note:** In a boolean context, a packed array will evaluate to `false` if it's empty. Otherwise, a packed array will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [PackedVector4Array](class_packedvector4array.md) | [PackedVector4Array](class_packedvector4array.md)() |
| --- | --- |
| [PackedVector4Array](class_packedvector4array.md) | [PackedVector4Array](class_packedvector4array.md)(from\: [PackedVector4Array](class_packedvector4array.md)) |
| [PackedVector4Array](class_packedvector4array.md) | [PackedVector4Array](class_packedvector4array.md)(from\: [Array](class_array.md)) |

## Methods

| [bool](class_bool.md) | [append](class_packedvector4array.md)(value\: [Vector4](class_vector4.md)) |
| --- | --- |
| \|void\| | [append_array](class_packedvector4array.md)(array\: [PackedVector4Array](class_packedvector4array.md)) |
| [int](class_int.md) | [bsearch](class_packedvector4array.md)(value\: [Vector4](class_vector4.md), before\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [clear](class_packedvector4array.md)() |
| [int](class_int.md) | [count](class_packedvector4array.md)(value\: [Vector4](class_vector4.md)) \|const\| |
| [PackedVector4Array](class_packedvector4array.md) | [duplicate](class_packedvector4array.md)() \|const\| |
| [bool](class_bool.md) | [erase](class_packedvector4array.md)(value\: [Vector4](class_vector4.md)) |
| \|void\| | [fill](class_packedvector4array.md)(value\: [Vector4](class_vector4.md)) |
| [int](class_int.md) | [find](class_packedvector4array.md)(value\: [Vector4](class_vector4.md), from\: [int](class_int.md) = 0) \|const\| |
| [Vector4](class_vector4.md) | [get](class_packedvector4array.md)(index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has](class_packedvector4array.md)(value\: [Vector4](class_vector4.md)) \|const\| |
| [int](class_int.md) | [insert](class_packedvector4array.md)(at_index\: [int](class_int.md), value\: [Vector4](class_vector4.md)) |
| [bool](class_bool.md) | [is_empty](class_packedvector4array.md)() \|const\| |
| [bool](class_bool.md) | [push_back](class_packedvector4array.md)(value\: [Vector4](class_vector4.md)) |
| \|void\| | [remove_at](class_packedvector4array.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [resize](class_packedvector4array.md)(new_size\: [int](class_int.md)) |
| \|void\| | [reverse](class_packedvector4array.md)() |
| [int](class_int.md) | [rfind](class_packedvector4array.md)(value\: [Vector4](class_vector4.md), from\: [int](class_int.md) = -1) \|const\| |
| \|void\| | [set](class_packedvector4array.md)(index\: [int](class_int.md), value\: [Vector4](class_vector4.md)) |
| [int](class_int.md) | [size](class_packedvector4array.md)() \|const\| |
| [PackedVector4Array](class_packedvector4array.md) | [slice](class_packedvector4array.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |
| \|void\| | [sort](class_packedvector4array.md)() |
| [PackedByteArray](class_packedbytearray.md) | [to_byte_array](class_packedvector4array.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_packedvector4array.md)(right\: [PackedVector4Array](class_packedvector4array.md)) |
| --- | --- |
| [PackedVector4Array](class_packedvector4array.md) | [operator +](class_packedvector4array.md)(right\: [PackedVector4Array](class_packedvector4array.md)) |
| [bool](class_bool.md) | [operator ==](class_packedvector4array.md)(right\: [PackedVector4Array](class_packedvector4array.md)) |
| [Vector4](class_vector4.md) | [operator []](class_packedvector4array.md)(index\: [int](class_int.md)) |

----

## Constructor Descriptions

[PackedVector4Array](class_packedvector4array.md) **PackedVector4Array**() [🔗](class_packedvector4array.md)

Constructs an empty **PackedVector4Array**.

----

[PackedVector4Array](class_packedvector4array.md) **PackedVector4Array**(from\: [PackedVector4Array](class_packedvector4array.md))

Constructs a **PackedVector4Array** as a copy of the given **PackedVector4Array**.

----

[PackedVector4Array](class_packedvector4array.md) **PackedVector4Array**(from\: [Array](class_array.md))

Constructs a new **PackedVector4Array**. Optionally, you can pass in a generic [Array](class_array.md) that will be converted.

**Note:** When initializing a **PackedVector4Array** with elements, it must be initialized with an [Array](class_array.md) of [Vector4](class_vector4.md) values:

```
var array = PackedVector4Array([Vector4(12, 34, 56, 78), Vector4(90, 12, 34, 56)])
```

----

## Method Descriptions

[bool](class_bool.md) **append**(value\: [Vector4](class_vector4.md)) [🔗](class_packedvector4array.md)

Appends an element at the end of the array (alias of [push_back()](class_packedvector4array.md)).

----

|void| **append_array**(array\: [PackedVector4Array](class_packedvector4array.md)) [🔗](class_packedvector4array.md)

Appends a **PackedVector4Array** at the end of this array.

----

[int](class_int.md) **bsearch**(value\: [Vector4](class_vector4.md), before\: [bool](class_bool.md) = true) |const| [🔗](class_packedvector4array.md)

Finds the index of an existing value (or the insertion index that maintains sorting order, if the value is not yet present in the array) using binary search. Optionally, a `before` specifier can be passed. If `false`, the returned index comes after all existing entries of the value in the array.

**Note:** Calling [bsearch()](class_packedvector4array.md) on an unsorted array results in unexpected behavior.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

|void| **clear**() [🔗](class_packedvector4array.md)

Clears the array. This is equivalent to using [resize()](class_packedvector4array.md) with a size of `0`.

----

[int](class_int.md) **count**(value\: [Vector4](class_vector4.md)) |const| [🔗](class_packedvector4array.md)

Returns the number of times an element is in the array.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

[PackedVector4Array](class_packedvector4array.md) **duplicate**() |const| [🔗](class_packedvector4array.md)

Creates a copy of the array, and returns it.

----

[bool](class_bool.md) **erase**(value\: [Vector4](class_vector4.md)) [🔗](class_packedvector4array.md)

Removes the first occurrence of a value from the array and returns `true`. If the value does not exist in the array, nothing happens and `false` is returned. To remove an element by index, use [remove_at()](class_packedvector4array.md) instead.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

|void| **fill**(value\: [Vector4](class_vector4.md)) [🔗](class_packedvector4array.md)

Assigns the given value to all elements in the array. This can typically be used together with [resize()](class_packedvector4array.md) to create an array with a given size and initialized elements.

----

[int](class_int.md) **find**(value\: [Vector4](class_vector4.md), from\: [int](class_int.md) = 0) |const| [🔗](class_packedvector4array.md)

Searches the array for a value and returns its index or `-1` if not found. Optionally, the initial search index can be passed.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

[Vector4](class_vector4.md) **get**(index\: [int](class_int.md)) |const| [🔗](class_packedvector4array.md)

Returns the [Vector4](class_vector4.md) at the given `index` in the array. If `index` is out-of-bounds or negative, this method fails and returns `Vector4(0, 0, 0, 0)`.

This method is similar (but not identical) to the `[]` operator. Most notably, when this method fails, it doesn't pause project execution if run from the editor.

----

[bool](class_bool.md) **has**(value\: [Vector4](class_vector4.md)) |const| [🔗](class_packedvector4array.md)

Returns `true` if the array contains `value`.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

[int](class_int.md) **insert**(at_index\: [int](class_int.md), value\: [Vector4](class_vector4.md)) [🔗](class_packedvector4array.md)

Inserts a new element at a given position in the array. The position must be valid, or at the end of the array (`idx == size()`).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_packedvector4array.md)

Returns `true` if the array is empty.

----

[bool](class_bool.md) **push_back**(value\: [Vector4](class_vector4.md)) [🔗](class_packedvector4array.md)

Inserts a [Vector4](class_vector4.md) at the end.

----

|void| **remove_at**(index\: [int](class_int.md)) [🔗](class_packedvector4array.md)

Removes an element from the array by index. If `index` is out-of-bounds or negative, this method fails.

----

[int](class_int.md) **resize**(new_size\: [int](class_int.md)) [🔗](class_packedvector4array.md)

Sets the size of the array. If the array is grown, reserves elements at the end of the array. If the array is shrunk, truncates the array to the new size. Calling [resize()](class_packedvector4array.md) once and assigning the new values is faster than adding new elements one by one.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the following [Error](class_@globalscope.md) constants if this method fails: [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the size is negative, or [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md) if allocations fail. Use [size()](class_packedvector4array.md) to find the actual size of the array after resize.

----

|void| **reverse**() [🔗](class_packedvector4array.md)

Reverses the order of the elements in the array.

----

[int](class_int.md) **rfind**(value\: [Vector4](class_vector4.md), from\: [int](class_int.md) = -1) |const| [🔗](class_packedvector4array.md)

Searches the array in reverse order. Optionally, a start search index can be passed. If negative, the start index is considered relative to the end of the array.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

|void| **set**(index\: [int](class_int.md), value\: [Vector4](class_vector4.md)) [🔗](class_packedvector4array.md)

Changes the [Vector4](class_vector4.md) at the given index.

----

[int](class_int.md) **size**() |const| [🔗](class_packedvector4array.md)

Returns the number of elements in the array.

----

[PackedVector4Array](class_packedvector4array.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_packedvector4array.md)

Returns the slice of the **PackedVector4Array**, from `begin` (inclusive) to `end` (exclusive), as a new **PackedVector4Array**.

The absolute value of `begin` and `end` will be clamped to the array size, so the default value for `end` makes it slice to the size of the array by default (i.e. `arr.slice(1)` is a shorthand for `arr.slice(1, arr.size())`).

If either `begin` or `end` are negative, they will be relative to the end of the array (i.e. `arr.slice(0, -2)` is a shorthand for `arr.slice(0, arr.size() - 2)`).

----

|void| **sort**() [🔗](class_packedvector4array.md)

Sorts the elements of the array in ascending order.

**Note:** Vectors with [@GDScript.NAN](class_@gdscript.md) elements don't behave the same as other vectors. Therefore, the results from this method may not be accurate if NaNs are included.

----

[PackedByteArray](class_packedbytearray.md) **to_byte_array**() |const| [🔗](class_packedvector4array.md)

Returns a [PackedByteArray](class_packedbytearray.md) with each vector encoded as bytes.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [PackedVector4Array](class_packedvector4array.md)) [🔗](class_packedvector4array.md)

Returns `true` if contents of the arrays differ.

----

[PackedVector4Array](class_packedvector4array.md) **operator +**(right\: [PackedVector4Array](class_packedvector4array.md)) [🔗](class_packedvector4array.md)

Returns a new **PackedVector4Array** with contents of `right` added at the end of this array. For better performance, consider using [append_array()](class_packedvector4array.md) instead.

----

[bool](class_bool.md) **operator ==**(right\: [PackedVector4Array](class_packedvector4array.md)) [🔗](class_packedvector4array.md)

Returns `true` if contents of both arrays are the same, i.e. they have all equal [Vector4](class_vector4.md)s at the corresponding indices.

----

[Vector4](class_vector4.md) **operator []**(index\: [int](class_int.md)) [🔗](class_packedvector4array.md)

Returns the [Vector4](class_vector4.md) at index `index`. Negative indices can be used to access the elements starting from the end. Using index out of array's bounds will result in an error.
