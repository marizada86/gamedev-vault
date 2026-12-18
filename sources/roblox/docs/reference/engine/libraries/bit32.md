---
title: "bit32"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/bit32.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/bit32.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/bit32
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0f83f0c6cabd656209823aae54c53da16b304b9d7fe9283989398466be94c3c2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# bit32

A library of functions to perform bitwise operations.

- **Kind:** library

## Description

This library provides functions to perform bitwise operations.

###### Number Limitations

This library treats numbers as unsigned 32-bit integers; numbers will be
converted to this before being used (see image below). Numbers with decimal
numbers are rounded to the nearest whole number.

*[image not included: 32-bit integer conversion (in hexadecimal)]*

## Functions

### bit32.arshift

Returns a number after its bits have been arithmetically shifted to the
right by a given displacement.

Returns the number `x` shifted `disp` bits to the right. The number `disp`
may be any representable integer. Negative displacements shift to the
left.

This shift operation is what is called arithmetic shift. Vacant bits on
the left are filled with copies of the higher bit of `x`; vacant bits on
the right are filled with zeros. In particular, displacements with
absolute values higher than 31 result in zero or 0xFFFFFFFF (all original
bits are shifted out).

- **Code samples:** bit32-arshift

**Parameters**

- `x` (`number`) — The number whose bits shall be shifted.
- `disp` (`number`) — The integer number of bits to shift by.

**Returns**

- `number` — The result of arithmetically shifting `x` by `disp` bits to the right.

### bit32.band

Returns the bitwise AND of all provided numbers.

Returns the bitwise AND of all provided numbers.

Each bit is tested against the following truth table:

<table>
  <thead>
    <tr>
      <th>A</th>
      <th>B</th>
      <th>Output</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0</td>
      <td>0</td>
      <td>0</td>
    </tr>
    <tr>
      <td>1</td>
      <td>0</td>
      <td>0</td>
    </tr>
    <tr>
      <td>0</td>
      <td>1</td>
      <td>0</td>
    </tr>
    <tr>
      <td>1</td>
      <td>1</td>
      <td>1</td>
    </tr>
  </tbody>
</table>

*[image not included: Bitwise AND of 3 numbers]*

- **Code samples:** bit32-band

**Parameters**

- `numbers` (`Tuple`) — The numbers to combine with bitwise AND.

**Returns**

- `number` — The bitwise AND of all provided numbers.

### bit32.bnot

Returns the bitwise negation of a given number.

Returns the bitwise negation of `x`.

*[image not included: Negation of a provided number]*

For any integer `x`, `bit32.bnot(x) == (-1 - x) % 2^32`.

- **Code samples:** bit32-bnot

**Parameters**

- `x` (`number`) — The number to negate.

**Returns**

- `number` — The bitwise negation of `x`.

### bit32.bor

Returns the bitwise OR of all provided numbers.

Returns the bitwise OR of all provided numbers.

Each bit is tested against the following truth table:

<table>
  <thead>
    <tr>
      <th>A</th>
      <th>B</th>
      <th>Output</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0</td>
      <td>0</td>
      <td>0</td>
    </tr>
    <tr>
      <td>1</td>
      <td>0</td>
      <td>1</td>
    </tr>
    <tr>
      <td>0</td>
      <td>1</td>
      <td>1</td>
    </tr>
    <tr>
      <td>1</td>
      <td>1</td>
      <td>1</td>
    </tr>
  </tbody>
</table>

*[image not included: Bitwise OR of 3 numbers]*

- **Code samples:** bit32-bor

**Parameters**

- `numbers` (`Tuple`) — The numbers to combine with bitwise OR.

**Returns**

- `number` — The bitwise OR of all provided numbers.

### bit32.btest

Returns a boolean describing whether the bitwise and of its operands is
different from zero.

Returns `true` if the bitwise AND of all its operands is different from
zero, `false` otherwise. This is functionally equivalent to
`bit32.band(...) ~= 0` but returns a boolean directly without the
intermediate number.

This function is useful for testing whether one or more specific bits are
set in a value. You can check whether a particular flag is active in a
bitmask. When called with more than two arguments, all values are ANDed
together before the zero-test.

- **Code samples:** bit32-btest

**Parameters**

- `numbers` (`Tuple`) — The numbers to test with bitwise AND.

**Returns**

- `bool` — True if the bitwise AND of all operands is non-zero, false otherwise.

### bit32.bxor

Returns the bitwise XOR of all provided numbers.

Returns the bitwise XOR of all provided numbers.

Each bit is tested against the following truth table:

<table>
  <thead>
    <tr>
      <th>A</th>
      <th>B</th>
      <th>Output</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0</td>
      <td>0</td>
      <td>0</td>
    </tr>
    <tr>
      <td>1</td>
      <td>0</td>
      <td>1</td>
    </tr>
    <tr>
      <td>0</td>
      <td>1</td>
      <td>1</td>
    </tr>
    <tr>
      <td>1</td>
      <td>1</td>
      <td>0</td>
    </tr>
  </tbody>
</table>

*[image not included: Bitwise XOR of 3 numbers]*

- **Code samples:** bit32-bxor

**Parameters**

- `numbers` (`Tuple`) — The numbers to combine with bitwise XOR.

**Returns**

- `number` — The bitwise XOR of all provided numbers.

### bit32.byteswap

Returns the given number with the order of the bytes swapped.

Reverses the byte order of the 32-bit unsigned integer representation of
`x`. The four bytes are rearranged so that the most-significant byte
becomes the least-significant byte and vice versa, converting between
big-endian and little-endian representations.

This is useful when reading or writing binary data that uses a different
byte order (endianness) than expected, such as network protocols or file
formats that store multi-byte integers in big-endian order.

- **Code samples:** bit32-byteswap

**Parameters**

- `x` (`number`) — The number whose bytes to swap.

**Returns**

- `number` — The number with its byte order reversed.

### bit32.countlz

Returns the number of consecutive zero bits in the 32-bit representation
of the provided number starting from the left-most (most significant) bit.

Returns the number of consecutive zero bits in the 32-bit representation
of the provided number starting from the left-most (most significant) bit.
Returns 32 if the provided number is zero.

- **Code samples:** bit32-countlz

**Parameters**

- `n` (`number`) — The number to count leading zeros in.

**Returns**

- `number` — The count of consecutive zero bits from the most significant bit, or 32 if `n` is zero.

### bit32.countrz

Returns the number of consecutive zero bits in the 32-bit representation
of the provided number starting from the right-most (least significant)
bit.

Returns the number of consecutive zero bits in the 32-bit representation
of the provided number starting from the right-most (least significant)
bit. Returns 32 if the provided number is zero.

- **Code samples:** bit32-countrz

**Parameters**

- `n` (`number`) — The number to count trailing zeros in.

**Returns**

- `number` — The count of consecutive zero bits from the least significant bit, or 32 if `n` is zero.

### bit32.extract

Extract a range of bits from a number and return them as an unsigned
number.

Returns the unsigned number formed by the bits `field` to
`field + width - 1` from `n`. Bits are numbered from 0 (least significant)
to 31 (most significant). The default for `width` is 1.

For any valid `field` and `width`, this operation is equivalent to
`bit32.band(bit32.rshift(n, field), 2^width - 1)`. `field` must be in the
range `[0, 31]`, and `width` must be in the range `[1, 32 - field]`.
Values outside those ranges raise an error.

- **Code samples:** bit32-extract

**Parameters**

- `n` (`number`) — The number to extract bits from.
- `field` (`number`) — The zero-based position of the least significant bit to extract.
- `width` (`number`, default `1`) — The number of bits to extract.

**Returns**

- `number` — The unsigned number formed by the extracted bit range.

### bit32.replace

Return a copy of a number with a range of bits replaced by a given value.

Returns a copy of `n` with the bits `field` to `field + width - 1`
replaced by the value `v`. See [`Library.bit32.extract()`](bit32.md) for details about
`field` and `width`.

- **Code samples:** bit32-replace

**Parameters**

- `n` (`number`) — The number in which to replace bits.
- `v` (`number`) — The replacement value to insert into the bit range.
- `field` (`number`) — The zero-based position of the least significant bit to replace.
- `width` (`number`, default `1`) — The number of bits to replace.

**Returns**

- `number` — A copy of `n` with the specified bit range replaced by `v`.

### bit32.lrotate

Returns a number after its bits have been rotated to the left by a given
number of times.

Returns the number `x` rotated `disp` bits to the left. The number `disp`
may be any representable integer. For any valid displacement, the
following identity holds:
`bit32.lrotate(x, disp) == bit32.lrotate(x, disp % 32)`.

In particular, negative displacements rotate to the right.

- **Code samples:** bit32-lrotate

**Parameters**

- `x` (`number`) — The number whose bits to rotate.
- `disp` (`number`) — The number of bit positions to rotate left.

**Returns**

- `number` — The result of rotating `x` left by `disp` bits.

### bit32.lshift

Returns a number whose bits have been logically shifted to the left by a
given displacement.

Returns the number `x` shifted `disp` bits to the left. The number `disp`
may be any representable integer. Negative displacements shift to the
right. In any direction, vacant bits are filled with zeros. In particular,
displacements with absolute values higher than 31 result in zero (all bits
are shifted out).

*[image not included: Number shifted 3 to the left]*

For positive displacements, the following equality holds:
`bit32.lshift(b, disp) == (b * 2^disp) % 2^32`.

- **Code samples:** bit32-lshift

**Parameters**

- `x` (`number`) — The number whose bits to shift.
- `disp` (`number`) — The number of bit positions to shift left.

**Returns**

- `number` — The result of logically shifting `x` left by `disp` bits.

### bit32.rrotate

Returns a number after its bits have been rotated to the right by a given
number of times.

Returns the number `x` rotated `disp` bits to the right. The number `disp`
may be any representable integer.

For any valid displacement, the following identity holds:
`bit32.rrotate(x, disp) == bit32.rrotate(x, disp % 32)`.

In particular, negative displacements rotate to the left.

- **Code samples:** bit32-rrotate

**Parameters**

- `x` (`number`) — The number whose bits to rotate.
- `disp` (`number`) — The number of bit positions to rotate right.

**Returns**

- `number` — The result of rotating `x` right by `disp` bits.

### bit32.rshift

Returns a number whose bits have been logically shifted to the right by a
given displacement.

Returns the number `x` shifted `disp` bits to the right. The number `disp`
may be any representable integer. Negative displacements shift to the
left. In any direction, vacant bits are filled with zeros. In particular,
displacements with absolute values higher than 31 result in zero (all bits
are shifted out).

*[image not included: Number shifted 3 to the right]*

For positive displacements, the following equality holds:
`bit32.rshift(b, disp) == (b % 2^32 / 2^disp) // 1`.

This shift operation is what is called logical shift.

- **Code samples:** bit32-rshift

**Parameters**

- `x` (`number`) — The number whose bits to shift.
- `disp` (`number`) — The number of bit positions to shift right.

**Returns**

- `number` — The result of logically shifting `x` right by `disp` bits.
