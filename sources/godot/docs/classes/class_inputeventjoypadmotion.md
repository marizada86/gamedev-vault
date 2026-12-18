---
title: "InputEventJoypadMotion"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventjoypadmotion.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventjoypadmotion.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventjoypadmotion.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 710d4ce1f5daef9369cb40eabfa9f0d126ed2e5610e17dd54769cda1bbc5e63b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventJoypadMotion

**Inherits:** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents axis motions (such as joystick or analog triggers) from a gamepad.

## Description

Stores information about joystick motions. One **InputEventJoypadMotion** represents one axis at a time. For gamepad buttons, see [InputEventJoypadButton](class_inputeventjoypadbutton.md).

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [JoyAxis](class_@globalscope.md) | [axis](class_inputeventjoypadmotion.md) | `0` |
| --- | --- | --- |
| [float](class_float.md) | [axis_value](class_inputeventjoypadmotion.md) | `0.0` |

----

## Property Descriptions

[JoyAxis](class_@globalscope.md) **axis** = `0` [🔗](class_inputeventjoypadmotion.md)

- |void| **set_axis**(value\: [JoyAxis](class_@globalscope.md))
- [JoyAxis](class_@globalscope.md) **get_axis**()

Axis identifier.

----

[float](class_float.md) **axis_value** = `0.0` [🔗](class_inputeventjoypadmotion.md)

- |void| **set_axis_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_axis_value**()

Current position of the joystick on the given axis. The value ranges from `-1.0` to `1.0`. A value of `0` means the axis is in its resting position.
