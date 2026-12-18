---
title: "Logger"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_logger.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_logger.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_logger.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7a5f8ced2e63410b2f6ab5d27d50910f73e0fea76c992ea7e29efdf681d7b9cb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Logger

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Custom logger to receive messages from the internal error/warning stream.

## Description

Custom logger to receive messages from the internal error/warning stream. Loggers are registered via [OS.add_logger()](class_os.md).

## Tutorials

- [Logging](../tutorials/scripting/logging.md)

## Methods

| \|void\| | [_log_error](class_logger.md)(function\: [String](class_string.md), file\: [String](class_string.md), line\: [int](class_int.md), code\: [String](class_string.md), rationale\: [String](class_string.md), editor_notify\: [bool](class_bool.md), error_type\: [int](class_int.md), script_backtraces\: [Array](class_array.md)\[[ScriptBacktrace](class_scriptbacktrace.md)\]) \|virtual\| |
| --- | --- |
| \|void\| | [_log_message](class_logger.md)(message\: [String](class_string.md), error\: [bool](class_bool.md)) \|virtual\| |

----

## Enumerations

enum **ErrorType**: [🔗](class_logger.md)

[ErrorType](class_logger.md) **ERROR_TYPE_ERROR** = `0`

The message received is an error.

[ErrorType](class_logger.md) **ERROR_TYPE_WARNING** = `1`

The message received is a warning.

[ErrorType](class_logger.md) **ERROR_TYPE_SCRIPT** = `2`

The message received is a script error.

[ErrorType](class_logger.md) **ERROR_TYPE_SHADER** = `3`

The message received is a shader error.

----

## Method Descriptions

|void| **_log_error**(function\: [String](class_string.md), file\: [String](class_string.md), line\: [int](class_int.md), code\: [String](class_string.md), rationale\: [String](class_string.md), editor_notify\: [bool](class_bool.md), error_type\: [int](class_int.md), script_backtraces\: [Array](class_array.md)\[[ScriptBacktrace](class_scriptbacktrace.md)\]) |virtual| [🔗](class_logger.md)

Called when an error is logged. The error provides the `function`, `file`, and `line` that it originated from, as well as either the `code` that generated the error or a `rationale`.

The type of error provided by `error_type` is described in the [ErrorType](class_logger.md) enumeration.

Additionally, `script_backtraces` provides backtraces for each of the script languages. These will only contain stack frames in editor builds and debug builds by default. To enable them for release builds as well, you need to enable [ProjectSettings.debug/settings/gdscript/always_track_call_stacks](class_projectsettings.md).

**Warning:** This method will be called from threads other than the main thread, possibly at the same time, so you will need to have some kind of thread-safety in your implementation of it, like a [Mutex](class_mutex.md).

**Note:** `script_backtraces` will not contain any captured variables, due to its prohibitively high cost. To get those, you will need to capture the backtraces yourself, from within the **Logger** virtual methods, using [Engine.capture_script_backtraces()](class_engine.md).

**Note:** Logging errors from this method using functions like [@GlobalScope.push_error()](class_@globalscope.md) or [@GlobalScope.push_warning()](class_@globalscope.md) is not supported, as it could cause infinite recursion. These errors will only show up in the console output.

----

|void| **_log_message**(message\: [String](class_string.md), error\: [bool](class_bool.md)) |virtual| [🔗](class_logger.md)

Called when a message is logged. If `error` is `true`, then this message was meant to be sent to `stderr`.

**Warning:** This method will be called from threads other than the main thread, possibly at the same time, so you will need to have some kind of thread-safety in your implementation of it, like a [Mutex](class_mutex.md).

**Note:** Logging another message from this method using functions like [@GlobalScope.print()](class_@globalscope.md) is not supported, as it could cause infinite recursion. These messages will only show up in the console output.
