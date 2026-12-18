---
title: "OpenXRIPBinding"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxripbinding.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxripbinding.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxripbinding.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 95fad47e329faed4f70a2c954197a5937a8e53e7c8e7b2aa4c63a0d85f817db3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRIPBinding

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Defines a binding between an [OpenXRAction](class_openxraction.md) and an XR input or output.

## Description

This binding resource binds an [OpenXRAction](class_openxraction.md) to an input or output. As most controllers have left hand and right versions that are handled by the same interaction profile we can specify multiple bindings. For instance an action "Fire" could be bound to both "/user/hand/left/input/trigger" and "/user/hand/right/input/trigger". This would require two binding entries.

## Properties

| [OpenXRAction](class_openxraction.md) | [action](class_openxripbinding.md) |  |
| --- | --- | --- |
| [Array](class_array.md) | [binding_modifiers](class_openxripbinding.md) | `[]` |
| [String](class_string.md) | [binding_path](class_openxripbinding.md) | `""` |
| [PackedStringArray](class_packedstringarray.md) | [paths](class_openxripbinding.md) |  |

## Methods

| \|void\| | [add_path](class_openxripbinding.md)(path\: [String](class_string.md)) |
| --- | --- |
| [OpenXRActionBindingModifier](class_openxractionbindingmodifier.md) | [get_binding_modifier](class_openxripbinding.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_binding_modifier_count](class_openxripbinding.md)() \|const\| |
| [int](class_int.md) | [get_path_count](class_openxripbinding.md)() \|const\| |
| [bool](class_bool.md) | [has_path](class_openxripbinding.md)(path\: [String](class_string.md)) \|const\| |
| \|void\| | [remove_path](class_openxripbinding.md)(path\: [String](class_string.md)) |

----

## Property Descriptions

[OpenXRAction](class_openxraction.md) **action** [🔗](class_openxripbinding.md)

- |void| **set_action**(value\: [OpenXRAction](class_openxraction.md))
- [OpenXRAction](class_openxraction.md) **get_action**()

[OpenXRAction](class_openxraction.md) that is bound to [binding_path](class_openxripbinding.md).

----

[Array](class_array.md) **binding_modifiers** = `[]` [🔗](class_openxripbinding.md)

- |void| **set_binding_modifiers**(value\: [Array](class_array.md))
- [Array](class_array.md) **get_binding_modifiers**()

Binding modifiers for this binding.

----

[String](class_string.md) **binding_path** = `""` [🔗](class_openxripbinding.md)

- |void| **set_binding_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_binding_path**()

Binding path that defines the input or output bound to [action](class_openxripbinding.md).

**Note:** Binding paths are suggestions, an XR runtime may choose to bind the action to a different input or output emulating this input or output.

----

[PackedStringArray](class_packedstringarray.md) **paths** [🔗](class_openxripbinding.md)

- |void| **set_paths**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_paths**()

**Deprecated:** Use [binding_path](class_openxripbinding.md) instead.

Paths that define the inputs or outputs bound on the device.

----

## Method Descriptions

|void| **add_path**(path\: [String](class_string.md)) [🔗](class_openxripbinding.md)

**Deprecated:** Binding is for a single path.

Add an input/output path to this binding.

----

[OpenXRActionBindingModifier](class_openxractionbindingmodifier.md) **get_binding_modifier**(index\: [int](class_int.md)) |const| [🔗](class_openxripbinding.md)

Get the [OpenXRBindingModifier](class_openxrbindingmodifier.md) at this index.

----

[int](class_int.md) **get_binding_modifier_count**() |const| [🔗](class_openxripbinding.md)

Get the number of binding modifiers for this binding.

----

[int](class_int.md) **get_path_count**() |const| [🔗](class_openxripbinding.md)

**Deprecated:** Binding is for a single path.

Get the number of input/output paths in this binding.

----

[bool](class_bool.md) **has_path**(path\: [String](class_string.md)) |const| [🔗](class_openxripbinding.md)

**Deprecated:** Binding is for a single path.

Returns `true` if this input/output path is part of this binding.

----

|void| **remove_path**(path\: [String](class_string.md)) [🔗](class_openxripbinding.md)

**Deprecated:** Binding is for a single path.

Removes this input/output path from this binding.
