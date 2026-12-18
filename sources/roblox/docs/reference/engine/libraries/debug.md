---
title: "debug"
tags:
  - roblox
  - roblox/api/library
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/libraries/debug.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/libraries/debug.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/libraries/debug
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9975c62772b11ca438b7ffe34504a3e0d8bcf3f17d1c0a9064eeb2ecead467f0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# debug

This library provides functions useful for debugging and profiling code.

- **Kind:** library

## Description

Provides a few basic functions for debugging code in Roblox. Unlike the
[`Library.debug`](debug.md) library found in Lua natively, this version has been heavily
sandboxed.

## Functions

### debug.traceback

Returns a string of undefined format that describes the current function
call stack.

Returns a traceback of the current function call stack as a string; in
other words, a description of the functions that have been called up to
this point. During debugging, this behaves like an error stack trace but
does not stop execution of the script.

The `level` parameter specifies what level of the call stack to consider,
with `1` (the default, and what `0` also gives) being the function that
called [`Library.debug.traceback()`](debug.md), `2` being the function that called
that function, and so on. The traceback lists the chosen frame and every
frame above it. See the code sample for an example of sequential function
calls.

Note that this function will often return inaccurate results (compared to
the original source code) and that the format of the returned traceback
may change at any time. You should **not** parse the return value for
specific information such as script names or line numbers.

The code sample includes sequential function calls; `fnB()` is called, and
it calls `fnA()` which then calls [`Library.debug.traceback()`](debug.md).

- **Code samples:** debug-traceback

**Parameters**

- `message` (`string`) — The first line of the returned string.
- `level` (`number`, default `1`) — The frame to start the traceback at. The traceback lists that frame and every caller above it.

**Returns**

- `string` — Traceback of the current function call stack.

### debug.traceback

Returns a string of undefined format that describes the current function
call stack.

Returns a traceback of the current function call stack as a string; in
other words, a description of the functions that have been called up to
this point. During debugging, this behaves like an error stack trace but
does not stop execution of the script.

The `level` parameter specifies what level of the call stack to consider,
with `1` (the default, and what `0` also gives) being the function the
coroutine is suspended in, `2` being the function that called that
function, and so on. The traceback lists the chosen frame and every frame
above it. See the code sample for an example with a coroutine.

Note that this function will often return inaccurate results (compared to
the original source code) and that the format of the returned traceback
may change at any time. You should **not** parse the return value for
specific information such as script names or line numbers.

The code sample inspects a coroutine that is suspended inside a nested
call.

- **Code samples:** debug-traceback-2

**Parameters**

- `thread` (`thread`) — A thread as returned by [`Library.coroutine.create()`](coroutine.md).
- `message` (`string`) — The first line of the returned string.
- `level` (`number`, default `1`) — The frame to start the traceback at. The traceback lists that frame and every caller above it.

**Returns**

- `string` — Traceback of the current function call stack.

### debug.info

Returns information about the function at the given level of the current
thread's call stack.

Allows programmatic inspection of the call stack. This function differs
from [`Library.debug.traceback()`](debug.md) in that it guarantees the format of the
data it returns. This is useful for general logging and filtering purposes
as well as for sending the data to systems expecting structured input,
such as crash aggregation.

Note that this function is similar to
[debug.getinfo](https://www.lua.org/pil/23.1.html), an unavailable part of
the standard Lua library which serves a similar purpose.

- **Code samples:** debug-info

**Parameters**

- `level` (`number`) — Determines at what level of the call stack the information returned should describe. A value of `1` represents the function which is calling [`Library.debug.info()`](debug.md), a value of `2` represents the function that called that function, and so on. A value of `0` represents [`Library.debug.info()`](debug.md) itself.
- `options` (`string`) — A string that describes what the returned information should represent. It must only contain 0 or 1 instances of the characters `slnaf`, each representing a piece of information: - `s` ([string](/luau/strings.md)) — The function source identifier,   equal to the full name of the script the function is defined in. - `l` ([number](/luau/numbers.md)) — The line number of the function   call represented by `level`. - `n` ([string](/luau/strings.md)) — The name of the function; may be   `nil` for anonymous functions and C functions without an assigned   debug name. - `a` ([number](/luau/numbers.md), [boolean](/luau/booleans.md)) —   Arity of the function, which refers to the parameter count and   whether the function is variadic. - `f` ([function](/luau/functions.md)) — The function which was   inspected.

**Returns**

- `Tuple` — One value per character in `options`, in the order they appear: source identifier (`s`), line number (`l`), function name (`n`), parameter count and whether variadic (`a`), or the function itself (`f`).

### debug.info

Returns information about the given function.

Allows programmatic inspection of the call stack. This function differs
from [`Library.debug.traceback()`](debug.md) in that it guarantees the format of the
data it returns. This is useful for general logging and filtering purposes
as well as for sending the data to systems expecting structured input,
such as crash aggregation.

Note that this function is similar to
[debug.getinfo](https://www.lua.org/pil/23.1.html), an unavailable part of
the standard Lua library which serves a similar purpose.

- **Code samples:** debug-info-2

**Parameters**

- `function` (`function`) — The function of the call stack which the information returned should describe.
- `options` (`string`) — A string that describes what the returned information should represent. It must only contain 0 or 1 instances of the characters `slnaf`, each representing a piece of information: - `s` ([string](/luau/strings.md)) — The function source identifier,   equal to the full name of the script the function is defined in. - `l` ([number](/luau/numbers.md)) — The line that `function` is   defined on. - `n` ([string](/luau/strings.md)) — The name of the function; may be   `nil` for anonymous functions and C functions without an assigned   debug name. - `a` ([number](/luau/numbers.md), [boolean](/luau/booleans.md)) —   Arity of the function, which refers to the parameter count and   whether the function is variadic. - `f` ([function](/luau/functions.md)) — The function which was   inspected.

**Returns**

- `Tuple` — One value per character in `options`, in the order they appear: source identifier (`s`), line number (`l`), function name (`n`), parameter count and whether variadic (`a`), or the function itself (`f`).

### debug.info

Traverses the entire stack of target thread and returns a string
containing the call stack of target level details.

Allows programmatic inspection of the call stack. This function differs
from [`Library.debug.traceback()`](debug.md) in that it guarantees the format of the
data it returns. This is useful for general logging and filtering purposes
as well as for sending the data to systems expecting structured input,
such as crash aggregation.

Note that this function is similar to
[debug.getinfo](https://www.lua.org/pil/23.1.html), an unavailable part of
the standard Lua library which serves a similar purpose.

- **Code samples:** debug-info-3

**Parameters**

- `thread` (`thread`) — A thread as returned by [`Library.coroutine.create()`](coroutine.md).
- `level` (`number`) — Determines at what level of the call stack the information returned should describe. A value of `1` represents the function which is calling [`Library.debug.info()`](debug.md), a value of `2` represents the function that called that function, and so on.
- `options` (`string`) — A string that describes what the returned information should represent. It must only contain 0 or 1 instances of the characters `slnaf`, each representing a piece of information: - `s` ([string](/luau/strings.md)) — The function source identifier,   equal to the full name of the script the function is defined in. - `l` ([number](/luau/numbers.md)) — The line number of the function   call represented by `level`. - `n` ([string](/luau/strings.md)) — The name of the function; may be   `nil` for anonymous functions and C functions without an assigned   debug name. - `a` ([number](/luau/numbers.md), [boolean](/luau/booleans.md)) —   Arity of the function, which refers to the parameter count and   whether the function is variadic. - `f` ([function](/luau/functions.md)) — The function which was   inspected.

**Returns**

- `Tuple` — One value per character in `options`, in the order they appear: source identifier (`s`), line number (`l`), function name (`n`), parameter count and whether variadic (`a`), or the function itself (`f`).

### debug.profilebegin

Starts profiling for a label.

Starts profiling for a
[MicroProfiler](/performance-optimization/microprofiler/index.md) label.

- **Code samples:** debug-profilebegin

**Parameters**

- `label` (`string`) — The text that this [MicroProfiler](/performance-optimization/microprofiler/index.md) label displays.

**Returns**

- `()`

### debug.profileend

Stops profiling for the most recent label that
[`Library.debug.profilebegin()`](debug.md) opened.

Stops profiling for the most recent
[MicroProfiler](/performance-optimization/microprofiler/index.md) label
that [`Library.debug.profilebegin()`](debug.md) opened.

- **Code samples:** debug-profileend

**Returns**

- `()`

### debug.getmemorycategory

Returns the name of the current thread's active memory category.

Returns the name of the current thread's active memory category.

- **Code samples:** debug-getmemorycategory

**Returns**

- `string` — The current thread's active memory category.

### debug.setmemorycategory

Assigns a custom tag to the current thread's memory category.

Assigns a custom tag name to the current thread's memory category in the
[Developer Console](/studio/developer-console.md). Useful for analyzing
memory usage of multiple threads in the same script which would otherwise
be grouped together under the same tag/name. Returns the name of the
current thread's previous memory category.

- **Code samples:** debug-setmemorycategory

**Parameters**

- `tag` (`string`) — The custom name to assign to the current thread's memory category in the Developer Console.

**Returns**

- `string` — The current thread's previous memory category.

### debug.resetmemorycategory

Resets the tag assigned by [`Library.debug.setmemorycategory()`](debug.md) to the
automatically assigned value (typically, the script name).

Resets the tag assigned by [`Library.debug.setmemorycategory()`](debug.md) to the
automatically assigned value (typically, the script name).

- **Code samples:** debug-resetmemorycategory

**Returns**

- `()`

### debug.dumpcodesize

Displays a table of native code size of individual functions and scripts.

Displays a table of native code size of individual functions and scripts.
This function is only available in the Command Bar in Studio, and raises
an error when called from anywhere else. It prints a "Native Code Size
Analysis" report to the Output window. The report starts with the number
of scripts and functions, the memory used, and the code size limit. It
then has one table for each script that opted into native code generation
with `--!native`, listing each function with its line, its native code
size and that size as a percentage of the limit, largest first. If no
native script has compiled, it prints a message saying so instead. More
details can be found on the
[Native Code Generation](/luau/native-code-gen.md) page.

- **Code samples:** debug-dumpcodesize

**Returns**

- `()`
