---
title: "OpenXRInteractionProfile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrinteractionprofile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrinteractionprofile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrinteractionprofile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ebc1a8773cf30280e02703f5b974793c89b4aca0a2393e9fc3f752662e939e12
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRInteractionProfile

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Suggested bindings object for OpenXR.

## Description

This object stores suggested bindings for an interaction profile. Interaction profiles define the metadata for a tracked XR device such as an XR controller.

For more information see the [interaction profiles info in the OpenXR specification](https://www.khronos.org/registry/OpenXR/specs/1.0/html/xrspec.html#semantic-path-interaction-profiles).

## Properties

| [Array](class_array.md) | [binding_modifiers](class_openxrinteractionprofile.md) | `[]` |
| --- | --- | --- |
| [Array](class_array.md) | [bindings](class_openxrinteractionprofile.md) | `[]` |
| [String](class_string.md) | [interaction_profile_path](class_openxrinteractionprofile.md) | `""` |

## Methods

| [OpenXRIPBinding](class_openxripbinding.md) | [get_binding](class_openxrinteractionprofile.md)(index\: [int](class_int.md)) \|const\| |
| --- | --- |
| [int](class_int.md) | [get_binding_count](class_openxrinteractionprofile.md)() \|const\| |
| [OpenXRIPBindingModifier](class_openxripbindingmodifier.md) | [get_binding_modifier](class_openxrinteractionprofile.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_binding_modifier_count](class_openxrinteractionprofile.md)() \|const\| |

----

## Property Descriptions

[Array](class_array.md) **binding_modifiers** = `[]` [🔗](class_openxrinteractionprofile.md)

- |void| **set_binding_modifiers**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_binding_modifiers**()

Binding modifiers for this interaction profile.

----

[Array](class_array.md) **bindings** = `[]` [🔗](class_openxrinteractionprofile.md)

- |void| **set_bindings**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_bindings**()

Action bindings for this interaction profile.

----

[String](class_string.md) **interaction_profile_path** = `""` [🔗](class_openxrinteractionprofile.md)

- |void| **set_interaction_profile_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_interaction_profile_path**()

The interaction profile path identifying the XR device.

----

## Method Descriptions

[OpenXRIPBinding](class_openxripbinding.md) **get_binding**(index\: [int](class_int.md)) |const| [🔗](class_openxrinteractionprofile.md)

Retrieve the binding at this index.

----

[int](class_int.md) **get_binding_count**() |const| [🔗](class_openxrinteractionprofile.md)

Get the number of bindings in this interaction profile.

----

[OpenXRIPBindingModifier](class_openxripbindingmodifier.md) **get_binding_modifier**(index\: [int](class_int.md)) |const| [🔗](class_openxrinteractionprofile.md)

Get the [OpenXRBindingModifier](class_openxrbindingmodifier.md) at this index.

----

[int](class_int.md) **get_binding_modifier_count**() |const| [🔗](class_openxrinteractionprofile.md)

Get the number of binding modifiers in this interaction profile.
