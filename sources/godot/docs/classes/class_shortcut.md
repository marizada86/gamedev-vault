---
title: "Shortcut"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shortcut.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shortcut.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shortcut.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac53cade793c1c7a522550c02f5cebde8ee0f110950a026c2b60115dbe722783
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Shortcut

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A shortcut for binding input.

## Description

Shortcuts (also known as hotkeys) are containers of [InputEvent](class_inputevent.md) resources. They are commonly used to interact with a [Control](class_control.md) element from an [InputEvent](class_inputevent.md).

One shortcut can contain multiple [InputEvent](class_inputevent.md) resources, making it possible to trigger one action with multiple different inputs.

**Example:** Capture the `Ctrl + S` shortcut using a **Shortcut** resource:

```gdscript
extends Node

var save_shortcut = Shortcut.new()
func _ready():
    var key_event = InputEventKey.new()
    key_event.keycode = KEY_S
    key_event.ctrl_pressed = true
    key_event.command_or_control_autoremap = true # Swaps Ctrl for Command on Mac.
    save_shortcut.events = [key_event]

func _input(event):
    if save_shortcut.matches_event(event) and event.is_pressed() and not event.is_echo():
        print("Save shortcut pressed!")
        get_viewport().set_input_as_handled()
```

```csharp
using Godot;

public partial class MyNode : Node
{
    private readonly Shortcut _saveShortcut = new Shortcut();

    public override void _Ready()
    {
        InputEventKey keyEvent = new InputEventKey
        {
            Keycode = Key.S,
            CtrlPressed = true,
            CommandOrControlAutoremap = true, // Swaps Ctrl for Command on Mac.
        };

        _saveShortcut.Events = [keyEvent];
    }

    public override void _Input(InputEvent @event)
    {
        if (@event is InputEventKey keyEvent &&
            _saveShortcut.MatchesEvent(@event) &&
            keyEvent.Pressed && !keyEvent.Echo)
        {
            GD.Print("Save shortcut pressed!");
            GetViewport().SetInputAsHandled();
        }
    }
}
```

## Properties

| [Array](class_array.md) | [events](class_shortcut.md) | `[]` |
| --- | --- | --- |

## Methods

| [String](class_string.md) | [get_as_text](class_shortcut.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [has_valid_event](class_shortcut.md)() \|const\| |
| [bool](class_bool.md) | [matches_event](class_shortcut.md)(event\: [InputEvent](class_inputevent.md)) \|const\| |

----

## Property Descriptions

[Array](class_array.md) **events** = `[]` [🔗](class_shortcut.md)

- |void| **set_events**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_events**()

The shortcut's [InputEvent](class_inputevent.md) array.

Generally the [InputEvent](class_inputevent.md) used is an [InputEventKey](class_inputeventkey.md), though it can be any [InputEvent](class_inputevent.md), including an [InputEventAction](class_inputeventaction.md).

----

## Method Descriptions

[String](class_string.md) **get_as_text**() |const| [🔗](class_shortcut.md)

Returns the shortcut's first valid [InputEvent](class_inputevent.md) as a [String](class_string.md).

----

[bool](class_bool.md) **has_valid_event**() |const| [🔗](class_shortcut.md)

Returns whether [events](class_shortcut.md) contains an [InputEvent](class_inputevent.md) which is valid.

----

[bool](class_bool.md) **matches_event**(event\: [InputEvent](class_inputevent.md)) |const| [🔗](class_shortcut.md)

Returns whether any [InputEvent](class_inputevent.md) in [events](class_shortcut.md) equals `event`. This uses [InputEvent.is_match()](class_inputevent.md) to compare events.
