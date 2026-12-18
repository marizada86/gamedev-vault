---
title: "StreamPeer"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_streampeer.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_streampeer.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_streampeer.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e94a0e1ce04d7cbf09c65d6b0da133875335f41f3f3bf917a6c2c2fcad0ebff0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StreamPeer

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [StreamPeerBuffer](class_streampeerbuffer.md), [StreamPeerExtension](class_streampeerextension.md), [StreamPeerGZIP](class_streampeergzip.md), [StreamPeerSocket](class_streampeersocket.md), [StreamPeerTLS](class_streampeertls.md)

Abstract base class for interacting with streams.

## Description

StreamPeer is an abstract base class mostly used for stream-based protocols (such as TCP). It provides an API for sending and receiving data through streams as raw data or strings.

**Note:** When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using remote deploy. Otherwise, network communication of any kind will be blocked by Android.

## Properties

| [bool](class_bool.md) | [big_endian](class_streampeer.md) | `false` |
| --- | --- | --- |

## Methods

| [int](class_int.md) | [get_8](class_streampeer.md)() |
| --- | --- |
| [int](class_int.md) | [get_16](class_streampeer.md)() |
| [int](class_int.md) | [get_32](class_streampeer.md)() |
| [int](class_int.md) | [get_64](class_streampeer.md)() |
| [int](class_int.md) | [get_available_bytes](class_streampeer.md)() \|const\| |
| [Array](class_array.md) | [get_data](class_streampeer.md)(bytes\: [int](class_int.md)) |
| [float](class_float.md) | [get_double](class_streampeer.md)() |
| [float](class_float.md) | [get_float](class_streampeer.md)() |
| [float](class_float.md) | [get_half](class_streampeer.md)() |
| [Array](class_array.md) | [get_partial_data](class_streampeer.md)(bytes\: [int](class_int.md)) |
| [String](class_string.md) | [get_string](class_streampeer.md)(bytes\: [int](class_int.md) = -1) |
| [int](class_int.md) | [get_u8](class_streampeer.md)() |
| [int](class_int.md) | [get_u16](class_streampeer.md)() |
| [int](class_int.md) | [get_u32](class_streampeer.md)() |
| [int](class_int.md) | [get_u64](class_streampeer.md)() |
| [String](class_string.md) | [get_utf8_string](class_streampeer.md)(bytes\: [int](class_int.md) = -1) |
| [Variant](class_variant.md) | [get_var](class_streampeer.md)(allow_objects\: [bool](class_bool.md) = false) |
| \|void\| | [put_8](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_16](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_32](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_64](class_streampeer.md)(value\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [put_data](class_streampeer.md)(data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [put_double](class_streampeer.md)(value\: [float](class_float.md)) |
| \|void\| | [put_float](class_streampeer.md)(value\: [float](class_float.md)) |
| \|void\| | [put_half](class_streampeer.md)(value\: [float](class_float.md)) |
| [Array](class_array.md) | [put_partial_data](class_streampeer.md)(data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [put_string](class_streampeer.md)(value\: [String](class_string.md)) |
| \|void\| | [put_u8](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_u16](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_u32](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_u64](class_streampeer.md)(value\: [int](class_int.md)) |
| \|void\| | [put_utf8_string](class_streampeer.md)(value\: [String](class_string.md)) |
| \|void\| | [put_var](class_streampeer.md)(value\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) |

----

## Property Descriptions

[bool](class_bool.md) **big_endian** = `false` [🔗](class_streampeer.md)

- |void| **set_big_endian**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_big_endian_enabled**()

If `true`, this **StreamPeer** will using big-endian format for encoding and decoding.

----

## Method Descriptions

[int](class_int.md) **get_8**() [🔗](class_streampeer.md)

Gets a signed byte from the stream.

----

[int](class_int.md) **get_16**() [🔗](class_streampeer.md)

Gets a signed 16-bit value from the stream.

----

[int](class_int.md) **get_32**() [🔗](class_streampeer.md)

Gets a signed 32-bit value from the stream.

----

[int](class_int.md) **get_64**() [🔗](class_streampeer.md)

Gets a signed 64-bit value from the stream.

----

[int](class_int.md) **get_available_bytes**() |const| [🔗](class_streampeer.md)

Returns the number of bytes this **StreamPeer** has available.

----

[Array](class_array.md) **get_data**(bytes\: [int](class_int.md)) [🔗](class_streampeer.md)

Returns a chunk data with the received bytes, as an [Array](class_array.md) containing two elements: an [Error](class_@globalscope.md) constant and a [PackedByteArray](class_packedbytearray.md). `bytes` is the number of bytes to be received. If not enough bytes are available, the function will block until the desired amount is received.

----

[float](class_float.md) **get_double**() [🔗](class_streampeer.md)

Gets a double-precision float from the stream.

----

[float](class_float.md) **get_float**() [🔗](class_streampeer.md)

Gets a single-precision float from the stream.

----

[float](class_float.md) **get_half**() [🔗](class_streampeer.md)

Gets a half-precision float from the stream.

----

[Array](class_array.md) **get_partial_data**(bytes\: [int](class_int.md)) [🔗](class_streampeer.md)

Returns a chunk data with the received bytes, as an [Array](class_array.md) containing two elements: an [Error](class_@globalscope.md) constant and a [PackedByteArray](class_packedbytearray.md). `bytes` is the number of bytes to be received. If not enough bytes are available, the function will return how many were actually received.

----

[String](class_string.md) **get_string**(bytes\: [int](class_int.md) = -1) [🔗](class_streampeer.md)

Gets an ASCII string with byte-length `bytes` from the stream. If `bytes` is negative (default) the length will be read from the stream using the reverse process of [put_string()](class_streampeer.md).

----

[int](class_int.md) **get_u8**() [🔗](class_streampeer.md)

Gets an unsigned byte from the stream.

----

[int](class_int.md) **get_u16**() [🔗](class_streampeer.md)

Gets an unsigned 16-bit value from the stream.

----

[int](class_int.md) **get_u32**() [🔗](class_streampeer.md)

Gets an unsigned 32-bit value from the stream.

----

[int](class_int.md) **get_u64**() [🔗](class_streampeer.md)

Gets an unsigned 64-bit value from the stream.

----

[String](class_string.md) **get_utf8_string**(bytes\: [int](class_int.md) = -1) [🔗](class_streampeer.md)

Gets a UTF-8 string with byte-length `bytes` from the stream (this decodes the string sent as UTF-8). If `bytes` is negative (default) the length will be read from the stream using the reverse process of [put_utf8_string()](class_streampeer.md).

----

[Variant](class_variant.md) **get_var**(allow_objects\: [bool](class_bool.md) = false) [🔗](class_streampeer.md)

Gets a Variant from the stream. If `allow_objects` is `true`, decoding objects is allowed.

Internally, this uses the same decoding mechanism as the [@GlobalScope.bytes_to_var()](class_@globalscope.md) method.

**Warning:** Deserialized objects can contain code which gets executed. Do not use this option if the serialized object comes from untrusted sources to avoid potential security threats such as remote code execution.

----

|void| **put_8**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts a signed byte into the stream.

----

|void| **put_16**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts a signed 16-bit value into the stream.

----

|void| **put_32**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts a signed 32-bit value into the stream.

----

|void| **put_64**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts a signed 64-bit value into the stream.

----

[Error](class_@globalscope.md) **put_data**(data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_streampeer.md)

Sends a chunk of data through the connection, blocking if necessary until the data is done sending. This function returns an [Error](class_@globalscope.md) code.

----

|void| **put_double**(value\: [float](class_float.md)) [🔗](class_streampeer.md)

Puts a double-precision float into the stream.

----

|void| **put_float**(value\: [float](class_float.md)) [🔗](class_streampeer.md)

Puts a single-precision float into the stream.

----

|void| **put_half**(value\: [float](class_float.md)) [🔗](class_streampeer.md)

Puts a half-precision float into the stream.

----

[Array](class_array.md) **put_partial_data**(data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_streampeer.md)

Sends a chunk of data through the connection. If all the data could not be sent at once, only part of it will. This function returns two values, an [Error](class_@globalscope.md) code and an integer, describing how much data was actually sent.

----

|void| **put_string**(value\: [String](class_string.md)) [🔗](class_streampeer.md)

Puts a zero-terminated ASCII string into the stream prepended by a 32-bit unsigned integer representing its size.

**Note:** To put an ASCII string without prepending its size, you can use [put_data()](class_streampeer.md):

```gdscript
put_data("Hello world".to_ascii_buffer())
```

```csharp
PutData("Hello World".ToAsciiBuffer());
```

----

|void| **put_u8**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts an unsigned byte into the stream.

----

|void| **put_u16**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts an unsigned 16-bit value into the stream.

----

|void| **put_u32**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts an unsigned 32-bit value into the stream.

----

|void| **put_u64**(value\: [int](class_int.md)) [🔗](class_streampeer.md)

Puts an unsigned 64-bit value into the stream.

----

|void| **put_utf8_string**(value\: [String](class_string.md)) [🔗](class_streampeer.md)

Puts a zero-terminated UTF-8 string into the stream prepended by a 32 bits unsigned integer representing its size.

**Note:** To put a UTF-8 string without prepending its size, you can use [put_data()](class_streampeer.md):

```gdscript
put_data("Hello world".to_utf8_buffer())
```

```csharp
PutData("Hello World".ToUtf8Buffer());
```

----

|void| **put_var**(value\: [Variant](class_variant.md), full_objects\: [bool](class_bool.md) = false) [🔗](class_streampeer.md)

Puts a Variant into the stream. If `full_objects` is `true` encoding objects is allowed (and can potentially include code).

Internally, this uses the same encoding mechanism as the [@GlobalScope.var_to_bytes()](class_@globalscope.md) method.
