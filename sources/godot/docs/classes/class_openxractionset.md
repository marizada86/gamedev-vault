---
title: "OpenXRActionSet"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxractionset.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxractionset.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxractionset.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 68b43aebe60f573a9799dcd01944915ef7d20e81d03eaae0c7de4941ad305ff5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRActionSet

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Collection of [OpenXRAction](class_openxraction.md) resources that make up an action set.

## Description

Action sets in OpenXR define a collection of actions that can be activated in unison. This allows games to easily change between different states that require different inputs or need to reinterpret inputs. For instance we could have an action set that is active when a menu is open, an action set that is active when the player is freely walking around and an action set that is active when the player is controlling a vehicle.

Action sets can contain the same action with the same name, if such action sets are active at the same time the action set with the highest priority defines which binding is active.

## Properties

| [Array](class_array.md) | [actions](class_openxractionset.md) | `[]` |
| --- | --- | --- |
| [String](class_string.md) | [localized_name](class_openxractionset.md) | `""` |
| [int](class_int.md) | [priority](class_openxractionset.md) | `0` |

## Methods

| \|void\| | [add_action](class_openxractionset.md)(action\: [OpenXRAction](class_openxraction.md)) |
| --- | --- |
| [int](class_int.md) | [get_action_count](class_openxractionset.md)() \|const\| |
| \|void\| | [remove_action](class_openxractionset.md)(action\: [OpenXRAction](class_openxraction.md)) |

----

## Property Descriptions

[Array](class_array.md) **actions** = `[]` [🔗](class_openxractionset.md)

- |void| **set_actions**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_actions**()

Collection of actions for this action set.

----

[String](class_string.md) **localized_name** = `""` [🔗](class_openxractionset.md)

- |void| **set_localized_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_localized_name**()

The localized name of this action set.

----

[int](class_int.md) **priority** = `0` [🔗](class_openxractionset.md)

- |void| **set_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_priority**()

The priority for this action set.

----

## Method Descriptions

|void| **add_action**(action\: [OpenXRAction](class_openxraction.md)) [🔗](class_openxractionset.md)

Add an action to this action set.

----

[int](class_int.md) **get_action_count**() |const| [🔗](class_openxractionset.md)

Retrieve the number of actions in our action set.

----

|void| **remove_action**(action\: [OpenXRAction](class_openxraction.md)) [🔗](class_openxractionset.md)

Remove an action from this action set.
