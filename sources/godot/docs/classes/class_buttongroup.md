---
title: "ButtonGroup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_buttongroup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_buttongroup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_buttongroup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e04f41efdf36557211fc16cda1bb48162e4b86937bfc3af03e89a5b0ac3dbdce
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ButtonGroup

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A group of buttons that doesn't allow more than one button to be pressed at a time.

## Description

A group of [BaseButton](class_basebutton.md)-derived buttons. The buttons in a **ButtonGroup** are treated like radio buttons: No more than one button can be pressed at a time. Some types of buttons (such as [CheckBox](class_checkbox.md)) may have a special appearance in this state.

Every member of a **ButtonGroup** should have [BaseButton.toggle_mode](class_basebutton.md) set to `true`.

## Properties

| [bool](class_bool.md) | [allow_unpress](class_buttongroup.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | resource_local_to_scene | `true` (overrides [Resource](class_resource.md)) |

## Methods

| [Array](class_array.md)\[[BaseButton](class_basebutton.md)\] | [get_buttons](class_buttongroup.md)() |
| --- | --- |
| [BaseButton](class_basebutton.md) | [get_pressed_button](class_buttongroup.md)() |

----

## Signals

**pressed**(button\: [BaseButton](class_basebutton.md)) [🔗](class_buttongroup.md)

Emitted when one of the buttons of the group is pressed.

----

## Property Descriptions

[bool](class_bool.md) **allow_unpress** = `false` [🔗](class_buttongroup.md)

- |void| **set_allow_unpress**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_allow_unpress**()

If `true`, it is possible to unpress all buttons in this **ButtonGroup**.

----

## Method Descriptions

[Array](class_array.md)\[[BaseButton](class_basebutton.md)\] **get_buttons**() [🔗](class_buttongroup.md)

Returns an [Array](class_array.md) of [Button](class_button.md)s who have this as their **ButtonGroup** (see [BaseButton.button_group](class_basebutton.md)).

----

[BaseButton](class_basebutton.md) **get_pressed_button**() [🔗](class_buttongroup.md)

Returns the current pressed button.
