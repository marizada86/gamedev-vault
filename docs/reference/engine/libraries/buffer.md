---
title: "buffer"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/buffer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/buffer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/buffer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6a4a5509f8cb902424a7178ba541686d0628d9ed35190f44de07bbbba0cd989b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# buffer

A library of buffer functions.

- **Kind:** library

## Description

A buffer is an object that represents a fixed-size mutable block of memory.
The buffer library provides functions for creation and manipulation of buffer
objects, providing all its functions inside the global [`Library.buffer`](buffer.md)
variable.

Buffer is intended to be used a low-level binary data storage structure,
replacing the uses of [`Library.string.pack()`](string.md) and [`Library.string.unpack()`](string.md).
Use cases include reading and writing existing binary formats, working with
data in a more compact form, serialization to custom binary formats, and
general work with native memory types like fixed-length integers and floats.

When passed through Roblox APIs, including sending a buffer through custom
events, the identity of the buffer object is not preserved and the target will
receive a copy. Similar to other limitations, the same buffer object cannot be
used from multiple [`Class.Actor`](../classes/Actor.md) scripts (Parallel Luau).

Many of the functions accept an offset in bytes from the start of the buffer.
Offset of `0` from the start of the buffer memory block accesses the first
byte. All offsets, counts and sizes should be non-negative integer numbers. If
the bytes that are accessed by any read or write operation are outside the
buffer memory, an error is thrown.

The `read` and `write` methods that work with integers and floats use
[little-endian](https://en.wikipedia.org/wiki/Endianness) encoding.

## Functions

### buffer.create

Creates a buffer.

Creates a buffer of the requested size with all bytes initialized to `0`.
A size of `0` creates an empty buffer, where every read or write is out of
bounds. A negative size raises an error. Size limit is 1 GiB, or
1,073,741,824 bytes. Keep in mind that larger buffers might fail to
allocate if device is running low on memory.

- **Code samples:** buffer-create

**Parameters**

- `size` (`number`) — Size of the buffer in bytes. Must be a non-negative integer.

**Returns**

- `buffer` — A new buffer of the requested size with all bytes initialized to zero.

### buffer.fromstring

Creates a buffer from a string.

Creates a buffer initialized to the contents of the string. The size of
the buffer equals the length of the string.

- **Code samples:** buffer-fromstring

**Parameters**

- `str` (`string`) — The string whose bytes initialize the new buffer.

**Returns**

- `buffer` — A new buffer containing a copy of the string's bytes.

### buffer.tostring

Converts a buffer to a string.

Returns the buffer data as a string.

- **Code samples:** buffer-tostring

**Parameters**

- `b` (`buffer`) — The buffer to convert.

**Returns**

- `string` — A string containing all bytes from the buffer.

### buffer.len

Returns the size of the buffer in bytes.

Returns the size of the buffer in bytes.

- **Code samples:** buffer-len

**Parameters**

- `b` (`buffer`) — The buffer to get the size of.

**Returns**

- `number` — The size of the buffer in bytes.

### buffer.readbits

Reads a range of bits into an unsigned integer from the buffer based on a
specific `bitCount` integer from `0` to `32`, inclusive.

Reads a range of bits into an unsigned integer from the buffer based on a
specific `bitCount` integer from `0` to `32`, inclusive. For example:

- `buffer.readbits(b, 0, 8)` is equivalent to
  `Library.buffer.readu8(b, 0)`.
- `buffer.readbits(b, 0, 16)` is equivalent to
  `Library.buffer.readu16(b, 0)`.
- `buffer.readbits(b, 0, 32)` is equivalent to
  `Library.buffer.readu32(b, 0)`.
- `buffer.readbits(b, 0, 24)` reads 24 bits from the buffer.

Note that `0` bit width is supported only to not error in generalized
cases where bit count is dynamic, and reading 0 bits returns `0`. Also
note that, since the max size of the buffer is 1&nbsp;GB, `bitOffset`
cannot be handled as a 32‑bit integer number like byte offset in other
buffer functions.

- **Code samples:** buffer-readbits

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `bitOffset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `bitCount` (`number`) — Integer bit count to read. Error is thrown if this value is not in range of `0` to `32`, inclusive.

**Returns**

- `number` — The unsigned integer value read from the specified bits.

### buffer.readi8

Reads an 8-bit signed integer from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as an
8-bit signed integer and converting it into a number.

- **Code samples:** buffer-readi8

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 8-bit signed integer at the given offset.

### buffer.readu8

Reads an 8-bit unsigned integer from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as an
8-bit unsigned integer and converting it into a number.

- **Code samples:** buffer-readu8

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 8-bit unsigned integer at the given offset.

### buffer.readi16

Reads a 16-bit signed integer from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as a
16-bit signed integer and converting it into a number.

- **Code samples:** buffer-readi16

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 16-bit signed integer at the given offset.

### buffer.readu16

Reads a 16-bit unsigned integer from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as a
16-bit unsigned integer and converting it into a number.

- **Code samples:** buffer-readu16

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 16-bit unsigned integer at the given offset.

### buffer.readi32

Reads a 32-bit signed integer from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as a
32-bit signed integer and converting it into a number.

- **Code samples:** buffer-readi32

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 32-bit signed integer at the given offset.

### buffer.readu32

Reads a 32-bit unsigned integer from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as a
32-bit unsigned integer and converting it into a number.

- **Code samples:** buffer-readu32

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 32-bit unsigned integer at the given offset.

### buffer.readf32

Reads a 32-bit floating-point value from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as a
32-bit floating-point value and converting it into a number. If the
floating-point value matches any bit patterns that represent `NaN` (not a
number), the returned value may be converted to a different quiet `NaN`
representation.

- **Code samples:** buffer-readf32

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 32-bit floating-point number at the given offset.

### buffer.readvectorf32x2

Reads two 32-bit floating-point values from the buffer into a vector.

Reads two contiguous 32-bit floating-point values from the buffer and
returns them as the `X` and `Y` components of a vector. The `Z` component
is set to `0`.

- **Code samples:** buffer-readvectorf32x2

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `vector` — A vector containing the two values read from the buffer. The third component is zero.

### buffer.readvectorf32x3

Reads three 32-bit floating-point values from the buffer into a vector.

Reads three contiguous 32-bit floating-point values from the buffer and
returns them as the `X`, `Y`, and `Z` components of a vector.

- **Code samples:** buffer-readvectorf32x3

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `vector` — A vector containing the three values read from the buffer.

### buffer.readf64

Reads a 64-bit floating-point value from the buffer.

Reads the data from the buffer by reinterpreting bytes at the offset as a
64-bit floating-point value and converting it into a number. If the
floating-point value matches any bit patterns that represent `NaN` (not a
number), the returned value may be converted to a different quiet `NaN`
representation.

- **Code samples:** buffer-readf64

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.

**Returns**

- `number` — The value of the 64-bit floating-point number at the given offset.

### buffer.writebits

Writes data to the buffer based on a specific `bitCount` integer from `0`
to `32`, inclusive.

Writes data to the buffer based on a specific `bitCount` integer from `0`
to `32`, inclusive. `value` is treated as an unsigned 32‑bit number and
only `bitCount` least significant bits are written.

Note that `0` bit width is supported only to not error in generalized
cases where bit count is dynamic, and writing 0 bits has no effect. Also
note that, since the max size of the buffer is 1&nbsp;GB, `bitOffset`
cannot be handled as a 32‑bit integer number like byte offset in other
buffer functions.

- **Code samples:** buffer-writebits

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `bitOffset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `bitCount` (`number`) — Integer bit count to write. Error is thrown if this value is not in range of `0` to `32`, inclusive.
- `value` (`number`) — Unsigned 32‑bit number. Only `bitCount` least significant bits are written.

**Returns**

- `()`

### buffer.writei8

Writes an 8-bit signed integer to the buffer.

Writes data to the buffer by converting the number into an 8-bit signed
integer and writing a single byte.

- **Code samples:** buffer-writei8

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [-128, 127].

**Returns**

- `()`

### buffer.writeu8

Writes an 8-bit unsigned integer to the buffer.

Writes data to the buffer by converting the number into an 8-bit unsigned
integer and writing a single byte.

- **Code samples:** buffer-writeu8

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [0, 255].

**Returns**

- `()`

### buffer.writei16

Writes a 16-bit signed integer to the buffer.

Writes data to the buffer by converting the number into a 16-bit signed
integer and reinterpreting it as individual bytes.

- **Code samples:** buffer-writei16

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [-32,768, 32,767].

**Returns**

- `()`

### buffer.writeu16

Writes a 16-bit unsigned integer to the buffer.

Writes data to the buffer by converting the number into a 16-bit unsigned
integer and reinterpreting it as individual bytes.

- **Code samples:** buffer-writeu16

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [0, 65,535].

**Returns**

- `()`

### buffer.writei32

Writes a 32-bit signed integer to the buffer.

Writes data to the buffer by converting the number into a 32-bit signed
integer and reinterpreting it as individual bytes.

- **Code samples:** buffer-writei32

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [-2,147,483,648, 2,147,483,647].

**Returns**

- `()`

### buffer.writeu32

Writes a 32-bit unsigned integer to the buffer.

Writes data to the buffer by converting the number into a 32-bit unsigned
integer and reinterpreting it as individual bytes.

- **Code samples:** buffer-writeu32

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [0, 4,294,967,295].

**Returns**

- `()`

### buffer.writef32

Writes a 32-bit floating-point value to the buffer.

Writes data to the buffer by converting the number into a 32-bit
floating-point value and reinterpreting it as individual bytes.

- **Code samples:** buffer-writef32

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — A single-precision floating-point number.

**Returns**

- `()`

### buffer.writevectorf32x2

Writes two vector components as 32-bit floating-point values to the
buffer.

Writes the `X` and `Y` components of a vector as two contiguous 32-bit
floating-point values to the buffer. The `Z` component is not written.

- **Code samples:** buffer-writevectorf32x2

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`vector`) — The vector whose `X` and `Y` components are written to the buffer.

**Returns**

- `()`

### buffer.writevectorf32x3

Writes three vector components as 32-bit floating-point values to the
buffer.

Writes the `X`, `Y`, and `Z` components of a vector as three contiguous
32-bit floating-point values to the buffer.

- **Code samples:** buffer-writevectorf32x3

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`vector`) — The vector whose `X`, `Y`, and `Z` components are written to the buffer.

**Returns**

- `()`

### buffer.writef64

Writes a 64-bit floating-point value to the buffer.

Writes data to the buffer by converting the number into a 64-bit
floating-point value and reinterpreting it as individual bytes.

- **Code samples:** buffer-writef64

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — A double-precision floating-point number.

**Returns**

- `()`

### buffer.readstring

Reads a string from the buffer.

Reads a string of length `count` from the buffer at the specified
`offset`.

- **Code samples:** buffer-readstring

**Parameters**

- `b` (`buffer`) — The buffer to read from.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `count` (`number`) — Length to read.

**Returns**

- `string` — A string of length `count` read from the buffer at the specified offset.

### buffer.writestring

Writes a string to the buffer.

Writes data from a string into the buffer at the specified `offset`. If an
optional `count` is specified, only `count` bytes are taken from the
string.

- **Code samples:** buffer-writestring

**Parameters**

- `b` (`buffer`) — The buffer to write to.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`string`) — Data to write.
- `count` (`number?`) — Number of bytes to take from the string. This value cannot be larger than the string length.

**Returns**

- `()`

### buffer.copy

Copies bytes between buffers.

Copies `count` bytes from `source` starting at offset `sourceOffset` into
the `target` at `targetOffset`.

It's possible for `source` and `target` to be the same. Copying an
overlapping region inside the same buffer acts as if the source region is
copied into a temporary buffer and then that buffer is copied over to the
target.

- **Code samples:** buffer-copy

**Parameters**

- `target` (`buffer`) — Buffer to copy data into.
- `targetOffset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `source` (`buffer`) — Buffer to take the data from.
- `sourceOffset` (`number?`, default `0`) — Offset from the beginning of the buffer memory, starting from `0`.
- `count` (`number?`) — Number of bytes to copy. If omitted, the whole `source` data starting from `sourceOffset` is taken.

**Returns**

- `()`

### buffer.fill

Sets a region of the buffer memory to some 8-bit unsigned integer value.

Sets `count` bytes in the buffer starting at the specified `offset` to
`value`.

- **Code samples:** buffer-fill

**Parameters**

- `b` (`buffer`) — Buffer to write the data into.
- `offset` (`number`) — Offset from the beginning of the buffer memory, starting from `0`.
- `value` (`number`) — An integer number in range [0, 255].
- `count` (`number?`) — Number of bytes to write. If omitted, all bytes after the specified offset are set.

**Returns**

- `()`
