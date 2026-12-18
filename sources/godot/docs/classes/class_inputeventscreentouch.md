---
title: "InputEventScreenTouch"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventscreentouch.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventscreentouch.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventscreentouch.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 02cb8a19af28d4a07cb55aaae670192098964fef5ea09877caae8b2bec4d0407
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventScreenTouch

**Inherits:** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a screen touch event.

## Description

Stores information about multi-touch press/release input events. Supports touch press, touch release and [index](class_inputeventscreentouch.md) for multi-touch count and order.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [bool](class_bool.md) | [canceled](class_inputeventscreentouch.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [double_tap](class_inputeventscreentouch.md) | `false` |
| [int](class_int.md) | [index](class_inputeventscreentouch.md) | `0` |
| [bool](class_bool.md) | [long_press](class_inputeventscreentouch.md) | `false` |
| [Vector2](class_vector2.md) | [position](class_inputeventscreentouch.md) | `Vector2(0, 0)` |
| [bool](class_bool.md) | [pressed](class_inputeventscreentouch.md) | `false` |

----

## Property Descriptions

[bool](class_bool.md) **canceled** = `false` [🔗](class_inputeventscreentouch.md)

- |void| **set_canceled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_canceled**()

If `true`, the touch event has been canceled.

----

[bool](class_bool.md) **double_tap** = `false` [🔗](class_inputeventscreentouch.md)

- |void| **set_double_tap**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_double_tap**()

If `true`, the touch's state is a double tap.

----

[int](class_int.md) **index** = `0` [🔗](class_inputeventscreentouch.md)

- |void| **set_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_index**()

The touch index in the case of a multi-touch event. One index = one finger.

----

[bool](class_bool.md) **long_press** = `false` [🔗](class_inputeventscreentouch.md)

- |void| **set_long_press**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_long_press**()

If `true`, the touch's state is a long press.

**Note:** This is only supported on Android and iOS.

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_inputeventscreentouch.md)

- |void| **set_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position**()

The touch position in the viewport the node is in, using the coordinate system of this viewport.

----

[bool](class_bool.md) **pressed** = `false` [🔗](class_inputeventscreentouch.md)

- |void| **set_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_pressed**()

If `true`, the touch's state is pressed. If `false`, the touch's state is released.
