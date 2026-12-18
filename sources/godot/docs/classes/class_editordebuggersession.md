---
title: "EditorDebuggerSession"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editordebuggersession.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editordebuggersession.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editordebuggersession.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 81a322f5c348a18d1eecbf07e54b9ef2bc9c15b23949b03a41c2a426928c981d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorDebuggerSession

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A class to interact with the editor debugger.

## Description

This class cannot be directly instantiated and must be retrieved via an [EditorDebuggerPlugin](class_editordebuggerplugin.md).

You can add tabs to the session UI via [add_session_tab()](class_editordebuggersession.md), send messages via [send_message()](class_editordebuggersession.md), and toggle [EngineProfiler](class_engineprofiler.md)s via [toggle_profiler()](class_editordebuggersession.md).

## Methods

| \|void\| | [add_session_tab](class_editordebuggersession.md)(control\: [Control](class_control.md)) |
| --- | --- |
| [bool](class_bool.md) | [is_active](class_editordebuggersession.md)() |
| [bool](class_bool.md) | [is_breaked](class_editordebuggersession.md)() |
| [bool](class_bool.md) | [is_debuggable](class_editordebuggersession.md)() |
| \|void\| | [remove_session_tab](class_editordebuggersession.md)(control\: [Control](class_control.md)) |
| \|void\| | [send_message](class_editordebuggersession.md)(message\: [String](class_string.md), data\: [Array](class_array.md) = []) |
| \|void\| | [set_breakpoint](class_editordebuggersession.md)(path\: [String](class_string.md), line\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [toggle_profiler](class_editordebuggersession.md)(profiler\: [String](class_string.md), enable\: [bool](class_bool.md), data\: [Array](class_array.md) = []) |

----

## Signals

**breaked**(can_debug\: [bool](class_bool.md)) [🔗](class_editordebuggersession.md)

Emitted when the attached remote instance enters a break state. If `can_debug` is `true`, the remote instance will enter the debug loop.

----

**continued**() [🔗](class_editordebuggersession.md)

Emitted when the attached remote instance exits a break state.

----

**started**() [🔗](class_editordebuggersession.md)

Emitted when a remote instance is attached to this session (i.e. the session becomes active).

----

**stopped**() [🔗](class_editordebuggersession.md)

Emitted when a remote instance is detached from this session (i.e. the session becomes inactive).

----

## Method Descriptions

|void| **add_session_tab**(control\: [Control](class_control.md)) [🔗](class_editordebuggersession.md)

Adds the given `control` to the debug session UI in the debugger bottom panel. The `control`'s node name will be used as the tab title.

----

[bool](class_bool.md) **is_active**() [🔗](class_editordebuggersession.md)

Returns `true` if the debug session is currently attached to a remote instance.

----

[bool](class_bool.md) **is_breaked**() [🔗](class_editordebuggersession.md)

Returns `true` if the attached remote instance is currently in the debug loop.

----

[bool](class_bool.md) **is_debuggable**() [🔗](class_editordebuggersession.md)

Returns `true` if the attached remote instance can be debugged.

----

|void| **remove_session_tab**(control\: [Control](class_control.md)) [🔗](class_editordebuggersession.md)

Removes the given `control` from the debug session UI in the debugger bottom panel.

----

|void| **send_message**(message\: [String](class_string.md), data\: [Array](class_array.md) = []) [🔗](class_editordebuggersession.md)

Sends the given `message` to the attached remote instance, optionally passing additionally `data`. See [EngineDebugger](class_enginedebugger.md) for how to retrieve those messages.

----

|void| **set_breakpoint**(path\: [String](class_string.md), line\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_editordebuggersession.md)

Enables or disables a specific breakpoint based on `enabled`, updating the Editor Breakpoint Panel accordingly.

----

|void| **toggle_profiler**(profiler\: [String](class_string.md), enable\: [bool](class_bool.md), data\: [Array](class_array.md) = []) [🔗](class_editordebuggersession.md)

Toggle the given `profiler` on the attached remote instance, optionally passing additionally `data`. See [EngineProfiler](class_engineprofiler.md) for more details.
