---
title: "InputEventGesture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventgesture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventgesture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventgesture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 284a0f6d228d65a6de205b7cda0eaa9fff0bc35d7c3ec8a3604e30cf46fe76ed
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventGesture

**Inherits:** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [InputEventMagnifyGesture](class_inputeventmagnifygesture.md), [InputEventPanGesture](class_inputeventpangesture.md)

Abstract base class for touch gestures.

## Description

InputEventGestures are sent when a user performs a supported gesture on a touch screen. Gestures can't be emulated using mouse, because they typically require multi-touch.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [int](class_int.md) | device | `0` (overrides [InputEvent](class_inputevent.md)) |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [position](class_inputeventgesture.md) | `Vector2(0, 0)` |

----

## Property Descriptions

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_inputeventgesture.md)

- |void| **set_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position**()

The local gesture position relative to the [Viewport](class_viewport.md). If used in [Control._gui_input()](class_control.md), the position is relative to the current [Control](class_control.md) that received this gesture.
