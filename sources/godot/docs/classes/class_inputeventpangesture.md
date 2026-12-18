---
title: "InputEventPanGesture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventpangesture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventpangesture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventpangesture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4dd70618b9004cd607df9492991a96761d76f1f8ba5911472a453ac7af8fad98
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventPanGesture

**Inherits:** [InputEventGesture](class_inputeventgesture.md) **<** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a panning touch gesture.

## Description

Stores information about pan gestures. A pan gesture is performed when the user swipes the touch screen with two fingers. It's typically used for panning/scrolling.

**Note:** On Android, this requires the [ProjectSettings.input_devices/pointing/android/enable_pan_and_scale_gestures](class_projectsettings.md) project setting to be enabled.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [Vector2](class_vector2.md) | [delta](class_inputeventpangesture.md) | `Vector2(0, 0)` |
| --- | --- | --- |

----

## Property Descriptions

[Vector2](class_vector2.md) **delta** = `Vector2(0, 0)` [🔗](class_inputeventpangesture.md)

- |void| **set_delta**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_delta**()

Panning amount since last pan event.
