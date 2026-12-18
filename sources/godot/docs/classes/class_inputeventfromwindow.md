---
title: "InputEventFromWindow"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventfromwindow.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventfromwindow.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventfromwindow.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a02782d178c4bee672a98af7f3810e5edc2a349458cc3d0e273cc8c74b118809
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventFromWindow

**Inherits:** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [InputEventScreenDrag](class_inputeventscreendrag.md), [InputEventScreenTouch](class_inputeventscreentouch.md), [InputEventWithModifiers](class_inputeventwithmodifiers.md)

Abstract base class for [Viewport](class_viewport.md)-based input events.

## Description

InputEventFromWindow represents events specifically received by windows. This includes mouse events, keyboard events in focused windows or touch screen actions.

## Properties

| [int](class_int.md) | [window_id](class_inputeventfromwindow.md) | `0` |
| --- | --- | --- |

----

## Property Descriptions

[int](class_int.md) **window_id** = `0` [🔗](class_inputeventfromwindow.md)

- |void| **set_window_id**(value\: [int](class_int.md))
- [int](class_int.md) **get_window_id**()

The ID of a [Window](class_window.md) that received this event.
