---
title: "EditorDebuggerPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editordebuggerplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editordebuggerplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editordebuggerplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8c5b2b05e94c7d5969103fed6ee90039ec07b1d93b4d8eef530740a375bd9b71
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorDebuggerPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A base class to implement debugger plugins.

## Description

**EditorDebuggerPlugin** provides functions related to the editor side of the debugger.

To interact with the debugger, an instance of this class must be added to the editor via [EditorPlugin.add_debugger_plugin()](class_editorplugin.md).

Once added, the [_setup_session()](class_editordebuggerplugin.md) callback will be called for every [EditorDebuggerSession](class_editordebuggersession.md) available to the plugin, and when new ones are created (the sessions may be inactive during this stage).

You can retrieve the available [EditorDebuggerSession](class_editordebuggersession.md)s via [get_sessions()](class_editordebuggerplugin.md) or get a specific one via [get_session()](class_editordebuggerplugin.md).

```gdscript
@tool
extends EditorPlugin

class ExampleEditorDebugger extends EditorDebuggerPlugin:

    func _has_capture(capture):
        # Return true if you wish to handle messages with the prefix "my_plugin:".
        return capture == "my_plugin"

    func _capture(message, data, session_id):
        if message == "my_plugin:ping":
            get_session(session_id).send_message("my_plugin:echo", data)
            return true
        return false

    func _setup_session(session_id):
        # Add a new tab in the debugger session UI containing a label.
        var label = Label.new()
        label.name = "Example plugin" # Will be used as the tab title.
        label.text = "Example plugin"
        var session = get_session(session_id)
        # Listens to the session started and stopped signals.
        session.started.connect(func (): print("Session started"))
        session.stopped.connect(func (): print("Session stopped"))
        session.add_session_tab(label)

var debugger = ExampleEditorDebugger.new()

func _enter_tree():
    add_debugger_plugin(debugger)

func _exit_tree():
    remove_debugger_plugin(debugger)
```

To connect on the running game side, use the [EngineDebugger](class_enginedebugger.md) singleton:

```gdscript
extends Node

func _ready():
    EngineDebugger.register_message_capture("my_plugin", _capture)
    EngineDebugger.send_message("my_plugin:ping", ["test"])

func _capture(message, data):
    # Note that the "my_plugin:" prefix is not used here.
    if message == "echo":
        prints("Echo received:", data)
        return true
    return false
```

**Note:** While the game is running, [@GlobalScope.print()](class_@globalscope.md) and similar functions *called in the editor* do not print anything, the Output Log prints only game messages.

## Methods

| \|void\| | [_breakpoint_set_in_tree](class_editordebuggerplugin.md)(script\: [Script](class_script.md), line\: [int](class_int.md), enabled\: [bool](class_bool.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_breakpoints_cleared_in_tree](class_editordebuggerplugin.md)() \|virtual\| |
| [bool](class_bool.md) | [_capture](class_editordebuggerplugin.md)(message\: [String](class_string.md), data\: [Array](class_array.md), session_id\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_goto_script_line](class_editordebuggerplugin.md)(script\: [Script](class_script.md), line\: [int](class_int.md)) \|virtual\| |
| [bool](class_bool.md) | [_has_capture](class_editordebuggerplugin.md)(capture\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_setup_session](class_editordebuggerplugin.md)(session_id\: [int](class_int.md)) \|virtual\| |
| [EditorDebuggerSession](class_editordebuggersession.md) | [get_session](class_editordebuggerplugin.md)(id\: [int](class_int.md)) |
| [Array](class_array.md) | [get_sessions](class_editordebuggerplugin.md)() |

----

## Method Descriptions

|void| **_breakpoint_set_in_tree**(script\: [Script](class_script.md), line\: [int](class_int.md), enabled\: [bool](class_bool.md)) |virtual| [🔗](class_editordebuggerplugin.md)

Override this method to be notified when a breakpoint is set in the editor.

----

|void| **_breakpoints_cleared_in_tree**() |virtual| [🔗](class_editordebuggerplugin.md)

Override this method to be notified when all breakpoints are cleared in the editor.

----

[bool](class_bool.md) **_capture**(message\: [String](class_string.md), data\: [Array](class_array.md), session_id\: [int](class_int.md)) |virtual| [🔗](class_editordebuggerplugin.md)

Override this method to process incoming messages. The `session_id` is the ID of the [EditorDebuggerSession](class_editordebuggersession.md) that received the `message`. Use [get_session()](class_editordebuggerplugin.md) to retrieve the session. This method should return `true` if the message is recognized.

----

|void| **_goto_script_line**(script\: [Script](class_script.md), line\: [int](class_int.md)) |virtual| [🔗](class_editordebuggerplugin.md)

Override this method to be notified when a breakpoint line has been clicked in the debugger breakpoint panel.

----

[bool](class_bool.md) **_has_capture**(capture\: [String](class_string.md)) |virtual| |const| [🔗](class_editordebuggerplugin.md)

Override this method to enable receiving messages from the debugger. If `capture` is "my_message" then messages starting with "my_message:" will be passed to the [_capture()](class_editordebuggerplugin.md) method.

----

|void| **_setup_session**(session_id\: [int](class_int.md)) |virtual| [🔗](class_editordebuggerplugin.md)

Override this method to be notified whenever a new [EditorDebuggerSession](class_editordebuggersession.md) is created. Note that the session may be inactive during this stage.

----

[EditorDebuggerSession](class_editordebuggersession.md) **get_session**(id\: [int](class_int.md)) [🔗](class_editordebuggerplugin.md)

Returns the [EditorDebuggerSession](class_editordebuggersession.md) with the given `id`.

----

[Array](class_array.md) **get_sessions**() [🔗](class_editordebuggerplugin.md)

Returns an array of [EditorDebuggerSession](class_editordebuggersession.md) currently available to this debugger plugin.

**Note:** Sessions in the array may be inactive, check their state via [EditorDebuggerSession.is_active()](class_editordebuggersession.md).
