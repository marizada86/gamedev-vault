---
title: "OpenXRAction"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxraction.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxraction.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxraction.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1afe4f1ea4d92ce46f1e858355b500189966a41f7121af1c50a62afa9d8cdbf3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRAction

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An OpenXR action.

## Description

This resource defines an OpenXR action. Actions can be used both for inputs (buttons, joysticks, triggers, etc.) and outputs (haptics).

OpenXR performs automatic conversion between action type and input type whenever possible. An analog trigger bound to a boolean action will thus return `false` if the trigger is depressed and `true` if pressed fully.

Actions are not directly bound to specific devices, instead OpenXR recognizes a limited number of top level paths that identify devices by usage. We can restrict which devices an action can be bound to by these top level paths. For instance an action that should only be used for hand held controllers can have the top level paths "/user/hand/left" and "/user/hand/right" associated with them. See the [reserved path section in the OpenXR specification](https://www.khronos.org/registry/OpenXR/specs/1.0/html/xrspec.html#semantic-path-reserved) for more info on the top level paths.

Note that the name of the resource is used to register the action with.

## Properties

| [ActionType](class_openxraction.md) | [action_type](class_openxraction.md) | `1` |
| --- | --- | --- |
| [String](class_string.md) | [localized_name](class_openxraction.md) | `""` |
| [PackedStringArray](class_packedstringarray.md) | [toplevel_paths](class_openxraction.md) | `PackedStringArray()` |

----

## Enumerations

enum **ActionType**: [🔗](class_openxraction.md)

[ActionType](class_openxraction.md) **OPENXR_ACTION_BOOL** = `0`

This action provides a boolean value.

[ActionType](class_openxraction.md) **OPENXR_ACTION_FLOAT** = `1`

This action provides a float value between `0.0` and `1.0` for any analog input such as triggers.

[ActionType](class_openxraction.md) **OPENXR_ACTION_VECTOR2** = `2`

This action provides a [Vector2](class_vector2.md) value and can be bound to embedded trackpads and joysticks.

[ActionType](class_openxraction.md) **OPENXR_ACTION_POSE** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Property Descriptions

[ActionType](class_openxraction.md) **action_type** = `1` [🔗](class_openxraction.md)

- |void| **set_action_type**(value\: [ActionType](class_openxraction.md))
- [ActionType](class_openxraction.md) **get_action_type**()

The type of action.

----

[String](class_string.md) **localized_name** = `""` [🔗](class_openxraction.md)

- |void| **set_localized_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_localized_name**()

The localized description of this action.

----

[PackedStringArray](class_packedstringarray.md) **toplevel_paths** = `PackedStringArray()` [🔗](class_openxraction.md)

- |void| **set_toplevel_paths**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_toplevel_paths**()

A collections of toplevel paths to which this action can be bound.

