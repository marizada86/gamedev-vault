---
title: "InputEventJoypadButton"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventjoypadbutton.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventjoypadbutton.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventjoypadbutton.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 506e909316bf30ceb7d602e8412a4585ba3e4a642c84a7cc136da1ca9b006970
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventJoypadButton

**Inherits:** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a gamepad button being pressed or released.

## Description

Input event type for gamepad buttons. For gamepad analog sticks and joysticks, see [InputEventJoypadMotion](class_inputeventjoypadmotion.md).

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [JoyButton](class_@globalscope.md) | [button_index](class_inputeventjoypadbutton.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [pressed](class_inputeventjoypadbutton.md) | `false` |
| [float](class_float.md) | [pressure](class_inputeventjoypadbutton.md) | `0.0` |

----

## Property Descriptions

[JoyButton](class_@globalscope.md) **button_index** = `0` [🔗](class_inputeventjoypadbutton.md)

- |void| **set_button_index**(value\: [JoyButton](class_@globalscope.md))
- [JoyButton](class_@globalscope.md) **get_button_index**()

Button identifier. One of the [JoyButton](class_@globalscope.md) button constants.

----

[bool](class_bool.md) **pressed** = `false` [🔗](class_inputeventjoypadbutton.md)

- |void| **set_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pressed**()

If `true`, the button's state is pressed. If `false`, the button's state is released.

----

[float](class_float.md) **pressure** = `0.0` [🔗](class_inputeventjoypadbutton.md)

- |void| **set_pressure**(value\: [float](class_float.md))
- [float](class_float.md) **get_pressure**()

**Deprecated:** This property is never set by the engine and is always `0`.
