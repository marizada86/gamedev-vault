---
title: "utf8"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/utf8.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/utf8.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/utf8
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e7c53bf7a6b0a6d6c1ba668278ee2973f705796f97367465b48adc5a5beee13b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# utf8

This library provides basic support for `UTF-8` encoding.

- **Kind:** library

## Description

This library provides basic support for `UTF-8` encoding. This library does
not provide any support for Unicode other than the handling of the encoding.
Any operation that needs the meaning of a character, such as character
classification, is outside its scope.

Unless stated otherwise, all functions that expect a byte position as a
parameter assume that the given position is either the start of a byte
sequence or one plus the length of the subject string. As in the string
library, negative indices count from the end of the string.

You can find a large catalog of usable `UTF-8` characters
[here](https://www.w3schools.com/charsets/ref_html_utf8.asp).

## Properties

### utf8.charpattern

The pattern `"[%z\x01-\x7F\xC2-\xF4][\x80-\xBF]*"`, which matches exactly
zero or more UTF-8 byte sequences, assuming that the subject is a valid
UTF-8 string.

The pattern `"[%z\x01-\x7F\xC2-\xF4][\x80-\xBF]*"`, which matches exactly
zero or more UTF-8 byte sequence, assuming that the subject is a valid
UTF-8 string.

- **Type:** `string`
- **Code samples:** utf8-charpattern

## Functions

### utf8.char

Converts zero or more codepoints to UTF-8 byte sequences.

Receives zero or more codepoints as integers, converts each one to its
corresponding UTF-8 byte sequence and returns a string with the
concatenation of all these sequences.

- **Code samples:** utf8-char

**Parameters**

- `codepoints` (`Tuple<int>`) — Zero or more integer codepoints in the range `[0, 0x10ffff]` to encode.

**Returns**

- `string` — A string containing the concatenated UTF-8 byte sequences for each codepoint.

### utf8.codes

Returns an iterator function that iterates over all codepoints in a given
string.

Returns an iterator function that iterates over all codepoints in string
`str`, yielding each one's byte position and codepoint. It raises an error
if it meets any invalid byte sequence.

- **Code samples:** utf8-codes

**Parameters**

- `str` (`string`) — The string to iterate over.

**Returns**

- `function` — The iterator function that, on each call, returns the byte position and codepoint of the next character.
- `string` — The input string (passed as the invariant state to the iterator).
- `int` — The initial control value (`0`) for the iterator.

### utf8.codepoint

Returns the codepoints (as integers) from all codepoints in a given
string.

Returns the codepoints (as integers) from all codepoints in the provided
string (`str`) that start between byte positions `i` and `j` (both
included). The default for `i` is `1` and for `j` is `i`. It raises an
error if it meets any invalid byte sequence.

- **Code samples:** utf8-codepoint

**Parameters**

- `str` (`string`) — The UTF-8 encoded string to extract codepoints from.
- `i` (`int`, default `1`) — The byte position at which to start reading codepoints.
- `j` (`int`, default `i`) — The last byte position at which a codepoint may start. If excluded, this defaults to the value of `i`, so a single codepoint is returned.

**Returns**

- `Tuple<int>` — The codepoints as integers for all characters that start between byte positions `i` and `j`.

### utf8.len

Returns the number of UTF-8 codepoints in a given string.

Returns the number of UTF-8 codepoints in the string `s` that start
between byte positions `i` and `j` (both inclusive). The default for `i`
is `1` and for `j` is `-1`. If it finds any invalid byte sequence, returns
a nil value plus the position of the first invalid byte.

- **Code samples:** utf8-len

**Parameters**

- `s` (`string`) — The UTF-8 encoded string to measure.
- `i` (`int`, default `1`) — The byte position at which to start counting.
- `j` (`int`, default `-1`) — The last byte position at which a codepoint may start.

**Returns**

- `int` — The number of UTF-8 codepoints in the specified range, or `nil` followed by the byte position of the first invalid byte sequence.

### utf8.offset

Returns the position (in bytes) where the encoding of the `n`‑th codepoint
of `s` (counting from byte position `i`) starts.

Returns the position (in bytes) where the encoding of the `n`‑th codepoint
of `s` (counting from byte position `i`) starts. A negative `n` gets
characters before position `i`. The default for `i` is `1` when `n` is
non-negative and `#s + 1` otherwise, so that `utf8.offset(s, -n)` gets the
offset of the `n`‑th character from the end of the string. If the
specified character is neither in the subject nor right after its end, the
function returns `nil`.

- **Code samples:** utf8-offset

**Parameters**

- `s` (`string`) — The UTF-8 encoded string to search within.
- `n` (`int`) — The character offset to seek. Positive values count forward, negative values count backward, and `0` finds the start of the character at byte position `i`.
- `i` (`int`, default `1`) — The byte position from which to start counting. Defaults to `1` when `n` is non-negative and `#s + 1` when `n` is negative.

**Returns**

- `int?` — The byte position where the target codepoint begins, or `nil` if the character is not within the string.

### utf8.graphemes

Returns an iterator function that iterates over the grapheme clusters of a
given string.

Returns an iterator function that iterates the grapheme clusters of the
string, yielding the first and last byte position of each cluster.

- **Code samples:** utf8-graphemes

**Parameters**

- `str` (`string`) — The UTF-8 encoded string to iterate over for grapheme clusters.
- `i` (`number`) — The starting byte position within the string. Negative values count from the end.
- `j` (`number`) — The ending byte position within the string. Negative values count from the end.

**Returns**

- `function` — An iterator function that returns the start and end byte positions of each grapheme cluster.

### utf8.nfcnormalize

Converts the input string to Normal Form C.

Converts the input string to Normal Form C, which tries to convert
decomposed characters into composed characters.

- **Code samples:** utf8-nfcnormalize

**Parameters**

- `str` (`string`) — The UTF-8 encoded string to normalize.

**Returns**

- `string` — The NFC-normalized string with decomposed characters composed into their precomposed equivalents.

### utf8.nfdnormalize

Converts the input string to Normal Form D.

Converts the input string to Normal Form D, which tries to break up
composed characters into decomposed characters.

- **Code samples:** utf8-nfdnormalize

**Parameters**

- `str` (`string`) — The string to convert.

**Returns**

- `string` — The NFD-normalized string with precomposed characters decomposed into their component parts.
