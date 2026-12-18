---
title: "PackedByteArray"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_packedbytearray.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_packedbytearray.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_packedbytearray.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: aba3378bb7238053e9b4e08b21c9151e842aa194bd1db44c5bc6fa2c65dfbfbe
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PackedByteArray

A packed array of bytes.

## Description

An array specifically designed to hold bytes (integers between `0` and `255`). Packs data tightly, so it saves memory for large array sizes.

**PackedByteArray** also provides methods to encode/decode various types to/from bytes. The way values are encoded is an implementation detail and shouldn't be relied upon when interacting with external apps.

**Note:** Packed arrays are always passed by reference. To get a copy of an array that can be modified independently of the original array, use [duplicate()](class_packedbytearray.md). This is *not* the case for built-in properties and methods. In these cases the returned packed array is a copy, and changing it will *not* affect the original value. To update a built-in property of this type, modify the returned array and then assign it to the property again.

**Note:** In a boolean context, a packed array will evaluate to `false` if it's empty. Otherwise, a packed array will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [PackedByteArray](class_packedbytearray.md) | [PackedByteArray](class_packedbytearray.md)() |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [PackedByteArray](class_packedbytearray.md)(from\: [PackedByteArray](class_packedbytearray.md)) |
| [PackedByteArray](class_packedbytearray.md) | [PackedByteArray](class_packedbytearray.md)(from\: [Array](class_array.md)) |

## Methods

| [bool](class_bool.md) | [append](class_packedbytearray.md)(value\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [append_array](class_packedbytearray.md)(array\: [PackedByteArray](class_packedbytearray.md)) |
| [int](class_int.md) | [bsearch](class_packedbytearray.md)(value\: [int](class_int.md), before\: [bool](class_bool.md) = true) \|const\| |
| \|void\| | [bswap16](class_packedbytearray.md)(offset\: [int](class_int.md) = 0, count\: [int](class_int.md) = -1) |
| \|void\| | [bswap32](class_packedbytearray.md)(offset\: [int](class_int.md) = 0, count\: [int](class_int.md) = -1) |
| \|void\| | [bswap64](class_packedbytearray.md)(offset\: [int](class_int.md) = 0, count\: [int](class_int.md) = -1) |
| \|void\| | [clear](class_packedbytearray.md)() |
| [PackedByteArray](class_packedbytearray.md) | [compress](class_packedbytearray.md)(compression_mode\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [count](class_packedbytearray.md)(value\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [decode_double](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [decode_float](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [decode_half](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_s8](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_s16](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_s32](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_s64](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_u8](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_u16](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_u32](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [decode_u64](class_packedbytearray.md)(byte_offset\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [decode_var](class_packedbytearray.md)(byte_offset\: [int](class_int.md), allow_objects\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [decode_var_size](class_packedbytearray.md)(byte_offset\: [int](class_int.md), allow_objects\: [bool](class_bool.md) = false) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [decompress](class_packedbytearray.md)(buffer_size\: [int](class_int.md), compression_mode\: [int](class_int.md) = 0) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [decompress_dynamic](class_packedbytearray.md)(max_output_size\: [int](class_int.md), compression_mode\: [int](class_int.md) = 0) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [duplicate](class_packedbytearray.md)() \|const\| |
| \|void\| | [encode_double](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [float](class_float.md)) |
| \|void\| | [encode_float](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [float](class_float.md)) |
| \|void\| | [encode_half](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [float](class_float.md)) |
| \|void\| | [encode_s8](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_s16](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_s32](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_s64](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_u8](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_u16](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_u32](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| \|void\| | [encode_u64](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) |
| [int](class_int.md) | [encode_var](class_packedbytearray.md)(byte_offset\: [int](class_int.md), value\: [Variant](class_variant.md), allow_objects\: [bool](class_bool.md) = false) |
| [bool](class_bool.md) | [erase](class_packedbytearray.md)(value\: [int](class_int.md)) |
| \|void\| | [fill](class_packedbytearray.md)(value\: [int](class_int.md)) |
| [int](class_int.md) | [find](class_packedbytearray.md)(value\: [int](class_int.md), from\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [get](class_packedbytearray.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_string_from_ascii](class_packedbytearray.md)() \|const\| |
| [String](class_string.md) | [get_string_from_multibyte_char](class_packedbytearray.md)(encoding\: [String](class_string.md) = "") \|const\| |
| [String](class_string.md) | [get_string_from_utf8](class_packedbytearray.md)() \|const\| |
| [String](class_string.md) | [get_string_from_utf16](class_packedbytearray.md)() \|const\| |
| [String](class_string.md) | [get_string_from_utf32](class_packedbytearray.md)() \|const\| |
| [String](class_string.md) | [get_string_from_wchar](class_packedbytearray.md)() \|const\| |
| [bool](class_bool.md) | [has](class_packedbytearray.md)(value\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_encoded_var](class_packedbytearray.md)(byte_offset\: [int](class_int.md), allow_objects\: [bool](class_bool.md) = false) \|const\| |
| [String](class_string.md) | [hex_encode](class_packedbytearray.md)() \|const\| |
| [int](class_int.md) | [insert](class_packedbytearray.md)(at_index\: [int](class_int.md), value\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_empty](class_packedbytearray.md)() \|const\| |
| [bool](class_bool.md) | [push_back](class_packedbytearray.md)(value\: [int](class_int.md)) |
| \|void\| | [remove_at](class_packedbytearray.md)(index\: [int](class_int.md)) |
| [int](class_int.md) | [resize](class_packedbytearray.md)(new_size\: [int](class_int.md)) |
| \|void\| | [reverse](class_packedbytearray.md)() |
| [int](class_int.md) | [rfind](class_packedbytearray.md)(value\: [int](class_int.md), from\: [int](class_int.md) = -1) \|const\| |
| \|void\| | [set](class_packedbytearray.md)(index\: [int](class_int.md), value\: [int](class_int.md)) |
| [int](class_int.md) | [size](class_packedbytearray.md)() \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [slice](class_packedbytearray.md)(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) \|const\| |
| \|void\| | [sort](class_packedbytearray.md)() |
| [PackedColorArray](class_packedcolorarray.md) | [to_color_array](class_packedbytearray.md)() \|const\| |
| [PackedFloat32Array](class_packedfloat32array.md) | [to_float32_array](class_packedbytearray.md)() \|const\| |
| [PackedFloat64Array](class_packedfloat64array.md) | [to_float64_array](class_packedbytearray.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [to_int32_array](class_packedbytearray.md)() \|const\| |
| [PackedInt64Array](class_packedint64array.md) | [to_int64_array](class_packedbytearray.md)() \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [to_vector2_array](class_packedbytearray.md)() \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [to_vector3_array](class_packedbytearray.md)() \|const\| |
| [PackedVector4Array](class_packedvector4array.md) | [to_vector4_array](class_packedbytearray.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_packedbytearray.md)(right\: [PackedByteArray](class_packedbytearray.md)) |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [operator +](class_packedbytearray.md)(right\: [PackedByteArray](class_packedbytearray.md)) |
| [bool](class_bool.md) | [operator ==](class_packedbytearray.md)(right\: [PackedByteArray](class_packedbytearray.md)) |
| [int](class_int.md) | [operator []](class_packedbytearray.md)(index\: [int](class_int.md)) |

----

## Constructor Descriptions

[PackedByteArray](class_packedbytearray.md) **PackedByteArray**() [🔗](class_packedbytearray.md)

Constructs an empty **PackedByteArray**.

----

[PackedByteArray](class_packedbytearray.md) **PackedByteArray**(from\: [PackedByteArray](class_packedbytearray.md))

Constructs a **PackedByteArray** as a copy of the given **PackedByteArray**.

----

[PackedByteArray](class_packedbytearray.md) **PackedByteArray**(from\: [Array](class_array.md))

Constructs a new **PackedByteArray** from a generic [Array](class_array.md).

Boolean `false` and `true` are converted to `0` and `1` respectively.

Integers from the generic Array outside the byte range will overflow and roll over.

Floating-point numbers from the generic Array are converted to integers by truncating the decimal part. If the resulting integer is outside the byte range, it will overflow and roll over.

Strings from the generic Array are converted to integers using [String.to_int()](class_string.md), with `0` as a fallback value if no integer can be parsed from the string. If the resulting integer is outside the byte range, it will overflow and roll over.

Other values from the generic Array that cannot be converted into an integer are initialized to `0`.

```
print(PackedByteArray([true, false])) # Prints [1, 0]
print(PackedByteArray([-1, 0, 255, 256, 300])) # Prints [255, 0, 255, 0, 44]
print(PackedByteArray([-1.0, 0.0, 1.0, 1.9, 2.0, 500.0])) # Prints [255, 0, 1, 1, 2, 244]
print(PackedByteArray(["", "10", "123.456", "-1 but valid", "invalid"])) # Prints [0, 10, 123, 255, 0]
print(PackedByteArray([Object.new(), Callable(), Signal()])) # Prints [0, 0, 0]
```

----

## Method Descriptions

[bool](class_bool.md) **append**(value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Appends an element at the end of the array (alias of [push_back()](class_packedbytearray.md)).

----

|void| **append_array**(array\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_packedbytearray.md)

Appends a **PackedByteArray** at the end of this array.

----

[int](class_int.md) **bsearch**(value\: [int](class_int.md), before\: [bool](class_bool.md) = true) |const| [🔗](class_packedbytearray.md)

Finds the index of an existing value (or the insertion index that maintains sorting order, if the value is not yet present in the array) using binary search. Optionally, a `before` specifier can be passed. If `false`, the returned index comes after all existing entries of the value in the array.

**Note:** Calling [bsearch()](class_packedbytearray.md) on an unsorted array results in unexpected behavior.

----

|void| **bswap16**(offset\: [int](class_int.md) = 0, count\: [int](class_int.md) = -1) [🔗](class_packedbytearray.md)

Swaps the byte order of `count` 16-bit segments of the array starting at `offset`. Swap is done in-place. If `count` is less than zero, all segments to the end of array are processed, if processed data size is not a multiple of 2, the byte after the last processed 16-bit segment is not modified.

----

|void| **bswap32**(offset\: [int](class_int.md) = 0, count\: [int](class_int.md) = -1) [🔗](class_packedbytearray.md)

Swaps the byte order of `count` 32-bit segments of the array starting at `offset`. Swap is done in-place. If `count` is less than zero, all segments to the end of array are processed, if processed data size is not a multiple of 4, bytes after the last processed 32-bit segment are not modified.

----

|void| **bswap64**(offset\: [int](class_int.md) = 0, count\: [int](class_int.md) = -1) [🔗](class_packedbytearray.md)

Swaps the byte order of `count` 64-bit segments of the array starting at `offset`. Swap is done in-place. If `count` is less than zero, all segments to the end of array are processed, if processed data size is not a multiple of 8, bytes after the last processed 64-bit segment are not modified.

----

|void| **clear**() [🔗](class_packedbytearray.md)

Clears the array. This is equivalent to using [resize()](class_packedbytearray.md) with a size of `0`.

----

[PackedByteArray](class_packedbytearray.md) **compress**(compression_mode\: [int](class_int.md) = 0) |const| [🔗](class_packedbytearray.md)

Returns a new **PackedByteArray** with the data compressed. Set the compression mode using one of [CompressionMode](class_fileaccess.md)'s constants.

----

[int](class_int.md) **count**(value\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Returns the number of times an element is in the array.

----

[float](class_float.md) **decode_double**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 64-bit floating-point number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0.0` if a valid number can't be decoded.

----

[float](class_float.md) **decode_float**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 32-bit floating-point number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0.0` if a valid number can't be decoded.

----

[float](class_float.md) **decode_half**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 16-bit floating-point number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0.0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_s8**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 8-bit signed integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_s16**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 16-bit signed integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_s32**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 32-bit signed integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_s64**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 64-bit signed integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_u8**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 8-bit unsigned integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_u16**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 16-bit unsigned integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_u32**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 32-bit unsigned integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[int](class_int.md) **decode_u64**(byte_offset\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Decodes a 64-bit unsigned integer number from the bytes starting at `byte_offset`. Fails if the byte count is insufficient. Returns `0` if a valid number can't be decoded.

----

[Variant](class_variant.md) **decode_var**(byte_offset\: [int](class_int.md), allow_objects\: [bool](class_bool.md) = false) |const| [🔗](class_packedbytearray.md)

Decodes a [Variant](class_variant.md) from the bytes starting at `byte_offset`. Returns `null` if a valid variant can't be decoded or the value is [Object](class_object.md)-derived and `allow_objects` is `false`.

----

[int](class_int.md) **decode_var_size**(byte_offset\: [int](class_int.md), allow_objects\: [bool](class_bool.md) = false) |const| [🔗](class_packedbytearray.md)

Decodes a size of a [Variant](class_variant.md) from the bytes starting at `byte_offset`. Requires at least 4 bytes of data starting at the offset, otherwise fails.

----

[PackedByteArray](class_packedbytearray.md) **decompress**(buffer_size\: [int](class_int.md), compression_mode\: [int](class_int.md) = 0) |const| [🔗](class_packedbytearray.md)

Returns a new **PackedByteArray** with the data decompressed. Set `buffer_size` to the size of the uncompressed data. Set the compression mode using one of [CompressionMode](class_fileaccess.md)'s constants.

**Note:** Decompression is not guaranteed to work with data not compressed by Godot, for example if data compressed with the deflate compression mode lacks a checksum or header.

----

[PackedByteArray](class_packedbytearray.md) **decompress_dynamic**(max_output_size\: [int](class_int.md), compression_mode\: [int](class_int.md) = 0) |const| [🔗](class_packedbytearray.md)

Returns a new **PackedByteArray** with the data decompressed. Set the compression mode using one of [CompressionMode](class_fileaccess.md)'s constants. **This method only accepts brotli, gzip, and deflate compression modes.**

This method is potentially slower than [decompress()](class_packedbytearray.md), as it may have to re-allocate its output buffer multiple times while decompressing, whereas [decompress()](class_packedbytearray.md) knows the size of its output buffer from the beginning.

GZIP has a maximal compression ratio of 1032:1, meaning it's very possible for a small compressed payload to decompress to a potentially very large output. To guard against this, you may provide a maximum size this function is allowed to allocate in bytes via `max_output_size`. Passing -1 will allow for unbounded output. If any positive value is passed, and the decompression exceeds that amount in bytes, then an error will be returned.

**Note:** Decompression is not guaranteed to work with data not compressed by Godot, for example if data compressed with the deflate compression mode lacks a checksum or header.

----

[PackedByteArray](class_packedbytearray.md) **duplicate**() |const| [🔗](class_packedbytearray.md)

Creates a copy of the array, and returns it.

----

|void| **encode_double**(byte_offset\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_packedbytearray.md)

Encodes a 64-bit floating-point number as bytes at the index of `byte_offset` bytes. The array must have at least 8 bytes of allocated space, starting at the offset.

----

|void| **encode_float**(byte_offset\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_packedbytearray.md)

Encodes a 32-bit floating-point number as bytes at the index of `byte_offset` bytes. The array must have at least 4 bytes of space, starting at the offset.

----

|void| **encode_half**(byte_offset\: [int](class_int.md), value\: [float](class_float.md)) [🔗](class_packedbytearray.md)

Encodes a 16-bit floating-point number as bytes at the index of `byte_offset` bytes. The array must have at least 2 bytes of space, starting at the offset.

----

|void| **encode_s8**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 8-bit signed integer number (signed byte) at the index of `byte_offset` bytes. The array must have at least 1 byte of space, starting at the offset.

----

|void| **encode_s16**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 16-bit signed integer number as bytes at the index of `byte_offset` bytes. The array must have at least 2 bytes of space, starting at the offset.

----

|void| **encode_s32**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 32-bit signed integer number as bytes at the index of `byte_offset` bytes. The array must have at least 4 bytes of space, starting at the offset.

----

|void| **encode_s64**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 64-bit signed integer number as bytes at the index of `byte_offset` bytes. The array must have at least 8 bytes of space, starting at the offset.

----

|void| **encode_u8**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 8-bit unsigned integer number (byte) at the index of `byte_offset` bytes. The array must have at least 1 byte of space, starting at the offset.

----

|void| **encode_u16**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 16-bit unsigned integer number as bytes at the index of `byte_offset` bytes. The array must have at least 2 bytes of space, starting at the offset.

----

|void| **encode_u32**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 32-bit unsigned integer number as bytes at the index of `byte_offset` bytes. The array must have at least 4 bytes of space, starting at the offset.

----

|void| **encode_u64**(byte_offset\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Encodes a 64-bit unsigned integer number as bytes at the index of `byte_offset` bytes. The array must have at least 8 bytes of space, starting at the offset.

----

[int](class_int.md) **encode_var**(byte_offset\: [int](class_int.md), value\: [Variant](class_variant.md), allow_objects\: [bool](class_bool.md) = false) [🔗](class_packedbytearray.md)

Encodes a [Variant](class_variant.md) at the index of `byte_offset` bytes. A sufficient space must be allocated, depending on the encoded variant's size. If `allow_objects` is `false`, [Object](class_object.md)-derived values are not permitted and will instead be serialized as ID-only. Returns the length of the encoded data in bytes.

----

[bool](class_bool.md) **erase**(value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Removes the first occurrence of a value from the array and returns `true`. If the value does not exist in the array, nothing happens and `false` is returned. To remove an element by index, use [remove_at()](class_packedbytearray.md) instead.

----

|void| **fill**(value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Assigns the given value to all elements in the array. This can typically be used together with [resize()](class_packedbytearray.md) to create an array with a given size and initialized elements.

----

[int](class_int.md) **find**(value\: [int](class_int.md), from\: [int](class_int.md) = 0) |const| [🔗](class_packedbytearray.md)

Searches the array for a value and returns its index or `-1` if not found. Optionally, the initial search index can be passed.

----

[int](class_int.md) **get**(index\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Returns the byte at the given `index` in the array. If `index` is out-of-bounds or negative, this method fails and returns `0`.

This method is similar (but not identical) to the `[]` operator. Most notably, when this method fails, it doesn't pause project execution if run from the editor.

----

[String](class_string.md) **get_string_from_ascii**() |const| [🔗](class_packedbytearray.md)

Converts ASCII/Latin-1 encoded array to [String](class_string.md). Fast alternative to [get_string_from_utf8()](class_packedbytearray.md) if the content is ASCII/Latin-1 only. Unlike the UTF-8 function this function maps every byte to a character in the array. Multibyte sequences will not be interpreted correctly. For parsing user input always use [get_string_from_utf8()](class_packedbytearray.md). This is the inverse of [String.to_ascii_buffer()](class_string.md).

----

[String](class_string.md) **get_string_from_multibyte_char**(encoding\: [String](class_string.md) = "") |const| [🔗](class_packedbytearray.md)

Converts system multibyte code page encoded array to [String](class_string.md). If conversion fails, empty string is returned. This is the inverse of [String.to_multibyte_char_buffer()](class_string.md).

The values permitted for `encoding` are system dependent. If `encoding` is empty string, system default encoding is used.

- For Windows, see [Code Page Identifiers](https://learn.microsoft.com/en-us/windows/win32/Intl/code-page-identifiers) .NET names.

- For macOS and Linux/BSD, see `libiconv` library documentation and `iconv --list` for a list of supported encodings.

----

[String](class_string.md) **get_string_from_utf8**() |const| [🔗](class_packedbytearray.md)

Converts UTF-8 encoded array to [String](class_string.md). Slower than [get_string_from_ascii()](class_packedbytearray.md) but supports UTF-8 encoded data. Use this function if you are unsure about the source of the data. For user input this function should always be preferred. Returns empty string if source array is not valid UTF-8 string. This is the inverse of [String.to_utf8_buffer()](class_string.md).

----

[String](class_string.md) **get_string_from_utf16**() |const| [🔗](class_packedbytearray.md)

Converts UTF-16 encoded array to [String](class_string.md). If the BOM is missing, little-endianness is assumed. Returns empty string if source array is not valid UTF-16 string. This is the inverse of [String.to_utf16_buffer()](class_string.md).

----

[String](class_string.md) **get_string_from_utf32**() |const| [🔗](class_packedbytearray.md)

Converts UTF-32 encoded array to [String](class_string.md). Returns empty string if source array is not valid UTF-32 string. This is the inverse of [String.to_utf32_buffer()](class_string.md).

----

[String](class_string.md) **get_string_from_wchar**() |const| [🔗](class_packedbytearray.md)

Converts wide character (`wchar_t`, UTF-16 on Windows, UTF-32 on other platforms) encoded array to [String](class_string.md). Returns empty string if source array is not valid wide string. This is the inverse of [String.to_wchar_buffer()](class_string.md).

----

[bool](class_bool.md) **has**(value\: [int](class_int.md)) |const| [🔗](class_packedbytearray.md)

Returns `true` if the array contains `value`.

----

[bool](class_bool.md) **has_encoded_var**(byte_offset\: [int](class_int.md), allow_objects\: [bool](class_bool.md) = false) |const| [🔗](class_packedbytearray.md)

Returns `true` if a valid [Variant](class_variant.md) value can be decoded at the `byte_offset`. Returns `false` otherwise or when the value is [Object](class_object.md)-derived and `allow_objects` is `false`.

----

[String](class_string.md) **hex_encode**() |const| [🔗](class_packedbytearray.md)

Returns a hexadecimal representation of this array as a [String](class_string.md).

```gdscript
var array = PackedByteArray([11, 46, 255])
print(array.hex_encode()) # Prints "0b2eff"
```

```csharp
byte[] array = [11, 46, 255];
GD.Print(array.HexEncode()); // Prints "0b2eff"
```

----

[int](class_int.md) **insert**(at_index\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Inserts a new element at a given position in the array. The position must be valid, or at the end of the array (`idx == size()`).

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_packedbytearray.md)

Returns `true` if the array is empty.

----

[bool](class_bool.md) **push_back**(value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Appends an element at the end of the array.

----

|void| **remove_at**(index\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Removes an element from the array by index. If `index` is out-of-bounds or negative, this method fails.

----

[int](class_int.md) **resize**(new_size\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Sets the size of the array. If the array is grown, reserves elements at the end of the array. If the array is shrunk, truncates the array to the new size. Calling [resize()](class_packedbytearray.md) once and assigning the new values is faster than adding new elements one by one.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or one of the following [Error](class_@globalscope.md) constants if this method fails: [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the size is negative, or [@GlobalScope.ERR_OUT_OF_MEMORY](class_@globalscope.md) if allocations fail. Use [size()](class_packedbytearray.md) to find the actual size of the array after resize.

----

|void| **reverse**() [🔗](class_packedbytearray.md)

Reverses the order of the elements in the array.

----

[int](class_int.md) **rfind**(value\: [int](class_int.md), from\: [int](class_int.md) = -1) |const| [🔗](class_packedbytearray.md)

Searches the array in reverse order. Optionally, a start search index can be passed. If negative, the start index is considered relative to the end of the array.

----

|void| **set**(index\: [int](class_int.md), value\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Changes the byte at the given index.

----

[int](class_int.md) **size**() |const| [🔗](class_packedbytearray.md)

Returns the number of elements in the array.

----

[PackedByteArray](class_packedbytearray.md) **slice**(begin\: [int](class_int.md), end\: [int](class_int.md) = 2147483647) |const| [🔗](class_packedbytearray.md)

Returns the slice of the **PackedByteArray**, from `begin` (inclusive) to `end` (exclusive), as a new **PackedByteArray**.

The absolute value of `begin` and `end` will be clamped to the array size, so the default value for `end` makes it slice to the size of the array by default (i.e. `arr.slice(1)` is a shorthand for `arr.slice(1, arr.size())`).

If either `begin` or `end` are negative, they will be relative to the end of the array (i.e. `arr.slice(0, -2)` is a shorthand for `arr.slice(0, arr.size() - 2)`).

----

|void| **sort**() [🔗](class_packedbytearray.md)

Sorts the elements of the array in ascending order.

----

[PackedColorArray](class_packedcolorarray.md) **to_color_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedColorArray](class_packedcolorarray.md), where each block of 16 bytes has been converted to a [Color](class_color.md) variant.

**Note:** The size of the input array must be a multiple of 16 (size of four 32-bit float variables). The size of the new array will be `byte_array.size() / 16`. If the original data can't be converted to [Color](class_color.md) variants, the resulting data is undefined.

----

[PackedFloat32Array](class_packedfloat32array.md) **to_float32_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedFloat32Array](class_packedfloat32array.md), where each block of 4 bytes has been converted to a 32-bit float (C++ `float`).

The size of the input array must be a multiple of 4 (size of 32-bit float). The size of the new array will be `byte_array.size() / 4`.

If the original data can't be converted to 32-bit floats, the resulting data is undefined.

----

[PackedFloat64Array](class_packedfloat64array.md) **to_float64_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedFloat64Array](class_packedfloat64array.md), where each block of 8 bytes has been converted to a 64-bit float (C++ `double`, Godot [float](class_float.md)).

The size of the input array must be a multiple of 8 (size of 64-bit double). The size of the new array will be `byte_array.size() / 8`.

If the original data can't be converted to 64-bit floats, the resulting data is undefined.

----

[PackedInt32Array](class_packedint32array.md) **to_int32_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedInt32Array](class_packedint32array.md), where each block of 4 bytes has been converted to a signed 32-bit integer (C++ `int32_t`).

The size of the input array must be a multiple of 4 (size of 32-bit integer). The size of the new array will be `byte_array.size() / 4`.

If the original data can't be converted to signed 32-bit integers, the resulting data is undefined.

----

[PackedInt64Array](class_packedint64array.md) **to_int64_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedInt64Array](class_packedint64array.md), where each block of 8 bytes has been converted to a signed 64-bit integer (C++ `int64_t`, Godot [int](class_int.md)).

The size of the input array must be a multiple of 8 (size of 64-bit integer). The size of the new array will be `byte_array.size() / 8`.

If the original data can't be converted to signed 64-bit integers, the resulting data is undefined.

----

[PackedVector2Array](class_packedvector2array.md) **to_vector2_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedVector2Array](class_packedvector2array.md), where each block of 8 bytes or 16 bytes (32-bit or 64-bit) has been converted to a [Vector2](class_vector2.md) variant.

**Note:** The size of the input array must be a multiple of 8 or 16 (depending on the build settings, see [Vector2](class_vector2.md) for more details). The size of the new array will be `byte_array.size() / (8 or 16)`. If the original data can't be converted to [Vector2](class_vector2.md) variants, the resulting data is undefined.

----

[PackedVector3Array](class_packedvector3array.md) **to_vector3_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedVector3Array](class_packedvector3array.md), where each block of 12 or 24 bytes (32-bit or 64-bit) has been converted to a [Vector3](class_vector3.md) variant.

**Note:** The size of the input array must be a multiple of 12 or 24 (depending on the build settings, see [Vector3](class_vector3.md) for more details). The size of the new array will be `byte_array.size() / (12 or 24)`. If the original data can't be converted to [Vector3](class_vector3.md) variants, the resulting data is undefined.

----

[PackedVector4Array](class_packedvector4array.md) **to_vector4_array**() |const| [🔗](class_packedbytearray.md)

Returns a copy of the data converted to a [PackedVector4Array](class_packedvector4array.md), where each block of 16 or 32 bytes (32-bit or 64-bit) has been converted to a [Vector4](class_vector4.md) variant.

**Note:** The size of the input array must be a multiple of 16 or 32 (depending on the build settings, see [Vector4](class_vector4.md) for more details). The size of the new array will be `byte_array.size() / (16 or 32)`. If the original data can't be converted to [Vector4](class_vector4.md) variants, the resulting data is undefined.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_packedbytearray.md)

Returns `true` if contents of the arrays differ.

----

[PackedByteArray](class_packedbytearray.md) **operator +**(right\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_packedbytearray.md)

Returns a new **PackedByteArray** with contents of `right` added at the end of this array. For better performance, consider using [append_array()](class_packedbytearray.md) instead.

----

[bool](class_bool.md) **operator ==**(right\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_packedbytearray.md)

Returns `true` if contents of both arrays are the same, i.e. they have all equal bytes at the corresponding indices.

----

[int](class_int.md) **operator []**(index\: [int](class_int.md)) [🔗](class_packedbytearray.md)

Returns the byte at index `index`. Negative indices can be used to access the elements starting from the end. Using index out of array's bounds will result in an error.

Note that the byte is returned as a 64-bit [int](class_int.md).
