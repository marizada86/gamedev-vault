---
title: "InputEventShortcut"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventshortcut.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventshortcut.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventshortcut.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 17f0c56137b0400acc503f9cfff1e005e7147db648ff5477c09e06b5ff8ee13c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventShortcut

**Inherits:** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a triggered keyboard [Shortcut](class_shortcut.md).

## Description

InputEventShortcut is a special event that can be received in [Node._input()](class_node.md), [Node._shortcut_input()](class_node.md), and [Node._unhandled_input()](class_node.md). It is typically sent by the editor's Command Palette to trigger actions, but can also be sent manually using [Viewport.push_input()](class_viewport.md).

## Properties

| [Shortcut](class_shortcut.md) | [shortcut](class_inputeventshortcut.md) |
| --- | --- |

----

## Property Descriptions

[Shortcut](class_shortcut.md) **shortcut** [🔗](class_inputeventshortcut.md)

- |void| **set_shortcut**(value\: [Shortcut](class_shortcut.md))
- [Shortcut](class_shortcut.md) **get_shortcut**()

The [Shortcut](class_shortcut.md) represented by this event. Its [Shortcut.matches_event()](class_shortcut.md) method will always return `true` for this event.
