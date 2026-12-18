---
title: "InputEventMouseButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventmousebutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventmousebutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventmousebutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 137274d02a53f192e1a0039b98c7460f098cb2dd6b31edd1b92e73d7d84abe9c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventMouseButton

**Inherits:** [InputEventMouse](class_inputeventmouse.md) **<** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a mouse button being pressed or released.

## Description

Stores information about mouse click events. See [Node._input()](class_node.md).

**Note:** On Wear OS devices, rotary input is mapped to [@GlobalScope.MOUSE_BUTTON_WHEEL_UP](class_@globalscope.md) and [@GlobalScope.MOUSE_BUTTON_WHEEL_DOWN](class_@globalscope.md). This can be changed to [@GlobalScope.MOUSE_BUTTON_WHEEL_LEFT](class_@globalscope.md) and [@GlobalScope.MOUSE_BUTTON_WHEEL_RIGHT](class_@globalscope.md) with the [ProjectSettings.input_devices/pointing/android/rotary_input_scroll_axis](class_projectsettings.md) setting.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

- [Mouse and input coordinates](../tutorials/inputs/mouse_and_input_coordinates.md)

## Properties

| [MouseButton](class_@globalscope.md) | [button_index](class_inputeventmousebutton.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [canceled](class_inputeventmousebutton.md) | `false` |
| [bool](class_bool.md) | [double_click](class_inputeventmousebutton.md) | `false` |
| [float](class_float.md) | [factor](class_inputeventmousebutton.md) | `1.0` |
| [bool](class_bool.md) | [pressed](class_inputeventmousebutton.md) | `false` |

----

## Property Descriptions

[MouseButton](class_@globalscope.md) **button_index** = `0` [🔗](class_inputeventmousebutton.md)

- |void| **set_button_index**(value\: [MouseButton](class_@globalscope.md))
- [MouseButton](class_@globalscope.md) **get_button_index**()

The mouse button identifier, one of the [MouseButton](class_@globalscope.md) button or button wheel constants.

----

[bool](class_bool.md) **canceled** = `false` [🔗](class_inputeventmousebutton.md)

- |void| **set_canceled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_canceled**()

If `true`, the mouse button event has been canceled.

----

[bool](class_bool.md) **double_click** = `false` [🔗](class_inputeventmousebutton.md)

- |void| **set_double_click**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_double_click**()

If `true`, the mouse button's state is a double-click.

----

[float](class_float.md) **factor** = `1.0` [🔗](class_inputeventmousebutton.md)

- |void| **set_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_factor**()

The amount (or delta) of the event. When used for high-precision scroll events, this indicates the scroll amount (vertical or horizontal). This is only supported on some platforms; the reported sensitivity varies depending on the platform. May be `0` if not supported.

----

[bool](class_bool.md) **pressed** = `false` [🔗](class_inputeventmousebutton.md)

- |void| **set_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pressed**()

If `true`, the mouse button's state is pressed. If `false`, the mouse button's state is released.
