---
title: "string"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/string.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/string.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/string
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8c6db4a88c9c94e85a18ade945651205dfdb3c752e8ac9b8df31e81eb62b8826
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# string

Provides generic functions to manipulate strings.

- **Kind:** library

## Description

The string library provides generic functions to manipulate strings, such as
to extract substrings or match patterns. You can access the string library by
the global [`Library.string`](string.md) library.

See
[String pattern reference](../../../luau/strings.md#string-pattern-reference)
for details on using [`Library.string.match()`](string.md), [`Library.string.gmatch()`](string.md), and
[`Library.string.gsub()`](string.md) to find (and replace) substrings.

## Functions

### string.byte

Returns the internal numerical codes of the characters
`s[i], s[i+1], ..., s[j]`. The default value for `i` is `1`; the default
value for `j` is `i`. These indices are corrected following the same rules
of function string.sub.

Returns the internal numerical codes of the characters
`s[i], s[i+1], ..., s[j]`. The default value for `i` is 1; the default
value for `j` is `i`. These indices are corrected following the same rules
of function [`Library.string.sub()`](string.md).

Numerical codes correspond to single-byte character values (`0`-`255`).
The function returns one number per character in the specified range, so
calling it on a multi-character slice yields multiple return values. If
the resolved range is empty (start index greater than end index after
adjustment), no values are returned.

- **Code samples:** string-byte

**Parameters**

- `s` (`string`) — The string to extract byte values from.
- `i` (`number`, default `1`) — The starting index of the range of characters to convert.
- `j` (`number`, default `i`) — The ending index of the range of characters to convert.

**Returns**

- `int` — The numerical byte values (`0`-`255`) of each character in the specified range.

### string.char

Receives zero or more integers and returns a string with length equal to
the number of arguments, in which each character has the internal
numerical code equal to its corresponding argument.

Receives zero or more integers and returns a string with length equal to
the number of arguments, in which each character has the internal
numerical code equal to its corresponding argument.

Each integer must be in the range `[0, 255]`; values outside that range
raise an error. This is the inverse of [`Library.string.byte()`](string.md).

- **Code samples:** string-char

**Parameters**

- `...` (`int`) — Zero or more integers in the range `[0, 255]`, each representing a byte value.

**Returns**

- `string` — A string whose length equals the number of arguments, with each byte set to the corresponding integer value.

### string.find

Looks for the first match of pattern in the string `s` and returns the
indices of `s` where the occurrence starts and ends.

Searches for the first occurrence of a pattern in a string and returns the
start and end indices of the match. If no match is found, it returns
`nil.` You can specify where to start the search using the optional `init`
parameter which defaults to `1` and can be negative. An optional `plain`
parameter turns off pattern matching, so the function performs a plain
substring search; note that if you use `plain`, you must also provide
`init.`

- **Code samples:** string-find

**Parameters**

- `s` (`string`) — The string to search within.
- `pattern` (`string`) — The pattern to search for in given string.
- `init` (`number`, default `1`) — The starting index for the search.
- `plain` (`bool`, default `false`) — If true, turns off pattern matching and performs a plain substring search.

**Returns**

- `number` — The starting index of the match.
- `number` — The ending index of the match.

### string.format

Returns a formatted version of its variable number of arguments following
the description given in its first argument, which must be a string.

Returns a formatted version of its variable number of arguments following
the description given in its first argument, which must be a string.

You can convert variables into user-friendly strings of text using the
[`Library.string.format()`](string.md) function. The function requires the following
format:

`%[flags][width].[precision][specifier]`.

###### Specifiers

The most important part of string formatting is the **specifiers**.

<table>
  <thead>
    <tr>
      <th>Specifier</th>
      <th>Accepts</th>
      <th>Outputs</th>
      <th>Example Output</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>c</code></td>
      <td>integer</td>
      <td></td>
      <td><code>3</code></td>
    </tr>
    <tr>
      <td><code>d</code> or <code>i</code></td>
      <td>integer</td>
      <td>Decimal representation.</td>
      <td><code>321</code></td>
    </tr>
    <tr>
      <td><code>e</code> or <code>E</code></td>
      <td>float</td>
      <td>Scientific notation using <code>e</code> or <code>E</code>.</td>
      <td><code>3.296e2</code><br><code>3.296E2</code></td>
    </tr>
    <tr>
      <td><code>f</code></td>
      <td>float</td>
      <td></td>
      <td><code>3231.1231</code></td>
    </tr>
    <tr>
      <td><code>g</code> or <code>G</code></td>
      <td>float</td>
      <td>The shorter of <code>e</code>/<code>E</code> and <code>f</code>.</td>
      <td><code>3E14</code><br><code>3e14</code></td>
    </tr>
    <tr>
      <td><code>o</code></td>
      <td>integer</td>
      <td>Octal representation.</td>
      <td><code>610</code></td>
    </tr>
    <tr>
      <td><code>q</code></td>
      <td>string</td>
      <td>String in a form suitable to be safely read back by the Luau interpreter. The string is written between double quotes and all double quotes, new lines, embedded zeros, and backslashes are correctly escaped.</td>
      <td><code>"print(\"Hi\")"</code></td>
    </tr>
    <tr>
      <td><code>s</code></td>
      <td>string</td>
      <td></td>
      <td><code>Hello world!</code></td>
    </tr>
    <tr>
      <td><code>u</code></td>
      <td>integer</td>
      <td>Decimal representation.</td>
      <td><code>3131</code></td>
    </tr>
    <tr>
      <td><code>x</code> or <code>X</code></td>
      <td>integer</td>
      <td>Hexadecimal representation.</td>
      <td><code>7fa</code><br><code>7FA</code></td>
    </tr>
    <tr>
      <td><code>*</code></td>
      <td>any</td>
      <td>Equivalent to <code>s</code> but accepts any variable by converting it to a string using <code>Global.LuaGlobals.tostring()</code>.</td>
      <td><code>table: 0x0123456789abcdef</code></td>
    </tr>
    <tr>
      <td><code>%</code></td>
      <td></td>
      <td><code>%</code> followed by another <code>%</code> will return the <code>%</code> sign itself.</td>
      <td><code>%</code></td>
    </tr>
  </tbody>
</table>

###### Flags

<table>
<thead>
  <tr>
    <th>Flag</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td><code>-</code></td>
    <td>Left-justify the given field width (see <b>Width</b> below). Right justification is the default.</td>
  </tr>
  <tr>
    <td><code>+</code></td>
    <td>Forces a <code>+</code> sign to precede a number. Has no effect on negative numbers.</td>
  </tr>
  <tr>
    <td>(space)</td>
    <td>One blank space is inserted before a positive number, while negative numbers are unaffected. This is useful for making positive and negative numbers vertically align in a visual stacked list.</td>
  </tr>
  <tr>
    <td><code>#</code></td>
    <td>When used with <code>o</code> and <code>x</code>/<code>X</code>, writes a <code>0</code> (octal) or <code>0x</code>/<code>0X</code> (hex) before values other than zero.<br>When used with <code>e</code>/<code>E</code> and <code>f</code>, forces the output to contain a decimal point, even if no digits would follow (by default, no decimal point is written if no digits follow).<br>When used with <code>g</code> or <code>G</code>, the result is the same as with <code>e</code> or <code>E</code> but trailing zeros are not removed.</td>
  </tr>
  <tr>
    <td><code>0</code></td>
    <td>Left-pads the number with zeros instead of empty spaces (see <b>Width</b> below).</td>
  </tr>
</tbody>
</table>

###### Width

<table>
  <thead>
    <tr>
      <th>Width</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>(number)</td>
      <td>Minimum number of characters to return. If the number of characters to be formatted is less than this number, the result is padded with blank spaces.</td>
    </tr>
  </tbody>
</table>

###### Precision

The default precision is <code>1</code>. If you give a period without a
value, the default is <code>0</code>.

<table>
  <thead>
    <tr>
      <th>Precision</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>.</code>(number)</td>
      <td>For integer specifiers (<code>d</code>, <code>i</code>, <code>o</code>, <code>u</code>, <code>x</code>/<code>X</code>), precision specifies the minimum number of digits to be returned. If the value to be formatted is shorter than this number, the result is padded with leading zeros. A precision of <code>0</code> means that no character is written for the value <code>0</code>.<br>For <code>e</code>/<code>E</code> and <code>f</code> specifiers, this is the number of digits to be printed after the decimal point.<br>For <code>g</code>/<code>G</code> specifiers, this is the maximum number of digits (before the <code>e</code>/<code>E</code>, if present).<br>For <code>s</code>, this is the maximum number of characters to be returned.<br>For <code>c</code> and <code>q</code>, this has no effect.</td>
    </tr>
  </tbody>
</table>

- **Code samples:** string-format

**Parameters**

- `formatstring` (`string`) — A string containing format specifiers that control how subsequent arguments are formatted.
- `...` (`string`) — Values to be formatted according to the specifiers in the format string.

**Returns**

- `string` — The format string with each specifier replaced by the formatted representation of the corresponding argument.

### string.gmatch

Returns an iterator function that returns the next captures from pattern
over the string `s` each time it's called.

Returns an iterator function that, each time it is called, returns the
next captures from `pattern` over the string `s`. If the pattern has no
captures, the whole match is returned on each call.

The iterator is typically used in a generic `for` loop. When the pattern
contains capture groups, each call returns the captured substrings as
separate values. An empty match (zero-width) advances past the current
position by one character to avoid an infinite loop.

- **Code samples:** string-gmatch

**Parameters**

- `s` (`string`) — The string to search for pattern matches.
- `pattern` (`string`) — The pattern to match repeatedly against the string.

**Returns**

- `function` — An iterator function that returns the next match (or captures) each time it is called.

### string.gsub

Returns a copy of `s` in which all or the first `n` occurrences of the
pattern are replaced with the given replacement. The second value returned
is the total number of substitutions made.

Short for global substitution. Returns a copy of `s` in which all (or the
first `n`, if given) occurrences of the pattern are substituted (replaced)
with the given `replacement`. The second value returned is the total
number of substitutions made.

The `replacement` can be one of several types, each used differently to
determine the actual string:

- string: The pattern is replaced with the string directly
- table: The string that matched the pattern is looked up in the table as
  a key, and the value (string) is what replaces it, if it exists.
- function: Called with the string that matched the pattern, should return
  the string to replace the matched pattern.

An optional final argument can be provided which specifies the maximum
number of substitutions to make (for example, stop after 2 replacements)

- **Code samples:** string-gsub

**Parameters**

- `s` (`string`) — The string whose occurrences of the given pattern shall be replaced.
- `pattern` (`string`) — The pattern to be matched and replaced.
- `replacement` (`Variant`) — Determines what should replace the occurrence(s) of the given pattern.
- `n` (`number`) — The maximum number of substitutions to make. If omitted, every occurrence is replaced.

**Returns**

- `string` — A copy of `s` with pattern occurrences replaced.
- `number` — The total number of substitutions made.

### string.len

Returns the length of a string.

Returns the number of bytes in the string `s`. Because Luau strings are
byte sequences, this counts bytes rather than Unicode characters or
grapheme clusters. An empty string returns `0`. Embedded null bytes (`\0`)
are included in the count.

- **Code samples:** string-len

**Parameters**

- `s` (`string`) — The string to measure.

**Returns**

- `int` — The number of bytes in the string.

### string.lower

Returns a copy of a string with all uppercase letters changed to
lowercase.

Returns a copy of the string `s` with all uppercase ASCII letters
(`A`-`Z`) changed to their lowercase equivalents (`a`-`z`). Characters
outside the ASCII letter range, including accented or multibyte
characters, are left unchanged.

- **Code samples:** string-lower

**Parameters**

- `s` (`string`) — The string to convert to lowercase.

**Returns**

- `string` — A copy of the string with all uppercase ASCII letters changed to lowercase.

### string.match

Looks for the first match of `pattern` in the string `s`.

Looks for the first match of `pattern` in the string `s`. If the pattern
contains captures, the captured substrings are returned as separate
values; otherwise, the whole match is returned. If no match is found, the
function returns `nil`.

The optional third argument `init` specifies the byte position to start
the search (default `1`). A negative `init` counts from the end of the
string. Unlike [`Library.string.find()`](string.md), this function returns captured
values directly rather than the match indices.

- **Code samples:** string-match

**Parameters**

- `s` (`string`) — The string to search for a pattern match.
- `pattern` (`string`) — The pattern to match against the string.
- `init` (`number`, default `1`) — The byte position at which to start searching.

**Returns**

- `string` — The captured substrings if the pattern contains captures, or the whole match otherwise; `nil` if no match is found.

### string.pack

Returns a binary string containing the provided arguments.

Returns a binary string containing the provided arguments. The first
argument, `format`, determines the way the remaining arguments are packed;
see [here](https://www.lua.org/manual/5.3/manual.html#6.4.2) for options.

- **Code samples:** string-pack

**Parameters**

- `format` (`string`) — A format string that describes the layout and types of the values to pack.
- `...` (`Variant`) — The values to serialize into binary form according to the format string.

**Returns**

- `string` — A binary string containing the arguments packed according to the format string.

### string.packsize

Returns the size in bytes of any string packed with a given description.

Returns the size in bytes of any string packed with a given description.
The sole argument, `format`, determines the way the remaining arguments
are packed, but you cannot use `s` and `z` because they have variable
lengths. See [here](https://www.lua.org/manual/5.3/manual.html#6.4.2) for
options.

- **Code samples:** string-packsize

**Parameters**

- `format` (`string`) — A format string describing the packing layout (must not contain variable-length options `s` or `z`).

**Returns**

- `number` — The total number of bytes that a string packed with the given format would occupy.

### string.rep

Returns a string that is the concatenation of `n` copies of the string
`s`.

Returns a string that is the concatenation of `n` copies of the string
`s`. If `n` is zero or negative, the function returns an empty string. An
error is raised if the resulting string would exceed the maximum string
size.

- **Code samples:** string-rep

**Parameters**

- `s` (`string`) — The string to repeat.
- `n` (`int`) — The number of times to repeat the string.

**Returns**

- `string` — A string formed by concatenating `n` copies of `s`, or an empty string if `n` is zero or negative.

### string.reverse

Returns a string that is the string `s` reversed.

Returns a string that is the string `s` reversed byte-by-byte. Because the
reversal operates on individual bytes, multibyte UTF-8 sequences are not
preserved as valid characters after reversal.

- **Code samples:** string-reverse

**Parameters**

- `s` (`string`) — The string to reverse.

**Returns**

- `string` — A new string with the bytes of `s` in reverse order.

### string.split

Splits a string into parts based on the defined separator character(s),
returning a table of ordered results.

Splits a string into parts based on the defined separator character(s),
returning a table of ordered results.

If an empty "slice" is located, that part will be returned as an empty
string. For instance `string.split("abc||def", "|")` will return a table
with three strings: `"abc"`, `""`, and `"def"`.

Also note that whitespace from the original string will be preserved, for
example `string.split("abc _ def", "_")` will honor the whitespace on both
sides of the `_` separator. By default, the separator character is `,` but
you can specify an alternative character or series of characters.

- **Code samples:** string-split

**Parameters**

- `s` (`string`) — The string to split.
- `separator` (`string`, default `,`) — The separator character(s) to be used for splitting the string.

**Returns**

- `table` — A table of substrings produced by splitting `s` at each occurrence of the separator.

### string.sub

Returns the substring of `s` that starts at `i` and continues until and
including `j`. `i` and `j` can be negative. `i` defaults to `1` and `j`
defaults to `-1`.

Returns the substring of `s` that starts at byte position `i` and
continues until and including byte position `j`. Both `i` and `j` can be
negative: `-1` refers to the last byte, `-2` to the second-to-last, and so
on. The default for `i` is `1` (the beginning) and `j` defaults to `-1`
(the end).

If the resolved `i` is less than `1`, it is corrected to `1`. If `j`
exceeds the string length, it is corrected to the string length. If after
these corrections `i` is greater than `j`, the function returns an empty
string.

- **Code samples:** string-sub

**Parameters**

- `s` (`string`) — The source string to extract a substring from.
- `i` (`int`, default `1`) — The starting byte position of the substring (negative values count from the end).
- `j` (`int`, default `-1`) — The ending byte position of the substring, inclusive (negative values count from the end).

**Returns**

- `string` — The substring from position `i` to `j` inclusive, or an empty string if the range is empty.

### string.unpack

Extracts the values packed in the provided binary string.

Extracts the values packed in the provided binary string based on the
first argument, `format`, which should match the one originally used to
[`pack()`](string.md) the string; see
[here](https://www.lua.org/manual/5.3/manual.html#6.4.2) for options. The
optional third parameter determines the byte at which the reading starts.

- **Code samples:** string-unpack

**Parameters**

- `format` (`string`) — The format string that describes how the binary data was packed.
- `data` (`string`) — The binary string to unpack values from.
- `readStart` (`number`, default `1`) — The byte position in `data` at which to begin reading.

**Returns**

- `Tuple` — The values packed into the provided binary string, plus the index of the first unread byte.

### string.upper

Returns a copy of a string with all lowercase letters changed to
uppercase.

Returns a copy of the string `s` with all lowercase ASCII letters
(`a`-`z`) changed to their uppercase equivalents (`A`-`Z`). Characters
outside the ASCII letter range, including accented or multibyte
characters, are left unchanged.

- **Code samples:** string-upper

**Parameters**

- `s` (`string`) — The string to convert to uppercase.

**Returns**

- `string` — A copy of the string with all lowercase ASCII letters changed to uppercase.
