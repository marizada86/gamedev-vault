---
title: "Luau globals"
tags:
  - roblox
  - roblox/api/global
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/globals/LuaGlobals.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/globals/LuaGlobals.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/globals/LuaGlobals
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba07bae249eb3fe537366d3b3d5cf56daa465a26a0abb49322082e3eff8d8650
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Luau globals

A list of functions and variables that are native to Luau.

- **Kind:** global

## Description

The following is a list of functions and variables that are native to Luau.
These functions can be used in a standard installation of both
[Luau](https://luau.org) and [Lua 5.1.4](https://www.lua.org/manual/5.1/),
though there are some differences in how some of these work on Roblox.

## Properties

### _G

A table that is shared between all scripts of the same context level.

A table that is shared between all scripts of the same context level. Any
value written to `_G` from one script is visible to every other script at
that same context level, which makes it a simple way to share state
between scripts.

Note that relying on `_G` for cross-script communication introduces
ordering dependencies and makes code harder to reason about. Prefer
[`Class.ModuleScript`](../classes/ModuleScript.md) for shared state when possible.

- **Type:** `Array`
- **Code samples:** LuaGlobals-_G

### _VERSION

A global variable that holds a string containing the current interpreter
version.

A global variable (not a function) that holds a string containing the
current interpreter version.

- **Type:** `string`
- **Code samples:** LuaGlobals-_VERSION

## Functions

### assert

Throws an error if the provided `value` resolves to `false` or `nil`.

Throws an error if the provided `value` is `false` or `nil`. If the
assertion passes, it returns all values passed to it.

- **Code samples:** LuaGlobals-assert

**Parameters**

- `value` (`Variant`) — The value that will be asserted against.
- `errorMessage` (`string`, default `assertion failed!`) — The text that will be shown in the error if the assertion fails.

**Returns**

- `Variant` — All values originally passed to `assert` if the assertion succeeds.

### collectgarbage

Performs the specified operation of the garbage collector.

Performs the specified operation of the garbage collector. Note that
Roblox's Luau sandbox only allows the `count` option to be used (the total
memory in use by Luau, in kilobytes), as other options can interfere with
existing processes. Effectively, this makes [`Global.LuaGlobals.gcinfo()`](LuaGlobals.md) a
superior alternative that should be used instead.

- **Tags:** Deprecated
- **Code samples:** LuaGlobals-collectgarbage

**Parameters**

- `operation` (`string`) — The name of the operation that should be performed by the garbage collector.

**Returns**

- `Variant` — The result of the garbage collector operation; for the `count` option, returns the total memory in use in kilobytes.

### error

Halts thread execution and throws an error.

Terminates the last protected function called and outputs `message` as an
error message. If the function containing the error is not called in a
protected function such as `pcall()`, then the script which called the
function will terminate. The error function itself never returns and acts
like a script error.

The `level` argument specifies how to get the error position. With level
`1` (the default), the error position is where the error function was
called. Level 2 points the error to where the function that called error
was called; and so on. Passing a level `0` avoids the addition of error
position information to the message.

- **Code samples:** LuaGlobals-error

**Parameters**

- `message` (`Variant`) — The error message to display.
- `level` (`int`, default `1`) — The level of information that should be printed. Defaults to 1.

**Returns**

- `()`

### gcinfo

Returns the total memory heap size in kilobytes.

Returns the total memory heap size in kilobytes. The number reflects the
current heap consumption from the operating system perspective, which
fluctuates over time as garbage collector frees objects.

- **Code samples:** LuaGlobals-gcinfo

**Returns**

- `number` — The total memory heap size in kilobytes.

### getfenv

Returns the current environment in use by the caller, as a dictionary.

Returns the current environment in use by the caller, as a dictionary.

- If provided with a function, the environment of the function will be
  returned.
- If provided with an integer, [`Global.LuaGlobals.getfenv()`](LuaGlobals.md) will provide
  the environment of the function at the provided stack level: Level 1 is
  the function calling [`Global.LuaGlobals.getfenv()`](LuaGlobals.md). If `stack` is `0`,
  [`Global.LuaGlobals.getfenv()`](LuaGlobals.md) returns the global environment of the
  current script. When using [`Global.LuaGlobals.getfenv()`](LuaGlobals.md) to get the
  current environment of a script, it will return the same table every
  time within the specific thread.

**WARNING:** This function allows uncontrolled change of the
global/function environment and disables script optimizations. Changes to
the environment are not tracked by the script analysis tooling and may
result in missing or incorrect warnings. As a replacement, consider using
[`Library.debug.info()`](../libraries/debug.md) instead.

- **Tags:** Deprecated
- **Deprecated:** This function allows uncontrolled change of the global/function
environment and disables script optimizations. Changes to the environment
are not tracked by the script analysis tooling and may result in missing
or incorrect warnings. As a replacement, consider using
[`Library.debug.info()`](../libraries/debug.md) instead.
- **Code samples:** LuaGlobals-getfenv

**Parameters**

- `stack` (`Variant`, default `1`) — The stack level (int) of the environment to be returned; or the function whose environment will be returned.

**Returns**

- `table` — The environment table of the specified function or stack level.

### getmetatable

Returns the metatable of the given value.

Returns the metatable of the given value `t` if it has one, otherwise
returns `nil`. If `t` does have a metatable, and the `__metatable`
metamethod is set, it returns that value instead.

`t` can be a value of any type, not only a table, and this function
doesn't error when `t` isn't a table. However, it doesn't always return
`nil` for non-table values. Strings and many Roblox types, such as
[`Class.Instance`](../classes/Instance.md), have locked metatables, so this function returns the
string `"The metatable is locked"` for them. To check whether a value uses
a specific metatable, compare the result directly, such as
`getmetatable(value) == MyClass`.

- **Code samples:** LuaGlobals-getmetatable

**Parameters**

- `t` (`Variant`) — The value to fetch the metatable of.

**Returns**

- `Variant` — The metatable of `t`, the value of the `__metatable` metamethod if set, or `nil` if no metatable exists.

### ipairs

Returns an iterator function and the table for use in a for loop.

Returns three values: an iterator function, the table `t` and the number
`0`. Each time the iterator function is called, it returns the next
numerical index-value pair in the table. When used in a generic for-loop,
the return values can be used to iterate over each numerical index in the
table:

- **Code samples:** LuaGlobals-ipairs

**Parameters**

- `t` (`Array`) — A table whose elements are to be iterated over.

**Returns**

- `function` — An iterator function that returns the next index-value pair on each call.
- `Array` — The table `t` passed as the invariant state.
- `int` — The initial control value `0`.

### loadstring

Returns the provided code as a function that can be executed.

Loads Luau code from a string and returns it as a function.

Unlike standard Lua 5.1, Roblox's Luau cannot load the compiled bytecode
using `loadstring()`.

`loadstring()` is disabled by default. For guidance around enabling it,
see [`Class.ServerScriptService`](../classes/ServerScriptService.md).

**WARNING:** This method disables certain Luau optimizations on the
returned function. Extreme caution should be taken when using
[`Global.LuaGlobals.loadstring()`](LuaGlobals.md); if your intention is to allow users to
run code in your experience, make sure to protect the returned function's
environment by using [`Global.LuaGlobals.getfenv()`](LuaGlobals.md) and
[`Global.LuaGlobals.setfenv()`](LuaGlobals.md).

- **Code samples:** LuaGlobals-loadstring

**Parameters**

- `contents` (`string`) — The specified string to be loaded as Luau code.
- `chunkname` (`string`) — An optional chunk name for error messages and debug information. If unspecified, Luau uses the `contents` string.

**Returns**

- `Variant` — The compiled function on success, or `nil` followed by an error message string on failure.

### newproxy

Creates a blank `userdata`, with the option for it to have a metatable.

Creates a blank zero-size `userdata` with the option for it to have a
metatable. If `addMetatable` is `true`, an empty metatable is created and
assigned to the userdata; you can then retrieve it with
[`Global.LuaGlobals.getmetatable()`](LuaGlobals.md) and populate it with metamethods. If
`addMetatable` is `false` or omitted, the userdata has no metatable and
only serves as a unique identity token.

Unlike host-created userdata (Roblox instances), a `newproxy`-created
userdata always reports `"userdata"` from both [`Global.LuaGlobals.type()`](LuaGlobals.md)
and `typeof()`; setting a `__type` metamethod on it does not change the
`typeof()` result.

- **Code samples:** LuaGlobals-newproxy

**Parameters**

- `addMetatable` (`bool`, default `false`) — Whether to attach an empty metatable to the new userdata.

**Returns**

- `userdata` — A new blank userdata, with an empty metatable attached if `addMetatable` is `true`.

### next

An iterator function for use in for loops.

Returns the first key/value pair in the array. If a `lastKey` argument was
specified then returns the next element in the array based on the key that
provided. The order in which the indices are enumerated is not specified,
even for numeric indices. To traverse a table in numeric order, use a
numerical for loop or `ipairs`.

The behavior of next is undefined if, during the traversal, you assign any
value to a non-existent field in the table. You may, however, modify
existing fields. In particular, you may clear existing fields.

- **Code samples:** LuaGlobals-next

**Parameters**

- `t` (`table`) — The array to be traversed.
- `lastKey` (`Variant`, default `nil`) — The last key that was previously retrieved from a call to next.

**Returns**

- `Variant` — The next key in the table, or `nil` if the traversal is complete.
- `Variant` — The value associated with the returned key.

### pairs

Returns an iterator function and the provided table for use in a `for`
loop.

Returns an iterator function, the passed table `t`, and `nil`, so that the
construction will iterate over all key/value pairs of that table when used
in a generic `for` loop:

- **Code samples:** LuaGlobals-pairs

**Parameters**

- `t` (`table`) — An array or dictionary table to iterate over.

**Returns**

- `function` — The `next` function as the iterator.
- `table` — The table `t` passed as the invariant state.
- `Variant` — The initial control value `nil`.

### pcall

Runs the provided function and catches any error it throws, returning the
function's success and its results.

Calls the function `func` with the given arguments in protected mode. This
means that any error inside `func` is not propagated; instead, `pcall()`
catches the error and returns a status code. Its first result is the
status code (a boolean), which is true if the call succeeds without
errors. In such case, `pcall()` also returns all results from the call,
after this first result. In case of any error, `pcall()` returns false
plus the error message.

- **Code samples:** LuaGlobals-pcall

**Parameters**

- `func` (`function`) — The function to be called in protected mode.
- `args` (`Tuple`) — The arguments to send to `func` when executing.

**Returns**

- `bool` — `true` if `func` executed without errors, `false` otherwise.
- `Variant` — All return values of `func` on success, or the error message on failure.

### print

Prints all provided values to the output.

Receives any number of arguments, and prints their values to the output.
`print` is not intended for formatted output, but only as a quick way to
show a value, typically for debugging. For a formatted output, use
[`Library.string.format()`](../libraries/string.md). On Roblox, `print` does not call `tostring`,
but the `__tostring` metamethod still fires if the table has one.

- **Code samples:** LuaGlobals-print

**Parameters**

- `params` (`Tuple`) — Any number of arguments to be outputted.

**Returns**

- `()`

### rawequal

Returns whether `v1` is equal to `v2`, bypassing their metamethods.

Checks whether `v1` is equal to `v2` without invoking the `__eq`
metamethod. The comparison uses primitive equality rules: values of
different types are never equal; `nil` equals only itself; numbers and
vectors are compared by value; booleans are compared by value; and all
reference types (tables, functions, threads, userdata) are compared by
identity (same object in memory).

This is useful when you need to compare two tables or userdata objects
that have an `__eq` metamethod and you want to test whether they are
literally the same object rather than semantically equal.

- **Code samples:** LuaGlobals-rawequal

**Parameters**

- `v1` (`Variant`) — The first variable to compare.
- `v2` (`Variant`) — The second variable to compare.

**Returns**

- `bool` — `true` if `v1` and `v2` are primitively equal without metamethod invocation, `false` otherwise.

### rawget

Gets the real value of `table[index]`, bypassing any metamethods.

Gets the real value of `table[index]` without invoking the `__index`
metamethod. The first argument must be a table; the second can be any
non-`nil` value. If the key does not exist in the table itself, `rawget()`
returns `nil` rather than walking up the metatable chain.

This is useful for inspecting a table's own stored fields when a
metatable-based lookup chain would otherwise intercept the access.

- **Code samples:** LuaGlobals-rawget

**Parameters**

- `t` (`table`) — The table to be referenced.
- `index` (`Variant`) — The index to get from `t`.

**Returns**

- `Variant` — The value stored at `t[index]`, or `nil` if the key does not exist in the table itself.

### rawlen

Returns the length of the string or table, bypassing any metamethods.

Returns the length of a table or string without invoking the `__len`
metamethod. The argument must be a table or string; passing any other type
raises an argument error. For tables, the result is equivalent to what the
`#` operator would return before any metamethod fires; the length of the
array portion as determined by the boundary search. For strings, it
returns the byte count.

- **Code samples:** LuaGlobals-rawlen

**Parameters**

- `t` (`table`) — The table to be referenced.

**Returns**

- `number` — The raw length of the table or string without metamethod invocation.

### rawset

Sets the real value of `table[index]`, bypassing any metamethods.

Sets `table[index]` to `value` without invoking the `__newindex`
metamethod. The first argument must be a table, the second is the key
(must not be `nil`), and the third is the value to assign. Returns the
table itself, which allows chained calls when building tables that have a
`__newindex` guard.

This is the complement of [`Global.LuaGlobals.rawget()`](LuaGlobals.md) for write
operations; use it when you need to bypass a proxy table's write
interception.

- **Code samples:** LuaGlobals-rawset

**Parameters**

- `t` (`table`) — The table to be referenced.
- `index` (`Variant`) — The index to set in `t` to a specified `value`. Must be different from `nil`.
- `value` (`Variant`) — The value to be set to a specified `index` in table `t`.

**Returns**

- `table` — The table `t` that was passed in, allowing chained calls.

### require

Returns the value that was returned by the given ModuleScript, running it
if it has not been run yet.

Runs the supplied [`Class.ModuleScript`](../classes/ModuleScript.md) and returns what the
[`Class.ModuleScript`](../classes/ModuleScript.md) returned (usually a table or a function). If the
[`Class.ModuleScript`](../classes/ModuleScript.md) has not been run yet, it will be executed.

If a string path is provided instead, it is first resolved to a
[`Class.ModuleScript`](../classes/ModuleScript.md) relative to the script that called
[`Global.LuaGlobals.require()`](LuaGlobals.md), mimicking the Unix-like semantics of Luau's
`require()` expression.

Specifically, require-by-string's resolution semantics are as follows:

- Paths with the `./` prefix begin resolution at `script.Parent`.
- Paths with the `../` prefix begin resolution at `script.Parent.Parent`.
- Paths with the `@self/` prefix begin resolution at `script`.
- Paths with the `@game/` prefix begin resolution at `game`.
- Each non-prefix component in a given path corresponds to a child
  instance of the previous component. The exception to this is the `..`
  component, which corresponds to the parent of the previous component.
- If the desired [`Class.ModuleScript`](../classes/ModuleScript.md) is not present at the time that
  [`Global.LuaGlobals.require()`](LuaGlobals.md) is called, the call will fail and throw an
  error. In other words, require-by-string is non-blocking: it does not
  implicitly wait for a [`Class.ModuleScript`](../classes/ModuleScript.md) to be created.

To illustrate this, each pair of [`Global.LuaGlobals.require()`](LuaGlobals.md) expressions
in the example below contains two functionally equivalent calls. Redundant
parentheses have been added to clarify exactly how each path component
maps onto an instance.

Once the return object is created by an **initial**
[`Global.LuaGlobals.require()`](LuaGlobals.md) call of a [`Class.ModuleScript`](../classes/ModuleScript.md), future
[`Global.LuaGlobals.require()`](LuaGlobals.md) calls for the same [`Class.ModuleScript`](../classes/ModuleScript.md) (on
the same side of the client-server boundary) will not run the code again.
Instead, a reference to the **same** return object created by the initial
[`Global.LuaGlobals.require()`](LuaGlobals.md) call will be supplied. This behavior allows
for the sharing of values across different scripts, as multiple
[`Global.LuaGlobals.require()`](LuaGlobals.md) calls from different scripts will reference
the same returned object. If the returned object is a table, any values
stored within the table are shared and accessible by any script requiring
that [`Class.ModuleScript`](../classes/ModuleScript.md).

As noted above, the "object sharing" behavior does not cross the
client-server boundary. This means that if a [`Class.ModuleScript`](../classes/ModuleScript.md) is
accessible to both the client **and** server (such as by being placed in
[`Class.ReplicatedStorage`](../classes/ReplicatedStorage.md)) and [`Global.LuaGlobals.require()`](LuaGlobals.md) is called
from both a [`Class.LocalScript`](../classes/LocalScript.md) as well as a [`Class.Script`](../classes/Script.md), the code in
the [`Class.ModuleScript`](../classes/ModuleScript.md) will be run twice, and the [`Class.LocalScript`](../classes/LocalScript.md)
will receive a distinct return object from the one received by the
[`Class.Script`](../classes/Script.md).

Also note that if the [`Class.ModuleScript`](../classes/ModuleScript.md) the user wants to run has been
uploaded to Roblox (with the instance's name being `MainModule`), it can
be loaded by using the [`Global.LuaGlobals.require()`](LuaGlobals.md) function on the asset
ID of the [`Class.ModuleScript`](../classes/ModuleScript.md), though only on the server.

- **Code samples:** LuaGlobals-require

**Parameters**

- `module` (`ModuleScript | string | number`) — The [`Class.ModuleScript`](../classes/ModuleScript.md) that will be executed to retrieve the return value it provides, or a reference to one (a string path or asset ID).

**Returns**

- `Variant` — What the [`Class.ModuleScript`](../classes/ModuleScript.md) returned (usually a table or a function).

### select

Returns all arguments after the given index.

Returns all arguments after argument number `index`. If negative, it will
return from the end of the argument list.

If the `index` argument is set to `"#"`, the number of arguments that were
passed after it is returned.

- **Code samples:** LuaGlobals-select

**Parameters**

- `index` (`Variant`) — The index of the argument to return all arguments after in `args`. If it's set to `"#"`, the number of arguments that were passed after it is returned.
- `args` (`Tuple`) — A tuple of arguments.

**Returns**

- `Tuple` — All arguments after position `index`, or the count of arguments if `index` is `"#"`.

### setfenv

Sets the given function's environment.

Sets the environment to be used by the given function. `f` can be a
function or a number that specifies the function at that stack level:
Level 1 is the function calling `setfenv()`. `setfenv()` returns the given
function.

If `f` is `0`, then `setfenv()` changes the environment of the running
thread and returns no values.

**WARNING:** This function allows uncontrolled change of the
global/function environment and disables script optimizations. Changes to
the environment are not tracked by the script analysis tooling and may
result in missing or incorrect warnings.

- **Tags:** Deprecated
- **Deprecated:** This function allows uncontrolled change of the global/function
environment and disables script optimizations. Changes to the environment
are not tracked by the script analysis tooling and may result in missing
or incorrect warnings.
- **Code samples:** LuaGlobals-setfenv

**Parameters**

- `f` (`Variant`) — Either a function or a number that specifies the function at that stack level.
- `fenv` (`table`) — The function environment table to set for the specified function.

**Returns**

- `Variant` — The function whose environment was set, or no value if `f` is `0`.

### setmetatable

Sets the given table's metatable.

Sets the metatable for the given table `t` to `newMeta`. If `newMeta` is
`nil`, the metatable of `t` is removed. Finally, this function returns the
table `t` which was passed to it. If `t` already has a metatable whose
`__metatable` metamethod is set, calling this on `t` raises an error.

- **Code samples:** LuaGlobals-setmetatable

**Parameters**

- `t` (`table`) — The table to set the metatable of.
- `newMeta` (`Variant`) — If `nil`, the metatable of the given table `t` is removed. Otherwise, the metatable to set for the given table `t`.

**Returns**

- `table` — The table `t` that was passed in, with its metatable now set to `newMeta`.

### tonumber

Returns the provided value converted to a number, or `nil` if impossible.

Attempts to convert the arg into a number with a specified base to
interpret the value in. If it cannot be converted, this function returns
`nil`.

The base may be any integer between 2 and 36, inclusive. In bases above
10, the letter 'A' (in either upper or lower case) represents 10, 'B'
represents 11, and so forth, with 'Z' representing 35. In base 10 (the
default), the number may have a decimal part, as well as an optional
exponent part. In other bases, only unsigned integers are accepted.

If a string begins with `0x` and a base is not provided, the `0x` is
trimmed and the base is assumed to be 16, or hexadecimal.

- **Code samples:** LuaGlobals-tonumber

**Parameters**

- `arg` (`Variant`) — The object to be converted into a number.
- `base` (`int`, default `10`) — The numerical base to convert `arg` into.

**Returns**

- `Variant` — The numeric value of `arg` in the given base, or `nil` if conversion is not possible.

### tostring

Returns the provided value converted to a string, or `nil` if impossible.

Receives an argument of any type and converts it to a string in a
reasonable format. For complete control of how numbers are converted, use
string.format. If the metatable of `e` has a `__tostring` metamethod, then
it will be called with `e` as the only argument and will return the
result.

- **Code samples:** LuaGlobals-tostring

**Parameters**

- `e` (`Variant`) — The object to be converted into a string.

**Returns**

- `string` — A string representation of `e`, using the `__tostring` metamethod if available.

### type

Returns the basic type of the provided object.

Returns the type of its only argument, coded as a string. The possible
results of this function are `"nil"` (a string, not the value nil),
`"number"`, `"string"`, `"boolean"`, `"table"`, `"vector"`, `"function"`,
`"thread"`, `"userdata"`, and `"buffer"`. The `buffer` and `vector`
primitives are additions from Luau, not from Lua.

- **Code samples:** LuaGlobals-type

**Parameters**

- `v` (`Variant`) — The object to return the type of.

**Returns**

- `string` — The basic type name of `v` as a string (e.g. `"number"`, `"string"`, `"table"`).

### unpack

Returns all elements from the given list as a tuple.

Returns the elements from the given `list` as separate return values,
equivalent to `list[i], list[i+1], ..., list[j]`. By default, `i` is `1`
and `j` is the length of `list` (as defined by the `#` operator). If the
range is empty (`i > j`), no values are returned. An error is raised if
the requested range is too large to fit on the stack.

- **Code samples:** LuaGlobals-unpack

**Parameters**

- `list` (`table`) — The list of elements to be unpacked.
- `i` (`int`, default `1`) — The index of the first element to unpack.
- `j` (`int`, default `#list`) — The index of the last element to unpack.

**Returns**

- `Variant` — The elements `list[i]` through `list[j]` as separate return values.

### xpcall

Similar to [`Global.LuaGlobals.pcall()`](LuaGlobals.md) except it uses a custom error
handler.

This function is similar to [`Global.LuaGlobals.pcall()`](LuaGlobals.md), except that you
can set a new error handler.

`xpcall()` calls function `f` in protected mode, using `err` as the error
handler, and passes a list of arguments. Any error inside `f` is not
propagated; instead, `xpcall()` catches the error, calls the `err`
function with the original error object, and returns a status code. Its
first result is the status code (a boolean), which is true if the call
succeeds without errors. In this case, `xpcall()` also returns all results
from the call, after this first result. In case of any error, `xpcall()`
returns false plus the result from `err`.

Unlike [`Global.LuaGlobals.pcall()`](LuaGlobals.md), the `err` function preserves the stack
trace of function `f`, which can be inspected using [`Library.debug.info()`](../libraries/debug.md)
or [`Library.debug.traceback()`](../libraries/debug.md).

- **Code samples:** LuaGlobals-xpcall

**Parameters**

- `f` (`function`) — The function to be called in protected mode.
- `err` (`function`) — The function to be used as an error handle if xpcall catches an error.
- `args` (`Tuple`) — Additional arguments passed to `f` when it is called.

**Returns**

- `bool` — `true` if `f` executed without errors, `false` otherwise.
- `Variant` — All return values of `f` on success, or the result of `err(errorObject)` on failure.
