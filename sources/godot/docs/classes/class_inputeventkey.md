---
title: "InputEventKey"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventkey.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventkey.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventkey.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6f8faf96252ca6d26580103cc0890e94183348d600203ac5e5d3378ae1a04ff9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventKey

**Inherits:** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a key on a keyboard being pressed or released.

## Description

An input event for keys on a keyboard. Supports key presses, key releases and [echo](class_inputeventkey.md) events. It can also be received in [Node._unhandled_key_input()](class_node.md).

**Note:** Events received from the keyboard usually have all properties set. Event mappings should have only one of the [keycode](class_inputeventkey.md), [physical_keycode](class_inputeventkey.md) or [unicode](class_inputeventkey.md) set.

When events are compared, properties are checked in the following priority - [keycode](class_inputeventkey.md), [physical_keycode](class_inputeventkey.md) and [unicode](class_inputeventkey.md). Events with the first matching value will be considered equal.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [bool](class_bool.md) | [echo](class_inputeventkey.md) | `false` |
| --- | --- | --- |
| [Key](class_@globalscope.md) | [key_label](class_inputeventkey.md) | `0` |
| [Key](class_@globalscope.md) | [keycode](class_inputeventkey.md) | `0` |
| [KeyLocation](class_@globalscope.md) | [location](class_inputeventkey.md) | `0` |
| [Key](class_@globalscope.md) | [physical_keycode](class_inputeventkey.md) | `0` |
| [bool](class_bool.md) | [pressed](class_inputeventkey.md) | `false` |
| [int](class_int.md) | [unicode](class_inputeventkey.md) | `0` |

## Methods

| [String](class_string.md) | [as_text_key_label](class_inputeventkey.md)() \|const\| |
| --- | --- |
| [String](class_string.md) | [as_text_keycode](class_inputeventkey.md)() \|const\| |
| [String](class_string.md) | [as_text_location](class_inputeventkey.md)() \|const\| |
| [String](class_string.md) | [as_text_physical_keycode](class_inputeventkey.md)() \|const\| |
| [Key](class_@globalscope.md) | [get_key_label_with_modifiers](class_inputeventkey.md)() \|const\| |
| [Key](class_@globalscope.md) | [get_keycode_with_modifiers](class_inputeventkey.md)() \|const\| |
| [Key](class_@globalscope.md) | [get_physical_keycode_with_modifiers](class_inputeventkey.md)() \|const\| |

----

## Property Descriptions

[bool](class_bool.md) **echo** = `false` [🔗](class_inputeventkey.md)

- |void| **set_echo**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_echo**()

If `true`, the key was already pressed before this event. An echo event is a repeated key event sent when the user is holding down the key.

**Note:** The rate at which echo events are sent is typically around 20 events per second (after holding down the key for roughly half a second). However, the key repeat delay/speed can be changed by the user or disabled entirely in the operating system settings. To ensure your project works correctly on all configurations, do not assume the user has a specific key repeat configuration in your project's behavior.

----

[Key](class_@globalscope.md) **key_label** = `0` [🔗](class_inputeventkey.md)

- |void| **set_key_label**(value\: [Key](class_@globalscope.md))
- [Key](class_@globalscope.md) **get_key_label**()

Represents the localized label printed on the key in the current keyboard layout, which corresponds to one of the [Key](class_@globalscope.md) constants or any valid Unicode character. Key labels are meant for key prompts.

For keyboard layouts with a single label on the key, it is equivalent to [keycode](class_inputeventkey.md).

To get a human-readable representation of the **InputEventKey**, use `OS.get_keycode_string(event.key_label)` where `event` is the **InputEventKey**.

```text
┌─────┐ ┌─────┐
│ Q   │ │ Q   │ - "Q" - keycode
│   Й │ │  ض │ - "Й" and "ض" - key_label
└─────┘ └─────┘
```

----

[Key](class_@globalscope.md) **keycode** = `0` [🔗](class_inputeventkey.md)

- |void| **set_keycode**(value\: [Key](class_@globalscope.md))
- [Key](class_@globalscope.md) **get_keycode**()

Latin label printed on the key in the current keyboard layout, which corresponds to one of the [Key](class_@globalscope.md) constants. Key codes are meant for shortcuts expressed with a standard Latin keyboard, such as `Ctrl + S` for a "Save" shortcut.

To get a human-readable representation of the **InputEventKey**, use `OS.get_keycode_string(event.keycode)` where `event` is the **InputEventKey**.

```text
┌─────┐ ┌─────┐
│ Q   │ │ Q   │ - "Q" - keycode
│   Й │ │  ض │ - "Й" and "ض" - key_label
└─────┘ └─────┘
```

----

[KeyLocation](class_@globalscope.md) **location** = `0` [🔗](class_inputeventkey.md)

- |void| **set_location**(value\: [KeyLocation](class_@globalscope.md))
- [KeyLocation](class_@globalscope.md) **get_location**()

Represents the location of a key which has both left and right versions, such as `Shift` or `Alt`.

----

[Key](class_@globalscope.md) **physical_keycode** = `0` [🔗](class_inputeventkey.md)

- |void| **set_physical_keycode**(value\: [Key](class_@globalscope.md))
- [Key](class_@globalscope.md) **get_physical_keycode**()

Represents the physical location of a key on the 101/102-key US QWERTY keyboard, which corresponds to one of the [Key](class_@globalscope.md) constants. Physical key codes meant for game input, such as WASD movement, where only the location of the keys is important.

To get a human-readable representation of the **InputEventKey**, use [OS.get_keycode_string()](class_os.md) in combination with [DisplayServer.keyboard_get_keycode_from_physical()](class_displayserver.md) or [DisplayServer.keyboard_get_label_from_physical()](class_displayserver.md):

```gdscript
func _input(event):
    if event is InputEventKey:
        var keycode = DisplayServer.keyboard_get_keycode_from_physical(event.physical_keycode)
        var label = DisplayServer.keyboard_get_label_from_physical(event.physical_keycode)
        print(OS.get_keycode_string(keycode))
        print(OS.get_keycode_string(label))
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventKey inputEventKey)
    {
        var keycode = DisplayServer.KeyboardGetKeycodeFromPhysical(inputEventKey.PhysicalKeycode);
        var label = DisplayServer.KeyboardGetLabelFromPhysical(inputEventKey.PhysicalKeycode);
        GD.Print(OS.GetKeycodeString(keycode));
        GD.Print(OS.GetKeycodeString(label));
    }
}
```

----

[bool](class_bool.md) **pressed** = `false` [🔗](class_inputeventkey.md)

- |void| **set_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pressed**()

If `true`, the key's state is pressed. If `false`, the key's state is released.

----

[int](class_int.md) **unicode** = `0` [🔗](class_inputeventkey.md)

- |void| **set_unicode**(value\: [int](class_int.md))
- [int](class_int.md) **get_unicode**()

The key Unicode character code (when relevant), shifted by modifier keys. Unicode character codes for composite characters and complex scripts may not be available unless IME input mode is active. See [Window.set_ime_active()](class_window.md) for more information. Unicode character codes are meant for text input.

**Note:** This property is set by the engine only for a pressed event. If the event is sent by an IME or a virtual keyboard, no corresponding key released event is sent.

----

## Method Descriptions

[String](class_string.md) **as_text_key_label**() |const| [🔗](class_inputeventkey.md)

Returns a [String](class_string.md) representation of the event's [key_label](class_inputeventkey.md) and modifiers.

----

[String](class_string.md) **as_text_keycode**() |const| [🔗](class_inputeventkey.md)

Returns a [String](class_string.md) representation of the event's [keycode](class_inputeventkey.md) and modifiers.

----

[String](class_string.md) **as_text_location**() |const| [🔗](class_inputeventkey.md)

Returns a [String](class_string.md) representation of the event's [location](class_inputeventkey.md). This will be a blank string if the event is not specific to a location.

----

[String](class_string.md) **as_text_physical_keycode**() |const| [🔗](class_inputeventkey.md)

Returns a [String](class_string.md) representation of the event's [physical_keycode](class_inputeventkey.md) and modifiers.

----

[Key](class_@globalscope.md) **get_key_label_with_modifiers**() |const| [🔗](class_inputeventkey.md)

Returns the localized key label combined with modifier keys such as `Shift` or `Alt`. See also [InputEventWithModifiers](class_inputeventwithmodifiers.md).

To get a human-readable representation of the **InputEventKey** with modifiers, use `OS.get_keycode_string(event.get_key_label_with_modifiers())` where `event` is the **InputEventKey**.

----

[Key](class_@globalscope.md) **get_keycode_with_modifiers**() |const| [🔗](class_inputeventkey.md)

Returns the Latin keycode combined with modifier keys such as `Shift` or `Alt`. See also [InputEventWithModifiers](class_inputeventwithmodifiers.md).

To get a human-readable representation of the **InputEventKey** with modifiers, use `OS.get_keycode_string(event.get_keycode_with_modifiers())` where `event` is the **InputEventKey**.

----

[Key](class_@globalscope.md) **get_physical_keycode_with_modifiers**() |const| [🔗](class_inputeventkey.md)

Returns the physical keycode combined with modifier keys such as `Shift` or `Alt`. See also [InputEventWithModifiers](class_inputeventwithmodifiers.md).

To get a human-readable representation of the **InputEventKey** with modifiers, use `OS.get_keycode_string(event.get_physical_keycode_with_modifiers())` where `event` is the **InputEventKey**.
