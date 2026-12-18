---
title: "InputEventMagnifyGesture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventmagnifygesture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventmagnifygesture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventmagnifygesture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7d9cf1f40524ea1a7f07f4d4b069347b3380ffc24176263eed4f0cac035221c9
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventMagnifyGesture

**Inherits:** [InputEventGesture](class_inputeventgesture.md) **<** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a magnifying touch gesture.

## Description

Stores the factor of a magnifying touch gesture. This is usually performed when the user pinches the touch screen and used for zooming in/out.

**Note:** On Android, this requires the [ProjectSettings.input_devices/pointing/android/enable_pan_and_scale_gestures](class_projectsettings.md) project setting to be enabled.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [float](class_float.md) | [factor](class_inputeventmagnifygesture.md) | `1.0` |
| --- | --- | --- |

----

## Property Descriptions

[float](class_float.md) **factor** = `1.0` [🔗](class_inputeventmagnifygesture.md)

- |void| **set_factor**(value\: [float](class_float.md))
- [float](class_float.md) **get_factor**()

The amount (or delta) of the event. This value is closer to `1.0` the slower the gesture is performed.
