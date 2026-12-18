---
title: "OpenXRActionMap"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxractionmap.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxractionmap.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxractionmap.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 86500997b4180f3bcfd29d1f1b05c8082f22e9cff731eaee1ae0d68b54c8af3c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRActionMap

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Collection of [OpenXRActionSet](class_openxractionset.md) and [OpenXRInteractionProfile](class_openxrinteractionprofile.md) resources for the OpenXR module.

## Description

OpenXR uses an action system similar to Godots Input map system to bind inputs and outputs on various types of XR controllers to named actions. OpenXR specifies more detail on these inputs and outputs than Godot supports.

Another important distinction is that OpenXR offers no control over these bindings. The bindings we register are suggestions, it is up to the XR runtime to offer users the ability to change these bindings. This allows the XR runtime to fill in the gaps if new hardware becomes available.

The action map therefore needs to be loaded at startup and can't be changed afterwards. This resource is a container for the entire action map.

## Properties

| [Array](class_array.md) | [action_sets](class_openxractionmap.md) | `[]` |
| --- | --- | --- |
| [Array](class_array.md) | [interaction_profiles](class_openxractionmap.md) | `[]` |

## Methods

| \|void\| | [add_action_set](class_openxractionmap.md)(action_set\: [OpenXRActionSet](class_openxractionset.md)) |
| --- | --- |
| \|void\| | [add_interaction_profile](class_openxractionmap.md)(interaction_profile\: [OpenXRInteractionProfile](class_openxrinteractionprofile.md)) |
| \|void\| | [create_default_action_sets](class_openxractionmap.md)() |
| [OpenXRActionSet](class_openxractionset.md) | [find_action_set](class_openxractionmap.md)(name\: [String](class_string.md)) \|const\| |
| [OpenXRInteractionProfile](class_openxrinteractionprofile.md) | [find_interaction_profile](class_openxractionmap.md)(name\: [String](class_string.md)) \|const\| |
| [OpenXRActionSet](class_openxractionset.md) | [get_action_set](class_openxractionmap.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_action_set_count](class_openxractionmap.md)() \|const\| |
| [OpenXRInteractionProfile](class_openxrinteractionprofile.md) | [get_interaction_profile](class_openxractionmap.md)(idx\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_interaction_profile_count](class_openxractionmap.md)() \|const\| |
| \|void\| | [remove_action_set](class_openxractionmap.md)(action_set\: [OpenXRActionSet](class_openxractionset.md)) |
| \|void\| | [remove_interaction_profile](class_openxractionmap.md)(interaction_profile\: [OpenXRInteractionProfile](class_openxrinteractionprofile.md)) |

----

## Property Descriptions

[Array](class_array.md) **action_sets** = `[]` [🔗](class_openxractionmap.md)

- |void| **set_action_sets**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_action_sets**()

Collection of [OpenXRActionSet](class_openxractionset.md)s that are part of this action map.

----

[Array](class_array.md) **interaction_profiles** = `[]` [🔗](class_openxractionmap.md)

- |void| **set_interaction_profiles**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_interaction_profiles**()

Collection of [OpenXRInteractionProfile](class_openxrinteractionprofile.md)s that are part of this action map.

----

## Method Descriptions

|void| **add_action_set**(action_set\: [OpenXRActionSet](class_openxractionset.md)) [🔗](class_openxractionmap.md)

Add an action set.

----

|void| **add_interaction_profile**(interaction_profile\: [OpenXRInteractionProfile](class_openxrinteractionprofile.md)) [🔗](class_openxractionmap.md)

Add an interaction profile.

----

|void| **create_default_action_sets**() [🔗](class_openxractionmap.md)

Setup this action set with our default actions.

----

[OpenXRActionSet](class_openxractionset.md) **find_action_set**(name\: [String](class_string.md)) |const| [🔗](class_openxractionmap.md)

Retrieve an action set by name.

----

[OpenXRInteractionProfile](class_openxrinteractionprofile.md) **find_interaction_profile**(name\: [String](class_string.md)) |const| [🔗](class_openxractionmap.md)

Find an interaction profile by its name (path).

----

[OpenXRActionSet](class_openxractionset.md) **get_action_set**(idx\: [int](class_int.md)) |const| [🔗](class_openxractionmap.md)

Retrieve the action set at this index.

----

[int](class_int.md) **get_action_set_count**() |const| [🔗](class_openxractionmap.md)

Retrieve the number of actions sets in our action map.

----

[OpenXRInteractionProfile](class_openxrinteractionprofile.md) **get_interaction_profile**(idx\: [int](class_int.md)) |const| [🔗](class_openxractionmap.md)

Get the interaction profile at this index.

----

[int](class_int.md) **get_interaction_profile_count**() |const| [🔗](class_openxractionmap.md)

Retrieve the number of interaction profiles in our action map.

----

|void| **remove_action_set**(action_set\: [OpenXRActionSet](class_openxractionset.md)) [🔗](class_openxractionmap.md)

Remove an action set.

----

|void| **remove_interaction_profile**(interaction_profile\: [OpenXRInteractionProfile](class_openxrinteractionprofile.md)) [🔗](class_openxractionmap.md)

Remove an interaction profile.
