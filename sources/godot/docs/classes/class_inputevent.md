---
title: "InputEvent"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputevent.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputevent.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputevent.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2d1ae56bd341a25f131d104317f523e3550f796cb71fdc2ab32a0ef0acc30775
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEvent

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [InputEventAction](class_inputeventaction.md), [InputEventFromWindow](class_inputeventfromwindow.md), [InputEventJoypadButton](class_inputeventjoypadbutton.md), [InputEventJoypadMotion](class_inputeventjoypadmotion.md), [InputEventMIDI](class_inputeventmidi.md), [InputEventShortcut](class_inputeventshortcut.md)

Abstract base class for input events.

## Description

Abstract base class of all types of input events. See [Node._input()](class_node.md).

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

- [Viewport and canvas transforms](../tutorials/2d/2d_transforms.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [int](class_int.md) | [device](class_inputevent.md) | `0` |
| --- | --- | --- |

## Methods

| [bool](class_bool.md) | [accumulate](class_inputevent.md)(with_event\: [InputEvent](class_inputevent.md)) |
| --- | --- |
| [String](class_string.md) | [as_text](class_inputevent.md)() \|const\| |
| [float](class_float.md) | [get_action_strength](class_inputevent.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action](class_inputevent.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_pressed](class_inputevent.md)(action\: [StringName](class_stringname.md), allow_echo\: [bool](class_bool.md) = false, exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_released](class_inputevent.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_type](class_inputevent.md)() \|const\| |
| [bool](class_bool.md) | [is_canceled](class_inputevent.md)() \|const\| |
| [bool](class_bool.md) | [is_echo](class_inputevent.md)() \|const\| |
| [bool](class_bool.md) | [is_match](class_inputevent.md)(event\: [InputEvent](class_inputevent.md), exact_match\: [bool](class_bool.md) = true) \|const\| |
| [bool](class_bool.md) | [is_pressed](class_inputevent.md)() \|const\| |
| [bool](class_bool.md) | [is_released](class_inputevent.md)() \|const\| |
| [InputEvent](class_inputevent.md) | [xformed_by](class_inputevent.md)(xform\: [Transform2D](class_transform2d.md), local_ofs\: [Vector2](class_vector2.md) = Vector2(0, 0)) \|const\| |

----

## Constants

**DEVICE_ID_EMULATION** = `-1` [🔗](class_inputevent.md)

Device ID used for emulated mouse input from a touchscreen, or for emulated touch input from a mouse. This can be used to distinguish emulated mouse input from physical mouse input, or emulated touch input from physical touch input.

**DEVICE_ID_KEYBOARD** = `16` [🔗](class_inputevent.md)

Device ID used for input from a keyboard. This can be used to distinguish keyboard input events from joypad input events.

**DEVICE_ID_MOUSE** = `32` [🔗](class_inputevent.md)

Device ID used for input from a mouse. This can be used to distinguish mouse input events from joypad input events.

----

## Property Descriptions

[int](class_int.md) **device** = `0` [🔗](class_inputevent.md)

- |void| **set_device**(value\: [int](class_int.md))
- [int](class_int.md) **get_device**()

The event's device ID.

**Note:** [device](class_inputevent.md) can be negative for special use cases that don't refer to devices physically present on the system. See [DEVICE_ID_EMULATION](class_inputevent.md).

----

## Method Descriptions

[bool](class_bool.md) **accumulate**(with_event\: [InputEvent](class_inputevent.md)) [🔗](class_inputevent.md)

Returns `true` if the given input event and this input event can be added together (only for events of type [InputEventMouseMotion](class_inputeventmousemotion.md)).

The given input event's position, global position and speed will be copied. The resulting `relative` is a sum of both events. Both events' modifiers have to be identical.

----

[String](class_string.md) **as_text**() |const| [🔗](class_inputevent.md)

Returns a [String](class_string.md) representation of the event.

----

[float](class_float.md) **get_action_strength**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_inputevent.md)

Returns a value between `0.0` and `1.0` depending on the given action's state. Useful for getting the value of events of type [InputEventJoypadMotion](class_inputeventjoypadmotion.md).

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[bool](class_bool.md) **is_action**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_inputevent.md)

Returns `true` if this input event matches a pre-defined action of any type.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[bool](class_bool.md) **is_action_pressed**(action\: [StringName](class_stringname.md), allow_echo\: [bool](class_bool.md) = false, exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_inputevent.md)

Returns `true` if the given action matches this event and is being pressed (and is not an echo event for [InputEventKey](class_inputeventkey.md) events, unless `allow_echo` is `true`). Not relevant for events of type [InputEventMouseMotion](class_inputeventmousemotion.md) or [InputEventScreenDrag](class_inputeventscreendrag.md).

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

**Note:** Due to keyboard ghosting, [is_action_pressed()](class_inputevent.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

----

[bool](class_bool.md) **is_action_released**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_inputevent.md)

Returns `true` if the given action matches this event and is released (i.e. not pressed). Not relevant for events of type [InputEventMouseMotion](class_inputeventmousemotion.md) or [InputEventScreenDrag](class_inputeventscreendrag.md).

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[bool](class_bool.md) **is_action_type**() |const| [🔗](class_inputevent.md)

Returns `true` if this input event's type is one that can be assigned to an input action: [InputEventKey](class_inputeventkey.md), [InputEventMouseButton](class_inputeventmousebutton.md), [InputEventJoypadButton](class_inputeventjoypadbutton.md), [InputEventJoypadMotion](class_inputeventjoypadmotion.md), [InputEventAction](class_inputeventaction.md). Returns `false` for all other input event types.

----

[bool](class_bool.md) **is_canceled**() |const| [🔗](class_inputevent.md)

Returns `true` if this input event has been canceled.

----

[bool](class_bool.md) **is_echo**() |const| [🔗](class_inputevent.md)

Returns `true` if this input event is an echo event (only for events of type [InputEventKey](class_inputeventkey.md)). An echo event is a repeated key event sent when the user is holding down the key. Any other event type returns `false`.

**Note:** The rate at which echo events are sent is typically around 20 events per second (after holding down the key for roughly half a second). However, the key repeat delay/speed can be changed by the user or disabled entirely in the operating system settings. To ensure your project works correctly on all configurations, do not assume the user has a specific key repeat configuration in your project's behavior.

----

[bool](class_bool.md) **is_match**(event\: [InputEvent](class_inputevent.md), exact_match\: [bool](class_bool.md) = true) |const| [🔗](class_inputevent.md)

Returns `true` if the specified `event` matches this event. Only valid for action events, which include key ([InputEventKey](class_inputeventkey.md)), button ([InputEventMouseButton](class_inputeventmousebutton.md) or [InputEventJoypadButton](class_inputeventjoypadbutton.md)), axis [InputEventJoypadMotion](class_inputeventjoypadmotion.md), and action ([InputEventAction](class_inputeventaction.md)) events.

If `exact_match` is `false`, the check ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

**Note:** This method only considers the event configuration (such as the keyboard key or the joypad axis), not state information like [is_pressed()](class_inputevent.md), [is_released()](class_inputevent.md), [is_echo()](class_inputevent.md), or [is_canceled()](class_inputevent.md).

----

[bool](class_bool.md) **is_pressed**() |const| [🔗](class_inputevent.md)

Returns `true` if this input event is pressed. Not relevant for events of type [InputEventMouseMotion](class_inputeventmousemotion.md) or [InputEventScreenDrag](class_inputeventscreendrag.md).

**Note:** Due to keyboard ghosting, [is_pressed()](class_inputevent.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

----

[bool](class_bool.md) **is_released**() |const| [🔗](class_inputevent.md)

Returns `true` if this input event is released. Not relevant for events of type [InputEventMouseMotion](class_inputeventmousemotion.md) or [InputEventScreenDrag](class_inputeventscreendrag.md).

----

[InputEvent](class_inputevent.md) **xformed_by**(xform\: [Transform2D](class_transform2d.md), local_ofs\: [Vector2](class_vector2.md) = Vector2(0, 0)) |const| [🔗](class_inputevent.md)

Returns a copy of the given input event which has been offset by `local_ofs` and transformed by `xform`. Relevant for events of type [InputEventMouseButton](class_inputeventmousebutton.md), [InputEventMouseMotion](class_inputeventmousemotion.md), [InputEventScreenTouch](class_inputeventscreentouch.md), [InputEventScreenDrag](class_inputeventscreendrag.md), [InputEventMagnifyGesture](class_inputeventmagnifygesture.md) and [InputEventPanGesture](class_inputeventpangesture.md).
