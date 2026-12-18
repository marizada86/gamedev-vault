---
title: "table"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/table.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/table.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/table
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 22296779491e4352a772b55e85d9d52b0990a3a88515fc07e818dc8e94905912
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# table

A library of table functions.

- **Kind:** library

## Description

This library provides generic functions for table/array manipulation,
providing all its functions inside the global [`Library.table`](table.md) variable. Most
functions in the [`Library.table`](table.md) library assume that the table represents an
array or a list. For these functions, the "length" of a table means the result
of the length operator.

## Functions

### table.clear

Sets all keys in the given table to `nil`.

Sets the value for all keys within the given table to `nil`. This causes
the `#` operator to return `0` for the given table. The allocated capacity
of the table's array portion is maintained, which allows for efficient
re-use of the space.

This function does not delete/destroy the table provided to it. This
function is meant to be used specifically for tables that are to be
re-used.

- **Code samples:** table-clear

**Parameters**

- `table` (`table`) — The table whose keys will be cleared.

**Returns**

- `()`

### table.clone

Returns a shallow copy of the provided table.

Returns an unfrozen shallow copy of the provided table.

- **Code samples:** table-clone

**Parameters**

- `t` (`table`) — The table to be cloned.

**Returns**

- `table` — The clone of the provided table.

### table.concat

Returns the given range of table elements as a string where each element
is separated by the given separator.

Given an array where all elements are strings or numbers, returns the
string `t[i] ... sep ... t[i+1] ... sep ... t[j]`. The default value for
sep is an empty string, the default for `i` is 1, and the default for `j`
is #t. If i is greater than `j`, returns the empty string.

- **Code samples:** table-concat

**Parameters**

- `t` (`Array`) — The table that will be converted into a string.
- `sep` (`string`) — The string that will be concatenated between each entry in the table.
- `i` (`int`, default `1`) — The starting index of the table concatenation.
- `j` (`int`) — The ending index of the table concatenation.

**Returns**

- `string` — The concatenated string of table elements joined by the separator.

### table.create

Returns a new table populated with many instances of the specified value.

Creates a table with the array portion allocated to the given `number` of
elements, optionally filled with the given `value`.

If you are inserting into large array-like tables and are certain of a
reasonable upper limit to the number of elements, it's recommended to use
this function to initialize the table. This ensures the table's array
portion of its memory is sufficiently sized, as resizing it can be
expensive. For small quantities this is typically not noticeable.

- **Code samples:** table-create

**Parameters**

- `count` (`number`) — The number of elements to allocate in the array portion of the new table.
- `value` (`Variant`) — The value to fill each element with. If omitted, elements are left as `nil`.

**Returns**

- `table` — A new table with the array portion pre-allocated to `count` elements, filled with `value` if provided.

### table.find

Returns the index of the first occurrence of `needle` within `haystack`
starting from `init`.

Within the given array-like table `haystack`, find the first occurrence of
value `needle`, starting from index `init` or the beginning if not
provided. If the value is not found, `nil` is returned.

A [linear search](https://en.wikipedia.org/wiki/Linear_search) algorithm
is performed.

- **Code samples:** table-find

**Parameters**

- `haystack` (`table`) — The array-like table to search through.
- `needle` (`Variant`) — The value to search for within the table.
- `init` (`number`) — The index at which to begin searching. Defaults to `1`.

**Returns**

- `Variant` — The numeric index of the first occurrence of `needle`, or `nil` if not found.

### table.foreach

Iterates over the provided table, passing the key and value of each
iteration over to the provided function.

Iterates over the provided table, passing the key and value of each
iteration over to the provided function. This function has been deprecated
and is not recommended for use in new code; use a `for` loop instead.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and should not be used in new work. Use a
`for` loop instead.
- **Code samples:** table-foreach

**Parameters**

- `t` (`table`) — The table to be iterated over.
- `f` (`function`) — The function that will be used for the iteration. This function will receive 2 arguments for each iteration, where the 1st argument is the key, and the 2nd argument is the value.

**Returns**

- `()`

### table.foreachi

Similar to [`Library.table.foreach()`](table.md) except index-value pairs are passed
instead of key-value pairs.

This is similar to [`Library.table.foreach()`](table.md) except that index-value pairs
are passed, not key-value pairs. This function has been deprecated and is
not recommended for use in new code; use a `for` loop instead.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and should not be used in new work. Use a
`for` loop instead.
- **Code samples:** table-foreachi

**Parameters**

- `t` (`Array`) — The table to be iterated over.
- `f` (`function`) — The function that will be used for the iteration. This function will receive 2 arguments for each iteration, where the 1st argument is the index, and the 2nd argument is the value.

**Returns**

- `()`

### table.freeze

Makes the given table read-only.

This function makes the given table read-only, effectively "freezing" it
in its current state. Attempting to modify a frozen table throws an error.

This freezing effect is shallow, which means that you can write to a table
within a frozen table. To deep freeze a table, call this function
recursively on all of the descending tables.

- **Code samples:** table-freeze

**Parameters**

- `t` (`table`) — The table to be frozen.

**Returns**

- `table` — The frozen table.

### table.getn

Returns the number of elements in the table passed.

Returns the number of elements in the table passed. This function has been
deprecated and is not recommended for use in new code; use `#t` instead.

- **Tags:** Deprecated
- **Deprecated:** This function is deprecated and should not be used in new work. Use the
`#` length operator instead.
- **Code samples:** table-getn

**Parameters**

- `t` (`Array`) — The table whose size is being measured.

**Returns**

- `number` — The length of the array portion of the table, equivalent to the `#` operator.

### table.insert

Inserts the provided value to the target position of the array.

Inserts `value` into array `t` at position `pos`, shifting up the elements
`t[pos], t[pos+1], ..., t[#t]` by one position. The position must be
between `1` and `#t` (inclusive) for the shift to occur; the value is then
written at `t[pos]`.

- **Code samples:** table-insert

**Parameters**

- `t` (`Array`) — The table that is being appended to.
- `pos` (`number`) — The position at which the value will be inserted.
- `value` (`Variant`) — The value that will be appended to the table.

**Returns**

- `()`

### table.insert

Appends the provided value to the end of the array.

Appends `value` to the end of array `t` at position `#t + 1`. Unlike the
positional overload, no existing elements are shifted, making this the
most efficient way to grow an array by one element.

- **Code samples:** table-insert-2

**Parameters**

- `t` (`Array`) — The table that is being appended to.
- `value` (`Variant`) — The value that will be appended to the table.

**Returns**

- `()`

### table.isfrozen

Returns `true` if the given table is frozen and `false` if it isn't
frozen.

This function returns `true` if the given table is frozen and `false` if
it isn't frozen. You can freeze tables using [`Library.table.freeze()`](table.md).

- **Code samples:** table-isfrozen

**Parameters**

- `t` (`table`) — The table to check.

**Returns**

- `bool` — Whether the table is frozen from [`Library.table.freeze()`](table.md).

### table.maxn

Returns the maximum numeric key of the provided table, or zero if the
table has no numeric keys.

Returns the maximum numeric key of the provided table, or zero if the
table has no numeric keys. Gaps in the table are ignored.

- **Code samples:** table-maxn

**Parameters**

- `t` (`table`) — The table to scan for numeric keys.

**Returns**

- `number` — The largest positive numeric key in the table, or `0` if the table has no numeric keys.

### table.move

Copies the specified range of elements from one table to another.

Copies elements in table `src` from `src[a]` up to `src[b]` into table
`dst` starting at index `t`. Equivalent to the assignment statement
`dst[t], ..., dst[t + (b - a)] = src[a], ..., src[b]`.

The default for `dst` is `src`. The destination range may overlap with the
source range. Returns `dst` for convenience.

- **Code samples:** table-move

**Parameters**

- `src` (`table`) — Source table.
- `a` (`number`) — Start copying at `src[a]`.
- `b` (`number`) — Copy up to and including `src[b]`.
- `t` (`number`) — Copy into `dst[t], ...`.
- `dst` (`table`, default `src`) — Destination table.

**Returns**

- `table` — `dst` for convenience.

### table.pack

Returns a new table containing the provided values.

Returns a new table with all arguments stored into keys 1, 2, etc. and
with a field "n" with the total number of arguments. Note that the
resulting table may not be a sequence.

- **Code samples:** table-pack

**Parameters**

- `values...` (`Variant`) — The values to store sequentially in the new table.

**Returns**

- `table` — A new table with arguments at keys `1` through `n`, plus an `n` field storing the total argument count.

### table.remove

Removes the specified element from the array, shifting later elements down
to fill in the empty space if possible.

Removes from array t the element at position pos, returning the value of
the removed element. When pos is an integer between `1` and `#t`, it
shifts down the elements `t[pos+1], t[pos+2], ..., t[#t]` and erases
element `t[#t]`. If the pos parameter is not provided, pos defaults to the
length of the table removing the last element.

- **Code samples:** table-remove

**Parameters**

- `t` (`Array`) — The table that is having an element removed.
- `pos` (`number`) — The index of the element being removed.

**Returns**

- `Variant` — The value of the element that was removed, or nothing if the position is out of bounds.

### table.sort

Sorts table elements using the provided comparison function or the `<`
operator.

Sorts elements of array t in a given order, from `t[1]` to `t[#t]`. If
`comp` is given, then it must be a function that receives two elements and
returns true when the first element must come before the second in the
final order.

The error `invalid order function for sorting` is thrown if both
`comp(a, b)` and `comp(b, a)` return `true`.

If `comp` is not given, then the standard Luau operator `<` is used
instead.

- **Code samples:** table-sort

**Parameters**

- `t` (`Array`) — The array to sort in place.
- `comp` (`function`, default `nil`) — An optional comparison function to be used when comparing elements in the table. This function receives two elements, and should return true if the first element should be sorted before the second in the final order.

**Returns**

- `()`

### table.unpack

Returns all elements from the given list as a tuple.

Returns the elements from the given list. By default, `i` is 1 and `j` is
the length of `list`.

Note that this same functionality is also provided by the global
[`Global.LuaGlobals.unpack()`](../globals/LuaGlobals.md) function.

- **Code samples:** table-unpack

**Parameters**

- `list` (`table`) — The list of elements to be unpacked.
- `i` (`number`, default `1`) — The index of the first element to unpack.
- `j` (`number`, default `#list`) — The index of the last element to unpack.

**Returns**

- `Tuple` — The elements `list[i], list[i+1], ..., list[j]` as individual return values.
