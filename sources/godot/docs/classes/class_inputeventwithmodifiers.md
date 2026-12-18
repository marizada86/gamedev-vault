---
title: "InputEventWithModifiers"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventwithmodifiers.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventwithmodifiers.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventwithmodifiers.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e7487f8d89bc684793b237f6f87f7ac77d0d064a7f7948e483de294894a34e7e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventWithModifiers

**Inherits:** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [InputEventGesture](class_inputeventgesture.md), [InputEventKey](class_inputeventkey.md), [InputEventMouse](class_inputeventmouse.md)

Abstract base class for input events affected by modifier keys like `Shift` and `Alt`.

## Description

Stores information about mouse, keyboard, and touch gesture input events. This includes information about which modifier keys are pressed, such as `Shift` or `Alt`. See [Node._input()](class_node.md).

**Note:** Modifier keys are considered modifiers only when used in combination with another key. As a result, their corresponding member variables, such as [ctrl_pressed](class_inputeventwithmodifiers.md), will return `false` if the key is pressed on its own.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [bool](class_bool.md) | [alt_pressed](class_inputeventwithmodifiers.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [command_or_control_autoremap](class_inputeventwithmodifiers.md) | `false` |
| [bool](class_bool.md) | [ctrl_pressed](class_inputeventwithmodifiers.md) | `false` |
| [int](class_int.md) | device | `16` (overrides [InputEvent](class_inputevent.md)) |
| [bool](class_bool.md) | [meta_pressed](class_inputeventwithmodifiers.md) | `false` |
| [bool](class_bool.md) | [shift_pressed](class_inputeventwithmodifiers.md) | `false` |

## Methods

| \|bitfield\|\[[KeyModifierMask](class_@globalscope.md)\] | [get_modifiers_mask](class_inputeventwithmodifiers.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_command_or_control_pressed](class_inputeventwithmodifiers.md)() \|const\| |

----

## Property Descriptions

[bool](class_bool.md) **alt_pressed** = `false` [🔗](class_inputeventwithmodifiers.md)

- |void| **set_alt_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_alt_pressed**()

State of the `Alt` modifier.

----

[bool](class_bool.md) **command_or_control_autoremap** = `false` [🔗](class_inputeventwithmodifiers.md)

- |void| **set_command_or_control_autoremap**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_command_or_control_autoremap**()

Automatically use `Meta` (`Cmd`) on macOS and `Ctrl` on other platforms. If `true`, [ctrl_pressed](class_inputeventwithmodifiers.md) and [meta_pressed](class_inputeventwithmodifiers.md) cannot be set.

----

[bool](class_bool.md) **ctrl_pressed** = `false` [🔗](class_inputeventwithmodifiers.md)

- |void| **set_ctrl_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ctrl_pressed**()

State of the `Ctrl` modifier.

----

[bool](class_bool.md) **meta_pressed** = `false` [🔗](class_inputeventwithmodifiers.md)

- |void| **set_meta_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_meta_pressed**()

State of the `Meta` modifier. On Windows and Linux, this represents the Windows key (sometimes called "meta" or "super" on Linux). On macOS, this represents the Command key.

----

[bool](class_bool.md) **shift_pressed** = `false` [🔗](class_inputeventwithmodifiers.md)

- |void| **set_shift_pressed**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_shift_pressed**()

State of the `Shift` modifier.

----

## Method Descriptions

|bitfield|\[[KeyModifierMask](class_@globalscope.md)\] **get_modifiers_mask**() |const| [🔗](class_inputeventwithmodifiers.md)

Returns the keycode combination of modifier keys.

----

[bool](class_bool.md) **is_command_or_control_pressed**() |const| [🔗](class_inputeventwithmodifiers.md)

On macOS, returns `true` if `Meta` (`Cmd`) is pressed.

On other platforms, returns `true` if `Ctrl` is pressed.
