---
title: "ScriptBacktrace"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scriptbacktrace.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scriptbacktrace.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scriptbacktrace.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3cb2dd6f9a76a5f75f3b841c99f77f28da236a12653735032a4e8b39ce646264
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScriptBacktrace

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A captured backtrace of a specific script language.

## Description

**ScriptBacktrace** holds an already captured backtrace of a specific script language, such as GDScript or C#, which are captured using [Engine.capture_script_backtraces()](class_engine.md).

See [ProjectSettings.debug/settings/gdscript/always_track_call_stacks](class_projectsettings.md) and [ProjectSettings.debug/settings/gdscript/always_track_local_variables](class_projectsettings.md) for ways of controlling the contents of this class.

## Methods

| [String](class_string.md) | [format](class_scriptbacktrace.md)(indent_all\: [int](class_int.md) = 0, indent_frames\: [int](class_int.md) = 4) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_frame_count](class_scriptbacktrace.md)() \|const\| |
| [String](class_string.md) | [get_frame_file](class_scriptbacktrace.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_frame_function](class_scriptbacktrace.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_frame_line](class_scriptbacktrace.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_global_variable_count](class_scriptbacktrace.md)() \|const\| |
| [String](class_string.md) | [get_global_variable_name](class_scriptbacktrace.md)(variable_index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_global_variable_value](class_scriptbacktrace.md)(variable_index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_language_name](class_scriptbacktrace.md)() \|const\| |
| [int](class_int.md) | [get_local_variable_count](class_scriptbacktrace.md)(frame_index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_local_variable_name](class_scriptbacktrace.md)(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_local_variable_value](class_scriptbacktrace.md)(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_member_variable_count](class_scriptbacktrace.md)(frame_index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_member_variable_name](class_scriptbacktrace.md)(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_member_variable_value](class_scriptbacktrace.md)(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_empty](class_scriptbacktrace.md)() \|const\| |

----

## Method Descriptions

[String](class_string.md) **format**(indent_all\: [int](class_int.md) = 0, indent_frames\: [int](class_int.md) = 4) |const| [🔗](class_scriptbacktrace.md)

Converts the backtrace to a [String](class_string.md), where the entire string will be indented by `indent_all` number of spaces, and the individual stack frames will be additionally indented by `indent_frames` number of spaces.

**Note:** Calling [Object.to_string()](class_object.md) on a **ScriptBacktrace** will produce the same output as calling [format()](class_scriptbacktrace.md) with all parameters left at their default values.

----

[int](class_int.md) **get_frame_count**() |const| [🔗](class_scriptbacktrace.md)

Returns the number of stack frames in the backtrace.

----

[String](class_string.md) **get_frame_file**(index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the file name of the call site represented by the stack frame at the specified index.

----

[String](class_string.md) **get_frame_function**(index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the name of the function called at the stack frame at the specified index.

----

[int](class_int.md) **get_frame_line**(index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the line number of the call site represented by the stack frame at the specified index.

----

[int](class_int.md) **get_global_variable_count**() |const| [🔗](class_scriptbacktrace.md)

Returns the number of global variables (e.g. autoload singletons) in the backtrace.

**Note:** This will be non-zero only if the `include_variables` parameter was `true` when capturing the backtrace with [Engine.capture_script_backtraces()](class_engine.md).

----

[String](class_string.md) **get_global_variable_name**(variable_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the name of the global variable at the specified index.

----

[Variant](class_variant.md) **get_global_variable_value**(variable_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the value of the global variable at the specified index.

**Warning:** With GDScript backtraces, the returned [Variant](class_variant.md) will be the variable's actual value, including any object references. This means that storing the returned [Variant](class_variant.md) will prevent any such object from being deallocated, so it's generally recommended not to do so.

----

[String](class_string.md) **get_language_name**() |const| [🔗](class_scriptbacktrace.md)

Returns the name of the script language that this backtrace was captured from.

----

[int](class_int.md) **get_local_variable_count**(frame_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the number of local variables in the stack frame at the specified index.

**Note:** This will be non-zero only if the `include_variables` parameter was `true` when capturing the backtrace with [Engine.capture_script_backtraces()](class_engine.md).

----

[String](class_string.md) **get_local_variable_name**(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the name of the local variable at the specified `variable_index` in the stack frame at the specified `frame_index`.

----

[Variant](class_variant.md) **get_local_variable_value**(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the value of the local variable at the specified `variable_index` in the stack frame at the specified `frame_index`.

**Warning:** With GDScript backtraces, the returned [Variant](class_variant.md) will be the variable's actual value, including any object references. This means that storing the returned [Variant](class_variant.md) will prevent any such object from being deallocated, so it's generally recommended not to do so.

----

[int](class_int.md) **get_member_variable_count**(frame_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the number of member variables in the stack frame at the specified index.

**Note:** This will be non-zero only if the `include_variables` parameter was `true` when capturing the backtrace with [Engine.capture_script_backtraces()](class_engine.md).

----

[String](class_string.md) **get_member_variable_name**(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the name of the member variable at the specified `variable_index` in the stack frame at the specified `frame_index`.

----

[Variant](class_variant.md) **get_member_variable_value**(frame_index\: [int](class_int.md), variable_index\: [int](class_int.md)) |const| [🔗](class_scriptbacktrace.md)

Returns the value of the member variable at the specified `variable_index` in the stack frame at the specified `frame_index`.

**Warning:** With GDScript backtraces, the returned [Variant](class_variant.md) will be the variable's actual value, including any object references. This means that storing the returned [Variant](class_variant.md) will prevent any such object from being deallocated, so it's generally recommended not to do so.

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_scriptbacktrace.md)

Returns `true` if the backtrace has no stack frames.
