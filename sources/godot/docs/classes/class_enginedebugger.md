---
title: "EngineDebugger"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_enginedebugger.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_enginedebugger.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_enginedebugger.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 86c67cb8ab301966d257510292e8a82d87a96e27c960ed47ac572fc5d6f3a5a3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EngineDebugger

**Inherits:** [Object](class_object.md)

Exposes the internal debugger.

## Description

**EngineDebugger** handles the communication between the editor and the running game. It is active in the running game. Messages can be sent/received through it. It also manages the profilers.

## Methods

| \|void\| | [clear_breakpoints](class_enginedebugger.md)() |
| --- | --- |
| \|void\| | [debug](class_enginedebugger.md)(can_continue\: [bool](class_bool.md) = true, is_error_breakpoint\: [bool](class_bool.md) = false) |
| [int](class_int.md) | [get_depth](class_enginedebugger.md)() \|const\| |
| [int](class_int.md) | [get_lines_left](class_enginedebugger.md)() \|const\| |
| [bool](class_bool.md) | [has_capture](class_enginedebugger.md)(name\: [StringName](class_stringname.md)) |
| [bool](class_bool.md) | [has_profiler](class_enginedebugger.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [insert_breakpoint](class_enginedebugger.md)(line\: [int](class_int.md), source\: [StringName](class_stringname.md)) |
| [bool](class_bool.md) | [is_active](class_enginedebugger.md)() |
| [bool](class_bool.md) | [is_breakpoint](class_enginedebugger.md)(line\: [int](class_int.md), source\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_profiling](class_enginedebugger.md)(name\: [StringName](class_stringname.md)) |
| [bool](class_bool.md) | [is_skipping_breakpoints](class_enginedebugger.md)() \|const\| |
| \|void\| | [line_poll](class_enginedebugger.md)() |
| \|void\| | [profiler_add_frame_data](class_enginedebugger.md)(name\: [StringName](class_stringname.md), data\: [Array](class_array.md)) |
| \|void\| | [profiler_enable](class_enginedebugger.md)(name\: [StringName](class_stringname.md), enable\: [bool](class_bool.md), arguments\: [Array](class_array.md) = []) |
| \|void\| | [register_message_capture](class_enginedebugger.md)(name\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md)) |
| \|void\| | [register_profiler](class_enginedebugger.md)(name\: [StringName](class_stringname.md), profiler\: [EngineProfiler](class_engineprofiler.md)) |
| \|void\| | [remove_breakpoint](class_enginedebugger.md)(line\: [int](class_int.md), source\: [StringName](class_stringname.md)) |
| \|void\| | [script_debug](class_enginedebugger.md)(language\: [ScriptLanguage](class_scriptlanguage.md), can_continue\: [bool](class_bool.md) = true, is_error_breakpoint\: [bool](class_bool.md) = false) |
| \|void\| | [send_message](class_enginedebugger.md)(message\: [String](class_string.md), data\: [Array](class_array.md)) |
| \|void\| | [set_depth](class_enginedebugger.md)(depth\: [int](class_int.md)) |
| \|void\| | [set_lines_left](class_enginedebugger.md)(lines\: [int](class_int.md)) |
| \|void\| | [unregister_message_capture](class_enginedebugger.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [unregister_profiler](class_enginedebugger.md)(name\: [StringName](class_stringname.md)) |

----

## Method Descriptions

|void| **clear_breakpoints**() [🔗](class_enginedebugger.md)

Clears all breakpoints.

----

|void| **debug**(can_continue\: [bool](class_bool.md) = true, is_error_breakpoint\: [bool](class_bool.md) = false) [🔗](class_enginedebugger.md)

Starts a debug break in script execution, optionally specifying whether the program can continue based on `can_continue` and whether the break was due to a breakpoint.

----

[int](class_int.md) **get_depth**() |const| [🔗](class_enginedebugger.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the current debug depth.

----

[int](class_int.md) **get_lines_left**() |const| [🔗](class_enginedebugger.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the number of lines that remain.

----

[bool](class_bool.md) **has_capture**(name\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Returns `true` if a capture with the given name is present otherwise `false`.

----

[bool](class_bool.md) **has_profiler**(name\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Returns `true` if a profiler with the given name is present otherwise `false`.

----

|void| **insert_breakpoint**(line\: [int](class_int.md), source\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Inserts a new breakpoint with the given `source` and `line`.

----

[bool](class_bool.md) **is_active**() [🔗](class_enginedebugger.md)

Returns `true` if the debugger is active otherwise `false`.

----

[bool](class_bool.md) **is_breakpoint**(line\: [int](class_int.md), source\: [StringName](class_stringname.md)) |const| [🔗](class_enginedebugger.md)

Returns `true` if the given `source` and `line` represent an existing breakpoint.

----

[bool](class_bool.md) **is_profiling**(name\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Returns `true` if a profiler with the given name is present and active otherwise `false`.

----

[bool](class_bool.md) **is_skipping_breakpoints**() |const| [🔗](class_enginedebugger.md)

Returns `true` if the debugger is skipping breakpoints otherwise `false`.

----

|void| **line_poll**() [🔗](class_enginedebugger.md)

Forces a processing loop of debugger events. The purpose of this method is just processing events every now and then when the script might get too busy, so that bugs like infinite loops can be caught.

----

|void| **profiler_add_frame_data**(name\: [StringName](class_stringname.md), data\: [Array](class_array.md)) [🔗](class_enginedebugger.md)

Calls the `add` callable of the profiler with given `name` and `data`.

----

|void| **profiler_enable**(name\: [StringName](class_stringname.md), enable\: [bool](class_bool.md), arguments\: [Array](class_array.md) = []) [🔗](class_enginedebugger.md)

Calls the `toggle` callable of the profiler with given `name` and `arguments`. Enables/Disables the same profiler depending on `enable` argument.

----

|void| **register_message_capture**(name\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md)) [🔗](class_enginedebugger.md)

Registers a message capture with given `name`. If `name` is "my_message" then messages starting with "my_message:" will be called with the given callable.

The callable must accept a message string and a data array as argument. The callable should return `true` if the message is recognized.

**Note:** The callable will receive the message with the prefix stripped, unlike [EditorDebuggerPlugin._capture()](class_editordebuggerplugin.md). See the [EditorDebuggerPlugin](class_editordebuggerplugin.md) description for an example.

----

|void| **register_profiler**(name\: [StringName](class_stringname.md), profiler\: [EngineProfiler](class_engineprofiler.md)) [🔗](class_enginedebugger.md)

Registers a profiler with the given `name`. See [EngineProfiler](class_engineprofiler.md) for more information.

----

|void| **remove_breakpoint**(line\: [int](class_int.md), source\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Removes a breakpoint with the given `source` and `line`.

----

|void| **script_debug**(language\: [ScriptLanguage](class_scriptlanguage.md), can_continue\: [bool](class_bool.md) = true, is_error_breakpoint\: [bool](class_bool.md) = false) [🔗](class_enginedebugger.md)

Starts a debug break in script execution, optionally specifying whether the program can continue based on `can_continue` and whether the break was due to a breakpoint.

----

|void| **send_message**(message\: [String](class_string.md), data\: [Array](class_array.md)) [🔗](class_enginedebugger.md)

Sends a message with given `message` and `data` array.

----

|void| **set_depth**(depth\: [int](class_int.md)) [🔗](class_enginedebugger.md)

**Experimental:** This method may be changed or removed in future versions.

Sets the current debugging depth.

----

|void| **set_lines_left**(lines\: [int](class_int.md)) [🔗](class_enginedebugger.md)

**Experimental:** This method may be changed or removed in future versions.

Sets the current debugging lines that remain.

----

|void| **unregister_message_capture**(name\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Unregisters the message capture with given `name`.

----

|void| **unregister_profiler**(name\: [StringName](class_stringname.md)) [🔗](class_enginedebugger.md)

Unregisters a profiler with given `name`.
