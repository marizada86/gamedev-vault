---
title: "InputMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputmap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputmap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputmap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1d60ee072184810c7a5d1d3655a8b1991ed11a1a6c562e4f1cdb617268803c3a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputMap

**Inherits:** [Object](class_object.md)

A singleton that manages all [InputEventAction](class_inputeventaction.md)s.

## Description

Manages all [InputEventAction](class_inputeventaction.md) which can be created/modified from the project settings menu **Project > Project Settings > Input Map** or in code with [add_action()](class_inputmap.md) and [action_add_event()](class_inputmap.md). See [Node._input()](class_node.md).

## Tutorials

- [Using InputEvent: InputMap](../tutorials/inputs/inputevent.html#inputmap)

## Methods

| \|void\| | [action_add_event](class_inputmap.md)(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md)) |
| --- | --- |
| \|void\| | [action_erase_event](class_inputmap.md)(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md)) |
| \|void\| | [action_erase_events](class_inputmap.md)(action\: [StringName](class_stringname.md)) |
| [float](class_float.md) | [action_get_deadzone](class_inputmap.md)(action\: [StringName](class_stringname.md)) |
| [Array](class_array.md)\[[InputEvent](class_inputevent.md)\] | [action_get_events](class_inputmap.md)(action\: [StringName](class_stringname.md)) |
| [bool](class_bool.md) | [action_has_event](class_inputmap.md)(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md)) |
| \|void\| | [action_set_deadzone](class_inputmap.md)(action\: [StringName](class_stringname.md), deadzone\: [float](class_float.md)) |
| \|void\| | [add_action](class_inputmap.md)(action\: [StringName](class_stringname.md), deadzone\: [float](class_float.md) = 0.2) |
| \|void\| | [erase_action](class_inputmap.md)(action\: [StringName](class_stringname.md)) |
| [bool](class_bool.md) | [event_is_action](class_inputmap.md)(event\: [InputEvent](class_inputevent.md), action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [String](class_string.md) | [get_action_description](class_inputmap.md)(action\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_actions](class_inputmap.md)() |
| [bool](class_bool.md) | [has_action](class_inputmap.md)(action\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [load_from_project_settings](class_inputmap.md)() |

----

## Signals

**project_settings_loaded**() [🔗](class_inputmap.md)

Emitted when the [ProjectSettings](class_projectsettings.md) **InputMap** has been loaded.

----

## Method Descriptions

|void| **action_add_event**(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md)) [🔗](class_inputmap.md)

Adds an [InputEvent](class_inputevent.md) to an action. This [InputEvent](class_inputevent.md) will trigger the action.

----

|void| **action_erase_event**(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md)) [🔗](class_inputmap.md)

Removes an [InputEvent](class_inputevent.md) from an action.

----

|void| **action_erase_events**(action\: [StringName](class_stringname.md)) [🔗](class_inputmap.md)

Removes all events from an action.

----

[float](class_float.md) **action_get_deadzone**(action\: [StringName](class_stringname.md)) [🔗](class_inputmap.md)

Returns a deadzone value for the action.

----

[Array](class_array.md)\[[InputEvent](class_inputevent.md)\] **action_get_events**(action\: [StringName](class_stringname.md)) [🔗](class_inputmap.md)

Returns an array of [InputEvent](class_inputevent.md)s associated with a given action.

**Note:** When used in the editor (e.g. a tool script or [EditorPlugin](class_editorplugin.md)), this method will return events for the editor action. If you want to access your project's input binds from the editor, read the `input/*` settings from [ProjectSettings](class_projectsettings.md).

----

[bool](class_bool.md) **action_has_event**(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md)) [🔗](class_inputmap.md)

Returns `true` if the action has the given [InputEvent](class_inputevent.md) associated with it.

----

|void| **action_set_deadzone**(action\: [StringName](class_stringname.md), deadzone\: [float](class_float.md)) [🔗](class_inputmap.md)

Sets a deadzone value for the action.

----

|void| **add_action**(action\: [StringName](class_stringname.md), deadzone\: [float](class_float.md) = 0.2) [🔗](class_inputmap.md)

Adds an empty action to the **InputMap** with a configurable `deadzone`.

An [InputEvent](class_inputevent.md) can then be added to this action with [action_add_event()](class_inputmap.md).

----

|void| **erase_action**(action\: [StringName](class_stringname.md)) [🔗](class_inputmap.md)

Removes an action from the **InputMap**.

----

[bool](class_bool.md) **event_is_action**(event\: [InputEvent](class_inputevent.md), action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_inputmap.md)

Returns `true` if the given event is part of an existing action. This method ignores keyboard modifiers if the given [InputEvent](class_inputevent.md) is not pressed (for proper release detection). See [action_has_event()](class_inputmap.md) if you don't want this behavior.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[String](class_string.md) **get_action_description**(action\: [StringName](class_stringname.md)) |const| [🔗](class_inputmap.md)

Returns the human-readable description of the given action.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_actions**() [🔗](class_inputmap.md)

Returns an array of all actions in the **InputMap**.

----

[bool](class_bool.md) **has_action**(action\: [StringName](class_stringname.md)) |const| [🔗](class_inputmap.md)

Returns `true` if the **InputMap** has a registered action with the given name.

----

|void| **load_from_project_settings**() [🔗](class_inputmap.md)

Clears all [InputEventAction](class_inputeventaction.md) in the **InputMap** and load it anew from [ProjectSettings](class_projectsettings.md).
