---
title: "VisualShaderNodeIntParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodeintparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodeintparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodeintparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5e3e641489b2e5624a6b708cf718c63c27defac668122ef5c7a06a06fbb89d23
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeIntParameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A visual shader node for shader parameter (uniform) of type [int](class_int.md).

## Description

A [VisualShaderNodeParameter](class_visualshadernodeparameter.md) of type [int](class_int.md). Offers additional customization for range of accepted values.

## Properties

| [int](class_int.md) | [default_value](class_visualshadernodeintparameter.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodeintparameter.md) | `false` |
| [PackedStringArray](class_packedstringarray.md) | [enum_names](class_visualshadernodeintparameter.md) | `PackedStringArray()` |
| [Hint](class_visualshadernodeintparameter.md) | [hint](class_visualshadernodeintparameter.md) | `0` |
| [int](class_int.md) | [max](class_visualshadernodeintparameter.md) | `100` |
| [int](class_int.md) | [min](class_visualshadernodeintparameter.md) | `0` |
| [int](class_int.md) | [step](class_visualshadernodeintparameter.md) | `1` |

----

## Enumerations

enum **Hint**: [🔗](class_visualshadernodeintparameter.md)

[Hint](class_visualshadernodeintparameter.md) **HINT_NONE** = `0`

The parameter will not constrain its value.

[Hint](class_visualshadernodeintparameter.md) **HINT_RANGE** = `1`

The parameter's value must be within the specified [min](class_visualshadernodeintparameter.md)/[max](class_visualshadernodeintparameter.md) range.

[Hint](class_visualshadernodeintparameter.md) **HINT_RANGE_STEP** = `2`

The parameter's value must be within the specified range, with the given [step](class_visualshadernodeintparameter.md) between values.

[Hint](class_visualshadernodeintparameter.md) **HINT_ENUM** = `3`

The parameter uses an enum to associate preset values to names in the editor.

[Hint](class_visualshadernodeintparameter.md) **HINT_MAX** = `4`

Represents the size of the [Hint](class_visualshadernodeintparameter.md) enum.

----

## Property Descriptions

[int](class_int.md) **default_value** = `0` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_default_value**(value\: [int](class_int.md))
- [int](class_int.md) **get_default_value**()

Default value of this parameter, which will be used if not set externally. [default_value_enabled](class_visualshadernodeintparameter.md) must be enabled; defaults to `0` otherwise.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

If `true`, the node will have a custom default value.

----

[PackedStringArray](class_packedstringarray.md) **enum_names** = `PackedStringArray()` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_enum_names**(value\: [PackedStringArray](class_packedstringarray.md))
- [PackedStringArray](class_packedstringarray.md) **get_enum_names**()

The names used for the enum select in the editor. [hint](class_visualshadernodeintparameter.md) must be [HINT_ENUM](class_visualshadernodeintparameter.md) for this to take effect.

----

[Hint](class_visualshadernodeintparameter.md) **hint** = `0` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_hint**(value\: [Hint](class_visualshadernodeintparameter.md))
- [Hint](class_visualshadernodeintparameter.md) **get_hint**()

Range hint of this node. Use it to customize valid parameter range.

----

[int](class_int.md) **max** = `100` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_max**(value\: [int](class_int.md))
- [int](class_int.md) **get_max**()

The maximum value this parameter can take. [hint](class_visualshadernodeintparameter.md) must be either [HINT_RANGE](class_visualshadernodeintparameter.md) or [HINT_RANGE_STEP](class_visualshadernodeintparameter.md) for this to take effect.

----

[int](class_int.md) **min** = `0` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_min**(value\: [int](class_int.md))
- [int](class_int.md) **get_min**()

The minimum value this parameter can take. [hint](class_visualshadernodeintparameter.md) must be either [HINT_RANGE](class_visualshadernodeintparameter.md) or [HINT_RANGE_STEP](class_visualshadernodeintparameter.md) for this to take effect.

----

[int](class_int.md) **step** = `1` [🔗](class_visualshadernodeintparameter.md)

- |void| **set_step**(value\: [int](class_int.md))
- [int](class_int.md) **get_step**()

The step between parameter's values. Forces the parameter to be a multiple of the given value. [hint](class_visualshadernodeintparameter.md) must be [HINT_RANGE_STEP](class_visualshadernodeintparameter.md) for this to take effect.
