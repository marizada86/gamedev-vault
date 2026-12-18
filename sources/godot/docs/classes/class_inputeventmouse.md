---
title: "InputEventMouse"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventmouse.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventmouse.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventmouse.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3a996a123606677a969a0dd6a2bc3cc2337c13fc7d4492d27ae43ea076bdb696
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventMouse

**Inherits:** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [InputEventMouseButton](class_inputeventmousebutton.md), [InputEventMouseMotion](class_inputeventmousemotion.md)

Base input event type for mouse events.

## Description

Stores general information about mouse events.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| \|bitfield\|\[[MouseButtonMask](class_@globalscope.md)\] | [button_mask](class_inputeventmouse.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | device | `32` (overrides [InputEvent](class_inputevent.md)) |
| [Vector2](class_vector2.md) | [global_position](class_inputeventmouse.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [position](class_inputeventmouse.md) | `Vector2(0, 0)` |

----

## Property Descriptions

|bitfield|\[[MouseButtonMask](class_@globalscope.md)\] **button_mask** = `0` [🔗](class_inputeventmouse.md)

- |void| **set_button_mask**(value\: |bitfield|\[[MouseButtonMask](class_@globalscope.md)\])
- |bitfield|\[[MouseButtonMask](class_@globalscope.md)\] **get_button_mask**()

The mouse button mask identifier, one of or a bitwise combination of the [MouseButton](class_@globalscope.md) button masks.

----

[Vector2](class_vector2.md) **global_position** = `Vector2(0, 0)` [🔗](class_inputeventmouse.md)

- |void| **set_global_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_global_position**()

When received in [Node._input()](class_node.md) or [Node._unhandled_input()](class_node.md), returns the mouse's position in the root [Viewport](class_viewport.md) using the coordinate system of the root [Viewport](class_viewport.md).

When received in [Control._gui_input()](class_control.md), returns the mouse's position in the [CanvasLayer](class_canvaslayer.md) that the [Control](class_control.md) is in using the coordinate system of the [CanvasLayer](class_canvaslayer.md).

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_inputeventmouse.md)

- |void| **set_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position**()

When received in [Node._input()](class_node.md) or [Node._unhandled_input()](class_node.md), returns the mouse's position in the [Viewport](class_viewport.md) this [Node](class_node.md) is in using the coordinate system of this [Viewport](class_viewport.md).

When received in [Control._gui_input()](class_control.md), returns the mouse's position in the [Control](class_control.md) using the local coordinate system of the [Control](class_control.md).
